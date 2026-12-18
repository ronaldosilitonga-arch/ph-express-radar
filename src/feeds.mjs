import { watchlistCoverage, watchlistMasks } from './watchlists.mjs';

export const DAY = 86_400_000;
export const RETENTION_DAYS = 90;

export const sources = [
  { id: 'context', publisher: 'Context.ph', url: 'https://context.ph/feed/', domain: 'context.ph' },
  { id: 'businessworld', publisher: 'BusinessWorld', url: 'https://www.bworldonline.com/feed/', domain: 'bworldonline.com' },
  { id: 'businessmirror', publisher: 'BusinessMirror', url: 'https://businessmirror.com.ph/feed/', domain: 'businessmirror.com.ph' },
  { id: 'loadstar', publisher: 'The Loadstar', url: 'https://theloadstar.com/feed/', domain: 'theloadstar.com', cargoTrade: true },
  { id: 'the-logistic-news', publisher: 'The Logistic News', url: 'https://thelogisticnews.com/api/feed.xml', domain: 'thelogisticnews.com', cargoTrade: true },
  { id: 'portcalls', publisher: 'PortCalls Asia', url: 'https://portcalls.com/feed/', domain: 'portcalls.com', cargoTrade: true },
  { id: 'portcalls-aviation', publisher: 'PortCalls Asia · Aviation', url: 'https://portcalls.com/category/aviation/feed/', domain: 'portcalls.com', industry: 'Aviation & Aerospace', cargoTrade: true },
  { id: 'dcd', publisher: 'Data Center Dynamics', url: 'https://www.datacenterdynamics.com/en/rss/', domain: 'datacenterdynamics.com', industry: 'DCL' },
  { id: 'context-health', publisher: 'Context.ph · Health', url: 'https://context.ph/?s=healthcare&feed=rss2', domain: 'context.ph', industry: 'Healthcare' },
  { id: 'context-energy', publisher: 'Context.ph · Energy', url: 'https://context.ph/category/energy/feed/', domain: 'context.ph', industry: 'New Energy' },
  { id: 'peza', publisher: 'PEZA', url: 'https://www.peza.gov.ph/press-releases', domain: 'peza.gov.ph', format: 'peza' },
  { id: 'boc', publisher: 'Bureau of Customs', url: 'https://customs.gov.ph/feed/', domain: 'customs.gov.ph' },
  { id: 'philstar', publisher: 'Philstar.com', url: 'https://www.philstar.com/rss/business', domain: 'philstar.com' },
  { id: 'power-ph', publisher: 'Power Philippines', url: 'https://powerphilippines.com/feed/', domain: 'powerphilippines.com', industry: 'New Energy' },
  { id: 'aboitiz-estates', publisher: 'Aboitiz Economic Estates', url: 'https://www.aboitizeconomicestates.com/feed/', domain: 'aboitizeconomicestates.com', desk: 'investment' },
  { id: 'mgen', publisher: 'Meralco PowerGen', url: 'https://meralcopowergen.com.ph/feed/', domain: 'meralcopowergen.com.ph', industry: 'New Energy' },
  { id: 'pv-magazine', publisher: 'pv magazine', url: 'https://www.pv-magazine.com/feed/', domain: 'pv-magazine.com', industry: 'New Energy' },
  { id: 'energy-storage-news', publisher: 'Energy-Storage.News', url: 'https://www.energy-storage.news/feed/', domain: 'energy-storage.news', industry: 'New Energy' },
  { id: 'wmedia', publisher: 'W.Media', url: 'https://w.media/feed/', domain: 'w.media', industry: 'DCL' },
  { id: 'air-cargo-news', publisher: 'Air Cargo News', url: 'https://www.aircargonews.net/feed/', domain: 'aircargonews.net', cargoTrade: true },
  { id: 'stat-times', publisher: 'The STAT Trade Times', url: 'https://www.stattimes.com/rss', domain: 'stattimes.com', cargoTrade: true },
  { id: 'air-cargo-week', publisher: 'Air Cargo Week', url: 'https://aircargoweek.com/feed/', domain: 'aircargoweek.com', cargoTrade: true },
  { id: 'bcda', publisher: 'BCDA', url: 'https://bcda.gov.ph/rss.xml', domain: 'bcda.gov.ph', format: 'bcda' },
  { id: 'clark-airport', publisher: 'Clark International Airport', url: 'https://clarkinternationalairport.com/feed/', domain: 'clarkinternationalairport.com', industry: 'Aviation & Aerospace' },
  { id: 'portcalls-customs', publisher: 'PortCalls Asia · Customs & Trade', url: 'https://portcalls.com/category/customs-trade/feed/', domain: 'portcalls.com', desk: 'customs' },
  { id: 'businessworld-corporate', publisher: 'BusinessWorld · Corporate', url: 'https://bworldonline.com/category/corporate/feed/', domain: 'bworldonline.com', desk: 'investment' },
];

