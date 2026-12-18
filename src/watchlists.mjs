export const watchlistMasks = Object.freeze({
  'global-ai': 64,
  'ph-tech': 128,
  'sea-data-centers': 256,
  'dhl-express': 512,
});

const globalCompanies = /\b(?:NVIDIA|Google|Alphabet Inc|DeepMind|Open[ .-]?AI|ChatGPT|Anthropic|Claude|Amazon Web Services|AWS|Amazon)\b/i;
const aiContext = /\b(?:AI|artificial intelligence|machine learning|cloud|data[ -]?cent(?:er|re)s?|GPUs?|AI chips?|AI accelerators?|semiconductors?|Gemini|ChatGPT|Claude|foundation models?|language models?|AI agents?|agentic|Bedrock|Trainium|Inferentia)\b/i;

export const phManufacturers = new Map([
  ['Texas Instruments', /\b(?:Texas Instruments|TI (?:Baguio|Clark|Philippines))\b/i],
  ['Samsung', /\bSEMPHIL\b|\bSamsung(?:[- ]Electro[- ]Mechanics| Electronics| SDS| SDI| Display)?\b/i],
  ['Teradyne', /\bTeradyne\b/i],
  ['Analog Devices', /\b(?:Analog Devices|ADI (?:Cavite|Gen(?:eral)?\.? Trias|Philippines))\b/i],
  ['Ampleon', /\bAmpleon\b/i],
  ['Microchip Technology', /\b(?:Microchip Technology|Microchip (?:Calamba|Cabuyao|Philippines)|MTI Advanced Test Development)\b/i],
  ['TE Connectivity', /\b(?:TE Connectivity|TECMPI)\b/i],
  ['Amkor Technology', /\bAmkor\b/i],
  ['onsemi', /\b(?:onsemi|ON Semiconductor)\b/i],
  ['Nexperia', /\bNexperia\b/i],
  ['STMicroelectronics', /\bST[ -]?Microelectronics\b/i],
  ['Allegro MicroSystems', /\b(?:Allegro MicroSystems|Allegro MicroSystems Philippines)\b/i],
  ['SFA Semicon', /\b(?:SFA Semicon|Phoenix Semiconductor Philippines)\b/i],
  ['Tong Hsing', /\bTong Hsing\b/i],
  ['MinebeaMitsumi', /\b(?:Minebea[ -]?Mitsumi|Mitsumi (?:Cebu|Philippines|Bataan))\b/i],
  ['Murata', /\bMurata\b/i],
  ['Toshiba', /\bToshiba\b/i],
  ['Epson', /\bEpson\b/i],
  ['Canon', /\b(?:Canon Philippines|Canon Business Machines|Canon Inc\.?|Canon)\b/i],
  ['Sumitomo Electric', /\b(?:Sumitomo Electric|Sumitomo Wiring Systems)\b/i],
  ['Integrated Micro-Electronics', /\b(?:Integrated Micro[ -]?Electronics|IMI Philippines)\b/i],
  ['Ionics EMS', /\b(?:Ionics EMS|Ionics Inc\.?|Ionics)\b/i],
  ['ATEC', /\b(?:Automated Technology(?: \(Phil\.?\))?|ATEC Philippines)\b/i],
  ['Engtek', /\b(?:Engtek|Eng Teknologi)\b/i],
]);

const industrialContext = /\b(?:manufactur\w*|factor(?:y|ies)|plant|assembly|testing|packaging|production|tooling|supply chain|procurement|investment|invests?|expan\w*|groundbreak\w*|opens?|opening|launch\w*|operations?|capex|partnership|contract|funding|hiring|jobs|layoffs?|acqui\w*|restructur\w*)\b/i;
const ecosystem = /\b(?:semiconductors?|microelectronics|chip (?:assembly|testing|packaging|design)|electronics (?:manufacturing|assembly)|advanced packaging|wafer (?:test\w*|fabrication|fab)|liquid cooling|direct.to.chip cooling|immersion cooling|coolant distribution units?|thermal management|server racks?|fiber optic transceivers?|uninterruptible power suppl\w*|AI infrastructure)\b/i;
const facility = /\b(?:data[ -]?cent(?:er|re)s?|AI factor(?:y|ies)|hyperscale (?:campus|facilit\w*)|colocation (?:campus|facilit\w*)|cloud (?:region|availability zone)s?)\b/i;
const project = /\b(?:invest\w*|build\w*|built|construct\w*|groundbreak\w*|breaks? ground|opens?|opened|opening|inaugurat\w*|launch\w*|expan\w*|capacity|develop\w*|commission\w*|fit[ -]?outs?|energiz\w*|financ\w*|funding|acqui\w*|partnership|tenders?|awards?|approv\w*|land bank|secures? (?:land|power|site|site rights)|\d+\s*(?:MW|GW))\b/i;

