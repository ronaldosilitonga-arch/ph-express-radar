-- Recent sourced watchlist stories. Existing coverage flags and story fields are preserved.
INSERT INTO stories (url, headline_key, headline, publisher, sector, place, stage, analysis, published_at, desk_mask)
VALUES
('https://openai.com/index/introducing-gpt-6-3-astra/', 'openai introduces gpt 6 3 astra', 'OpenAI introduces GPT-6.3 Astra', 'OpenAI', 'Technology', 'International', 'Model release', 'Track changes in enterprise deployment and compute demand as the model rolls out.', 1796947200000, 64),
('https://www.anthropic.com/conjectures', 'anthropic introduces claude conjectures', 'Anthropic introduces Claude Conjectures', 'Anthropic', 'Technology', 'International', 'Research announcement', 'Track practical applications and infrastructure needs as Anthropic reports results.', 1797465600000, 64),
('https://www.datacenterdynamics.com/en/news/digital-realty-starts-work-on-27mw-data-center-in-jakarta-indonesia/', 'digital realty starts work on a 27 mw data center expansion in jakarta', 'Digital Realty starts work on a 27 MW data center expansion in Jakarta', 'Data Center Dynamics', 'DCL', 'Jakarta, Indonesia', 'Construction', 'Track equipment awards and deliveries for the East Jakarta expansion, which is planned for completion in 2028.', 1796947200000, 256),
('https://themalaysianreserve.com/2026/12/02/crescendo-extends-deadline-for-rm346m-johor-data-centre-land-sale-amid-pending-power-regulatory-approvals/', 'crescendo extends deadline for digital edge land sale in johor', 'Crescendo extends deadline for Digital Edge land sale in Johor', 'The Malaysian Reserve', 'DCL', 'Johor, Malaysia', 'Land sale pending', 'Watch electricity and development approvals before assuming a procurement date.', 1796169600000, 256),
('https://aircargoweek.com/german-pilots-union-calls-warning-strike-on-dhl-subsidiary-eat/', 'pilot union calls warning strike at dhl subsidiary eat leipzig', 'Pilot union calls warning strike at DHL subsidiary EAT Leipzig', 'Air Cargo Week', 'Logistics', 'Germany', 'Service disruption', 'Check network advisories for affected DHL feeder or linehaul connections.', 1797465600000, 512)
ON CONFLICT DO UPDATE SET desk_mask = stories.desk_mask | excluded.desk_mask;

UPDATE stories SET desk_mask = desk_mask | 128
WHERE url = 'https://www.adb.org/news/adb-invests-27-million-enhance-digital-infrastructure-supply-chain-resilience-southeast-asia';

UPDATE stories SET desk_mask = desk_mask | 256
WHERE url IN (
  'https://businessmirror.com.ph/2026/12/14/vitro-may-expand-capacity-of-10th-data-center-exec/',
  'https://www.globe.com.ph/sites/default/files/reports/secpse/2026/B.%20Quarterly%20Reports/IV.%20Quarterly%20Results%20Press%20Release/GLO-3Q26-Press-Release.pdf'
);
