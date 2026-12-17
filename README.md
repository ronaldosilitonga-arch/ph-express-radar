# PH Express Radar

A Cloudflare Worker, a D1 database, and the newsroom interface. Browse Global Carriers, PH Logistics, PH Investment, Pax Silica, PEZA, and BOC Regulations. The industry filter covers Logistics, DCL, Healthcare, New Energy, and Aviation & Aerospace. Each entry has a headline, source and link, publication date, industry and location tags, and a short Express opportunity to qualify. The importer reads a small portion of each feed to find relevant headlines and stores no source article body or publisher summary.

## Deploy to Cloudflare Workers Free

Run these commands in the extracted project folder using a computer with Node.js and npm.

```sh
npx wrangler login
npx wrangler d1 create ph-express-radar
```

Copy the generated D1 database ID into `database_id` in `wrangler.toml`, replacing the all-zero placeholder. If the database already exists, use its ID.

```sh
npx wrangler d1 migrations apply DB --remote
npx wrangler deploy
```

Wrangler prints the site URL. Open it to see the sourced launch stories, while they are within the retention window. The header shows when the first scheduled source check succeeds. Open that status to see every source's last result.

The frontend needs the same-origin `/api/stories` endpoint. Serve it through the Worker. A deployment that serves only the HTML cannot query D1.

## Preview and test locally

```sh
npx wrangler d1 migrations apply DB --local
npx wrangler dev --test-scheduled
```

Use the local URL printed by Wrangler. The paths below assume port 8787.

```sh
curl -fsS 'http://localhost:8787/api/stories?sector=DCL&days=90'
curl -fsS 'http://localhost:8787/cdn-cgi/local/scheduled?format=json&cron=12%2C27%2C42%2C57%20%2A%20%2A%20%2A%20%2A'
```

The scheduled test checks the source assigned to the current 15-minute slot. Choose different timestamps in Cloudflare Local Explorer or watch all source statuses over one rotation after deployment. Repeat the remote migration command when upgrading an existing deployment.

## Upgrade an existing deployment

For an existing browser-managed D1 database, open **D1 → ph-express-radar → Console** and execute only the contents of `migrations/0004_sector_backfill.sql`. The SQL can be rerun without creating duplicate rows. Deploy the updated Worker from GitHub to enable the source and classifier changes.

For a deployment that already tracks migrations through Wrangler, run `npx wrangler d1 migrations apply DB --remote` and deploy the updated Worker.

## Update and retention behavior

- The Worker checks one source every 15 minutes at minutes 12, 27, 42 and 57. The 26-source rotation checks each source about every six and a half hours.
- The expanded rotation adds Power Philippines, Aboitiz Economic Estates, Meralco PowerGen, pv magazine, Energy-Storage.News, W.Media, Air Cargo News, The STAT Trade Times, Air Cargo Week, BCDA, Clark International Airport, PortCalls Customs & Trade and BusinessWorld Corporate.
- BCDA’s feed contains Drupal debug markup in its dates and links. The importer reads its dated entries and uses the article paths from its title links. General lending commentary qualifies for PH Logistics only when the headline or a concrete operational milestone supports that classification.
- Keep the official [PhilGEPS award notices](https://notices.philgeps.gov.ph/), [PSE EDGE disclosures](https://edge.pse.com.ph/), [PPP Center advisories](https://ppp.gov.ph/project-management-and-development/project-advisories/) and [Tariff Commission rulings](https://tariffcommission.gov.ph/tcc-rulings-issued/) on the review list. Each needs a separate tested integration for automatic ingestion.
- It classifies possible opportunities from the feed headline and a short excerpt in memory, or the headline and date on PEZA's release listing. It uses short industry-specific analysis written as a question to qualify or a shipment type to investigate. The five industry rules and the feed list are in `src/feeds.mjs`. Automatic coverage depends on the publishers and agency sites in the rotation. Check the official issuances index for the full set of BOC orders and circulars.
- The Worker removes URL tracking tags and suppresses repeated URLs and matching normalized headlines. A story can appear in several sections when it covers both a carrier and a Philippine logistics development. Different headlines about the same project may appear separately.
- A source failure retains the previous headlines and records the failed check. The newsroom shows successful check times in Philippine time.
- API results exclude stories older than 90 days from publication. The Worker deletes them from the active database each day at 3 a.m. Philippine time. The reader can select shorter lookback periods.
- The reader requests 24 headlines at a time. Imports are bounded to 384 KiB of feed data, 35 items scanned and at most 12 matching headlines per run. The app uses no paid search or AI API. Check runtime in the Cloudflare dashboard after the first complete source rotation.

## Cloudflare references

- [D1 Wrangler commands](https://developers.cloudflare.com/workers/wrangler/commands/d1/)
- [Scheduled Worker and local Cron testing](https://developers.cloudflare.com/workers/examples/cron-trigger/)
- [Workers Free limits](https://developers.cloudflare.com/workers/platform/limits/)