export const watchlistSources = [
  { id: 'nvidia-blog', publisher: 'NVIDIA Blog', url: 'https://blogs.nvidia.com/feed/', domain: 'nvidia.com', aiPublisher: true },
  { id: 'google-ai', publisher: 'Google AI', url: 'https://blog.google/innovation-and-ai/technology/ai/rss/', domain: 'blog.google', globalAi: true },
  { id: 'openai-news', publisher: 'OpenAI', url: 'https://openai.com/news/rss.xml', domain: 'openai.com', globalAi: true },
  { id: 'aws-news', publisher: 'AWS News Blog', url: 'https://aws.amazon.com/blogs/aws/feed/', domain: 'amazon.com', globalAi: true },
  { id: 'techcrunch-ai', publisher: 'TechCrunch · AI', url: 'https://techcrunch.com/category/artificial-intelligence/feed/', domain: 'techcrunch.com' },
  { id: 'dof-news', publisher: 'Philippine Department of Finance', url: 'https://www.dof.gov.ph/feed/', domain: 'dof.gov.ph' },
].map(source => ({ ...source, watchlistOnly: true }));

export const legacyDeskMask = 63;
export const deskMasks = Object.freeze({
  investment: 1, 'ph-logistics': 2, carriers: 4, 'pax-silica': 8, peza: 16, customs: 32,
  ...watchlistMasks,
});

const sectors = [
  ['DCL', /\b(?:data cent(?:er|re)s?|hyperscal\w*|colocation|server racks?|liquid.cooling)\b/i,
    'Qualify urgent inbound tooling or replacement components and outbound samples if the project involves local production.'],
  ['Aviation & Aerospace', /\b(?:aerospace|aircraft|avionics|hangar|maintenance[, ]+repair[, ]+(?:and )?overhaul|mro|airfield|airport (?:project|upgrade|expansion|modernization|contract)|runway (?:upgrade|extension))\b/i,
    'Ask the operator about time-critical tooling, aircraft spares and cross-border repair returns.'],
  ['Healthcare', /\b(?:hospital|healthcare|medical network|medical (?:devic\w*|equipment|cent(?:er|re))|multi.specialty cent(?:er|re)|laboratory equipment|clinical laborator\w*|pharma\w*|diagnostics?|biotech\w*|dialysis)\b/i,
    'Check whether equipment suppliers need urgent inbound service parts, calibration tools or recurring supplies.'],
  ['New Energy', /\b(?:renewable energy|solar|offshore wind|wind farm|wind power|battery storage|energy storage|pumped.storage|bess|ev assembly|electric vehicle)\b/i,
    'Ask project suppliers about urgent controller, testing and commissioning shipments.'],
  ['Logistics', /\b(?:logistics|couriers?|freight forward\w*|parcel delivery|last.mile|express delivery|warehous\w*|fulfill?ment cent(?:er|re)|air cargo|cargo hub|cold chain|distribution cent(?:er|re))\b/i,
    'Qualify cross-border replenishment, urgent spares and returns with the operator or its customers.'],
];

export const industryNames = sectors.map(([name]) => name);