const seaLocations = [
  ['Malaysia', /\b(?:Malaysia|Malaysian|Johor(?: Bahru)?|Iskandar Puteri|Kuala Lumpur|Cyberjaya|Selangor|Penang|Sarawak|Kulai|Sedenak|Nusajaya)\b/i],
  ['Singapore', /\bSingapore(?:an)?\b/i],
  ['Indonesia', /\b(?:Indonesia(?:n)?|Jakarta|Batam|Bekasi|Cikarang|Surabaya|West Java|East Java|Nongsa)\b/i],
  ['Thailand', /\b(?:Thailand|Thai|Bangkok|Chonburi|Rayong|Chachoengsao)\b/i],
  ['Vietnam', /\b(?:Vietnam(?:ese)?|Viet Nam|Ho Chi Minh City|Hanoi|Da Nang|Binh Duong)\b/i],
  ['Cambodia', /\b(?:Cambodia(?:n)?|Phnom Penh)\b/i],
  ['Brunei', /\b(?:Brunei|Bandar Seri Begawan)\b/i],
  ['Laos', /\b(?:Laos|Lao PDR|Vientiane)\b/i],
  ['Myanmar', /\b(?:Myanmar|Burma|Yangon|Naypyidaw)\b/i],
  ['Timor-Leste', /\b(?:Timor[- ]Leste|East Timor|Dili)\b/i],
];
const seaRegion = /\b(?:Southeast Asia(?:n)?|South[- ]East Asia(?:n)?|ASEAN)\b/i;
const dhlExpress = /\b(?:DHL Express|DHL Aviation|European Air Transport Leipzig|EAT Leipzig|DHL Air (?:Austria|UK)|DHL Aero Expreso)\b/i;
const dhlNetwork = /\bDHL\b/i;
const dhlNetworkOperation = /\b(?:freighters?|cargo flights?|pilots?|air hubs?|express gateways?|service points?|flight suspensions?|fuel surcharge|air network)\b/i;
const additionalPhSites = /\b(Baguio|Loakan|Canlubang|Sto\.? Tomas,? Batangas|Tanauan|General Trias|Lapu[- ]Lapu|Cabuyao|Calabarzon|Muntinlupa|Batangas City|Parañaque|Cavite Economic Zone)\b/i;
const otherDhlDivision = /\bDHL (?:Supply Chain|Global Forwarding|Freight|eCommerce|Parcel)\b/i;

export function watchlistCoverage(headline, summary, tags, source, isLocal) {
  const context = [headline, summary, ...tags].join(' ');
  const mask = watchlistMasks;
  const globalAi = source.globalAi ||
    ((source.aiPublisher || globalCompanies.test(headline + ' ' + tags.join(' '))) && aiContext.test(context));
  const phSite = additionalPhSites.exec(context)?.[1];
  const inPhilippines = isLocal || Boolean(phSite);
  const manufacturer = [...phManufacturers.values()].some(company => company.test(context));
  const phTech = inPhilippines && industrialContext.test(context) &&
    ((manufacturer && (industrialContext.test(headline) || ecosystem.test(context))) ||
    ((ecosystem.test(context) || facility.test(context)) && project.test(headline)));
  const findCountry = text => seaLocations.find(([, pattern]) => pattern.test(text))?.[0];
  const country = findCountry(headline) || (inPhilippines ? 'Philippines' : findCountry(summary));
  const regionalProject = (country || seaRegion.test(context)) && facility.test(context) && project.test(headline);
  const express = dhlExpress.test(headline + ' ' + tags.join(' ')) ||
    (dhlExpress.test(summary) && dhlNetwork.test(headline) && !otherDhlDivision.test(headline)) ||
    (!otherDhlDivision.test(headline) && dhlNetwork.test(headline) && dhlNetworkOperation.test(headline));

  return {
    deskMask: (globalAi ? mask['global-ai'] : 0) | (phTech ? mask['ph-tech'] : 0) |
      (regionalProject ? mask['sea-data-centers'] : 0) | (express ? mask['dhl-express'] : 0),
    place: regionalProject ? country || 'Southeast Asia' : phSite || country || 'International',
    sector: regionalProject ? 'DCL' : express ? 'Logistics' : 'Technology',
    analysis: regionalProject
      ? 'Check project stage, power availability and procurement timing. Qualify equipment shipments and critical spares.'
      : express
        ? 'Check published route, timing or service details for any impact on relevant Express lanes.'
        : phTech
          ? 'Check the local site, production timeline and demand for tooling, samples or urgent parts.'
          : 'Check whether the announcement changes infrastructure capacity, procurement or supplier demand.',
  };
}
