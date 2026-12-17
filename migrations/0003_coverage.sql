ALTER TABLE stories ADD COLUMN desk_mask INTEGER NOT NULL DEFAULT 1;

UPDATE stories
SET desk_mask = desk_mask | 2
WHERE sector = 'Logistics' AND place != 'International';

UPDATE stories
SET desk_mask = desk_mask | 4
WHERE sector = 'Logistics'
  AND (upper(headline) LIKE 'DHL %' OR upper(headline) LIKE 'FEDEX %' OR upper(headline) LIKE 'UPS %');

INSERT INTO stories (url, headline_key, headline, publisher, sector, place, stage, analysis, published_at, desk_mask)
VALUES
('https://theloadstar.com/us-cargo-giants-eye-vietnams-booming-ai-exports-as-local-airlines-play-catch-up/', 'fedex eyes vietnam s growing ai export market', 'FedEx eyes Vietnam’s growing AI export market', 'The Loadstar', 'Logistics', 'Vietnam', 'Carrier partnership', 'Track how the FedEx–Vietnam Airlines agreement could change options for time-sensitive technology exports.', 1797350400000, 4),
('https://group.dhl.com/en/media-relations/press-releases/2026/dhl-strengthens-china-india-europe-connectivity-with-new-dedicated-freighter-service.html', 'dhl global forwarding adds a hong kong navi mumbai liege freighter', 'DHL Global Forwarding adds a Hong Kong–Navi Mumbai–Liège freighter', 'DHL Group', 'Logistics', 'Hong Kong · India · Belgium', 'Freighter service', 'Compare the new air freight routing and frequency against customer requirements on China–India–Europe lanes.', 1794758400000, 4),
('https://investors.ups.com/news-events/press-releases/detail/2175/ups-announces-agreement-to-acquire-smartways-logistics', 'ups agrees to acquire smartways logistics', 'UPS agrees to acquire Smartways Logistics', 'UPS', 'Logistics', 'Asia Pacific', 'Acquisition announced', 'Track the planned expansion of time-critical healthcare logistics and any coverage changes after the deal closes.', 1794844800000, 4),
('https://portcalls.com/fedex-expands-asia-pacific-us-capacity-with-new-flights-via-clark/', 'fedex adds asia pacific us air cargo capacity through clark', 'FedEx adds Asia Pacific–US air cargo capacity through Clark', 'PortCalls Asia', 'Logistics', 'Clark, Pampanga', 'Network capacity', 'Check which Clark-to-US connections change competitive pickup cutoffs or transit options for technology exporters.', 1795104000000, 6),
('https://portcalls.com/artico-cold-chain-lands-kuya-j-popeyes-lemon-square-deals/', 'artico cold chain wins deals with kuya j popeyes and lemon square', 'Artico Cold Chain wins deals with Kuya J, Popeyes and Lemon Square', 'PortCalls Asia', 'Logistics', 'Philippines', 'Customer wins', 'Qualify any cross-border replenishment needs with the brands or their distributors.', 1795708800000, 2),
('https://www.abs-cbn.com/news/business/2026/11/11/no-ph-us-signing-of-agreement-on-pax-silica-during-asean-summit-dti-official-1715', 'dti official says pax silica hub agreement is off the asean summit signing schedule', 'DTI official says Pax Silica hub agreement is off the ASEAN Summit signing schedule', 'ABS-CBN News', 'Trade & Investment', 'Luzon', 'Project discussions', 'Track the next formal agreement and named investors before assigning an Express opportunity.', 1794326400000, 9),
('https://www.peza.gov.ph/press-releases/peza-surpasses-2026-investment-target-%E2%82%B13096-billion-approvals', 'peza reports 309 6 billion in investment approvals through october', 'PEZA reports ₱309.6 billion in investment approvals through October', 'PEZA', 'Trade & Investment', 'Philippines', 'Investment approvals', 'Identify newly approved export-oriented locators and qualify tool, sample and spare-parts flows as their plants ramp up.', 1792598400000, 17),
('https://www.philstar.com/nation/2026/11/27/2572864/boc-chief-streamlines-import-clearance-requirement', 'boc streamlines prior ias clearance requirements under memo 124 2026', 'BOC streamlines prior IAS clearance requirements under Memo 124-2026', 'Philstar.com', 'Trade & Investment', 'Philippines', 'Customs memorandum', 'Confirm the scope of the risk-based referral process against the official memorandum before updating customer clearance guidance.', 1795708800000, 32)
ON CONFLICT DO UPDATE SET desk_mask = stories.desk_mask | excluded.desk_mask;