const milestones = [
  ['Groundbreaking', /\b(?:groundbreak\w*|breaks? ground|broke ground)\b/i],
  ['Procurement', /\b(?:tender|procurement|supplier award|contract award|notice of award|(?:bags?|awards?|wins?)\b.{0,65}\b(?:airport|runway|airfield) contract)\b/i],
  ['Expansion', /\b(?:expan\w*|upgrade[sd]?|modernization|add(?:s|ing)? capacity|new production line)\b/i],
  ['Fit-out and commissioning', /\b(?:fit[ -]?outs?|commissions?|commissioning|energiz\w*)\b/i],
  ['Facility opening', /\b(?:open(?:s|ed|ing)|inaugurat\w*|commercial operations?|start\w* operations)\b/i],
  ['Acquisition', /\b(?:acqui\w*|buyout)\b/i],
  ['Investment announcement', /\b(?:invest\w*|launch\w*|lease|build\w*|construct\w*|new plant|new facility|new hub|partnership)\b/i],
];

const places = [
  'Clark', 'Pampanga', 'Subic', 'Bataan', 'Batangas', 'Laguna', 'Cavite', 'Bulacan', 'Tarlac',
  'Metro Manila', 'Manila', 'Pasay', 'Makati', 'Taguig', 'Quezon City', 'Cebu', 'Davao', 'Iloilo',
  'Negros Occidental', 'Misamis Oriental', 'Misamis Occidental', 'Cagayan de Oro', 'Pangasinan',
  'Rizal', 'Leyte', 'Bohol', 'Palawan', 'Zambales', 'Nueva Ecija', 'Albay', 'General Santos',
  'Calabarzon', 'Luzon', 'Mindanao', 'Visayas',
];
places.push('Zamboanga', 'Valenzuela', 'Calamba', 'Carmona', 'Calapan', 'Dumaguete', 'Tacloban', 'Tagbilaran', 'Cagayan', 'Sagay', 'Sta. Rosa');
places.push('Biñan', 'Malvar', 'Oroquieta', 'Palauig');
const specificPlace = new RegExp(`\\b(${places.map(place => place.replace('.', '\\.')).join('|')})\\b`, 'i');
const local = /\b(?:Philippine\w*|Pinoy|PH|NAIA|Mactan)\b/i;
const foreignHeadline = /\b(?:in|across) (?:the )?(?:Vietnam|Indonesia|India|Thailand|Malaysia|China|Singapore|Japan|USA|United States|South Korea|Europe|Australia)\b/i;

const logisticsSector = sectors.find(([label]) => label === 'Logistics');
const carrierName = /\b(?:DHL|FedEx|Federal Express|United Parcel Service)\b/i;
const upsName = /(?<![\w-])UPS\b/;
const backupPower = /\b(?:uninterruptible|power supply|battery backup|power backup|emergency power)\b/i;
const endingInUps = /\b(?:start|scale|roll|pick|follow|set)[ -]UPS\b/i;
const carrierContext = /\b(?:cargo|courier|parcel|freight|logistics|express|deliver\w*|ship\w*|freighter|network|distribution|aviation|hub|acquisition|earnings|strike)\b/i;
const localOperator = /\b(?:LBC Express|AP Cargo|2GO|JRS Express|Ninja Van Philippines|J&T Express Philippines|Flash Express Philippines|Lalamove Philippines|Air21)\b/i;
const industryEvent = /\b(?:airfreight|freighters?|cargo terminal|airport (?:upgrade|expansion|contract)|distribution network|ground handling|shipping lines?|port terminal|inter.island|freight services?|service disruption|service advisory)\b/i;
const investmentEvent = /\b(?:invest\w*|factory|manufactur\w*|groundbreak\w*|breaks? ground|new plant|production line|industrial park|economic zones?|ecozones?|capacity expansion|green lane|capital expenditure)\b/i;
const paxSilica = /\bPax Silica\b/i;
const peza = /\b(?:PEZA|Philippine Economic Zone Authority)\b/i;
const boc = /\b(?:Bureau of Customs|BOC|customs)\b/i;
const customsChange = /\b(?:customs (?:administrative|memorandum) (?:order|circular)|OCOM memo\w*|(?:CAO|CMO|CMC)\s*(?:no\.?\s*)?\d|regulat\w*|guidelines?|customs rules?|clearance|de minimis|valuation|tariff|accredit\w*|e.commerce (?:shipments?|importations?)|electronic filing)\b/i;
const logisticsInfrastructure = /\b(?:port|airport|terminal)\b/i;
const infrastructureChange = /\b(?:upgrade|expansion|concession|contract renewal|award)\b/i;
const nonRule = /\b(?:seizes?|seized|seizures?|confiscat\w*|arrests?|intercepts?|smuggl\w*)\b/i;
const operationChange = /\b(?:acqui\w*|surcharg\w*|cutoffs?|new routes?|new flights?|disrupt\w*|suspend\w*|rates?|strike\w*|earnings|partnership|deal\w*|appoint\w*)\b/i;

