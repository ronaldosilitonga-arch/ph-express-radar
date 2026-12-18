import { DAY, RETENTION_DAYS, deskMasks, extractPezaStories, extractStories, industryNames, legacyDeskMask, readFeed, sources, watchlistSources } from './feeds.mjs';

const scanInterval = 15 * 60_000;
const pageSize = 24;
const cleanupSchedule = '0 19 * * *';

function hasStoryCursor(value) {
  return value && /^\d{13}:\d{1,12}$/.test(value);
}

async function serveStories(request, env, now) {
  const { searchParams } = new URL(request.url);
  const sector = searchParams.get('sector');
  const desk = searchParams.get('desk');
  const days = Number(searchParams.get('days') ?? RETENTION_DAYS);
  const query = (searchParams.get('q') ?? '').trim().toLowerCase().slice(0, 100);
  const cursor = searchParams.get('cursor');
  if ((sector && !industryNames.includes(sector)) || (desk && !Object.hasOwn(deskMasks, desk)) || ![7, 30, 60, 90].includes(days) ||
      (cursor && !hasStoryCursor(cursor))) {
    return Response.json({ error: 'Invalid filters' }, { status: 400 });
  }

  const where = ['published_at BETWEEN ? AND ?'];
  const args = [now - days * DAY, now];
  if (sector) {
    where.push('sector = ?');
    args.push(sector);
  }
  where.push('(desk_mask & ?) != 0');
  args.push(desk ? deskMasks[desk] : legacyDeskMask);
  if (query) {
    where.push("instr(lower(headline || ' ' || place || ' ' || analysis || ' ' || publisher || ' ' || stage || ' ' || sector), ?) > 0");
    args.push(query);
  }
  if (cursor) {
    const [date, id] = cursor.split(':').map(Number);
    where.push('(published_at, id) < (?, ?)');
    args.push(date, id);
  }

  const storiesQuery = env.DB.prepare(`
    SELECT id, url, headline, publisher, sector, place, stage, analysis, desk_mask AS deskMask, published_at AS publishedAt
    FROM stories WHERE ${where.join(' AND ')}
    ORDER BY published_at DESC, id DESC LIMIT ?
  `).bind(...args, pageSize + 1);

  const [storyRows, statusRows] = await env.DB.batch([
    storiesQuery,
    env.DB.prepare('SELECT id, last_attempt AS lastAttempt, last_success AS lastSuccess, error FROM feed_sources'),
  ]);
  const stories = storyRows.results.slice(0, pageSize);
  const last = stories.at(-1);
  const statuses = new Map(statusRows.results.map(status => [status.id, status]));
  return Response.json({
    stories,
    nextCursor: storyRows.results.length > pageSize ? `${last.publishedAt}:${last.id}` : null,
    sources: [...sources, ...watchlistSources].map(source => ({
      publisher: source.publisher, lastAttempt: statuses.get(source.id)?.lastAttempt ?? null,
      lastSuccess: statuses.get(source.id)?.lastSuccess ?? null,
      failed: Boolean(statuses.get(source.id)?.error),
    })),
  }, { headers: { 'Cache-Control': 'public, max-age=60' } });
}

const insertStory = `
  INSERT INTO stories (url, headline_key, headline, publisher, sector, place, stage, analysis, published_at, desk_mask)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  ON CONFLICT DO UPDATE SET
    sector = CASE WHEN (stories.desk_mask & ${legacyDeskMask}) = 0
      AND (excluded.desk_mask & ${legacyDeskMask}) != 0 THEN excluded.sector ELSE stories.sector END,
    desk_mask = stories.desk_mask | excluded.desk_mask
  WHERE (stories.desk_mask & excluded.desk_mask) != excluded.desk_mask
`;
const updateStatus = `
  INSERT INTO feed_sources (id, last_attempt, last_success, error)
  VALUES (?, ?, ?, ?)
  ON CONFLICT(id) DO UPDATE SET last_attempt = excluded.last_attempt,
    last_success = coalesce(excluded.last_success, feed_sources.last_success), error = excluded.error
  WHERE excluded.last_attempt >= feed_sources.last_attempt
`;

export async function refreshSource(db, source, now, fetchFeed = fetch) {
  try {
    const response = await fetchFeed(source.url, {
      signal: AbortSignal.timeout(12000),
      cf: { cacheEverything: true, cacheTtl: 300 },
    });
    const body = await readFeed(response);
    const candidates = source.format === 'peza' ? extractPezaStories(body, source, now) : extractStories(body, source, now);
    const inserts = candidates.map(story => db.prepare(insertStory).bind(
      story.url, story.key, story.headline, story.publisher, story.sector, story.place,
      story.stage, story.analysis, story.publishedAt, story.deskMask,
    ));
    await db.batch([...inserts, db.prepare(updateStatus).bind(source.id, now, now, null)]);
  } catch (error) {
    const message = String(error.message ?? error).slice(0, 180);
    await db.prepare(updateStatus).bind(source.id, now, null, message).run();
    throw new Error(`Feed check failed for ${source.id}: ${message}`);
  }
}

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== '/api/stories') return new Response('Not found', { status: 404 });
    if (request.method !== 'GET') return new Response('Method not allowed', {
      status: 405, headers: { Allow: 'GET' },
    });
    try {
      return await serveStories(request, env, Date.now());
    } catch (error) {
      console.error('Reading feed failed', error.message);
      return Response.json({ error: 'Feed temporarily unavailable' }, { status: 503 });
    }
  },

  async scheduled(controller, env) {
    const now = controller.scheduledTime;
    if (controller.cron === cleanupSchedule) {
      await env.DB.prepare('DELETE FROM stories WHERE published_at < ?').bind(now - RETENTION_DAYS * DAY).run();
      return;
    }
    const slot = Math.floor(now / scanInterval);
    const watchlistIndex = (slot * 2) % watchlistSources.length;
    const selectedSources = [sources[slot % sources.length], ...watchlistSources.slice(watchlistIndex, watchlistIndex + 2)];
    const checks = await Promise.allSettled(selectedSources.map(source => refreshSource(env.DB, source, now)));
    const failures = checks.filter(result => result.status === 'rejected');
    if (failures.length) throw new AggregateError(failures.map(result => result.reason), 'Source checks failed');
  },
};
