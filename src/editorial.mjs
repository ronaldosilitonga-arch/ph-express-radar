// Match actor, subject and action together. The query also separates events after a four-day gap.
export const eventFamily = `CASE
  WHEN headline_key LIKE '%dhl supply chain%'
    AND (headline_key LIKE '%asia pacific%' OR headline_key LIKE '%apac%')
    AND (headline_key LIKE '%leader%' OR headline_key LIKE '%appoint%') THEN 'dhl-apac-leadership'
  WHEN (headline_key LIKE '%ups%' OR headline_key LIKE '%united parcel service%')
    AND headline_key LIKE '%boeing%' AND headline_key LIKE '%freighter%'
    AND headline_key LIKE '% 20 %' AND (headline_key LIKE '%order%' OR headline_key LIKE '%buy%') THEN 'ups-boeing-order'
  WHEN headline_key LIKE '%2go express%' AND headline_key LIKE '%caap%'
    AND headline_key LIKE '%dangerous goods%'
    AND (headline_key LIKE '%approv%' OR headline_key LIKE '%nod%' OR headline_key LIKE '%clear%') THEN '2go-caap-approval'
  WHEN headline_key LIKE '%cerberus%' AND headline_key LIKE '%subic%' AND headline_key LIKE '%airport%'
    AND (headline_key LIKE '%contract%' OR headline_key LIKE '%wins%' OR headline_key LIKE '%award%')
    THEN 'cerberus-subic-award'
  ELSE 'article-' || id END`;

const boilerplate = new Set([
  'Qualify urgent inbound tooling or replacement components and outbound samples if the project involves local production.',
  'Ask the operator about time-critical tooling, aircraft spares and cross-border repair returns.',
  'Check whether equipment suppliers need urgent inbound service parts, calibration tools or recurring supplies.',
  'Ask project suppliers about urgent controller, testing and commissioning shipments.',
  'Qualify cross-border replenishment, urgent spares and returns with the operator or its customers.',
  'Identify the project owner, procurement schedule and likely cross-border shipments.',
  'Review the official issuance for scope and effective date. Confirm any filing or clearance impact with the local customs team.',
  'Track confirmed sites, named investors and procurement milestones before qualifying equipment or component lanes.',
  'Compare the reported network, pricing or service change against relevant Express lanes and customer commitments.',
  'Identify named locators and operating dates, then qualify import tooling, export samples and urgent spares.',
  'Check project stage, power availability and procurement timing. Qualify equipment shipments and critical spares.',
  'Check published route, timing or service details for any impact on relevant Express lanes.',
  'Check the local site, production timeline and demand for tooling, samples or urgent parts.',
  'Check whether the announcement changes infrastructure capacity, procurement or supplier demand.',
]);

export function usefulAngle(analysis) {
  const text = analysis?.trim();
  return text && !boilerplate.has(text) ? text : '';
}