function classify(headline, summary, tags, source) {
  const context = headline + ' ' + summary;
  const place = specificPlace.exec(headline)?.[1] ?? specificPlace.exec(summary)?.[1];
  const hasPhilippineLink = local.test(context) || Boolean(place) || localOperator.test(context) ||
    peza.test(context) || source.id === 'boc' || source.id === 'peza' || source.format === 'bcda';
  const foreignOnly = foreignHeadline.test(headline) && !local.test(headline) && !specificPlace.test(headline)
    && !local.test(summary) && !specificPlace.test(summary);
  const isLocal = hasPhilippineLink && !foreignOnly;
  const headlineIndustry = sectors.find(([, pattern]) => pattern.test(headline));
  const industry = headlineIndustry ?? sectors.find(([, pattern]) => pattern.test(summary));
  const stage = milestones.find(([, pattern]) => pattern.test(headline))?.[0];

  const headlineHasCarrier = carrierName.test(headline) ||
    (upsName.test(headline) && !endingInUps.test(headline) && !backupPower.test(context) && (/^UPS\b/.test(headline) || carrierContext.test(context)));
  const taggedCarrier = tags.some(tag => /^(?:DHL(?: Express| Group)?|FedEx(?: Express)?|UPS|United Parcel Service)$/i.test(tag));
  const carrierInTradeCoverage = source.cargoTrade &&
    carrierName.test(summary) && carrierContext.test(headline);
  const carrierStory = headlineHasCarrier || taggedCarrier || carrierInTradeCoverage;
  const phLogistics = isLocal && (carrierStory || headlineIndustry === logisticsSector ||
    (industry === logisticsSector && Boolean(stage)) || localOperator.test(headline)
    || industryEvent.test(headline) || logisticsSector[1].test(headline)
    || (logisticsInfrastructure.test(headline) && infrastructureChange.test(headline)));
  const customsStory = isLocal && (source.id === 'boc' || source.desk === 'customs' || boc.test(context)) &&
    customsChange.test(headline) && !nonRule.test(headline);
  const paxStory = paxSilica.test(headline) || tags.some(tag => /^Pax Silica$/i.test(tag));
  const pezaStory = isLocal && (source.id === 'peza' || peza.test(headline) || tags.some(tag => /^PEZA$/i.test(tag)) ||
    (peza.test(summary) && (investmentEvent.test(headline) || /\b(?:locators?|ecozones?)\b/i.test(headline))));
  const investmentStory = isLocal && Boolean((stage && industry) || investmentEvent.test(headline) ||
    (phLogistics && logisticsInfrastructure.test(headline) && infrastructureChange.test(headline)) || paxStory || pezaStory);
  const legacyMask = (carrierStory ? deskMasks.carriers : 0)
    | (phLogistics ? deskMasks['ph-logistics'] : 0)
    | (investmentStory ? deskMasks.investment : 0) | (paxStory ? deskMasks['pax-silica'] : 0)
    | (pezaStory ? deskMasks.peza : 0) | (customsStory ? deskMasks.customs : 0);
  const sector = carrierStory ? 'Logistics' : industry?.[0] ?? (phLogistics ? 'Logistics' : 'Trade & Investment');
  const watchlists = watchlistCoverage(headline, summary, tags, source, isLocal);
  const eligibleLegacy = !source.watchlistOnly
    && (!source.industry || sector === source.industry)
    && (!source.desk || (legacyMask & deskMasks[source.desk]));
  const originalMask = eligibleLegacy ? legacyMask : 0;
  const deskMask = originalMask | watchlists.deskMask;
  if (!deskMask) return null;

  if (!originalMask) {
    return {
      ...watchlists,
      place: isLocal ? place ?? 'Philippines' : watchlists.place,
      stage: stage ?? (operationChange.test(headline) ? 'Business update' : 'Industry news'),
    };
  }

  let analysis = industry?.[2] ?? 'Identify the project owner, procurement schedule and likely cross-border shipments.';
  if (customsStory) analysis = 'Review the official issuance for scope and effective date. Confirm any filing or clearance impact with the local customs team.';
  else if (paxStory) analysis = 'Track confirmed sites, named investors and procurement milestones before qualifying equipment or component lanes.';
  else if (carrierStory) analysis = 'Compare the reported network, pricing or service change against relevant Express lanes and customer commitments.';
  else if (pezaStory) analysis = 'Identify named locators and operating dates, then qualify import tooling, export samples and urgent spares.';
  else if (phLogistics && (!industry || industry === logisticsSector)) analysis = logisticsSector[2];

  return {
    place: isLocal ? place ?? 'Philippines' : 'International',
    stage: customsStory ? 'Customs update' : stage ?? (operationChange.test(headline) ? 'Business update' : 'Industry news'),
    sector,
    analysis, deskMask,
  };
}

function decode(value) {
  const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
  return value.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi, (entity, token) => {
      const key = token.toLowerCase();
      if (!key.startsWith('#')) return entities[key] ?? entity;
      const codePoint = key.startsWith('#x') ? parseInt(key.slice(2), 16) : Number(key.slice(1));
      return codePoint <= 0x10ffff ? String.fromCodePoint(codePoint) : entity;
    });
}

function clean(value) {
  return decode(value).replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

const titleTag = /<title\b[^>]*>([\s\S]*?)<\/title>/i;
const linkTag = /<link\b[^>]*>([^<]*(?:<!\[CDATA\[[\s\S]*?\]\]>[^<]*)*)<\/link>/i;
const dateTag = /<(pubDate|published|dc:date)\b[^>]*>([^<]+)<\/\1>/i;
const summaryTag = /<(description|summary)\b[^>]*>([\s\S]*?)<\/\1>/i;
const atomLinkTag = /<link\b(?=[^>]*\bhref\s*=)[^>]*>/gi;
const atomHref = /\bhref\s*=\s*["']([^"']+)["']/i;
const otherAtomRelations = /\brel\s*=\s*["'](?!alternate["'])[^"']+["']/i;

function canonicalLink(raw, source) {
  if (!raw) return null;
  try {
    const url = new URL(decode(raw).trim(), source.url);
    const host = url.hostname.toLowerCase();
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password ||
        (host !== source.domain && !host.endsWith('.' + source.domain))) return null;
    url.protocol = 'https:';
    url.hash = '';
    for (const key of [...url.searchParams.keys()]) {
      if (/^(utm_|fbclid$|gclid$)/i.test(key)) url.searchParams.delete(key);
    }
    url.searchParams.sort();
    return url.href;
  } catch {
    return null;
  }
}

export function headlineKey(text) {
  return text.normalize('NFKD').toLowerCase()
    .replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

// The BCDA feed wraps its date in Drupal debug comments and publishes local Philippine time.
function bcdaPublishedAt(item) {
  const raw = item.match(/<pubDate\b[^>]*>([\s\S]*?)<\/pubDate>/i)?.[1] ?? '';
  const date = clean(raw).match(/\b(\d{1,2})\/(\d{1,2})\/(\d{4})\s*-\s*(\d{1,2}):(\d{2})\s*([ap]m)\b/i);
  if (!date) return NaN;
  const [, month, day, year, hour, minute, period] = date;
  return Date.UTC(Number(year), Number(month) - 1, Number(day),
    Number(hour) % 12 + (period.toLowerCase() === 'pm' ? 12 : 0) - 8, Number(minute));
}

export function extractStories(xml, source, now) {
  if (!/<(?:rss|feed|rdf:RDF)(?:\s|>)/i.test(xml.slice(0, 12000))) {
    throw new Error('Source did not return RSS or Atom');
  }
  const candidates = [];
  const watchlistCandidates = [];
  let scanned = 0;
  for (const match of xml.matchAll(/<(item|entry)(?:\s[^>]*)?>([\s\S]*?)<\/\1\s*>/gi)) {
    if (++scanned > 35) break;
    const item = match[2];
    const title = item.match(titleTag)?.[1] ?? '';
    const headline = clean(title).slice(0, 250);
    const publishedAt = source.format === 'bcda'
      ? bcdaPublishedAt(item)
      : Date.parse(item.match(dateTag)?.[2] ?? '');
    if (!headline || !Number.isFinite(publishedAt) || publishedAt > now ||
        publishedAt < now - RETENTION_DAYS * DAY) continue;

    const summary = clean((item.match(summaryTag)?.[2] ?? '').slice(0, 850));
    const tags = [...item.matchAll(/<category\b[^>]*>([\s\S]*?)<\/category>/gi)]
      .slice(0, 20).map(match => clean(match[1]));
    const coverage = classify(headline, summary, tags, source);
    if (!coverage) continue;

    const atomLink = [...item.matchAll(atomLinkTag)].find(([tag]) => !otherAtomRelations.test(tag));
    const link = source.format === 'bcda'
      ? title.match(/<a\b[^>]*\bhref\s*=\s*["'](\/news\/[^"']+)["']/i)?.[1]
      : item.match(linkTag)?.[1] ?? atomLink?.[0].match(atomHref)?.[1];
    const url = canonicalLink(link, source);
    if (!url) continue;
    const key = headlineKey(headline);
    if (!key) continue;
    const legacyStory = Boolean(coverage.deskMask & legacyDeskMask);
    const destination = legacyStory && candidates.length < 12 ? candidates : watchlistCandidates;
    if (destination.length >= 12 || (destination === watchlistCandidates && !(coverage.deskMask & ~legacyDeskMask))) continue;
    if (destination === watchlistCandidates) coverage.deskMask &= ~legacyDeskMask;
    destination.push({ url, key, headline, publisher: source.publisher, publishedAt, ...coverage });
  }
  return [...candidates, ...watchlistCandidates];
}

export function extractPezaStories(html, source, now) {
  const readMore = /<a\b[^>]*\bhref\s*=\s*["']([^"']*\/press-releases\/[^"'?#]+)["'][^>]*>\s*(?:<[^>]+>\s*)*read more\b[\s\S]*?<\/a>/gi;
  const datePattern = /\b(?:January|February|March|April|May|June|July|August|September|October|November|December) \d{1,2}, \d{4}\b/g;
  const candidates = [];
  let start = 0;
  let found = false;
  for (const link of html.matchAll(readMore)) {
    found = true;
    const card = html.slice(Math.max(start, link.index - 4500), link.index)
      .replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]*>/g, '\n');
    start = link.index + link[0].length;
    const date = [...card.matchAll(datePattern)].at(-1);
    if (!date) continue;
    const publishedAt = Date.parse(date[0] + ' 00:00:00 GMT+0800');
    const headline = clean(card.slice(0, date.index).trimEnd().split('\n').at(-1) ?? '').slice(0, 250);
    if (!headline || !Number.isFinite(publishedAt) || publishedAt > now ||
        publishedAt < now - RETENTION_DAYS * DAY) continue;
    const url = canonicalLink(link[1], source);
    const key = headlineKey(headline);
    const coverage = classify(headline, '', [], source);
    if (url && key && coverage) {
      candidates.push({ url, key, headline, publisher: source.publisher, publishedAt, ...coverage });
      if (candidates.length >= 12) break;
    }
  }
  if (!found) throw new Error('PEZA release listing did not contain recognizable article links');
  return candidates;
}

export async function readFeed(response) {
  if (!response.ok || !response.body) throw new Error(`Feed HTTP ${response.status}`);
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  const parts = [];
  let remaining = 384 * 1024;
  try {
    while (remaining > 0) {
      const { value, done } = await reader.read();
      if (done) break;
      parts.push(decoder.decode(value.subarray(0, remaining), { stream: true }));
      remaining -= value.length;
    }
    parts.push(decoder.decode());
  } finally {
    if (remaining <= 0) await reader.cancel();
    reader.releaseLock();
  }

  const xml = parts.join('');
  return xml;
}
