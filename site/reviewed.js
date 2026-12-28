import { reviewedP2Rule, reviewedWaiverLabel } from './p2-reviewed.js';
// Destination authorities for the reviewed cases. Keep conditions tied to the
// specific route they describe, rather than copying them onto the baseline rule.
const official = {
  schengen: 'https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en',
  brSchengen: 'https://eur-lex.europa.eu/eli/agree_internation/2012/508/2022-10-01/eng',
  brNorway: 'https://www.udi.no/en/word-definitions/persons-who-do-not-need-a-visa-to-visit-norway-/',
  brChina: 'https://concordia.itamaraty.gov.br/ApiConcordia/Acordo/integra-acordo-html/13219',
  brJapan: 'https://concordia.itamaraty.gov.br/acordo/13297',
  jpBrazil: 'https://www.br.emb-japan.go.jp/itpr_pt/11_000001_00627.html',
  brKn: 'https://concordia.itamaraty.gov.br/ApiConcordia/Acordo/integra-acordo-html/7567',
  knEta: 'https://technology.gov.kn/portfolio/kn-travel-2/',
  brazil: 'https://www.gov.br/mre%20/pt-br/assuntos/portal-consular/qgrv-simples-ing-18jul25.pdf',
  brEvisa: 'https://brazil.vfsevisa.com/prod_vfsevisa_txt?country=United+States',
  usVisitor: 'https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html',
  kwNz: 'https://www.immigration.govt.nz/about-us/news-centre/visa-waiver-travel-changes-for-kuwait-nationals/',
  ukEta: 'https://www.gov.uk/eta',
  ukBno: 'https://www.gov.uk/guidance/check-when-you-can-get-an-electronic-travel-authorisation-eta',
  kenyaEta: 'https://etakenya.go.ke/general-information',
  kenyaHealth: 'https://health.go.ke/incoming-travellers',
  koreaUs: 'https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=332884&locale=EN',
  mexicoUs: 'https://travel.state.gov/en/international-travel/travel-advisories/mexico.html',
  australiaUs: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601',
  nzWaiverUs: 'https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/',

  brAruba: 'https://www.aruba.com/br/planeje-sua-visita/requisitos-para-turistas-na-entrada-a-aruba',
  israelEta: 'https://www.gov.il/en/service/group_entry_to_israel',
  brIsrael: 'https://embassies.gov.il/brazil/en/services/foreign-citizens/entry-visa-visiting-or-touring-israel',
  kosovo: 'https://eur-lex.europa.eu/eli/reg/2023/850/oj/eng',
  norway: 'https://www.udi.no/en/information-ukraine-and-russia/information-for-russian-nationals/',
  svalbard: 'https://www.sysselmesteren.no/en/visas-and-immigration',
  mayen: 'https://jan.mayen.no/nyheter/guidelines-for-ship-calls-and-visitors-to-jan-mayen-2023/',
  nzPassport: 'https://www.immigration.govt.nz/process-to-apply/once-you-have-a-visa/manage-your-visa-and-passport/passports-we-do-not-recognise/',
  nzResident: 'https://www.immigration.govt.nz/visas/australian-resident-visa/',
  nzVisitor: 'https://www.immigration.govt.nz/visas/visitor-visa/',
  nzWaiver: 'https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/',
  nzWaiverTerms: 'https://www.immigration.govt.nz/visas/visa-waiver-visitor-visa/',
  za: 'https://eta.dha.gov.za/',
  zaPorts: 'https://eta.dha.gov.za/registration-warning',
  zaPalestine: 'https://dirco.gov.za/wp-content/uploads/2025/12/Following-abuse-of-Palestinian-travellers-Home-Affairs-withdraws-90-day-visa-exemption.pdf',
  kn: 'https://www.knatravelform.kn/en',
  knVisas: 'https://www.mofa.gov.kn/visa-required-countries-for-entry-2/',
  us: 'https://travel.state.gov/en/newsroom/visas/2026/suspension-of-visa-issuance-to-foreign-nationals-to-protect-the-security-of-the-united-states.html',
  ru: 'https://evisa.kdmid.ru/',
  ruIr: 'https://www.mos.ru/upload/documents/files/318/Image_013.pdf',
  ruBy: 'https://mfa.rs/en/citizens/travel-abroad/visas-and-states-travel-advisory/belarus',
  by: 'https://travel.state.gov/en/international-travel/travel-advisories/destination.blr.html',
  ir: 'https://evisa.mfa.ir/en/',
  irKish: 'https://www.gov.uk/foreign-travel-advice/iran/entry-requirements',
  tm: 'https://turkmenistaninfo.gov.tm/en/news/turkmenistan-zapusti-1',
  tmEntry: 'https://travel.state.gov/en/international-travel/travel-advisories/turkmenistan.html',
  china: 'https://en.nia.gov.cn/n147418/n147463/c183412/content.html',
  hainan: 'https://en.nia.gov.cn/n147418/n147463/c180637/content.html',
  tmChina: 'https://ch.china-embassy.gov.cn/ger/ls_fw_s_1/sbqz/202608/t20260821_12008399.htm',
  haiti: 'https://immigration.mict.gouv.ht/formulaire-electronique-dentree-et-de-sortie-ikat/'
};

const codes = list => new Set(list.split(' '));
const schengen = codes('AT BE BG HR CZ DK EE FI FR DE GR HU IS IT LV LI LT LU MT NL NO PL PT RO SK SI ES SE CH');
const russianRestrictions = codes('NO FI EE LV LT PL');
const nzReviewed = codes('XK PS AF SN CD CG IR RU BY HT TM CN');
/* Nationalities in the UK government's 9 Apr 2026 ETA eligibility list.
   Do not infer eligibility from the Wikipedia heading alone. TW requires
   an identification number in its passport and is handled separately. */
const ukEtaEligible = codes('AD AG AR AU AT BS BH BB BE BZ BR BN BG CA CL CR HR CY CZ DK EE FI FR DE GR GD GT GY HK HU IS IT IL JP KI KW LV LI LT LU MO MY MV MT MH MU MX FM MC NL NZ NO OM PW PA PG PY PE PL PT QA RO WS SM SA SC SG SB KR SK SI ES KN VC SE CH TO TV AE US UY VA');
const ukEtaNotEligible = codes('NI LC NR BW TT CO');

// Nationality exemptions verified in the November 2026 audit.
const kenyaEtaExemptDays = new Map([
  ['CM', 60], ['CV', 60], ['SC', 60], ['SN', 60], ['ST', 60],
  ['CG', 90], ['GM', 90], ['LC', 90], ['MZ', 90],
  ['BI', 180], ['CD', 180], ['SS', 180], ['TZ', 180]
]);

// Ordinary passports on the State Department's Visa Waiver Program list.
const usaWaiverPassports = codes('AD AT AU BE BN CH CL CZ DE DK EE ES FI FR GR HR HU IE IL IS IT JP KR LI LT LU LV MC MT NL NO NZ PL PT QA SE SG SI SK SM');
const australiaEVisitorPassports = codes('AD AT BE BG CH CY CZ DE DK EE ES FI FR GB GR HR HU IE IS IT LI LT LU LV MC MT NL NO PL PT RO SE SI SK SM');
const australiaEtaPassports = codes('BN CA HK JP KR MY SG TW US');

const usRestricted = codes('AF PS IR CG HT SN');
const tmReviewed = codes('HT PS IR CN AF RU BY US SN CD CG XK');
const chinaTransit = codes('AL AT BY BE BA BG HR CY CZ DK EE FI FR DE GR HU IS IE IT LV LT LU MT MC ME NL MK NO PL PT RO RU RS SK SI ES SE CH UA GB CA US AR BR CL MX AU NZ BN ID JP KG QA SG KR AE VN');
const hainan = codes('AL AR AU AT BY BE BA BR BN BG CA CL HR CY CZ DK EE FI FR DE GR HU IS ID IE IT JP KZ KG LV LT LU MY MT MX MC ME NL NZ MK NO PH PL PT QA KR RO RU RS SG SK SI ES SE CH TH UA AE GB US VN');
const shortStay = '90 days in any 180 days across Schengen';
const authorization = 'Electronic travel authorization';
const yesNo = [['yes', 'Yes'], ['no', 'No']];
const fact = (field, detail, choices = yesNo) => ({ field, detail, choices, fact: true });
const choice = (field, detail, choices) => fact(field, detail, choices);
const docCheck = (doc, field, detail, choices = yesNo) => ({ id: doc.id, field, detail, choices, issuer: doc.issuer });
const routeOptions = {
  'china:route': choice('china:route', 'Mainland China trip type', [
    ['visit', 'Tourist visit'], ['24h', '24-hour transit to a third country or region'],
    ['240h', '240-hour transit to a third country or region']
  ]),
  'svalbard:route': choice('svalbard:route', 'Does the route pass through mainland Norway / Schengen?', [
    ['no', 'No'], ['once', 'Yes, one Schengen entry'], ['twice', 'Yes, Schengen entry both ways']
  ]),
  'iran:route': choice('iran:route', 'Iran destination', [
    ['mainland', 'Mainland Iran'], ['kish', 'Kish Island'], ['qeshm', 'Qeshm Island']
  ])
};

const rule = (status, source, fields = {}) => ({ options: [status], official: source, ...fields });
const unknown = (reason, source, search, questions = [], fields = {}) =>
  rule('pending', source, { reason, search, questions, ...fields });
const officialNote = (base, source, notes) => ({ ...base, official: source, notes });
const values = passenger => passenger.facts ?? {};

function checkDocument(documents, questionFactory) {
  const questions = [];
  for (const document of documents) {
    const check = questionFactory(document);
    if (check === true) return { accepted: document, questions: [] };
    if (check) questions.push(check);
  }
  return { questions };
}

function schengenDocument(passenger, destination, permitsOnly = false) {
  const documents = (passenger.documents ?? []).filter(d => schengen.has(d.issuer) || d.issuer === 'X-SCH');
  return checkDocument(documents, doc => {
    if (!doc.type) return docCheck(doc, 'type', 'Which Schengen document do you hold?',
      [['visa', 'Visa'], ['permit', 'Residence permit'], ['other', 'Other document']]);
    if (doc.type !== 'permit' && (permitsOnly || doc.type !== 'visa')) return false;
    if (doc.valid === false) return false;
    if (doc.valid !== true) return docCheck(doc, 'valid', 'Will this document be valid for the full trip?');
    if (doc.type === 'permit') {
      if (!schengen.has(doc.issuer) && doc.qualifications?.[destination] !== true) {
        if (doc.qualifications?.[destination] === false) return false;
        return docCheck(doc, 'qualify', 'Is this a recognized residence permit issued by a Schengen country?');
      }
    } else {
      const scope = doc.schengenScope;
      if (!scope) return docCheck(doc, 'schengenScope', 'What does the Schengen visa cover?', [
        ['uniform', 'Short-stay visa valid across Schengen'], ['limited', 'Short-stay visa limited to listed countries'],
        ['transit', 'Airport transit only'], ['other', 'Other or unsure']
      ]);
      if (scope === 'transit') return false;
      if (scope === 'other') return docCheck(doc, 'schengenScope', 'Check the visa type and the “Valid for” field.', [
        ['uniform', 'Short-stay visa valid across Schengen'], ['limited', 'Short-stay visa limited to listed countries'],
        ['transit', 'Airport transit only']
      ]);
      if (scope === 'limited' && doc.qualifications?.[destination] !== true) {
        if (doc.qualifications?.[destination] === false) return false;
        return docCheck(doc, 'qualify', 'Does the visa’s “Valid for” field cover this destination and all Schengen countries on the route?');
      }
    }
    const entryKey = 'schengenEntry';
    if (doc[entryKey] === 'no') return false;
    if (doc[entryKey] !== 'yes') return docCheck(doc, entryKey,
      'Do you have any required entries left and enough authorized days for this trip?');
    return true;
  });
}

function schengenRule(passenger, destination, base) {
  const nationality = passenger.passport;
  if (nationality === 'BR' && base?.options?.includes('free')) return {
    ...base, stay: shortStay, cumulative: true,
    official: destination === 'NO' ? official.brNorway : official.brSchengen
  };
  const restricted = nationality === 'RU' && russianRestrictions.has(destination);
  if (restricted) {
    if (destination !== 'NO') return unknown('Russian tourist entry restrictions can depend on the country, route and residence status.',
      'https://home-affairs.ec.europa.eu/policies/schengen/visa-policy_en',
      'Russian ordinary passport tourist entry external border residence permit exceptions immigration authority');
    const { accepted, questions } = schengenDocument(passenger, destination, true);
    if (accepted) return rule('existing', official.norway, { status: 'Existing residence permit', stay: shortStay });
    if (questions.length) return unknown('Check whether the traveler qualifies for Norway’s residence-permit exception.',
      official.norway, 'Norway UDI Russian national tourism Schengen residence permit entry visa', questions);
    return rule('denied', official.norway, {
      status: 'Tourist entry restricted',
      condition: 'A Schengen visitor visa alone does not lift Norway’s restriction on tourism at the external border. Confirm any other exception directly with UDI.'
    });
  }

  if (nationality === 'XK') {
    const biometric = fact('kosovo:biometric', 'Do you have a qualifying biometric Kosovo passport?');
    if (values(passenger)[biometric.field] === 'yes') return rule('free', official.kosovo, {
      stay: shortStay, cumulative: true, condition: 'Use a qualifying biometric passport. Check issue date, validity and remaining Schengen days.'
    });
    if (!values(passenger)[biometric.field]) return unknown('The Kosovo waiver requires a qualifying biometric passport.',
      official.kosovo, 'Kosovo biometric passport Schengen visa waiver 90 days in 180', [biometric]);
    base = rule('advance', official.kosovo, { notes: ['The biometric-passport waiver does not cover this document. Check any existing visa or other exception.'] });
  }

  if (base?.options?.includes('advance')) {
    const { accepted, questions } = schengenDocument(passenger, destination);
    if (accepted) return rule('existing', official.schengen, {
      status: accepted.type === 'permit' ? 'Existing residence permit' : 'Existing visa covers this trip',
      stay: shortStay, cumulative: true
    });
    if (questions.length) return unknown('Check whether the existing Schengen document covers this trip.',
      official.schengen, 'Schengen visa Valid for From Until Number of entries remaining stay', questions);
  }
  return base;
}

function newZealand(passenger) {
  const facts = values(passenger);
  if (passenger.passport === 'AF') {
    const authority = choice('af-nz:authority', 'Which authority issued your Afghan passport?', [
      ['republic', 'Islamic Republic of Afghanistan'], ['emirate', 'Islamic Emirate of Afghanistan'], ['other', 'Other or unsure']
    ]);
    const year = choice('af-nz:year', 'When was that passport issued?', [
      ['before', 'Before 2004'], ['recognized', '2004–2021'], ['after', 'After 2021']
    ]);
    if (facts[authority.field] === 'emirate' ||
        (facts[authority.field] === 'republic' && ['before', 'after'].includes(facts[year.field]))) {
      return rule('denied', official.nzPassport, { status: 'Passport not recognized',
        condition: 'Immigration New Zealand does not recognize this passport for travel. Confirm any other travel document with Immigration New Zealand.' });
    }
    if (facts[authority.field] !== 'republic' || facts[year.field] !== 'recognized')
      return unknown('New Zealand recognizes certain Afghan passports based on both issuing authority and issue year.',
        official.nzPassport, 'Immigration New Zealand Afghan passport issuing authority 2004–2021',
        facts[authority.field] === 'republic' ? [year] : [authority]);
  }
  const australianDocuments = (passenger.documents ?? []).filter(doc => doc.issuer === 'AU' && doc.type !== 'other');
  const { accepted, questions } = checkDocument(australianDocuments, doc => {
    if (doc.valid === false || doc.qualifications?.NZ === false) return false;
    if (doc.qualifications?.NZ !== true) return docCheck(doc, 'qualify',
      'Is this a valid Australian Permanent Resident Visa or Resident Return Visa linked to your travel passport? Temporary residency does not qualify.');
    return true;
  });
  if (accepted) return rule('residentArrival', official.nzResident, {
    flags: [authorization], stay: 'Indefinite if granted',
    condition: 'Obtain an NZeTA before travel. New Zealand assesses the resident visa at the border, including character requirements.'
  });
  if (passenger.passport === 'BR') return rule('free', official.nzWaiver, {
    flags: ['Obtain an NZeTA before travel'], stay: 'Up to 3 months per visit; up to 6 months in any 12 months',
    cumulative: true, controls: questions,
    notes: ['New Zealand assesses entry and grants the Visa Waiver Visitor Visa at the border. It expires when you leave.', 'Show onward travel and sufficient funds. The NZeTA fee and visitor levy generally apply.'],
    routes: [{ title: 'Visa Waiver Visitor Visa conditions', url: official.nzWaiverTerms },
      { title: 'Request an NZeTA', url: 'https://www.immigration.govt.nz/visas/new-zealand-electronic-travel-authority-nzeta/' }]
  });
  if (questions.length) return unknown('Check whether the Australian immigration document qualifies for the resident visa route.',
    official.nzResident, 'New Zealand Australian permanent resident NZeTA Permanent Resident Visa Resident Return Visa', questions);
  return rule('advance', official.nzVisitor, {
    notes: passenger.passport === 'PS' ? ['Egyptian refugee travel documents for Palestinians have separate recognition rules. Verify the exact document with Immigration New Zealand.'] : []
  });
}

function svalbard(passenger, data) {
  const route = routeOptions['svalbard:route'];
  const via = values(passenger)[route.field];
  const norway = schengenRule(passenger, 'NO', data[passenger.passport]?.rules?.NO);
  const source = official.svalbard;
  const scope = { controls: [route] };
  if (via === 'no') return rule('free', source, { ...scope, notes: ['Svalbard has separate local visitor rules. Check the Governor’s trip guidance.'] });
  if (!via) return unknown('Svalbard itself requires no visa. Check whether the inbound or outbound route enters Schengen.',
    source, 'Governor of Svalbard visa mainland Norway Schengen two entries', [], scope);
  if (norway?.options?.includes('free')) return rule('free', source, {
    ...scope, condition: 'Check that the Schengen visa waiver covers travel through mainland Norway and any return leg.'
  });
  if (norway?.options?.includes('denied')) return rule('denied', official.norway, {
    ...scope, status: 'Mainland Norway route restricted', notes: ['Svalbard does not require a visa of its own. Check the requirements of the chosen route.']
  });
  const entries = via === 'twice' ? 'at least two Schengen entries' : 'a Schengen entry';
  const question = fact('svalbard:entries', `Does your existing visa or residence document cover ${entries} for this route?`);
  if (norway?.options?.includes('existing') && values(passenger)[question.field] === 'yes')
    return rule('existing', source, { ...scope, condition: `Verify ${entries} and the dates on the document for the transit route.` });
  return unknown(`Svalbard itself requires no visa. The selected route needs ${entries} for a traveler subject to a Schengen visa requirement.`,
    source, 'Svalbard mainland Norway transit Schengen visa two entries route',
    [...(norway?.questions ?? []).map(item => ({ ...item, destination: 'NO' })), question], scope);
}

function brazilChinaWaiver(destination, fields = {}) {
  const toBrazil = destination === 'BR';
  const expiry = toBrazil ? '2027-01-01T00:00:00-03:00' : '2027-01-01T00:00:00+08:00';
  if (Date.now() >= Date.parse(expiry)) return unknown(
    'The last confirmed tourist visa waiver ended December 31, 2026. Check for an extension or a visitor visa.',
    official.brChina, 'Brazil China reciprocal tourist visa waiver renewal after December 31 2026', [], fields);
  return rule('free', official.brChina, {
    ...fields, stay: toBrazil ? 'Up to 30 days total in 12 months from first entry; no extension' : 'Up to 30 days',
    cumulative: toBrazil, condition: 'The waiver is published through December 31, 2026. Check the rule for later travel.',
    notes: toBrazil ? ['The waiver covers valid ordinary mainland Chinese passports. Trips outside the waiver may require a separate visitor visa.'] :
      ['Use a valid ordinary Brazilian passport. For a separate transit rule, choose a transit itinerary under Mainland China trip type.'],
    routes: toBrazil ? [{ title: 'Brazil visa center guidance on repeat visits', url: 'https://visa.vfsglobal.com/chn/en/bra/news/chinese-citizens' }] : []
  });
}

function brazilJapanWaiver(passenger, destination) {
  const toBrazil = destination === 'BR';
  const source = toBrazil ? official.brJapan : official.jpBrazil;
  const expiry = toBrazil ? '2029-09-30T00:00:00-03:00' : '2029-09-30T00:00:00+09:00';
  if (Date.now() >= Date.parse(expiry)) return unknown('The last confirmed ePassport waiver ended September 29, 2029. Verify the current visitor visa rule.',
    source, 'Brazil Japan bilateral ordinary ePassport waiver extension');
  const passport = fact('br-jp:epassport', 'Will you travel on a valid ordinary ePassport that meets ICAO standards?');
  const fields = { controls: [passport] };
  const answer = values(passenger)[passport.field];
  if (answer === 'yes') return rule('free', source, {
    ...fields, stay: 'Up to 90 consecutive days', condition: 'Use the qualifying ePassport. The waiver is published through September 29, 2029.'
  });
  if (answer === 'no') return rule('advance', source, {
    ...fields, notes: ['The bilateral waiver is limited to qualifying ordinary ePassports.']
  });
  return unknown('The bilateral visa waiver requires a qualifying ordinary ePassport.',
    source, 'Brazil Japan ICAO ordinary ePassport visa waiver 90 days', [passport]);
}

function chinaRoute(passenger, destination, base) {
  const facts = values(passenger);
  const nationality = passenger.passport;
  const control = routeOptions['china:route'];
  const route = facts[control.field] ?? 'visit';
  const details = { controls: [control] };
  if (destination === 'X-HAINAN') {
    if (!hainan.has(nationality)) return unknown('The reviewed Hainan waiver does not list this passport. Confirm any other Hainan visa route.',
      official.hainan, 'China National Immigration Administration Hainan visa-free eligible passports and direct arrival');
    const itinerary = fact('china:hainan', 'Will you arrive in Hainan from outside mainland China and stay in Hainan only?');
    return facts[itinerary.field] === 'yes' ? rule('free', official.hainan, {
      stay: 'Up to 30 days in Hainan', condition: itinerary.detail.replace('Will you ', 'You must ').replace('?', '.')
    }) : unknown('Hainan’s regional waiver requires a qualifying route and stay within Hainan.', official.hainan,
      'China Hainan 30-day waiver direct arrival no mainland China', [itinerary]);
  }
  if (route !== 'visit') {
    const transit = fact('china:transit:' + route, 'Do you hold confirmed onward travel to a different country or region within the selected time limit?');
    const access = route === '24h'
      ? fact('china:stay-airside', 'Will you stay within the port’s restricted area for the entire connection?')
      : fact('china:approved-ports', 'Are the ports and all places you plan to visit approved for 240-hour visa-free transit?');
    const search = 'China National Immigration Administration ' + route + ' visa-free transit onward third country ports';
    if (route === '240h' && !chinaTransit.has(nationality)) return rule('advance', official.china, {
      ...details, status: '240-hour transit waiver unavailable', notes: ['Check the 24-hour transit route or whether another visa or waiver covers the itinerary.']
    });
    if (facts[transit.field] !== 'yes' || facts[access.field] !== 'yes')
      return unknown(route === '24h' && facts[access.field] === 'no'
        ? 'Leaving the restricted port area on the 24-hour route requires a temporary entry permit.'
        : 'Check the onward destination, confirmed ticket and approved port or allowed area before using the transit waiver.',
      official.china, search, [transit, access], details);
    return rule('transit', official.china, { ...details, stay: route === '24h' ? 'Up to 24 hours' : 'Up to 240 hours',
      condition: 'Only for the qualifying transit itinerary you confirmed.' });
  }
  if (nationality === 'TM') {
    const group = fact('china:tm-tour', 'Is this a tour group booked through an authorized agency under the China–Turkmenistan agreement?');
    if (facts[group.field] === 'yes') return rule('free', official.tmChina, {
      ...details, condition: 'Confirm the tour’s authorization, itinerary and allowed duration with the organizer.'
    });
    return rule('advance', official.tmChina, { ...details, controls: [...details.controls, group],
      notes: ['An approved tour group can qualify for a separate waiver. Confirm the arrangement before relying on it.'] });
  }
  if (nationality === 'BR') return brazilChinaWaiver(destination, details);
  if (!base) return unknown('The source has no verified rule for a mainland tourist visit.', official.china,
    'mainland China tourist visa ordinary passport visa waiver', [], details);
  if (nationality === 'RU') return unknown('China lists a time-limited waiver for Russian ordinary passports. Confirm the effective dates for your planned tourist visit.',
    'https://en.nia.gov.cn/n147418/n147463/c183390/content.html',
    'China National Immigration Administration Russian ordinary passport visa free tourism waiver validity end date', [], details);
  const notes = base.notes?.filter(note => !/24[0]?-hour|Hainan|airport transit|Hong Kong|Macao|Macau/i.test(note));
  const stay = nationality === 'BY' ? 'Up to 30 days per visit; 90 days total in a calendar year' : base.stay;
  const condition = /\b(?:transit|Hainan)\b/i.test(base.condition ?? '') ? undefined : base.condition;
  return { ...base, ...details, notes, stay, condition };
}

function southAfrica(passenger, base) {
  const nationality = passenger.passport;
  if (nationality === 'PS') return rule('advance', official.zaPalestine, {
    notes: ['South Africa withdrew the 90-day exemption for ordinary Palestinian passports in December 2025. Check the available visa route with Home Affairs.']
  });
  if (nationality === 'CN') {
    const checkpoint = fact('za:port', 'Is the intended port supported by the South African approval route you plan to use?');
    const routes = [
      { title: 'South African ETA', detail: 'Apply before travel and use the port approved on the application.', url: official.za },
      { title: 'South African e-visa', detail: 'Check available visa type, authorized stay and permitted entry points on the application portal.', url: 'https://ehome.dha.gov.za/epermit/user/createUserProfile' }
    ];
    return values(passenger)[checkpoint.field] === 'yes'
      ? rule('evisa', official.zaPorts, { condition: 'Travel through the port authorized for your chosen route.', routes, controls: [checkpoint] })
      : unknown('ETA and e-visa eligibility and ports depend on the route. Check the port before relying on either option.',
        official.zaPorts, 'South Africa Home Affairs China ordinary passport ETA eVisa ports of entry', [checkpoint], { routes });
  }
  if (['AF', 'CG', 'HT', 'TM'].includes(nationality) || (base && /^(eta|electronic travel authori[sz]ation)$/i.test(base.sourceText)))
    return unknown('The source gives an ETA label without confirming eligibility for this passport. Check the available visa route and participating entry points.',
      official.za, 'South Africa Home Affairs ETA eligible nationalities ordinary passport ports of entry');
  if (['CD', 'SN', 'IR', 'BY'].includes(nationality) && base?.options?.includes('evisa')) {
    const checkpoint = fact('za:evisa-port', 'Have you confirmed that your arrival port accepts this e-visa?');
    if (values(passenger)[checkpoint.field] !== 'yes') return unknown(
      'Confirm the current e-visa program and permitted entry point before relying on the online route.',
      'https://ehome.dha.gov.za/epermit/user/createUserProfile',
      'South Africa eVisa eligible nationality approved airport OR Tambo', [checkpoint], { notes: base.notes });
    return { ...base, controls: [checkpoint] };
  }
  return base;
}

function usa(passenger) {
  const facts = values(passenger);
  const held = fact('us:effective-visa', 'Did you hold a valid U.S. visa on January 1, 2026 that still covers this trip?');
  const outside = fact('us:outside', 'Were you outside the U.S. when the proclamation took effect on January 1, 2026?');
  const exemption = fact('us:exception', 'Could an official exception apply, such as U.S. permanent residency?');
  const search = 'US State Department Presidential Proclamation 10998 effective January 1 2026 existing visa exceptions';
  if (facts[held.field] === 'yes') return rule('existing', official.us, {
    status: 'Existing visa covers this trip', condition: 'Confirm that it still covers the trip and any required entries. Admissions decisions are separate.'
  });
  if (facts[held.field] === 'no' && facts[outside.field] === 'yes' && facts[exemption.field] === 'no')
    return rule('denied', official.us, { status: 'Tourist entry restricted',
      notes: ['The published restriction covers new tourist visa issuance and entry in these circumstances.'] });
  const questions = facts[held.field] === 'no' ? [outside, exemption] : [held];
  return unknown('Check whether the traveler is covered by the current U.S. visa issuance and entry restriction.',
    official.us, search, questions);
}

function russiaIran(passenger, destination) {
  const group = fact('ru-ir:tour-group', 'Is this a qualifying organized tour under the Russia–Iran agreement (5–50 travelers, up to 15 days)?');
  const entered = values(passenger)[group.field];
  const routes = [{ title: 'Accredited tour-group waiver', detail: 'Confirm that your organizer and group qualify.', url: official.ruIr }];
  if (destination === 'RU') routes.push({ title: 'Russian unified e-visa',
    detail: 'Apply in advance. Use an approved checkpoint for entry and exit. Single entry; up to 30 days within its validity.', url: official.ru });
  if (entered === 'yes') return rule('free', official.ruIr, {
    stay: 'Up to 15 days', condition: 'Confirm waiver eligibility with the authorized tour organizer.', controls: [group], routes
  });
  if (destination === 'RU') {
    const checkpoint = fact('ru:ports', 'Are both Russian entry and exit checkpoints approved for the unified e-visa?');
    if (values(passenger)[checkpoint.field] === 'yes') return rule('evisa', official.ru, {
      stay: 'Up to 30 days within the e-visa validity', condition: 'Single entry via approved checkpoints.', controls: [group, checkpoint], routes
    });
    return unknown('Iranian passports are eligible for Russia’s unified e-visa. Confirm the checkpoints or the group-tour waiver.',
      official.ru, 'Russia unified e-visa Iranian passport approved checkpoints accredited tour group', [checkpoint], { controls: [group], routes });
  }
  return unknown('The group waiver and the requirements for independent travel to Iran are separate. Confirm the visa or airport approval route before travel.',
    official.ir, 'Iran visa Russian ordinary passport accredited tour visa on arrival airport preapproval',
    [], { controls: [group], routes });
}

function mutualVisa(passenger, destination, base) {
  const other = destination === 'RU' ? 'BY' : 'RU';
  const docs = (passenger.documents ?? []).filter(doc => doc.issuer === other && doc.type !== 'other');
  if (!docs.length) return base;
  const { accepted, questions } = checkDocument(docs, doc => {
    if (doc.valid === false || doc.qualifications?.[destination] === false) return false;
    if (doc.qualifications?.[destination] !== true) return docCheck(doc, 'qualify',
      'Have you confirmed that this visa or permit covers the full visit under the Russia–Belarus agreement and that your crossing is designated?');
    return true;
  });
  if (accepted) return rule('existing', official.ruBy, {
    status: 'Existing document covers this trip', condition: 'Use the designated route you confirmed and carry the recognized travel document.'
  });
  if (questions.length) return unknown('Check the existing visa or residence document and the designated crossing under the Russia–Belarus agreement.',
    official.ruBy, 'Russia Belarus mutual visa recognition designated crossing existing visa eligibility', questions);
  return base;
}

function previouslyReviewedRule(passenger, destination, base, data) {
  const nationality = passenger.passport;
  const p2 = reviewedP2Rule(passenger, destination, base);
  if (p2) return p2;
  if (destination === 'GB') {
    if (nationality === 'BNO') return rule('free', official.ukBno, {
      stay: 'Up to six months per visit',
      viaDocument: false,
      notes: ['Travel with a valid British National (Overseas) passport. No visitor visa or ETA is required for a standard tourist visit.'],
      routes: [{ title: 'UK Standard Visitor rules', url: 'https://www.gov.uk/standard-visitor' }]
    });
    if (nationality === 'IE') return rule('free', official.ukEta, {
      notes: ['Irish citizens generally do not need a UK ETA or visitor visa; check other travel-document and Common Travel Area conditions.']
    });
    if (nationality === 'TW') return unknown(
      'Taiwan ETA eligibility requires a passport containing a Taiwanese identification number. Confirm this before relying on the ETA route.',
      official.ukEta, 'UK ETA Taiwan passport identification card number');
    if (ukEtaNotEligible.has(nationality) && base?.options?.includes('free')) return unknown(
      'The latest UK ETA nationality list does not include this passport. Check whether a Standard Visitor visa is required.',
      official.ukEta, 'UK ETA visitor visa eligibility nationality 2026',
      [], { routes: [{ title: 'Official UK ETA eligibility list',
        url: 'https://www.gov.uk/guidance/check-when-you-can-get-an-electronic-travel-authorisation-eta' }] });
    if (ukEtaEligible.has(nationality)) return rule('free', official.ukEta, {
      stay: base?.stay || 'Up to six months per visit',
      fee: '£20 (UK ETA application)',
      flags: ['Obtain UK ETA before travel unless exempt'],
      notes: ['UK ETA application fee: £20 (verified November 2026). The UK lists specific exemptions and eligibility conditions.',
        'An ETA is permission to travel, not guaranteed admission.'],
      routes: [{ title: 'Official UK ETA eligibility and application', url: official.ukEta }]
    });
  }
  if (destination === 'KE' && kenyaEtaExemptDays.has(nationality)) {
    const days = kenyaEtaExemptDays.get(nationality);
    return rule('free', official.kenyaEta, {
      stay: `Confirm on arrival · eTA exemption up to ${days} days`,
      viaDocument: false,
      flags: (base?.flags ?? []).filter(flag => flag !== authorization),
      notes: [
        `Kenya exempts this nationality from the eTA for visits of up to ${days} days. Kenyan immigration determines admission and the actual stay permitted.`,
        'Check route-specific health requirements. Kenya requires a valid yellow fever certificate when arriving from an endemic country.'
      ],
      routes: [{ title: 'Kenya Ministry of Health requirements', url: official.kenyaHealth }]
    });
  }
  // An emergency immigration direction applies independently of a wiki snapshot.
  // From 12 Nov 2026 NZDT Kuwait passports cannot use the NZeTA visa waiver.
  // Do not reinstate the waiver automatically after the published suspension ends.
  if (destination === 'NZ' && nationality === 'KW') {
    // Holders of a qualifying Australian permanent-resident document may
    // have a separate resident-visa pathway, not the suspended tourist waiver.
    const auResidence = (passenger.documents ?? []).filter(doc => doc.issuer === 'AU' &&
      doc.type === 'permit' && doc.valid !== false && doc.qualifications?.NZ !== false);
    if (auResidence.some(doc => doc.qualifications?.NZ === true)) return newZealand(passenger);
    if (auResidence.length) return unknown(
      'Kuwait passport visa-waiver travel is suspended. Check whether your Australian permanent-resident document independently qualifies for New Zealand resident entry.',
      official.kwNz, 'New Zealand Australian permanent resident NZeTA Kuwait passport visa waiver',
      auResidence.map(doc => docCheck(doc, 'qualify',
        'Does this Australian permanent-resident document independently qualify for a New Zealand resident visa?')));
    const start = Date.parse('2026-11-12T23:59:00+13:00');
    const end = Date.parse('2027-02-11T23:59:00+13:00');
    if (Date.now() >= start && Date.now() < end) return rule('advance', official.kwNz, {
      status: 'Visitor visa required before travel',
      condition: 'New Zealand has temporarily suspended visa-waiver travel for Kuwait passport holders. An NZeTA alone does not qualify.',
      notes: ['Visa-waiver suspension is published through 11 February 2027 (NZDT). Verify any changes before travel.'],
      routes: [{ title: 'Immigration New Zealand Kuwait notice', url: official.kwNz }]
    });
    if (Date.now() >= end) return unknown(
      'The published Kuwait visa-waiver suspension has reached its review date. Confirm current NZ immigration instructions before relying on the waiver.',
      official.kwNz, 'New Zealand Kuwait visa waiver suspension after February 2027 extension');
  }
  // Verified ordinary U.S. tourist passport routes. Keep an ETA distinct
  // from a conventional visa and don't classify routine arrival forms as visas.
  if (nationality === 'US') {
    if (destination === 'GB' && base?.options?.includes('free')) return rule('free', official.ukEta, {
      stay: 'Up to six months per visit',
      fee: '£20 (UK ETA application)',
      flags: ['UK ETA required before travel (unless exempt)'],
      notes: ['An ETA currently costs £20. Check exemptions for existing UK immigration status and other qualifying circumstances.', 'An ETA is permission to travel, not a guarantee of admission.'],
      routes: [{ title: 'Official UK ETA application and exemptions', url: official.ukEta }]
    });
    if (destination === 'MX' && base?.options?.includes('free')) return rule('free', official.mexicoUs, {
      stay: 'Up to 180 days maximum; immigration decides the actual authorized stay',
      flags: ['Check FMM entry documentation for your arrival route'],
      notes: ['Visa-free for ordinary tourism; additional immigration documentation depends on air, land or sea arrival.',
        'Check the Mexican INM / U.S. State Department entry requirements and border-zone exemptions.'],
      routes: [{ title: 'Mexico: entry and exit requirements', url: official.mexicoUs }]
    });
    if (destination === 'KR' && base?.options?.includes('free')) {
      const expires = Date.parse('2028-01-01T00:00:00+09:00');
      if (Date.now() < expires) return rule('free', official.koreaUs, {
        stay: base.stay,
        flags: ['Complete Korean e-Arrival card unless exempt'],
        notes: ['U.S. ordinary passport holders are exempt from K-ETA through 31 December 2027 (Korea time).',
          'K-ETA-exempt visitors generally submit an e-Arrival card unless another exemption applies; check the official traveler navigator.'],
        routes: [{ title: 'Official Korean e-Arrival card', url: 'https://www.e-arrivalcard.go.kr/' }]
      });
      return unknown('The published K-ETA exemption ended 31 December 2027. Check whether an extension applies or apply for K-ETA before travel.',
        official.koreaUs, 'US passport South Korea K-ETA exemption after December 2027');
    }
    if (destination === 'AU' && base?.options?.includes('free')) return rule('evisa', official.australiaUs, {
      status: 'Electronic Travel Authority visa (subclass 601)',
      stay: 'Up to three months per visit',
      flags: ['Obtain Australian ETA subclass 601 before travel'],
      notes: ['Australia calls its ETA subclass 601 a visa; eligible U.S. ordinary passports may apply via the official Australian ETA app.'],
      routes: [{ title: 'Australia ETA subclass 601', url: official.australiaUs }]
    });
    if (destination === 'NZ' && reviewedWaiverLabel(base, ['Electronic Travel Authority', 'NZeTA'])) return rule('free', official.nzWaiverUs, {
      stay: 'Generally up to three months per visit',
      flags: ['Obtain NZeTA before travel'],
      notes: ['NZeTA is a pre-travel authority for eligible visa-waiver visitors. Fees and visitor levy may apply; check current official amounts.'],
      routes: [{ title: 'NZ visa-waiver and NZeTA guidance', url: official.nzWaiverUs }]
    });
  }
  if (destination === 'NZ' && (nationality === 'BR' || nzReviewed.has(nationality))) return newZealand(passenger);
  if ((destination === 'JP' && nationality === 'BR') || (destination === 'BR' && nationality === 'JP'))
    return brazilJapanWaiver(passenger, destination);
  if (destination === 'BR' && nationality === 'CN') return brazilChinaWaiver(destination);
  if (destination === 'BR' && nationality === 'US') return rule('evisa', official.brEvisa, {
    stay: 'Up to 90 days per visit', notes: ['Obtain the e-visa before travel and carry a printed copy of the approved e-visa.']
  });
  if (destination === 'AU' && australiaEVisitorPassports.has(nationality)) {
    return rule('evisa', 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/evisitor-651/', {
      status: 'eVisitor visa (subclass 651)',
      stay: 'Up to three months per visit',
      notes: ['Apply before traveling. Check the grant notice for validity, permitted stay and entry conditions.']
    });
  }
  if (destination === 'AU' && australiaEtaPassports.has(nationality)) {
    return rule('evisa', official.australiaUs, {
      status: 'Electronic Travel Authority visa (subclass 601)',
      stay: 'Up to three months per visit',
      notes: ['Check ETA passport eligibility and apply via the official Australian ETA app before travel.']
    });
  }
  if (destination === 'US' && nationality === 'CA') return rule('free',
    'https://travel.state.gov/content/travel/en/us-visas/tourism-visit.html', {
      viaDocument: false,
      notes: ['Canadian citizens generally do not need a nonimmigrant visa for ordinary tourism. Confirm the travel document and admission conditions for your route.']
    });
  if (destination === 'US' && (usaWaiverPassports.has(nationality) || ['GB', 'TW'].includes(nationality))) {
    const waiverSource = 'https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visa-waiver-program.html';
    const passportConditions = {
      GB: 'Use a qualifying British citizen passport with the right of permanent abode in the United Kingdom.',
      TW: 'Use a qualifying Taiwan passport that includes the personal identification number.'
    };
    return rule('free', waiverSource, {
      sourceText: 'Visa Waiver Program',
      viaDocument: false,
      stay: 'Up to 90 days under the Visa Waiver Program',
      condition: passportConditions[nationality],
      flags: ['Obtain ESTA before travel if using the Visa Waiver Program'],
      notes: ['The waiver requires an eligible biometric passport and an approved ESTA. Check the State Department’s travel-history, dual-nationality and carrier conditions before relying on ESTA.'],
      routes: [{ title: 'Official ESTA application', url: 'https://esta.cbp.dhs.gov/' }]
    });
  }
  if (destination === 'US' && ['BG', 'RO'].includes(nationality)) return rule('advance', official.usVisitor, {
    notes: ['Apply for a U.S. visitor visa for ordinary tourism. Check your issued visa for validity and number of entries.'],
    routes: [{ title: 'U.S. Visa Waiver Program eligible countries', url: 'https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visa-waiver-program.html' }]
  });
  if (destination === 'US' && nationality === 'BR') return rule('advance', official.usVisitor, {
    notes: ['A B-2 or combined B-1/B-2 visitor visa is the ordinary tourist route. The visa’s validity and the period granted at the border are separate.']
  });
  if (destination === 'BR' && nationality === 'XK') return rule('advance', official.brazil, {
    notes: ['Brazil lists a special consular category for Kosovo. Ask the Brazilian consulate which document to present and confirm the permitted stay.']
  });
  if (destination === 'AW' && nationality === 'BR') return rule('free', official.brAruba, {
    flags: ['Complete Aruba’s ED Card'], notes: ['Check proof of yellow fever vaccination and other arrival requirements before travel.'],
    routes: [{ title: 'Aruba ED Card and sustainability levy', url: 'https://www.aruba.com/br/planeje-sua-visita/como-chegar-em-aruba/ed-card-online' }]
  });
  if (destination === 'IL' && nationality === 'BR') return rule('free', official.brIsrael, {
    stay: 'Up to 3 months', flags: ['Obtain ETA-IL before travel'],
    routes: [{ title: 'ETA-IL requirements and application', url: official.israelEta }]
  });
  if (destination === 'KN' && nationality === 'BR') return rule('free', official.brKn, {
    flags: ['Obtain an eTA before travel'],
    notes: ['Travelers who qualify as residents or have another recognized status may use the immigration and customs form instead.'],
    routes: [{ title: 'eTA and immigration form requirements', url: official.knEta }, { title: 'Official entry portal', url: official.kn }]
  });
  if (schengen.has(destination)) return schengenRule(passenger, destination, base);
  if (destination === 'SJ') return svalbard(passenger, data);
  if (destination === 'X-JAN') {
    const notes = ['Visitor access is limited during construction through winter 2027–28. Confirm availability before planning a visit.',
      'Check the station commander for visits up to 24 hours, Nordland police for visits up to one week, or the Ministry of Justice for longer visits.'];
    return nationality === 'NO'
      ? rule('free', official.mayen, { condition: 'Contact the station commander before arrival.', notes })
      : rule('permit', official.mayen, { notes, condition: 'Obtain prior visitor permission from the authority responsible for the length of your stay.' });
  }
  if (destination === 'ZA') return southAfrica(passenger, base);
  if (destination === 'IL' && ['US', 'JP'].includes(nationality) &&
      reviewedWaiverLabel(base, ['Electronic Travel Authorization', 'ETA-IL'])) {
    // Retain existing raw notes, but never leave a stale unclassified-label reason on a reviewed rule.
    const { reason, ...raw } = base;
    return { ...raw, options: ['free'], stay: '90 days maximum, subject to admission',
      official: official.israelEta,
      flags: [...new Set([...(base.flags ?? []), 'Obtain ETA-IL before travel'])] };
  }
  if (destination === 'KN' && nationality === 'XK') return unknown(
    'Confirm whether an eTA is sufficient for a Kosovo passport or an e-visa is also required.',
    official.kn, 'Kosovo passport St Kitts and Nevis eTA e-visa entry requirement',
    [], { routes: [{ title: 'Ministry visa-required list', url: official.knVisas }] });
  if (destination === 'US' && usRestricted.has(nationality)) return usa(passenger);
  if (destination === 'US' && nationality === 'TM') return rule('advance', official.us, {
    notes: ['The Turkmenistan restriction in Proclamation 10998 concerns immigrant visas. Confirm the ordinary visitor visa rules for this trip.']
  });
  if (destination === 'US' && nationality === 'CN' && base) return officialNote(base,
    'https://www.cbp.gov/travel/international-visitors/electronic-visa-update-system-evus',
    ['EVUS generally applies to holders of a 10-year B1/B2, B1 or B2 visa traveling on a PRC passport. Check the particular visa before travel.']);
  if (destination === 'CN' || destination === 'X-HAINAN') return chinaRoute(passenger, destination, base);
  if (destination === 'TM' && tmReviewed.has(nationality)) return unknown(
    'Turkmenistan launched an online visa system. The available category, nationality eligibility and invitation requirements for this trip still need confirmation.',
    official.tm, 'Turkmenistan State Migration Service tourist eVisa ordinary passport approved invitation airport',
    [], { routes: [{ title: 'Invitation and entry requirements', url: official.tmEntry }] });
  if (destination === 'IR') {
    const control = routeOptions['iran:route'];
    const region = values(passenger)[control.field];
    if (region === 'kish' || region === 'qeshm') return unknown(
      'Confirm the island-specific entry requirements for this passport, arrival point and any onward travel to mainland Iran.',
      official.irKish, 'Iran Kish Qeshm island visa passport route accredited tour mainland entry',
      [], { controls: [control] });
    if (nationality === 'RU') {
      const reviewed = russiaIran(passenger, destination);
      return { ...reviewed, controls: [control, ...(reviewed.controls ?? [])] };
    }
    if (['PS', 'BY', 'TM', 'CN', 'HT'].includes(nationality) && base?.options?.some(o => ['free', 'evisa', 'arrival'].includes(o)))
      return unknown('Confirm the mainland tourist visa, waiver or visa-on-arrival conditions for this passport and port.',
        official.ir, 'Iran Ministry of Foreign Affairs tourist visa on arrival approved airport preapplication passport',
        [], { controls: [control] });
    if (base) return { ...base, controls: [control] };
  }
  if (destination === 'RU' && nationality === 'IR') return russiaIran(passenger, destination);
  if (destination === 'RU' && nationality === 'TM') {
    const checkpoint = fact('ru:ports', 'Are both Russian entry and exit checkpoints approved for the unified e-visa?');
    return values(passenger)[checkpoint.field] === 'yes' ? rule('evisa', official.ru, {
      stay: 'Up to 30 days within the e-visa validity', condition: 'Single entry through approved checkpoints.', controls: [checkpoint]
    }) : unknown('Confirm the current list of checkpoints before relying on Russia’s unified e-visa.',
      official.ru, 'Russian unified e-visa Turkmenistan ordinary passport approved border checkpoints', [checkpoint]);
  }
  if (destination === 'RU' && nationality === 'CN') return unknown(
    'Confirm the effective dates and route conditions of the Chinese ordinary-passport waiver. An accredited group trip is a separate route.',
    official.ru, 'Russia Chinese ordinary passport current tourist visa waiver end date accredited group');
  if (destination === 'BY' && nationality === 'CN' && base?.options?.includes('free'))
    return { ...base, stay: 'Up to 30 days per visit; 90 days total in a calendar year' };
  if (destination === 'BY' && nationality === 'US') {
    const route = fact('by:evisa-route', 'Have you confirmed the entry and exit route is permitted under the Belarus e-visa rules?');
    return values(passenger)[route.field] === 'yes' ? rule('evisa', official.by, {
      stay: 'Up to 30 days', condition: 'Use the permitted ports on the confirmed route.', controls: [route]
    }) : unknown('Belarus e-visa use depends on the entry and exit route, including direct travel to or from Russia.',
      official.by, 'Belarus US ordinary passport electronic visa permitted airport direct Russia route', [route]);
  }
  if ((destination === 'BY' && ['PS', 'HT', 'TM'].includes(nationality)) ||
      (destination === 'RU' && ['PS', 'HT'].includes(nationality))) {
    const available = mutualVisa(passenger, destination, base);
    if (available !== base) return available;
    if (destination === 'BY' && ['PS', 'HT'].includes(nationality)) return unknown(
      'Confirm whether an existing visa or an approved Minsk airport arrangement covers the trip.',
      official.ruBy, 'Belarus Minsk airport visa on arrival preapproved support documents Russia existing visa', [],
      { notes: base?.notes });
    return available;
  }
  if (destination === 'HT' && base?.options) return {
    ...base, official: official.haiti,
    flags: [...new Set([...(base.flags ?? []), 'Complete the iKat entry/exit form'])],
    notes: [...(base.notes ?? []).filter(note => !/open borders|borders are currently/i.test(note)),
      'Check current air and land operations separately from visa eligibility.']
  };
  return base;
}

// S19 captured refresh: scoped official evidence for known-to-pending pairs.
// Never equate an importer ETA label with exemption without a specific reviewed pair.
// Existing reviewed document/exception paths always take precedence.
export const refreshGroupEvidence = [
  {
    "destination": "IL",
    "options": [
      "free"
    ],
    "official": "https://israel-entry.piba.gov.il/learn-about",
    "stay": "Up to 90 days, subject to admission",
    "flags": [
      "Obtain approved ETA-IL before travel"
    ],
    "condition": "Use an eligible ordinary national passport (UK: full British citizen passport only; German citizens born before 1928 must check visa requirements). Passport must be valid at least three months from arrival. Confirm current entry restrictions and admission conditions.",
    "routes": [
      {
        "title": "Israeli MFA national passport visa table",
        "url": "https://embassies.gov.il/Manama/Documents/Tourist%20visa%20to%20Israel%20-%20By%20counntry.pdf"
      }
    ],
    "labelsByPassport": {
      "AD": "Electronic Travel Authorization",
      "AE": "Electronic Travel Authorization",
      "AL": "Electronic Travel Authorization",
      "AR": "ETA-IL",
      "AT": "ETA-IL",
      "AU": "Electronic Travel Authorization",
      "BB": "Electronic Travel Authorization",
      "BE": "Electronic Travel Authorization",
      "BG": "ETA-IL",
      "BS": "ETA-IL",
      "BW": "Electronic Travel Authorization",
      "BY": "Electronic Travel Authorization",
      "BZ": "Electronic Travel Authorization",
      "CA": "Electronic Travel Authorization",
      "CH": "Electronic Travel Authorization",
      "CL": "Electronic Travel Authorization",
      "CO": "Electronic Travel Authorization",
      "CR": "Electronic Travel Authorization",
      "CY": "ETA-IL",
      "CZ": "Electronic Travel Authorization",
      "DK": "ETA-IL",
      "DM": "Electronic Travel Authorization",
      "DO": "Electronic Travel Authorization",
      "EC": "Electronic Travel Authorization",
      "EE": "Electronic Travel Authorization",
      "ES": "ETA-IL",
      "FI": "Electronic Travel Authorization",
      "FJ": "ETA-IL",
      "FM": "Electronic Travel Authorization",
      "FR": "ETA-IL",
      "GD": "Electronic Travel Authorization",
      "GE": "ETA-IL",
      "GR": "ETA-IL",
      "GT": "Electronic Travel Authorization",
      "HN": "ETA-IL",
      "HR": "Electronic Travel Authorization",
      "HT": "Electronic Travel Authorization",
      "HU": "ETA-IL",
      "IE": "Electronic Travel Authorization",
      "IS": "Electronic Travel Authorization",
      "IT": "ETA-IL",
      "JM": "Electronic Travel Authorization",
      "KN": "Electronic Travel Authorization",
      "KR": "Electronic Travel Authorization",
      "LC": "ETA-IL",
      "LI": "Electronic Travel Authorization",
      "LS": "Electronic travel authorization",
      "LT": "Electronic Travel Authorization",
      "LU": "Electronic Travel Authorization",
      "LV": "Electronic Travel Authorization",
      "MC": "Electronic Travel Authorization",
      "ME": "Electronic Travel Authorization",
      "MH": "Electronic Travel Authorization",
      "MK": "ETA-IL",
      "MN": "Electronic Travel Authorization",
      "MT": "Electronic Travel Authorization",
      "MU": "Electronic Travel Authorization",
      "MW": "Electronic Travel Authorization",
      "MX": "Electronic Travel Authorization",
      "NL": "ETA-IL",
      "NO": "Electronic Travel Authorization",
      "NR": "Electronic Travel Authorization",
      "NZ": "Electronic Travel Authorization",
      "PA": "Electronic Travel Authorization",
      "PE": "Electronic Travel Authorization",
      "PG": "Electronic Travel Authorization",
      "PH": "Electronic Travel Authorization",
      "PL": "ETA-IL",
      "PT": "ETA-IL",
      "PW": "Electronic Travel Authorization",
      "PY": "Electronic Travel Authorization",
      "RO": "ETA-IL",
      "RS": "Electronic Travel Authorization",
      "RU": "Electronic Travel Authorization",
      "SB": "Electronic Travel Authorization",
      "SE": "Electronic Travel Authorization",
      "SG": "Electronic Travel Authorization",
      "SI": "Electronic Travel Authorization",
      "SK": "Electronic Travel Authorization",
      "SM": "Electronic Travel Authorization",
      "SR": "ETA-IL",
      "SV": "Electronic Travel Authorization",
      "SZ": "Electronic Travel Authorization",
      "TO": "Electronic Travel Authorization",
      "TT": "Electronic Travel Authorization",
      "TW": "Electronic Travel Authorization",
      "UA": "Electronic Travel Authorization",
      "UY": "ETA-IL",
      "VC": "Electronic Travel Authorization",
      "VU": "Electronic Travel Authorization",
      "WS": "Electronic Travel Authorization",
      "ZA": "Electronic Travel Authorization"
    }
  },
  {
    "destination": "IL",
    "options": [
      "free"
    ],
    "official": "https://israel-entry.piba.gov.il/learn-about",
    "stay": "Up to 90 days, subject to admission",
    "flags": [
      "Obtain approved ETA-IL before travel"
    ],
    "condition": "Use an eligible ordinary national passport (UK: full British citizen passport only; German citizens born before 1928 must check visa requirements). Passport must be valid at least three months from arrival. Confirm current entry restrictions and admission conditions.",
    "routes": [
      {
        "title": "Kosovo MFA waiver effective May 5, 2025",
        "url": "https://mfa-ks.net/lajmet/nga-5-maji-qytetaret-e-kosoves-levizin-pa-viza-ne-shtetin-e-izraelit/"
      }
    ],
    "labelsByPassport": {
      "XK": "Electronic Travel Authorisation"
    }
  },
  {
    "destination": "IL",
    "options": [
      "free"
    ],
    "official": "https://israel-entry.piba.gov.il/learn-about",
    "stay": "Up to 90 days, subject to admission",
    "flags": [
      "Obtain approved ETA-IL before travel"
    ],
    "condition": "Use an eligible ordinary national passport (UK: full British citizen passport only; German citizens born before 1928 must check visa requirements). Passport must be valid at least three months from arrival. Confirm current entry restrictions and admission conditions.",
    "routes": [
      {
        "title": "Israeli MFA national passport visa table",
        "url": "https://embassies.gov.il/Manama/Documents/Tourist%20visa%20to%20Israel%20-%20By%20counntry.pdf"
      }
    ],
    "verify": "Do you hold a full British citizen passport?",
    "labelsByPassport": {
      "GB": "Electronic Travel Authorization"
    }
  },
  {
    "destination": "IL",
    "options": [
      "free"
    ],
    "official": "https://israel-entry.piba.gov.il/learn-about",
    "stay": "Up to 90 days, subject to admission",
    "flags": [
      "Obtain approved ETA-IL before travel"
    ],
    "condition": "Use an eligible ordinary national passport (UK: full British citizen passport only; German citizens born before 1928 must check visa requirements). Passport must be valid at least three months from arrival. Confirm current entry restrictions and admission conditions.",
    "routes": [
      {
        "title": "Israeli MFA national passport visa table",
        "url": "https://embassies.gov.il/Manama/Documents/Tourist%20visa%20to%20Israel%20-%20By%20counntry.pdf"
      }
    ],
    "verify": "Were you born in 1928 or later?",
    "labelsByPassport": {
      "DE": "ETA-IL"
    }
  },
  {
    "destination": "KR",
    "options": [
      "free"
    ],
    "official": "https://www.mofa.go.kr/sg-en/brd/m_2435/view.do?seq=761395",
    "condition": "Use an eligible ordinary passport. Confirm the permitted tourist stay for this nationality (limits vary) and the current entry requirements before travel.",
    "flags": [
      "Obtain K-ETA before travel unless exempt (including age 17 or younger or 65 or older)",
      "Check whether an e-Arrival card is required"
    ],
    "routes": [
      {
        "title": "Korea MFA nationality eligibility",
        "url": "https://overseas.mofa.go.kr/us-newyork-en/brd/m_25545/view.do?page=1&seq=5"
      }
    ],
    "labelsByPassport": {
      "AD": "Electronic Travel Authorization",
      "AL": "Electronic Travel Authorization",
      "AR": "Electronic Travel Authorization",
      "BA": "Electronical Travel Authorization",
      "BB": "Electronic Travel Authorization",
      "BH": "Electronic Travel Authorization",
      "BN": "Electronical Travel Authorization",
      "BR": "Electronic Travel Authorization",
      "BS": "K-ETA",
      "BW": "K-ETA",
      "CL": "Electronic Travel Authorization",
      "CR": "K-ETA",
      "CZ": "Electronical Travel Authorization",
      "DM": "Electronic Travel Authorisation",
      "DO": "K-ETA",
      "EC": "Electronic Travel Authorization",
      "GD": "K-ETA",
      "GY": "Electronical Travel Authorization",
      "HR": "Electronical Travel Authorization",
      "HT": "K-ETA",
      "IL": "Electronic Travel Authorization",
      "JM": "K-ETA",
      "KN": "Electronic Travel Authorisation",
      "KW": "Electronic Travel Authorization",
      "KZ": "Electronical Travel Authorization",
      "LC": "Electronic Travel Authorization",
      "LU": "Electronic Travel Authorization",
      "LV": "Electronic travel authorization",
      "MA": "Electronic Travel Authorization",
      "ME": "Electronical Travel Authorization",
      "MU": "Electronic Travel Authorization",
      "MX": "Electronic Travel Authorization",
      "MY": "Electronic Travel Authorization",
      "NI": "K-ETA",
      "OM": "Electronical Travel Authorization",
      "PA": "Electronic Travel Authorization",
      "PE": "Electronic Travel Authorization",
      "PW": "Electronical Travel Authorization",
      "PY": "Electronic Travel Authorization",
      "QA": "Electronic Travel Authorization",
      "RS": "Electronic Travel Authorization",
      "RU": "Electronic Travel Authorization",
      "SA": "Electronic Travel Authorization",
      "SB": "Electronic Travel Authorisation",
      "SC": "Electronic Travel Authorization",
      "SR": "Electronical Travel Authorization",
      "SV": "Electronical Travel Authorization",
      "SZ": "K-ETA",
      "TH": "Electronical Travel Authorization",
      "TN": "Electronical Travel Authorization",
      "TO": "Electronic Travel Authorization",
      "TR": "Electronic Travel Authorization",
      "TT": "Electronic Travel Authorization",
      "UY": "Electronic Travel Authorization",
      "VA": "Electronic Travel Authorisation",
      "VC": "K-ETA",
      "VE": "Electronic Travel Authorization",
      "ZA": "Electronic Travel Authorization"
    }
  },
  {
    "destination": "KR",
    "options": [
      "free"
    ],
    "official": "https://k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=332884&locale=en",
    "condition": "Use an eligible ordinary passport. Confirm the permitted tourist stay for this nationality (limits vary) and the current entry requirements before travel.",
    "flags": [
      "Temporary K-ETA exemption through December 31, 2027 (Korea time)",
      "Complete the Korean e-Arrival card unless exempt"
    ],
    "expires": "2028-01-01T00:00:00+09:00",
    "expiryReason": "The published temporary K-ETA exemption ended December 31, 2027. Check the current official rules before relying on a waiver.",
    "routes": [
      {
        "title": "Official Korean e-Arrival card",
        "url": "https://www.e-arrivalcard.go.kr/"
      }
    ],
    "labelsByPassport": {
      "AU": "Electronical Travel Authorization",
      "BE": "Electronical Travel Authorization",
      "CA": "Electronic Travel Authorization",
      "DK": "Electronical Travel Authorization",
      "FI": "Electronic Travel Authorization",
      "FR": "Electronic Travel Authorization",
      "IE": "Electronic Travel Authorization",
      "JP": "Electronic Travel Authorization",
      "MO": "Electronical Travel Authorization",
      "NO": "Electronical Travel Authorization",
      "NZ": "Electronic Travel Authority",
      "PL": "Electronical Travel Authorization",
      "SE": "Electronical Travel Authorization",
      "TW": "Electronic Travel Authorization"
    }
  },
  {
    "destination": "KE",
    "options": [
      "free"
    ],
    "official": "https://etakenya.go.ke/general-information",
    "routes": [
      {
        "title": "Kenya immigration eTA guidance",
        "url": "https://mfa.go.ke/travel-to-kenya"
      }
    ],
    "stay": "Confirm on arrival · eTA exemption up to 60 days",
    "condition": "Nationality-based eTA exemption is subject to the visit-length limit; immigration determines admission and authorized stay. Check requirements for longer visits.",
    "labelsByPassport": {
      "BF": "Electronic Travel Authorisation",
      "CF": "Electronic Travel Authorisation",
      "CI": "Electronic Travel Authorisation",
      "DJ": "Electronic Travel Authorisation",
      "GA": "Electronic Travel Authorisation",
      "GN": "Electronic Travel Authorisation",
      "GQ": "Electronic Travel Authorisation",
      "LR": "Electronic Travel Authorisation",
      "ML": "Electronic Travel Authorisation",
      "MR": "Electronic Travel Authorisation"
    }
  },
  {
    "destination": "KE",
    "options": [
      "free"
    ],
    "official": "https://etakenya.go.ke/general-information",
    "routes": [
      {
        "title": "Kenya immigration eTA guidance",
        "url": "https://mfa.go.ke/travel-to-kenya"
      }
    ],
    "stay": "Confirm on arrival · eTA exemption up to 90 days",
    "condition": "Nationality-based eTA exemption is subject to the visit-length limit; immigration determines admission and authorized stay. Check requirements for longer visits.",
    "labelsByPassport": {
      "BN": "Electronic Travel Authorisation",
      "BZ": "Electronic Travel Authorisation",
      "FJ": "Electronic Travel Authorisation",
      "GD": "Electronic Travel Authorisation",
      "GY": "Electronic Travel Authorisation",
      "JM": "Electronic Travel Authorisation",
      "KM": "Electronic Travel Authorisation",
      "LS": "Electronic Travel Authorisation",
      "MV": "Electronic Travel Authorisation",
      "MW": "Electronic Travel Authorisation",
      "NR": "Electronic Travel Authorisation",
      "PG": "Electronic Travel Authorisation",
      "SB": "Electronic Travel Authorisation",
      "SL": "Electronic Travel Authorisation",
      "SZ": "Electronic Travel Authorisation",
      "TO": "Electronic Travel Authorisation",
      "TV": "Electronic Travel Authorisation",
      "VU": "Electronic Travel Authorisation"
    }
  },
  {
    "destination": "KE",
    "options": [
      "free"
    ],
    "official": "https://etakenya.go.ke/general-information",
    "routes": [
      {
        "title": "Kenya immigration eTA guidance",
        "url": "https://mfa.go.ke/travel-to-kenya"
      }
    ],
    "flags": [
      "Obtain approved Kenya eTA before travel"
    ],
    "condition": "The eTA is permission to travel, not a visa or guarantee of admission. Confirm entry conditions, health requirements and authorized stay with immigration.",
    "labelsByPassport": {
      "AD": "Electronic Travel Authorisation",
      "AE": "Electronic Travel Authorisation",
      "AG": "Electronic Travel Authorisation",
      "AL": "Electronic Travel Authorisation",
      "AR": "Electronic Travel Authorisation",
      "AT": "Electronic Travel Authorization",
      "AU": "Electronic Travel Authorisation",
      "BA": "Electronic Travel Authorisation",
      "BD": "Electronic Travel Authorisation",
      "BE": "Electronic Travel Authorisation",
      "BG": "Electronic Travel Authorisation",
      "BH": "Electronic Travel Authorisation",
      "BO": "Electronic Travel Authorisation",
      "BR": "Electronic Travel Authorisation",
      "BT": "Electronic Travel Authorisation",
      "BY": "Electronic Travel Authorization",
      "CA": "Electronic Travel Authorisation",
      "CH": "Electronic Travel Authorisation",
      "CL": "Electronic Travel Authorisation",
      "CN": "Electronic Travel Authorisation",
      "CO": "Electronic Travel Authorisation",
      "CR": "Electronic Travel Authorisation",
      "CU": "Electronic Travel Authorisation",
      "CZ": "Electronic Travel Authorisation",
      "DE": "Electronic Travel Authorisation",
      "DK": "Electronic Travel Authorisation",
      "DO": "Electronic Travel Authorisation",
      "EC": "Electronic Travel Authorisation",
      "EE": "Electronic Travel Authorisation",
      "ES": "Electronic Travel Authorisation",
      "FI": "Electronic Travel Authorisation",
      "FM": "Electronic Travel Authorisation",
      "FR": "Electronic Travel Authorisation",
      "GB": "Electronic Travel Authorisation",
      "GE": "Electronic Travel Authorisation",
      "GR": "Electronic Travel Authorisation",
      "HK": "Electronic Travel Authorization",
      "HR": "Electronic Travel Authorisation",
      "HT": "Electronic Travel Authorisation",
      "HU": "Electronic Travel Authorisation",
      "ID": "Electronic Travel Authorization",
      "IE": "Electronic Travel Authorisation",
      "IL": "Electronic Travel Authorisation",
      "IN": "Electronic Travel Authorisation",
      "IR": "Electronic Travel Authorisation",
      "IS": "Electronic Travel Authorisation",
      "IT": "Electronic Travel Authorization",
      "JO": "Electronic Travel Authorisation",
      "JP": "Electronic Travel Authorisation",
      "KG": "Electronic Travel Authorisation",
      "KH": "Electronic Travel Authorisation",
      "KR": "Electronic Travel Authorization",
      "KW": "Electronic Travel Authorisation",
      "KZ": "Electronic Travel Authorisation",
      "LA": "Electronic Travel Authorisation",
      "LI": "Electronic Travel Authorization",
      "LK": "Electronic Travel Authorisation",
      "LT": "Electronic Travel Authorization",
      "LU": "Electronic Travel Authorisation",
      "LV": "Electronic Travel Authorisation",
      "MC": "Electronic Travel Authorisation",
      "MD": "Electronic Travel Authorisation",
      "ME": "Electronic Travel Authorisation",
      "MH": "Electronic Travel Authorization",
      "MK": "Electronic Travel Authorisation",
      "MM": "Electronic Travel Authorisation",
      "MN": "Electronic Travel Authorisation",
      "MO": "Electronic Travel Authorisation",
      "MT": "Electronic Travel Authorisation",
      "MX": "Electronic Travel Authorisation",
      "NI": "Electronic Travel Authorisation",
      "NL": "Electronic Travel Authorisation",
      "NO": "Electronic Travel Authorisation",
      "NP": "Electronic Travel Authorisation",
      "NZ": "Electronic Travel Authorisation",
      "OM": "Electronic Travel Authorisation",
      "PA": "Electronic Travel Authorisation",
      "PE": "Electronic Travel Authorisation",
      "PH": "Electronic Travel Authorisation",
      "PK": "Electronic Travel Authorisation",
      "PL": "Electronic Travel Authorisation",
      "PT": "Electronic Travel Authorisation",
      "PW": "Electronic Travel Authorisation",
      "PY": "Electronic Travel Authorisation",
      "QA": "Electronic Travel Authorisation",
      "RO": "Electronic Travel Authorisation",
      "RS": "Electronic Travel Authorisation",
      "RU": "Electronic Travel Authorisation",
      "SA": "Electronic Travel Authorisation",
      "SE": "Electronic Travel Authorisation",
      "SI": "Electronic Travel Authorisation",
      "SK": "Electronic Travel Authorization",
      "SR": "Electronic Travel Authorisation",
      "SV": "Electronic Travel Authorisation",
      "TH": "Electronic Travel Authorisation",
      "TL": "Electronic Travel Authorisation",
      "TM": "Electronic Travel Authorisation",
      "TR": "Electronic Travel Authorisation",
      "TW": "Electronic Travel Authority",
      "UA": "Electronic Travel Authorization",
      "US": "Electronic Travel Authorisation",
      "UY": "Electronic Travel Authorisation",
      "UZ": "Electronic Travel Authorisation",
      "VA": "Electronic Travel Authorisation",
      "VE": "Electronic Travel Authorisation",
      "VN": "Electronic Travel Authorisation",
      "YE": "Electronic Travel Authorisation"
    }
  },
  {
    "destination": "KE",
    "options": [
      "free"
    ],
    "official": "https://etakenya.go.ke/general-information",
    "routes": [
      {
        "title": "Kenya immigration eTA guidance",
        "url": "https://mfa.go.ke/travel-to-kenya"
      }
    ],
    "flags": [
      "Obtain approved Kenya eTA before travel"
    ],
    "condition": "The eTA is permission to travel, not a visa or guarantee of admission. Confirm entry conditions, health requirements and authorized stay with immigration.",
    "verify": "Have Kenyan immigration authorities confirmed that your passport is eligible for the ordinary eTA route without additional authorization?",
    "labelsByPassport": {
      "AF": "Electronic Travel Authorisation",
      "AM": "Electronic Travel Authorisation",
      "AZ": "Electronic Travel Authorisation",
      "IQ": "Electronic Travel Authorisation",
      "KP": "Electronic Travel Authorisation",
      "LB": "Electronic Travel Authorisation",
      "LY": "Electronic Travel Authorisation",
      "SY": "Electronic Travel Authorisation",
      "TJ": "Electronic Travel Authorisation"
    }
  },
  {
    "destination": "KN",
    "options": [
      "free"
    ],
    "official": "https://www.mofa.gov.kn/visa-required-countries-for-entry-2/",
    "flags": [
      "Obtain Saint Kitts and Nevis eTA before travel unless exempt"
    ],
    "condition": "Confirm the permitted stay for your nationality and travel purpose. Resident or other qualifying status may follow a different arrival-form route; admission is decided at the border.",
    "routes": [
      {
        "title": "Government e-Border entry guidance",
        "url": "https://technology.gov.kn/portfolio/kn-travel-2/"
      }
    ],
    "labelsByPassport": {
      "AE": "Electronic Travel Authorisation",
      "AL": "Electronic Travel Authorisation",
      "AR": "ETA",
      "AT": "Electronic Travel Authorisation",
      "AU": "Electronic Travel Authorisation",
      "BD": "Electronic Travel Authorisation",
      "BE": "Electronic Travel Authorisation",
      "BG": "ETA",
      "BH": "Electronic Travel Authorisation",
      "BN": "Electronic Travel Authorisation",
      "BO": "Electronic Travel Authorisation",
      "BY": "Electronic Travel Authorisation",
      "CA": "Electronic Travel Authorisation",
      "CH": "Electronic Travel Authorisation",
      "CO": "Electronic Travel Authorisation",
      "CR": "Electronic Travel Authorisation",
      "CY": "Electronic Travel Authorisation",
      "CZ": "Electronic Travel Authorisation",
      "DE": "ETA",
      "DK": "Electronic Travel Authorisation",
      "EE": "Electronic Travel Authorisation",
      "EG": "Electronic Travel Authorisation",
      "ES": "Electronic Travel Authorisation",
      "FI": "Electronic Travel Authorisation",
      "FJ": "Electronic Travel Authorisation",
      "FR": "ETA",
      "GB": "Electronic Travel Authorisation",
      "GE": "Electronic Travel Authorisation",
      "GH": "Electronic Travel Authorisation",
      "GR": "Electronic Travel Authorization",
      "HR": "Electronic Travel Authorisation",
      "HU": "ETA",
      "ID": "Electronic Travel Authorisation",
      "IE": "Electronic Travel Authorisation",
      "IL": "Electronic Travel Authorisation",
      "IN": "Electronic Travel Authorisation",
      "IS": "Electronic Travel Authorisation",
      "IT": "Electronic Travel Authorisation",
      "JO": "Electronic Travel Authorisation",
      "JP": "Electronic Travel Authorisation",
      "KE": "Electronic Travel Authorisation",
      "KI": "Electronic Travel Authorisation",
      "KR": "Electronic Travel Authorisation",
      "KW": "Electronic Travel Authorisation",
      "LI": "Electronic Travel Authorisation",
      "LK": "Electronic Travel Authorisation",
      "LU": "Electronic Travel Authorisation",
      "LV": "Electronic Travel Authorisation",
      "MC": "Electronic Travel Authorisation",
      "MD": "Electronic Travel Authorisation",
      "ME": "Electronic Travel Authorisation",
      "MH": "Electronic Travel Authorisation",
      "MT": "Electronic Travel Authorisation",
      "MV": "Electronic Travel Authorisation",
      "MW": "Electronic Travel Authorisation",
      "MY": "Electronic Travel Authorisation",
      "NO": "Electronic Travel Authorisation",
      "NR": "Electronic Travel Authorisation",
      "NZ": "Electronic Travel Authorisation",
      "PE": "Electronic Travel Authorisation",
      "PG": "Electronic Travel Authorisation",
      "PL": "Electronic Travel Authorisation",
      "PT": "Electronic Travel Authorisation",
      "PY": "Electronic Travel Authorisation",
      "QA": "Electronic Travel Authorisation",
      "RO": "ETA",
      "RU": "Electronic Travel Authorisation",
      "SA": "Electronic Travel Authorisation",
      "SB": "Electronic Travel Authorisation",
      "SE": "Electronic Travel Authorization",
      "SG": "Electronic Travel Authorisation",
      "SI": "Electronic Travel Authorisation",
      "SK": "Electronic Travel Authorisation",
      "TO": "Electronic Travel Authorisation",
      "TR": "Electronic Travel Authorisation",
      "TV": "Electronic Travel Authorisation",
      "TW": "Electronic Travel Authorisation",
      "UA": "Electronic Travel Authorization",
      "UG": "Electronic Travel Authorisation",
      "US": "Electronic Travel Authorisation",
      "VE": "Electronic Travel Authorisation",
      "VU": "Electronic Travel Authorisation",
      "ZM": "Electronic Travel Authorisation",
      "ZW": "Electronic Travel Authorisation"
    }
  },
  {
    "destination": "NZ",
    "options": [
      "free"
    ],
    "official": "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/",
    "stay": "Usually up to three months, if granted",
    "flags": [
      "Obtain NZeTA before travel unless exempt",
      "Complete the New Zealand Traveller Declaration"
    ],
    "condition": "The eligible visitor visa is granted at the border, not guaranteed; carry onward travel and proof of funds, check health and character requirements.",
    "labelsByPassport": {
      "AD": "Electronic Travel Authority",
      "AE": "Electronic Travel Authority",
      "AR": "NZeTA",
      "AT": "Electronic Travel Authority",
      "BE": "Electronic Travel Authority",
      "BH": "Electronic Travel Authority",
      "BN": "Electronic Travel Authority",
      "CA": "Electronic Travel Authority",
      "CH": "Electronic Travel Authority",
      "CL": "Electronic Travel Authority",
      "CY": "Electronic Travel Authority",
      "CZ": "Electronic Travel Authority",
      "DE": "NZeTA",
      "DK": "Electronic Travel Authority",
      "ES": "Electronic Travel Authority",
      "FI": "Electronic Travel Authority",
      "FR": "NZeTA",
      "HR": "Electronic Travel Authority",
      "HU": "NZeTA",
      "IL": "Electronic Travel Authority",
      "IS": "Electronic Travel Authority",
      "IT": "Electronic Travel Authority",
      "JP": "Electronic Travel Authority",
      "KR": "Electronic Travel Authority",
      "LI": "Electronic Travel Authority",
      "LU": "Electronic Travel Authority",
      "MC": "Electronic Travel Authority",
      "MT": "Electronic Travel Authority",
      "MU": "Electronic Travel Authority",
      "MX": "Electronic Travel Authority",
      "MY": "Electronic Travel Authority",
      "NL": "Electronic Travel Authority",
      "NO": "Electronic Travel Authority",
      "OM": "Electronic Travel Authority",
      "PL": "NZeTA",
      "QA": "Electronic Travel Authority",
      "RO": "NZeTA",
      "SA": "Electronic Travel Authority",
      "SC": "Electronic Travel Authority",
      "SE": "Electronic Travel Authority",
      "SG": "Electronic Travel Authority",
      "SI": "Electronic Travel Authority",
      "SK": "Electronic Travel Authority",
      "SM": "Electronic Travel Authority",
      "UY": "Electronic Travel Authority",
      "VA": "Electronic Travel Authority"
    }
  },
  {
    "destination": "NZ",
    "options": [
      "free"
    ],
    "official": "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/",
    "stay": "Usually up to three months, if granted",
    "flags": [
      "Obtain NZeTA before travel unless exempt",
      "Complete the New Zealand Traveller Declaration"
    ],
    "condition": "Hong Kong resident travelling on BNO passport; alternative qualifying British non-citizen permanent UK residency route must be confirmed separately. The eligible visitor visa is granted at the border, not guaranteed; carry onward travel and proof of funds, check health and character requirements.",
    "verify": "Does your passport and residence status meet this condition: Hong Kong resident travelling on BNO passport; alternative qualifying British non-citizen permanent UK residency route must be confirmed separately.",
    "labelsByPassport": {
      "BNO": "Electronic Travel Authority"
    }
  },
  {
    "destination": "NZ",
    "options": [
      "free"
    ],
    "official": "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/",
    "stay": "Usually up to three months, if granted",
    "flags": [
      "Obtain NZeTA before travel unless exempt",
      "Complete the New Zealand Traveller Declaration"
    ],
    "condition": "Estonian citizens only. The eligible visitor visa is granted at the border, not guaranteed; carry onward travel and proof of funds, check health and character requirements.",
    "verify": "Does your passport and residence status meet this condition: Estonian citizens only.",
    "labelsByPassport": {
      "EE": "Electronic Travel Authority"
    }
  },
  {
    "destination": "NZ",
    "options": [
      "free"
    ],
    "official": "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/",
    "stay": "Usually up to three months, if granted",
    "flags": [
      "Obtain NZeTA before travel unless exempt",
      "Complete the New Zealand Traveller Declaration"
    ],
    "condition": "Greek passport issued on or after 1 January 2006. The eligible visitor visa is granted at the border, not guaranteed; carry onward travel and proof of funds, check health and character requirements.",
    "verify": "Does your passport and residence status meet this condition: Greek passport issued on or after 1 January 2006.",
    "labelsByPassport": {
      "GR": "NZeTA"
    }
  },
  {
    "destination": "NZ",
    "options": [
      "free"
    ],
    "official": "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/",
    "stay": "Up to six months if eligible and granted",
    "flags": [
      "Obtain NZeTA before travel unless exempt",
      "Complete the New Zealand Traveller Declaration"
    ],
    "condition": "UK citizens and other British passport holders who have permanent right of residence in UK; up to six months if qualifying. The eligible visitor visa is granted at the border, not guaranteed; carry onward travel and proof of funds, check health and character requirements.",
    "verify": "Does your passport and residence status meet this condition: UK citizens and other British passport holders who have permanent right of residence in UK; up to six months if qualifying.",
    "labelsByPassport": {
      "GB": "Electronic Travel Authority"
    }
  },
  {
    "destination": "NZ",
    "options": [
      "free"
    ],
    "official": "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/",
    "stay": "Usually up to three months, if granted",
    "flags": [
      "Obtain NZeTA before travel unless exempt",
      "Complete the New Zealand Traveller Declaration"
    ],
    "condition": "Lithuanian citizens only. The eligible visitor visa is granted at the border, not guaranteed; carry onward travel and proof of funds, check health and character requirements.",
    "verify": "Does your passport and residence status meet this condition: Lithuanian citizens only.",
    "labelsByPassport": {
      "LT": "Electronic Travel Authority"
    }
  },
  {
    "destination": "NZ",
    "options": [
      "free"
    ],
    "official": "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/",
    "stay": "Usually up to three months, if granted",
    "flags": [
      "Obtain NZeTA before travel unless exempt",
      "Complete the New Zealand Traveller Declaration"
    ],
    "condition": "Latvian citizens only. The eligible visitor visa is granted at the border, not guaranteed; carry onward travel and proof of funds, check health and character requirements.",
    "verify": "Does your passport and residence status meet this condition: Latvian citizens only.",
    "labelsByPassport": {
      "LV": "Electronic Travel Authority"
    }
  },
  {
    "destination": "NZ",
    "options": [
      "free"
    ],
    "official": "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/",
    "stay": "Usually up to three months, if granted",
    "flags": [
      "Obtain NZeTA before travel unless exempt",
      "Complete the New Zealand Traveller Declaration"
    ],
    "condition": "Macau resident travelling on MSAR passport. The eligible visitor visa is granted at the border, not guaranteed; carry onward travel and proof of funds, check health and character requirements.",
    "verify": "Does your passport and residence status meet this condition: Macau resident travelling on MSAR passport.",
    "labelsByPassport": {
      "MO": "Electronic Travel Authority"
    }
  },
  {
    "destination": "NZ",
    "options": [
      "free"
    ],
    "official": "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/",
    "stay": "Usually up to three months, if granted",
    "flags": [
      "Obtain NZeTA before travel unless exempt",
      "Complete the New Zealand Traveller Declaration"
    ],
    "condition": "Portuguese passport holder with permanent right to live in Portugal. The eligible visitor visa is granted at the border, not guaranteed; carry onward travel and proof of funds, check health and character requirements.",
    "verify": "Does your passport and residence status meet this condition: Portuguese passport holder with permanent right to live in Portugal.",
    "labelsByPassport": {
      "PT": "Electronic Travel Authority"
    }
  },
  {
    "destination": "NZ",
    "options": [
      "free"
    ],
    "official": "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/",
    "stay": "Usually up to three months, if granted",
    "flags": [
      "Obtain NZeTA before travel unless exempt",
      "Complete the New Zealand Traveller Declaration"
    ],
    "condition": "Taiwan permanent resident travelling on Taiwan passport containing personal identity number. The eligible visitor visa is granted at the border, not guaranteed; carry onward travel and proof of funds, check health and character requirements.",
    "verify": "Does your passport and residence status meet this condition: Taiwan permanent resident travelling on Taiwan passport containing personal identity number.",
    "labelsByPassport": {
      "TW": "Electronic Travel Authority"
    }
  },
  {
    "destination": "GH",
    "options": [
      "free"
    ],
    "official": "https://evisa.immigration.gov.gh/visa-information",
    "flags": [
      "Obtain free Ghana ETA before travel"
    ],
    "condition": "The official nationality checker individually confirms a required free single-entry ETA valid for 90 days. Confirm the authorized stay, passport type and current requirements before departure; ETA approval does not guarantee admission.",
    "routes": [
      {
        "title": "Official Ghana ETA applicant guide",
        "url": "https://evisa.immigration.gov.gh/eta-applicant-guide.html"
      }
    ],
    "labelsByPassport": {
      "AO": "Electronic Travel Authorisation (ETA)",
      "BI": "Electronic Travel Authorisation (ETA)",
      "CD": "Electronic Travel Authorisation (ETA)",
      "CF": "Electronic Travel Authorisation (ETA)",
      "CG": "Electronic Travel Authorisation (ETA)",
      "CM": "Electronic Travel Authorisation (ETA)",
      "DJ": "Electronic Travel Authorisation (ETA)",
      "DZ": "ETA (Electronic travel authorization)",
      "EG": "Electronic Travel Authorisation (ETA)",
      "ER": "Electronic Travel Authorisation (ETA)",
      "ET": "Electronic Travel Authorisation (ETA)",
      "GA": "Electronic Travel Authorisation (ETA)",
      "GQ": "Electronic Travel Authorisation (ETA)",
      "KE": "Electronic Travel Authorisation (ETA)",
      "KM": "Electronic Travel Authorisation (ETA)",
      "LS": "Electronic Travel Authorisation (ETA)",
      "MG": "Electronic Travel Authorisation (ETA)",
      "MR": "Electronic Travel Authorisation (ETA)",
      "MU": "Electronic Travel Authorisation (ETA)",
      "MW": "Electronic Travel Authorisation (ETA)",
      "MZ": "Electronic Travel Authorisation (ETA)",
      "NA": "Electronic Travel Authorisation (ETA)",
      "RW": "Electronic Travel Authorisation (ETA)",
      "SC": "Electronic Travel Authorisation (ETA)",
      "SD": "Electronic Travel Authorisation (ETA)",
      "SO": "Electronic Travel Authorisation (ETA)",
      "SS": "Electronic Travel Authorisation (ETA)",
      "SZ": "Electronic Travel Authorisation (ETA)",
      "TD": "Electronic Travel Authorisation (ETA)",
      "TN": "Electronic Travel Authorisation (ETA)",
      "TZ": "Electronic Travel Authorisation (ETA)",
      "UG": "Electronic Travel Authorisation (ETA)",
      "ZA": "Electronic Travel Authorisation (ETA)",
      "ZM": "Electronic Travel Authorisation (ETA)",
      "ZW": "Electronic Travel Authorisation (ETA)",
      "BB": "Electronic Travel Authorisation (ETA)",
      "BS": "Electronic Travel Authorisation (ETA)",
      "DM": "Electronic Travel Authorisation (ETA)",
      "GD": "Electronic Travel Authorisation (ETA)",
      "GY": "Electronic Travel Authorisation (ETA)",
      "JM": "Electronic Travel Authorisation (ETA)",
      "KN": "Electronic Travel Authorisation (ETA)",
      "SG": "Electronic Travel Authorisation (ETA)",
      "TT": "Electronic Travel Authorisation (ETA)",
      "VC": "Electronic Travel Authorisation (ETA)"
    }
  },
  {
    "destination": "ZA",
    "options": [
      "advance"
    ],
    "official": "https://cancilleria.gov.co/politica-exterior/asuntos-bilaterales/africa/sudafrica",
    "condition": "Colombian ordinary passport holders require pre-travel visa or approved authorization. Check whether current South African ETA eligibility and arrival port permit that route; do not assume eligibility from the source label.",
    "replaceGenericZA": true,
    "routes": [
      {
        "title": "South African ETA eligibility",
        "url": "https://eta.dha.gov.za/eta-landing"
      }
    ],
    "labelsByPassport": {
      "CO": "Electronic Travel Authorization"
    }
  },
  {
    "destination": "ZA",
    "options": [
      "advance"
    ],
    "official": "https://pretoria.mfa.gov.rs/en/press-service/activities/changes-entry-requirements-citizens-republic-serbia-travelling-republic-south-africa",
    "condition": "Serbian ordinary passport holders require a visa or approved ETA before travel. ETA may be available for entry through O.R. Tambo, Cape Town, Lanseria or King Shaka airports. Confirm route eligibility; emergency travel documents are excluded.",
    "replaceGenericZA": true,
    "routes": [
      {
        "title": "South African ETA application",
        "url": "https://eta.dha.gov.za/"
      }
    ],
    "labelsByPassport": {
      "RS": "Electronic Travel Authorisation"
    }
  },
  {
    "destination": "CF",
    "options": [
      "advance"
    ],
    "official": "https://www.kdmid.ru/docs/central-african-republic/information-about-the-country/",
    "condition": "Obtain a visa through the Central African Republic embassy before travel; the current availability of the conditional eVisa route was not confirmed.",
    "labelsByPassport": {
      "RU": "Visa required / eVisa (conditional)"
    }
  },
  {
    "destination": "LS",
    "options": [
      "advance"
    ],
    "official": "https://www.kdmid.ru/docs/lesotho/information-about-the-country/",
    "condition": "Apply for a visa before travel; Russian consular guidance says electronic visas were discontinued in 2023. Confirm any updated online route directly with the Lesotho mission.",
    "labelsByPassport": {
      "RU": "Visa required / Online Visa"
    }
  },
  {
    "destination": "ML",
    "options": [
      "advance"
    ],
    "official": "https://www.kdmid.ru/docs/mali/information-about-the-country/",
    "condition": "Obtain a visa in advance through the Malian embassy; Russian consular guidance says visas are not obtainable at Bamako airport. Confirm any online application alternative.",
    "labelsByPassport": {
      "RU": "Visa required / Online visa"
    }
  },
  {
    "destination": "YE",
    "options": [
      "advance"
    ],
    "official": "https://www.kdmid.ru/docs/yemen/information-about-the-country/",
    "condition": "Russian consular guidance requires an entry visa via the Yemeni embassy. Confirm any special eVisa eligibility and route with the authority before travel. Review current security advisories; do not rely on visa approval as an indication of safety.",
    "labelsByPassport": {
      "RU": "Visa required / eVisa (conditional)"
    }
  },
  {
    "destination": "SC",
    "options": [
      "free"
    ],
    "official": "https://ics.gov.sc/permits/visitors-permit",
    "stay": "Visitor permit on arrival, normally up to three months if granted",
    "flags": [
      "Obtain Seychelles Electronic Travel Authorisation before departure"
    ],
    "condition": "Use a recognized valid passport; carry onward or return ticket, confirmed accommodation and sufficient funds. Admission is subject to eligibility.",
    "routes": [
      {
        "title": "Seychelles immigration entry procedures",
        "url": "https://www.ics.gov.sc/index.php/visa-and-travel/visiting-seychelles"
      }
    ],
    "labelsByPassport": {
      "AT": "ETA",
      "BG": "ETA",
      "CH": "ETA",
      "CY": "ETA",
      "ES": "ETA",
      "GR": "ETA",
      "HR": "Electronic Travel Authorisation",
      "HU": "ETA",
      "IR": "Electronic Travel Authorisation",
      "IT": "eTA",
      "MT": "ETA",
      "PT": "ETA",
      "RO": "ETA",
      "YE": "Electronic Travel Authorisation"
    }
  },
  {
    "destination": "MZ",
    "options": [
      "free"
    ],
    "official": "https://evisa.gov.mz/",
    "stay": "Up to 30 days for qualifying tourist trips",
    "flags": [
      "Apply for the Mozambique ETA before travel through the official portal"
    ],
    "condition": "Use a qualifying passport on the official ETA list. Confirm current application fee and processing time; the visa exemption does not remove the pre-travel authorization requirement. Confirm entry requirements for other trip purposes.",
    "routes": [
      {
        "title": "Mozambique embassy visa exemption list",
        "url": "https://embamoc.jp/visas"
      },
      {
        "title": "UK travel advice: updated ETA process",
        "url": "https://www.gov.uk/foreign-travel-advice/mozambique/entry-requirements"
      }
    ],
    "labelsByPassport": {
      "AE": "Electronic Travel Authorization",
      "CA": "Electronic Travel Authorization",
      "CH": "Electronic Travel Authorization",
      "CN": "Electronic Travel Authorization",
      "DE": "Electronic Travel Authorization",
      "GB": "ETA / Visa not required",
      "ID": "Electronic Travel Authorization",
      "IL": "Electronic Travel Authorization",
      "JP": "Electronic Travel Authorization",
      "KR": "Electronic Travel Authorization",
      "RU": "Electronic Travel Authorization",
      "SG": "Electronic Travel Authorization",
      "UA": "Electronic Travel Authorization",
      "US": "Electronic Travel Authorization"
    }
  },
  {
    "destination": "LK",
    "options": [
      "evisa"
    ],
    "official": "https://www.immigration.gov.lk/pages_e.php?id=60",
    "stay": "30 days, double entry under the published tourist visa scheme",
    "flags": [
      "Obtain Sri Lanka tourist visa (ETA) before travel"
    ],
    "condition": "Eligible nationals receive a no-fee tourist visa under the scheme effective May 25, 2026. Check current eligibility, passport and admission requirements.",
    "routes": [
      {
        "title": "Sri Lanka official ETA application",
        "url": "https://www.eta.gov.lk/"
      }
    ],
    "labelsByPassport": {
      "DE": "Electronic Travel Authorization",
      "GB": "ETA",
      "IR": "Electronic Travel Authorisation",
      "NZ": "Electronic Travel Authorisation"
    }
  },
  {
    "destination": "LK",
    "options": [
      "evisa"
    ],
    "official": "https://www.immigration.gov.lk/pages_e.php?id=60",
    "flags": [
      "Obtain Sri Lanka tourist visa (ETA) before travel"
    ],
    "condition": "Current Sri Lanka immigration guidance requires foreign visitors to obtain ETA before arrival. Check nationality-specific application procedures, approvals, fee and authorized stay; no free-of-charge scheme or guarantee of issuance assumed.",
    "routes": [
      {
        "title": "Official Sri Lanka ETA portal and application alerts",
        "url": "https://www.eta.gov.lk/"
      }
    ],
    "labelsByPassport": {
      "AL": "Electronic Travel Authorisation",
      "AO": "Electronic Travel Authorization",
      "BB": "Electronic Travel Authorization",
      "CF": "Electronic Travel Authorization",
      "DZ": "Electronic Travel Authorization",
      "KN": "Electronic Travel Authorization",
      "LC": "Electronic Travel Authorization",
      "LY": "Electronic Travel Authorization",
      "MD": "Electronic Travel Authorization",
      "RO": "Electronic Travel Authorisation",
      "SI": "Electronic Travel Authorisation",
      "SM": "Electronic Travel Authorization",
      "ST": "Electronic Travel Authorization",
      "TD": "Electronic Travel Authorization",
      "TG": "Electronic Travel Authorization",
      "TT": "Electronic Travel Authorization",
      "TZ": "Electronic Travel Authorization",
      "UA": "Electronic Travel Authorization",
      "UG": "Electronic Travel Authorization"
    }
  },
  {
    "destination": "CA",
    "options": [
      "free"
    ],
    "official": "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/check-visa-eta.html",
    "condition": "Use an eligible national passport (Israel: national Israeli passport). Canadian eTA is required for air travel and certain non-cruise boats from Saint-Pierre-et-Miquelon, generally not for other land or sea arrivals.",
    "flags": [
      "Check whether a Canadian eTA is required for your arrival route"
    ],
    "labelsByPassport": {
      "AE": "Electronic Travel Authorization",
      "AU": "Electronic Travel Authorization",
      "HR": "Electronic Travel Authorization",
      "IL": "Electronic Travel Authority",
      "JP": "Electronic Travel Authorization",
      "KR": "Electronic Travel Authorization",
      "PG": "Electronic Travel Authorization",
      "PT": "eTA",
      "QA": "Electronic Travel Authorization",
      "SB": "Electronic Travel Authorization",
      "SG": "Electronic Travel Authority",
      "SM": "Electronic Travel Authorization"
    }
  },
  {
    "destination": "PR",
    "options": [
      "free"
    ],
    "official": "https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visa-waiver-program.html",
    "stay": "Up to 90 days under the Visa Waiver Program",
    "flags": [
      "Obtain ESTA before international travel if using the Visa Waiver Program"
    ],
    "condition": "Use an eligible electronic passport (UK: qualifying British citizen passport with unrestricted right of permanent abode in the UK). Check VWP travel history, dual nationality, prior visa or admission refusals, and other eligibility restrictions. ESTA is not a guarantee of admission.",
    "routes": [
      {
        "title": "CBP: ESTA applies to Puerto Rico",
        "url": "https://cbpcomplaints.cbp.gov/s/article/Article-1441?language=en_US"
      }
    ],
    "labelsByPassport": {
      "AU": "Electronic System for Travel Authorization",
      "CL": "Electronic System for Travel Authorization",
      "CZ": "Electronic System for Travel Authorization",
      "DE": "Electronic System for Travel Authorization",
      "GB": "Electronic System for Travel Authorization",
      "IL": "Electronic System for Travel Authorization",
      "JP": "Electronic System for Travel Authorization",
      "KR": "Electronic System for Travel Authorization",
      "NZ": "Electronic System for Travel Authorization",
      "QA": "Electronic System for Travel Authorization",
      "SG": "Electronic System for Travel Authorization"
    }
  },
  {
    "destination": "VI",
    "options": [
      "free"
    ],
    "official": "https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visa-waiver-program.html",
    "stay": "Up to 90 days under the Visa Waiver Program",
    "flags": [
      "Obtain ESTA before international travel if using the Visa Waiver Program"
    ],
    "condition": "Use an eligible electronic passport (UK: qualifying British citizen passport with unrestricted right of permanent abode in the UK). Check VWP travel history, dual nationality, prior visa or admission refusals, and other eligibility restrictions. ESTA is not a guarantee of admission.",
    "routes": [
      {
        "title": "CBP: ESTA applies to the U.S. Virgin Islands",
        "url": "https://cbpcomplaints.cbp.gov/s/article/Article-1441?language=en_US"
      }
    ],
    "labelsByPassport": {
      "AU": "Electronic System for Travel Authorization",
      "CL": "Electronic System for Travel Authorization",
      "CZ": "Electronic System for Travel Authorization",
      "DE": "Electronic System for Travel Authorization",
      "GB": "Electronic System for Travel Authorization",
      "JP": "Electronic System for Travel Authorization",
      "KR": "Electronic System for Travel Authorization",
      "NZ": "Electronic System for Travel Authorization",
      "QA": "Electronic System for Travel Authorization",
      "SG": "Electronic System for Travel Authorization"
    }
  },
  {
    "destination": "GU",
    "options": [
      "free"
    ],
    "official": "https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visa-waiver-program.html",
    "stay": "Up to 90 days under the Visa Waiver Program",
    "flags": [
      "Obtain ESTA before international travel if using the Visa Waiver Program"
    ],
    "condition": "Use an eligible electronic passport and check all VWP eligibility requirements. The separate Guam/CNMI waiver is a different route with its own eligibility and 45-day limit; do not rely on it without checking.",
    "routes": [
      {
        "title": "CBP: Guam/CNMI versus regular VWP",
        "url": "https://cbpcomplaints.cbp.gov/s/article/Article-1441?language=en_US"
      }
    ],
    "labelsByPassport": {
      "CH": "Electronic System for Travel Authorization",
      "CL": "Electronic System for Travel Authorization",
      "CZ": "Electronic System for Travel Authorization",
      "QA": "Electronic System for Travel Authorization"
    }
  },
  {
    "destination": "MP",
    "options": [
      "free"
    ],
    "official": "https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visa-waiver-program.html",
    "stay": "Up to 90 days under the Visa Waiver Program",
    "flags": [
      "Obtain ESTA before international travel if using the Visa Waiver Program"
    ],
    "condition": "Use an eligible electronic passport and check all VWP eligibility requirements. The separate Guam/CNMI waiver is a different route with its own eligibility and 45-day limit; do not rely on it without checking.",
    "routes": [
      {
        "title": "CBP: Guam/CNMI versus regular VWP",
        "url": "https://cbpcomplaints.cbp.gov/s/article/Article-1441?language=en_US"
      }
    ],
    "labelsByPassport": {
      "CL": "Electronic System for Travel Authorization",
      "CZ": "Electronic System for Travel Authorization",
      "QA": "Electronic System for Travel Authorization"
    }
  },
  {
    "destination": "AU",
    "options": [
      "evisa"
    ],
    "official": "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601",
    "stay": "Up to three months per visit",
    "flags": [
      "Apply for Australian ETA subclass 601 visa before travel"
    ],
    "condition": "Travel on a qualifying British National (Overseas) passport; this ETA is a visa, not a visa exemption.",
    "labelsByPassport": {
      "BNO": "Electronic Travel Authority"
    }
  },
  {
    "destination": "AU",
    "options": [
      "evisa"
    ],
    "official": "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/evisitor-651",
    "stay": "Up to three months per visit",
    "flags": [
      "Apply for Australian eVisitor subclass 651 visa before travel"
    ],
    "condition": "Passport must identify the holder as a Vatican City (Holy See) national.",
    "labelsByPassport": {
      "VA": "eVisitor"
    }
  },
  {
    "destination": "CX",
    "options": [
      "evisa"
    ],
    "official": "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601",
    "stay": "For international entry, up to three months per visit on an ETA visa",
    "flags": [
      "Obtain the applicable Australian visa before entering from outside Australia"
    ],
    "condition": "Normal Australian entry rules apply when arriving from abroad; no separate visa is required for travel from the Australian mainland, where government-issued ID is required.",
    "routes": [
      {
        "title": "Australian Government: Christmas Island travel",
        "url": "https://www.infrastructure.gov.au/territories-regions/territories/indian-ocean-territories-christmas-island-and-cocos-keeling-islands/christmas-island/christmas-island-travel-information"
      }
    ],
    "labelsByPassport": {
      "CH": "Electronic Travel Authority",
      "JP": "Electronic Travel Authority",
      "KR": "Electronic Travel Authority",
      "US": "Electronic Travel Authority"
    }
  },
  {
    "destination": "CC",
    "options": [
      "evisa"
    ],
    "official": "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601",
    "stay": "For international entry, up to three months per visit on an ETA visa",
    "flags": [
      "Obtain the applicable Australian visa before entering from outside Australia"
    ],
    "condition": "Australian visas are required when arriving directly from abroad; domestic travel from Australia does not require a separate visa. Check travel documents and route.",
    "routes": [
      {
        "title": "Australian Government: Cocos (Keeling) entry requirements",
        "url": "https://ais-af.airforce.gov.au/sites/default/files/current-cycle-products/2612%20GPA%20%28effective%2026%20NOV%2026%29.pdf"
      }
    ],
    "labelsByPassport": {
      "JP": "Electronic Travel Authority",
      "KR": "Electronic Travel Authority",
      "US": "Electronic Travel Authority"
    }
  },
  {
    "destination": "GH",
    "options": [
      "free"
    ],
    "official": "https://evisa.immigration.gov.gh/visa-information",
    "flags": [
      "Obtain free Ghana ETA before travel"
    ],
    "condition": "The official nationality checker confirms a Caribbean visa waiver with required free single-entry ETA valid for 90 days. Confirm authorized stay, passport validity and current requirements before departure; ETA approval is not guaranteed admission.",
    "routes": [
      {
        "title": "Official Ghana ETA applicant guide",
        "url": "https://evisa.immigration.gov.gh/eta-applicant-guide.html"
      }
    ],
    "labelsByPassport": {
      "AG": "Electronic Travel Authorisation (ETA)",
      "LC": "Electronic Travel Authorisation (ETA)"
    }
  },
  {
    "destination": "AU",
    "options": [
      "denied"
    ],
    "official": "https://www.legislation.gov.au/F2018L01043/latest/text",
    "condition": "Ordinary Somali passports and travel documents cannot meet the passport requirement of Public Interest Criterion 4021(a) for the subclass 600 visitor visa. An individual exception under 4021(b) may apply if requiring a passport would be unreasonable; an accepted alternative passport may also change eligibility. Confirm with Australian Home Affairs before travel. This is a document restriction, not a blanket nationality ban.",
    "routes": [
      {
        "title": "Migration Regulations 1994, subclass 600 (clause 600.213)",
        "url": "https://www.legislation.gov.au/F1996B03551/2026-11-03/2026-11-03/text/original/epub/OEBPS/document_2/document_2.html"
      },
      {
        "title": "Migration Regulations 1994, Schedule 4 criterion 4021",
        "url": "https://www.legislation.gov.au/F1996B03551/2026-11-03/2026-11-03/text/original/pdf/3#page=162"
      }
    ],
    "labelsByPassport": {
      "SO": "Admission restricted"
    }
  },
  {
    "destination": "PK",
    "options": [
      "evisa"
    ],
    "official": "https://dgip.gov.pk/visa/categories.php",
    "flags": [
      "Obtain an approved Pakistan tourist visa or eligible prior-arrival authorization before travel"
    ],
    "condition": "Pakistan immigration lists all twelve nationalities for eVisa. Apply using the official online visa system; check current eligibility for the Visa Prior to Arrival category, required documents, fee and permitted stay. Electronic authorization is not visa-free admission.",
    "routes": [
      {
        "title": "Pakistan Online Visa System",
        "url": "https://visa.nadra.gov.pk/"
      },
      {
        "title": "Pakistan MFA VPA announcement",
        "url": "https://mofa.gov.pk/press-releases/the-pakistani-government-has-launched-the-visa-prior-to-arrival-vpa-category?mission=brussels-belgium"
      }
    ],
    "labelsByPassport": {
      "AO": "Electronic Travel Authorization",
      "BB": "Electronic Travel Authorization",
      "BS": "Electronic Travel Authorization",
      "BW": "Electronic Travel Authorization",
      "CR": "Electronic Travel Authorization",
      "GH": "Electronic Travel Authorization",
      "GM": "Electronic Travel Authorization",
      "LC": "Electronic Travel Authorization",
      "MC": "Electronic Travel Authorization",
      "RW": "Electronic Travel Authorization",
      "TT": "Electronic Travel Authorization",
      "TZ": "Electronic Travel Authorization"
    }
  },
  {
    "destination": "NF",
    "options": [
      "evisa"
    ],
    "official": "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601",
    "flags": [
      "Obtain Australian ETA subclass 601 visa before travel from outside Australia"
    ],
    "condition": "When entering from abroad, Australian immigration applies and non-citizens need an Australian visa in advance. These passports are eligible for ETA subclass 601. Domestic travel from the Australian mainland requires photographic government ID, not a separate passport or visa.",
    "routes": [
      {
        "title": "Norfolk Island government travel information",
        "url": "https://www.infrastructure.gov.au/territories-regions-cities/territories/norfolk-island/travel-information"
      },
      {
        "title": "Australian AIP immigration instructions",
        "url": "https://www.airservicesaustralia.com/aip/current/aip/complete_03SEP2026.pdf#page=96"
      }
    ],
    "labelsByPassport": {
      "JP": "Electronic Travel Authority",
      "KR": "Electronic Travel Authority",
      "US": "Electronic Travel Authority"
    }
  },
  {
    "destination": "NF",
    "options": [
      "evisa"
    ],
    "official": "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/evisitor-651",
    "flags": [
      "Obtain Australian eVisitor subclass 651 visa before entering from abroad"
    ],
    "condition": "When entering from abroad, Australian immigration applies. Italian and Norwegian citizens with valid national passports are eligible for eVisitor. Domestic travel from the Australian mainland requires government photographic ID, not a separate passport or visa.",
    "routes": [
      {
        "title": "Norfolk Island government travel information",
        "url": "https://www.infrastructure.gov.au/territories-regions-cities/territories/norfolk-island/travel-information"
      },
      {
        "title": "Australian AIP immigration instructions",
        "url": "https://www.airservicesaustralia.com/aip/current/aip/complete_03SEP2026.pdf#page=96"
      }
    ],
    "labelsByPassport": {
      "IT": "eVisitor",
      "NO": "eVisitor"
    }
  },
  {
    "destination": "GG",
    "options": [
      "free"
    ],
    "official": "https://www.gov.uk/guidance/check-when-you-can-get-an-electronic-travel-authorisation-eta",
    "flags": [
      "Get an approved UK/Crown Dependencies ETA before travel if required"
    ],
    "condition": "Czechia is on the ETA-eligible list. Visits may be permitted for up to six months. Check the entry route and Common Travel Area exceptions; a valid recognized ETA or relevant immigration permission may satisfy the requirement. ETA is not a visa or assurance of admission.",
    "routes": [
      {
        "title": "Destination/UK government guidance",
        "url": "https://www.gov.uk/eta"
      },
      {
        "title": "ETA exceptions",
        "url": "https://www.gov.uk/eta/when-not-need-eta"
      }
    ],
    "labelsByPassport": {
      "CZ": "Electronic Travel Authorisation"
    }
  },
  {
    "destination": "IM",
    "options": [
      "free"
    ],
    "official": "https://www.gov.uk/guidance/check-when-you-can-get-an-electronic-travel-authorisation-eta",
    "flags": [
      "Get an approved UK/Crown Dependencies ETA before travel if required"
    ],
    "condition": "Czechia is on the ETA-eligible list. Visits may be permitted for up to six months. Check the entry route and Common Travel Area exceptions; a valid recognized ETA or relevant immigration permission may satisfy the requirement. ETA is not a visa or assurance of admission.",
    "routes": [
      {
        "title": "Destination/UK government guidance",
        "url": "https://www.gov.im/categories/travel-traffic-and-motoring/immigration/news/?altTemplate=ViewCategorisedNews&id=200906"
      },
      {
        "title": "ETA exceptions",
        "url": "https://www.gov.uk/eta/when-not-need-eta"
      }
    ],
    "labelsByPassport": {
      "CZ": "Electronic Travel Authorisation"
    }
  },
  {
    "destination": "JE",
    "options": [
      "free"
    ],
    "official": "https://www.gov.uk/guidance/check-when-you-can-get-an-electronic-travel-authorisation-eta",
    "flags": [
      "Get an approved UK/Crown Dependencies ETA before travel if required"
    ],
    "condition": "Czechia is on the ETA-eligible list. Visits may be permitted for up to six months. Check the entry route and Common Travel Area exceptions; a valid recognized ETA or relevant immigration permission may satisfy the requirement. ETA is not a visa or assurance of admission.",
    "routes": [
      {
        "title": "Destination/UK government guidance",
        "url": "https://www.gov.je/Travel/InformationAdvice/Visitors/Pages/GetETA.aspx"
      },
      {
        "title": "ETA exceptions",
        "url": "https://www.gov.uk/eta/when-not-need-eta"
      }
    ],
    "labelsByPassport": {
      "CZ": "Electronic Travel Authorisation"
    }
  },
  {
    "destination": "KN",
    "options": [
      "free"
    ],
    "official": "https://www.mofa.gov.kn/visa-required-countries-for-entry-2/",
    "flags": [
      "Obtain Saint Kitts and Nevis eTA before travel unless exempt"
    ],
    "condition": "All five were checked against the complete live official list of 67 visa-required nationalities and are not listed. The government eTA applies to non-exempt visitors. Confirm permitted stay and passport category; entry is decided at the border.",
    "routes": [
      {
        "title": "Government e-Border entry guidance",
        "url": "https://technology.gov.kn/portfolio/kn-travel-2/"
      },
      {
        "title": "China MFA ordinary-passport guidance",
        "url": "https://cs.mfa.gov.cn/zggmcg/ljmdd/bmz_655327/sjchnws_657269/"
      },
      {
        "title": "South Africa DIRCO travel information",
        "url": "https://dirco.gov.za/bilateral-relations/"
      }
    ],
    "labelsByPassport": {
      "CN": "Electronic Travel Authorisation",
      "CU": "Electronic Travel Authorisation",
      "MK": "Electronic Travel Authorisation",
      "VA": "Electronic Travel Authorisation",
      "ZA": "Electronic Travel Authorisation"
    }
  },
  {
    "destination": "MA",
    "options": [
      "free"
    ],
    "official": "https://passport.mfa.gov.gh/visa-free-countries",
    "flags": [
      "Obtain free Morocco electronic travel authorization (AEVM) before travel"
    ],
    "condition": "Ghana MFA lists the ordinary-passport waiver with a required free ETA. Confirm the current route, permitted stay and documentation with Moroccan authorities; the live Accès Maroc eligibility form produced a technical error during this review.",
    "routes": [
      {
        "title": "Morocco official eligibility portal",
        "url": "https://www.acces-maroc.ma/"
      },
      {
        "title": "2026 African Development Bank visa openness report",
        "url": "https://vcda.afdb.org/system/files/report/2026AVOI-final_R10dec26.pdf#page=40"
      }
    ],
    "labelsByPassport": {
      "GH": "Electronic Travel Authorization"
    }
  },
  {
    "destination": "SA",
    "options": [
      "evisa"
    ],
    "official": "https://visa.visitsaudi.com/Home/TermsConditions?googsrc=ai-uk",
    "flags": [
      "Check current tourist eVisa or electronic authorization route before travel"
    ],
    "condition": "Saudi Ministry of Tourism lists United Kingdom citizens as eligible for tourist eVisa. British citizen passport holders may also use other authorization routes under current UK guidance. Check current route, conditions, authorized stay and insurance; Hajj requires a separate visa.",
    "routes": [
      {
        "title": "UK official Saudi entry information",
        "url": "https://www.gov.uk/foreign-travel-advice/saudi-arabia/entry-requirements"
      }
    ],
    "labelsByPassport": {
      "GB": "Electronic Travel Authorization"
    }
  },
  {
    "destination": "SO",
    "options": [
      "evisa"
    ],
    "official": "https://www.immigration.gov.so/news/somalia-launches-e-visa-etas-system",
    "flags": [
      "Obtain Somalia electronic entry authorization before departure"
    ],
    "condition": "Federal Somalia immigration requires foreign nationals to obtain online entry authorization in advance from 1 September 2025. This is an eVisa/ETAS, not a visa waiver. Verify the exact destination, port and jurisdiction, as Somaliland maintains separate entry arrangements. Check current security advice independently.",
    "routes": [
      {
        "title": "Official ETAS portal",
        "url": "https://etas.gov.so/"
      }
    ],
    "labelsByPassport": {
      "KW": "Electronic travel Authorisation"
    }
  },
  {
    "destination": "MX",
    "options": [
      "evisa",
      "advance"
    ],
    "official": "https://embamex.sre.gob.mx/ucrania/index.php/servicios-consulares/visa-electronica",
    "flags": [
      "Obtain Mexican SAE electronic authorization before flying, or an appropriate visa for other arrival routes"
    ],
    "condition": "Ukrainian ordinary passport holders require a visa unless independently exempt. The SAE is available for qualifying travel by air only; confirm airline participation and obtain a consular visa for land or sea entry when no exemption applies. The stay is determined at admission.",
    "routes": [
      {
        "title": "Mexican Embassy in Japan visa information",
        "url": "https://embamex.sre.gob.mx/japon/index.php/en/visas-en"
      },
      {
        "title": "Mexican SAE portal",
        "url": "https://www.inm.gob.mx/sae/publico/solicitud.html"
      }
    ],
    "labelsByPassport": {
      "UA": "Electronic Travel Authorization"
    }
  },
  {
    "destination": "AS",
    "options": [
      "advance"
    ],
    "official": "https://legalaffairs.as.gov/visitor-visa-home",
    "flags": [
      "Obtain the applicable American Samoa visitor permit in advance"
    ],
    "condition": "Taiwan passport holders qualifying for the US Visa Waiver Program may apply online for the separate American Samoa 30-day nonextendable permit; passport without national ID number requires locally sponsored permit unless another qualifying route applies. Taiwan consular guidance confirms this distinction. A qualifying short cruise visit may have separate transit procedures. Do not use ESTA alone.",
    "routes": [
      {
        "title": "30-day visitor permit",
        "url": "https://legalaffairs.as.gov/usvisa30day"
      },
      {
        "title": "Taiwan consular travel advice",
        "url": "https://www.boca.gov.tw/sp-foof-countrycp-01-284-cd545-02-1.html"
      }
    ],
    "labelsByPassport": {
      "TW": "Electronic Travel Authorization"
    }
  },
  {
    "destination": "IL",
    "options": [
      "free"
    ],
    "official": "https://embassies.gov.il/kishinev/en/services/foreign-citizens/application-eta-il-approval",
    "flags": [
      "Obtain approved ETA-IL before travel"
    ],
    "condition": "Moldovan nationals with biometric passports may use ETA-IL for visa-exempt short visits; non-biometric passport holders need a tourist visa in advance. Check the passport type and admission conditions.",
    "routes": [
      {
        "title": "PIBA ETA-IL help centre",
        "url": "https://israel-entry.piba.gov.il/get-help"
      }
    ],
    "labelsByPassport": {
      "MD": "Electronic Travel Authorization"
    },
    "verify": "Do you hold a biometric Moldovan national passport?"
  },
  {
    "destination": "CA",
    "options": [
      "free"
    ],
    "official": "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/entry-requirements-country.html",
    "flags": [
      "Obtain Canadian eTA before flying if required"
    ],
    "condition": "Taiwanese travelers with an ordinary passport issued by Taiwan MFA containing personal identification number are visa exempt, but require eTA for arrival by air. Other Taiwanese passports require a visa. Verify travel route and specific passport conditions.",
    "routes": [
      {
        "title": "IRCC official eligibility checker",
        "url": "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/check-visa-eta.html"
      }
    ],
    "labelsByPassport": {
      "TW": "Electronic Travel Authority"
    },
    "verify": "Does your ordinary Taiwan MFA passport contain your personal identification number?"
  }
];

const refreshGroupByPair = new Map(refreshGroupEvidence.flatMap(group =>
  Object.keys(group.labelsByPassport).map(passport => [group.destination + ':' + passport, group])));

// Exact captured raw-rule adjudications; never match a different source revision.
const rawPriorityInitialEvidence = [
  {
    "passport": "PK",
    "destination": "IN",
    "new": {
      "options": [
        "denied"
      ],
      "notes": [
        "Visa services for Pakistani nationals are suspended as of 24 April 2025, with existing visas revoked effective 27 April 2025 (29 April 2025 for medical visas), excluding diplomatic and official visas as well as existing Long Term Visas (LTVs) issued to Hindu Pakistani nationals.",
        "Under standard baseline rules, tourist visas are not issued to Pakistani citizens; all applications involving Pakistani nationals or persons of Pakistani origin undergo a 100% prior reference process requiring clearance from the Ministry of Home Affairs.",
        "Pakistani nationals holding dual citizenship must apply exclusively on their Pakistani passport.",
        "Foreign passport holders of Pakistani origin (including those with Pakistani spouses, parents, or grandparents) are subject to the same prior clearance and must submit supporting documents such as a NICOP or a Citizenship Renunciation Certificate."
      ],
      "sourceText": "Admission refused"
    },
    "result": {
      "options": [
        "denied"
      ],
      "official": "https://cdn.s3waas.gov.in/s322fb0cee7e1f3bde58293de743871417/uploads/2025/05/2025050590.pdf",
      "condition": "India suspended visa services for Pakistani nationals in April 2025 and revoked most existing visas. Ordinary tourism is not an available route under that order; exceptions for particular official and long-term visas are not a general admission ban.",
      "notes": [
        "India suspended visa services for Pakistani nationals in April 2025 and revoked most existing visas. Ordinary tourism is not an available route under that order; exceptions for particular official and long-term visas are not a general admission ban."
      ],
      "viaDocument": false
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "TW",
    "destination": "KI",
    "new": {
      "options": [
        "advance"
      ],
      "notes": [
        "Despite the Timatic system suggested that passengers must have a valid visa issued by Kiribati, serveral news coverage reported that Kiribati do not recognizes Taiwanese passports and therefore does not issue visas to Taiwanese citizens."
      ],
      "condition": "Despite the Timatic system suggested that passengers must have a valid visa issued by Kiribati, serveral news coverage reported that Kiribati do not recognizes Taiwanese passports and therefore does not issue visas to Taiwanese citizens.",
      "sourceText": "Visa required"
    },
    "result": {
      "options": [
        "pending"
      ],
      "official": "https://www.boca.gov.tw/sp-foof-countrycp-02-6-924c7-02-1.html",
      "condition": "Taiwan consular advice says a visa is needed, but subsequent reporting disputes whether Kiribati accepts Taiwanese passport visa applications. Confirm recognition and issuance before travel.",
      "notes": [
        "Taiwan consular advice says a visa is needed, but subsequent reporting disputes whether Kiribati accepts Taiwanese passport visa applications. Confirm recognition and issuance before travel."
      ],
      "viaDocument": false,
      "reason": "Confirm the current passport-specific tourist entry route with the official authority before booking.",
      "routes": [
        {
          "title": "Kiribati official entry information",
          "url": "https://kiribatitourism.gov.ki/entry-requirements-visa-info"
        }
      ]
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "TW",
    "destination": "VE",
    "new": {
      "options": [
        "advance"
      ],
      "notes": [
        "Passengers must have a valid visa issued by Venezuela.",
        "Despite the Timatic system suggested, Venezuela usually does not issue business and travel visas to Taiwanese citizens due to the influence of the Chinese government."
      ],
      "condition": "Passengers must have a valid visa issued by Venezuela.",
      "sourceText": "Visa required"
    },
    "result": {
      "options": [
        "pending"
      ],
      "official": "https://www.boca.gov.tw/sp-foof-countrycp-02-205-20209-02-1.html",
      "condition": "Taiwan consular advice reports that Venezuela generally does not issue tourist or business visas to Taiwanese passport holders. Do not assume a normal visa application is available.",
      "notes": [
        "Taiwan consular advice reports that Venezuela generally does not issue tourist or business visas to Taiwanese passport holders. Do not assume a normal visa application is available."
      ],
      "viaDocument": false,
      "reason": "Confirm the current passport-specific tourist entry route with the official authority before booking.",
      "routes": [
        {
          "title": "Venezuela tourist visa authority",
          "url": "https://mppre.gob.ve/detalle_turismo/2"
        }
      ]
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "PG",
    "destination": "AE",
    "new": {
      "options": [
        "free"
      ],
      "notes": [
        "May apply using 'Smart service'."
      ],
      "stay": "90 days",
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "pending"
      ],
      "official": "https://www.pmnec.gov.pg/png-and-uae-elevate-bilateral-relations-with-landmark-visa-waiver-agreement/",
      "condition": "The bilateral announcement describes up to 30 days without a pre-arranged visa or with visa on arrival; 90 days and the exact implementation route are not established.",
      "notes": [
        "The bilateral announcement describes up to 30 days without a pre-arranged visa or with visa on arrival; 90 days and the exact implementation route are not established."
      ],
      "viaDocument": false,
      "reason": "Confirm the current passport-specific tourist entry route with the official authority before booking.",
      "routes": [
        {
          "title": "UAE visa exemptions",
          "url": "https://www.mofa.gov.ae/en/visa-exemptions-for-non-citizen"
        }
      ]
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "JO",
    "destination": "AZ",
    "new": {
      "options": [
        "free"
      ],
      "notes": [
        "\"visa exempt for a maximum allowed stay of 90 days within a 180-day period\".",
        "Due to a state of war with Armenia, the Government of Azerbaijan bans the entry of citizens from Armenia, as well as citizens of any other country who are of Armenian descent, to the Republic of Azerbaijan (though there have been exceptions, notably for Armenia's participation at the 2015 European Games held in Azerbaijan).",
        "The government of Azerbaijan strictly bans any visit of foreign citizens to the separatist region of Nagorno-Karabakh (the de facto Nagorno-Karabakh Republic), its surrounding territories and the Azerbaijani exclaves of Karki, Yuxarı Əskipara, Barxudarlı and Sofulu which are de jure part of Azerbaijan but under control of Armenia, without prior consent of the Government of Azerbaijan. Foreign citizens who enter these occupied territories, will be permanently banned from entering the Republic of Azerbaijan and will be included into the \"list of persona non grata\"."
      ],
      "cumulative": true,
      "stay": "90 days",
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "free"
      ],
      "official": "https://amman.mfa.gov.az/en/news/azerbaycan-ve-iordaniya-vetendaslari-ucun-qarsiliqli-viza-telebi-legv-edilib",
      "condition": "From 22 November 2026, ordinary permanent Jordanian passports bearing a national number qualify for the bilateral short-stay waiver.",
      "notes": [
        "From 22 November 2026, ordinary permanent Jordanian passports bearing a national number qualify for the bilateral short-stay waiver."
      ],
      "viaDocument": false,
      "stay": "90 days in any 180 days",
      "routes": [
        {
          "title": "Jordan official news agency",
          "url": "https://org.petra.gov.jo/Include/InnerPage.jsp?ID=93208&lang=en&name=en_news"
        }
      ]
    },
    "expires": null,
    "verify": "Does your ordinary permanent Jordanian passport bear a national number?"
  },
  {
    "passport": "JP",
    "destination": "AZ",
    "new": {
      "options": [
        "free"
      ],
      "notes": [
        "As of 1 July 2026 to 30 June 2027, temporary visa-free for South Korean and Japanese.",
        "Upon arrival at the any international airport, visitors can obtain visa through a kiosk.",
        "e-Visa fee is free."
      ],
      "stay": "30 days",
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "free"
      ],
      "official": "https://www.tokyo.mfa.gov.az/en/content/36/view",
      "condition": "Temporary waiver: at most three entries during the one-year period beginning 1 July 2026, up to 30 days each. Confirm that your trip falls within this period and entry limit.",
      "notes": [
        "Temporary waiver: at most three entries during the one-year period beginning 1 July 2026, up to 30 days each. Confirm that your trip falls within this period and entry limit."
      ],
      "viaDocument": false,
      "stay": "30 days per entry; max three entries during waiver period"
    },
    "expires": "2027-07-01T00:00:00+04:00",
    "verify": "Will your trip be within the waiver period and within the three-entry limit?"
  },
  {
    "passport": "AE",
    "destination": "GI",
    "new": {
      "options": [
        "free"
      ],
      "notes": [
        "De facto part of the Schengen Area."
      ],
      "cumulative": true,
      "stay": "90 days within any 180 days",
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "pending"
      ],
      "official": "https://www.gibraltar.gov.gi/press-releases/technical-notice-reminder-concerning-visa-arrangements-5582026-12201",
      "condition": "Gibraltar applies new Schengen-aligned short-stay visa arrangements from 15 July 2026. Check current Gibraltar implementation and travel-document conditions. The local nationality appendix could not be independently read; do not rely on the proposed classification alone.",
      "notes": [
        "Gibraltar applies new Schengen-aligned short-stay visa arrangements from 15 July 2026. Check current Gibraltar implementation and travel-document conditions. The local nationality appendix could not be independently read; do not rely on the proposed classification alone."
      ],
      "viaDocument": false,
      "reason": "Confirm the current passport-specific tourist entry route with the official authority before booking.",
      "routes": [
        {
          "title": "EU visa nationality regulation",
          "url": "https://eur-lex.europa.eu/eli/reg/2018/1806/2025-02-03/eng"
        }
      ]
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "DM",
    "destination": "GI",
    "new": {
      "options": [
        "free"
      ],
      "notes": [
        "De facto part of Schengen as of July 15, 2026."
      ],
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "pending"
      ],
      "official": "https://www.gibraltar.gov.gi/press-releases/technical-notice-reminder-concerning-visa-arrangements-5582026-12201",
      "condition": "Gibraltar applies new Schengen-aligned short-stay visa arrangements from 15 July 2026. Check current Gibraltar implementation and travel-document conditions. The local nationality appendix could not be independently read; do not rely on the proposed classification alone.",
      "notes": [
        "Gibraltar applies new Schengen-aligned short-stay visa arrangements from 15 July 2026. Check current Gibraltar implementation and travel-document conditions. The local nationality appendix could not be independently read; do not rely on the proposed classification alone."
      ],
      "viaDocument": false,
      "reason": "Confirm the current passport-specific tourist entry route with the official authority before booking.",
      "routes": [
        {
          "title": "EU visa nationality regulation",
          "url": "https://eur-lex.europa.eu/eli/reg/2018/1806/2025-02-03/eng"
        }
      ]
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "MV",
    "destination": "GI",
    "new": {
      "options": [
        "advance"
      ],
      "notes": [
        "De facto part of Schengen, effective July 15, 2026"
      ],
      "sourceText": "Visa required"
    },
    "result": {
      "options": [
        "advance"
      ],
      "official": "https://www.gibraltar.gov.gi/press-releases/technical-notice-reminder-concerning-visa-arrangements-5582026-12201",
      "condition": "Ordinary passport short tourist visit: obtain the appropriate Schengen short-stay visa for Gibraltar under the arrangements effective 15 July 2026. Spain is the competent consular authority where Gibraltar is the main destination. Confirm current admission, permitted stay and document exceptions. This does not mean Gibraltar is a Schengen member.",
      "notes": [
        "Ordinary passport short tourist visit: obtain the appropriate Schengen short-stay visa for Gibraltar under the arrangements effective 15 July 2026. Spain is the competent consular authority where Gibraltar is the main destination. Confirm current admission, permitted stay and document exceptions. This does not mean Gibraltar is a Schengen member."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Gibraltar technical notice",
          "url": "https://www.gibraltar.gov.gi/press-releases/technical-notice-reminder-concerning-visa-arrangements-5582026-12201"
        },
        {
          "title": "EU–UK Gibraltar treaty, Article 47",
          "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?qid=1766278843967&uri=CELEX%3A22026A01562"
        },
        {
          "title": "EU visa nationality regulation",
          "url": "https://eur-lex.europa.eu/eli/reg/2018/1806/2025-12-30/eng/"
        }
      ]
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "NR",
    "destination": "GI",
    "new": {
      "options": [
        "advance"
      ],
      "notes": [
        "De facto part of Schengen as of July 15, 2026."
      ],
      "sourceText": "Visa required"
    },
    "result": {
      "options": [
        "advance"
      ],
      "official": "https://www.gibraltar.gov.gi/press-releases/technical-notice-reminder-concerning-visa-arrangements-5582026-12201",
      "condition": "Ordinary passport short tourist visit: obtain the appropriate Schengen short-stay visa for Gibraltar under the arrangements effective 15 July 2026. Spain is the competent consular authority where Gibraltar is the main destination. Confirm current admission, permitted stay and document exceptions. This does not mean Gibraltar is a Schengen member. Nauru is listed in Annex II but its EU waiver has not entered into force; the December 2026 Commission working document confirms visa required.",
      "notes": [
        "Ordinary passport short tourist visit: obtain the appropriate Schengen short-stay visa for Gibraltar under the arrangements effective 15 July 2026. Spain is the competent consular authority where Gibraltar is the main destination. Confirm current admission, permitted stay and document exceptions. This does not mean Gibraltar is a Schengen member. Nauru is listed in Annex II but its EU waiver has not entered into force; the December 2026 Commission working document confirms visa required."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Gibraltar technical notice",
          "url": "https://www.gibraltar.gov.gi/press-releases/technical-notice-reminder-concerning-visa-arrangements-5582026-12201"
        },
        {
          "title": "EU–UK Gibraltar treaty, Article 47",
          "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?qid=1766278843967&uri=CELEX%3A22026A01562"
        },
        {
          "title": "EU visa nationality regulation",
          "url": "https://eur-lex.europa.eu/eli/reg/2018/1806/2025-12-30/eng/"
        },
        {
          "title": "December 2026 Commission working document",
          "url": "https://home-affairs.ec.europa.eu/document/download/4f897a8f-7986-4f37-81c3-809398404892_en?filename=SWD+Ninth+Report+under+the+Visa+Suspension+Mechanism.pdf#page=51"
        }
      ]
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "PG",
    "destination": "GI",
    "new": {
      "options": [
        "advance"
      ],
      "notes": [
        "De facto part of the Schengen Area as of July 15, 2026."
      ],
      "cumulative": true,
      "sourceText": "Visa required"
    },
    "result": {
      "options": [
        "advance"
      ],
      "official": "https://www.gibraltar.gov.gi/press-releases/technical-notice-reminder-concerning-visa-arrangements-5582026-12201",
      "condition": "Ordinary passport short tourist visit: obtain the appropriate Schengen short-stay visa for Gibraltar under the arrangements effective 15 July 2026. Spain is the competent consular authority where Gibraltar is the main destination. Confirm current admission, permitted stay and document exceptions. This does not mean Gibraltar is a Schengen member.",
      "notes": [
        "Ordinary passport short tourist visit: obtain the appropriate Schengen short-stay visa for Gibraltar under the arrangements effective 15 July 2026. Spain is the competent consular authority where Gibraltar is the main destination. Confirm current admission, permitted stay and document exceptions. This does not mean Gibraltar is a Schengen member."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Gibraltar technical notice",
          "url": "https://www.gibraltar.gov.gi/press-releases/technical-notice-reminder-concerning-visa-arrangements-5582026-12201"
        },
        {
          "title": "EU–UK Gibraltar treaty, Article 47",
          "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?qid=1766278843967&uri=CELEX%3A22026A01562"
        },
        {
          "title": "EU visa nationality regulation",
          "url": "https://eur-lex.europa.eu/eli/reg/2018/1806/2025-12-30/eng/"
        }
      ]
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "TL",
    "destination": "GI",
    "new": {
      "options": [
        "free"
      ],
      "notes": [
        "De facto part of Schengen as of July 15, 2026."
      ],
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "pending"
      ],
      "official": "https://www.gibraltar.gov.gi/press-releases/technical-notice-reminder-concerning-visa-arrangements-5582026-12201",
      "condition": "Gibraltar applies new Schengen-aligned short-stay visa arrangements from 15 July 2026. Check current Gibraltar implementation and travel-document conditions. The local nationality appendix could not be independently read; do not rely on the proposed classification alone.",
      "notes": [
        "Gibraltar applies new Schengen-aligned short-stay visa arrangements from 15 July 2026. Check current Gibraltar implementation and travel-document conditions. The local nationality appendix could not be independently read; do not rely on the proposed classification alone."
      ],
      "viaDocument": false,
      "reason": "Confirm the current passport-specific tourist entry route with the official authority before booking.",
      "routes": [
        {
          "title": "EU visa nationality regulation",
          "url": "https://eur-lex.europa.eu/eli/reg/2018/1806/2025-02-03/eng"
        }
      ]
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "VE",
    "destination": "GI",
    "new": {
      "options": [
        "free"
      ],
      "notes": [
        "De facto part of Schengen as of July 15, 2026."
      ],
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "pending"
      ],
      "official": "https://www.gibraltar.gov.gi/press-releases/technical-notice-reminder-concerning-visa-arrangements-5582026-12201",
      "condition": "Gibraltar applies new Schengen-aligned short-stay visa arrangements from 15 July 2026. Check current Gibraltar implementation and travel-document conditions. The local nationality appendix could not be independently read; do not rely on the proposed classification alone.",
      "notes": [
        "Gibraltar applies new Schengen-aligned short-stay visa arrangements from 15 July 2026. Check current Gibraltar implementation and travel-document conditions. The local nationality appendix could not be independently read; do not rely on the proposed classification alone."
      ],
      "viaDocument": false,
      "reason": "Confirm the current passport-specific tourist entry route with the official authority before booking.",
      "routes": [
        {
          "title": "EU visa nationality regulation",
          "url": "https://eur-lex.europa.eu/eli/reg/2018/1806/2025-02-03/eng"
        }
      ]
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "XK",
    "destination": "GI",
    "new": {
      "options": [
        "free"
      ],
      "notes": [
        "De facto part of the Schengen Area as of 15 July 2026."
      ],
      "cumulative": true,
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "pending"
      ],
      "official": "https://www.gibraltar.gov.gi/press-releases/technical-notice-reminder-concerning-visa-arrangements-5582026-12201",
      "condition": "Gibraltar applies new Schengen-aligned short-stay visa arrangements from 15 July 2026. Check current Gibraltar implementation and travel-document conditions. Schengen exemption is limited to qualifying biometric Kosovo passports. The local nationality appendix could not be independently read; do not rely on the proposed classification alone.",
      "notes": [
        "Gibraltar applies new Schengen-aligned short-stay visa arrangements from 15 July 2026. Check current Gibraltar implementation and travel-document conditions. Schengen exemption is limited to qualifying biometric Kosovo passports. The local nationality appendix could not be independently read; do not rely on the proposed classification alone."
      ],
      "viaDocument": false,
      "reason": "Confirm the current passport-specific tourist entry route with the official authority before booking.",
      "routes": [
        {
          "title": "EU visa nationality regulation",
          "url": "https://eur-lex.europa.eu/eli/reg/2018/1806/2025-02-03/eng"
        }
      ]
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "LT",
    "destination": "LS",
    "new": {
      "options": [
        "free"
      ],
      "stay": "14 days",
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "pending"
      ],
      "official": "https://www.lesothoemb-usa.gov.ls/visa/",
      "condition": "The Lesotho embassy lists Lithuania as visa-required; the proposed 14-day waiver is not corroborated. Verify the visa route and any updated exemption.",
      "notes": [
        "The Lesotho embassy lists Lithuania as visa-required; the proposed 14-day waiver is not corroborated. Verify the visa route and any updated exemption."
      ],
      "viaDocument": false,
      "reason": "Confirm the current passport-specific tourist entry route with the official authority before booking."
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "VU",
    "destination": "ME",
    "new": {
      "options": [
        "advance"
      ],
      "notes": [
        "As noted by the Ministry of Foreign Affairs of Montenegro site."
      ],
      "sourceText": "Visa required"
    },
    "result": {
      "options": [
        "pending"
      ],
      "official": "https://www.gov.me/en/diplomatic-missions/embassies-and-consulates-of-montenegro/vanuatu",
      "condition": "The passport-specific government page requires a visa, but the general government visa page includes Vanuatu on its visa-exempt list. Verify the current regime; certain third-country visas or residence permits may qualify for a separate route.",
      "notes": [
        "The passport-specific government page requires a visa, but the general government visa page includes Vanuatu on its visa-exempt list. Verify the current regime; certain third-country visas or residence permits may qualify for a separate route."
      ],
      "viaDocument": false,
      "reason": "Confirm the current passport-specific tourist entry route with the official authority before booking.",
      "routes": [
        {
          "title": "General visa list",
          "url": "https://www.gov.me/en/article/visas"
        }
      ]
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "LT",
    "destination": "NI",
    "new": {
      "options": [
        "free"
      ],
      "stay": "90 days",
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "pending"
      ],
      "official": "https://publicaciones.bdsasesores.com/hubfs/DISPOS_1%20NIC.pdf?hsLang=es-cr",
      "condition": "The available copy of migration disposition 002-2026 lists Lithuania under a changed category reported as consulted visa. The proposed waiver is not verified; obtain confirmation from Nicaraguan immigration.",
      "notes": [
        "The available copy of migration disposition 002-2026 lists Lithuania under a changed category reported as consulted visa. The proposed waiver is not verified; obtain confirmation from Nicaraguan immigration."
      ],
      "viaDocument": false,
      "reason": "Confirm the current passport-specific tourist entry route with the official authority before booking.",
      "routes": [
        {
          "title": "Nicaraguan Ministry of the Interior",
          "url": "https://www.mint.gob.ni/"
        }
      ]
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "TN",
    "destination": "TG",
    "new": {
      "options": [
        "free"
      ],
      "stay": "30 days",
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "free"
      ],
      "official": "https://beta.voyage.gouv.tg/form",
      "condition": "The official travel portal permits African nationals holding valid passports to visit for up to 30 days without a visa; submit the immigration form at least 24 hours before arrival.",
      "notes": [
        "The official travel portal permits African nationals holding valid passports to visit for up to 30 days without a visa; submit the immigration form at least 24 hours before arrival."
      ],
      "viaDocument": false,
      "stay": "30 days"
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "CO",
    "destination": "TH",
    "new": {
      "options": [
        "evisa"
      ],
      "stay": "60 days",
      "sourceText": "eVisa"
    },
    "result": {
      "options": [
        "evisa"
      ],
      "official": "https://tailandia.embajada.gov.co/sala-de-prensa/noticias/atencion-connacionales-que-desean-viajar-tailandia-visa-requerida-desde-el-15-de-septiembre-de-2026",
      "condition": "Ordinary Colombian passports need a visa from 15 September 2026; apply through the Thai eVisa portal. Stay depends on visa granted; complete the digital arrival card.",
      "notes": [
        "Ordinary Colombian passports need a visa from 15 September 2026; apply through the Thai eVisa portal. Stay depends on visa granted; complete the digital arrival card."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Thai eVisa",
          "url": "https://www.thaievisa.go.th/"
        },
        {
          "title": "Thailand arrival card",
          "url": "https://tdac.immigration.go.th/"
        }
      ]
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "ME",
    "destination": "TR",
    "new": {
      "options": [
        "advance"
      ],
      "sourceText": "Visa required"
    },
    "result": {
      "options": [
        "advance"
      ],
      "official": "https://www.gov.me/en/diplomatic-missions/diplomatic-missions-to-montenegro/turkey",
      "condition": "Ordinary Montenegrin passport holders must obtain a visa; pre-apply electronically and attend the consular appointment. Official passports have separate rules.",
      "notes": [
        "Ordinary Montenegrin passport holders must obtain a visa; pre-apply electronically and attend the consular appointment. Official passports have separate rules."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Turkish consular visa application",
          "url": "https://www.konsolosluk.gov.tr/Visa"
        }
      ]
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "PA",
    "destination": "VE",
    "new": {
      "options": [
        "free"
      ],
      "notes": [
        "Introduction of Electronic Visa System for Tourist and Business Travelers."
      ],
      "stay": "90 days",
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "pending"
      ],
      "official": "https://mppre.gob.ve/detalle_turismo/2",
      "condition": "A November 2026 announcement reported removal of the visa requirement for Panamanians, but current official nationality scope and maximum stay need confirmation.",
      "notes": [
        "A November 2026 announcement reported removal of the visa requirement for Panamanians, but current official nationality scope and maximum stay need confirmation."
      ],
      "viaDocument": false,
      "reason": "Confirm the current passport-specific tourist entry route with the official authority before booking.",
      "routes": [
        {
          "title": "Report of November announcement",
          "url": "https://www.prensa.com/politica/venezuela-elimina-visas-para-ciudadanos-panamenos/"
        }
      ]
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "MK",
    "destination": "ZM",
    "new": {
      "options": [
        "free"
      ],
      "stay": "90 days",
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "free"
      ],
      "official": "https://www.zambiaimmigration.gov.zm/nationals-who-dont-require-visa/",
      "condition": "Zambia immigration lists Macedonia among visa-exempt nationalities. Air arrivals need valid return tickets; land and water arrivals must have sufficient funds. Confirm the authorized stay at entry.",
      "notes": [
        "Zambia immigration lists Macedonia among visa-exempt nationalities. Air arrivals need valid return tickets; land and water arrivals must have sufficient funds. Confirm the authorized stay at entry."
      ],
      "viaDocument": false
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "ME",
    "destination": "DZ",
    "new": {
      "options": [
        "advance"
      ],
      "notes": [
        "Passengers with a boarding authorization issued by the Ministry of Tourism traveling as tourists can obtain a visa on arrival for a maximum of 30 days. They must have: a return/onward ticket and a hotel reservation confirmation"
      ],
      "condition": "Passengers with a boarding authorization issued by the Ministry of Tourism traveling as tourists can obtain a visa on arrival for a maximum of 30 days. They must have: a return/onward ticket and a hotel reservation confirmation",
      "sourceText": "Visa required"
    },
    "result": {
      "options": [
        "pending"
      ],
      "official": "https://embbelgrade.mfa.gov.dz/consular-services/tourist-visa",
      "condition": "Algeria issues tourist visas through its embassy serving Montenegro. A possible special boarding-authorization route needs separate confirmation; do not assume ordinary visa-on-arrival eligibility.",
      "notes": [
        "Algeria issues tourist visas through its embassy serving Montenegro. A possible special boarding-authorization route needs separate confirmation; do not assume ordinary visa-on-arrival eligibility."
      ],
      "viaDocument": false,
      "reason": "Confirm the current passport-specific tourist entry route with the official authority before booking."
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "IQ",
    "destination": "EG",
    "new": {
      "options": [
        "advance"
      ],
      "notes": [
        "Note: The Iraqi Prime Minister announced visa-free travel between Iraq and Egypt on November 23, 2026."
      ],
      "sourceText": "Visa required"
    },
    "result": {
      "options": [
        "evisa"
      ],
      "official": "https://www.visa2egypt.gov.eg/eVisa/FAQ",
      "condition": "The official Egypt eVisa portal lists Iraq. Apply and obtain a granted tourist eVisa before travel. Carry the printout, six-month passport validity, itinerary and accommodation evidence; ask Egyptian consular authorities about additional screening if applicable. Do not rely on announced visa-free or arrival arrangements until implemented.",
      "notes": [
        "The official Egypt eVisa portal lists Iraq. Apply and obtain a granted tourist eVisa before travel. Carry the printout, six-month passport validity, itinerary and accommodation evidence; ask Egyptian consular authorities about additional screening if applicable. Do not rely on announced visa-free or arrival arrangements until implemented."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Egypt official eVisa portal",
          "url": "https://www.visa2egypt.gov.eg/eVisa/FAQ"
        }
      ]
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "RS",
    "destination": "KW",
    "new": {
      "options": [
        "advance"
      ],
      "sourceText": "Visa required"
    },
    "result": {
      "options": [
        "pending"
      ],
      "official": "https://www.mfa.gov.rs/en/citizens/travel-abroad/visas-and-states-travel-advisory/kuwait",
      "condition": "Serbian MFA confirms ordinary passport holders need a visa. Eligibility for online or arrival issuance was not independently confirmed via the destination portal; check before relying on either.",
      "notes": [
        "Serbian MFA confirms ordinary passport holders need a visa. Eligibility for online or arrival issuance was not independently confirmed via the destination portal; check before relying on either."
      ],
      "viaDocument": false,
      "reason": "Confirm the current passport-specific tourist entry route with the official authority before booking.",
      "routes": [
        {
          "title": "Kuwait visa portal",
          "url": "https://kuwaitvisa.moi.gov.kw/"
        }
      ]
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "JP",
    "destination": "PG",
    "new": {
      "options": [
        "evisa"
      ],
      "notes": [
        "Available at Gurney Airport (Alotau), Mount Hagen Airport, Port Moresby Airport and Tokua Airport (Rabaul)."
      ],
      "stay": "60 days",
      "condition": "Available at Gurney Airport (Alotau), Mount Hagen Airport, Port Moresby Airport and Tokua Airport (Rabaul).",
      "sourceText": "eVisa"
    },
    "result": {
      "options": [
        "evisa"
      ],
      "official": "https://pngembassy.org/migration.html",
      "condition": "Ordinary Japanese passport tourism: obtain a granted PNG visitor eVisa before departure. Use the immigration application portal and follow the issued visa terms, passport validity and arrival-document rules. The diplomatic, official and service passport VOA route does not cover ordinary Japanese passports.",
      "notes": [
        "Ordinary Japanese passport tourism: obtain a granted PNG visitor eVisa before departure. Use the immigration application portal and follow the issued visa terms, passport validity and arrival-document rules. The diplomatic, official and service passport VOA route does not cover ordinary Japanese passports."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "PNG Immigration visitor visa",
          "url": "https://icsa.gov.pg/explore-visa/visit/visitor"
        },
        {
          "title": "PNG Immigration visa-on-arrival scope",
          "url": "https://icsa.gov.pg/travel/visa-on-arrival"
        }
      ]
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "US",
    "destination": "SB",
    "new": {
      "options": [
        "evisa"
      ],
      "notes": [
        "$50 eVisa fee + $50 Lodgement Fee"
      ],
      "stay": "3 months within 12 months.",
      "fee": "$50",
      "sourceText": "eVisa"
    },
    "result": {
      "options": [
        "pending"
      ],
      "official": "https://immigration.gov.sb/visas/",
      "condition": "The immigration division now directs short-term and exemption applications to the eVisa portal, while official tourism guidance describes arrival visitor permits for US citizens. Confirm which procedure applies before boarding.",
      "notes": [
        "The immigration division now directs short-term and exemption applications to the eVisa portal, while official tourism guidance describes arrival visitor permits for US citizens. Confirm which procedure applies before boarding."
      ],
      "viaDocument": false,
      "reason": "Confirm the current passport-specific tourist entry route with the official authority before booking.",
      "routes": [
        {
          "title": "Tourism Solomons",
          "url": "https://www.visitsolomons.com.sb/plan-your-adventure/visitor-visa-solomons/"
        },
        {
          "title": "Concessional entry schedule",
          "url": "https://immigration.gov.sb/wp-content/uploads/2025/06/Countries-with-Concessional-Entry-Arrangement.pdf"
        }
      ]
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "LT",
    "destination": "UG",
    "new": {
      "options": [
        "evisa"
      ],
      "notes": [
        "May apply online."
      ],
      "sourceText": "eVisa"
    },
    "result": {
      "options": [
        "evisa"
      ],
      "official": "https://washington.mofa.go.ug/consular/visas",
      "condition": "Uganda requires non-exempt travelers to obtain online visa authorization before boarding. Do not rely on an unapproved arrival application.",
      "notes": [
        "Uganda requires non-exempt travelers to obtain online visa authorization before boarding. Do not rely on an unapproved arrival application."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Official visa portal",
          "url": "https://visas.immigration.go.ug/"
        }
      ]
    },
    "expires": null,
    "verify": null
  }
];
const ghanaEvisaResult = {
  "options": [
    "evisa"
  ],
  "official": "https://evisa.immigration.gov.gh/visa-information",
  "stay": "Up to 60 days, as authorized on entry",
  "entry": "Single entry",
  "fee": "USD 260 (standard service; verify current fee)",
  "condition": "Apply for and obtain the tourist eVisa before travel. The single-entry visa is valid for 90 days from issue; the immigration officer determines the stay, up to 60 days.",
  "flags": [
    "Obtain approved eVisa before travel",
    "Health documentation"
  ],
  "notes": [
    "Carry the required yellow fever vaccination certificate and the passport used for the application. Check current eligibility and application requirements on the official portal."
  ],
  "routes": [
    {
      "title": "Ghana eVisa applicant guide",
      "url": "https://evisa.immigration.gov.gh/applicant-guide.html"
    }
  ],
  "viaDocument": false
};
const ghanaEvisaEvidence = [{"passport":"AD","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"AF","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"AM","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"AR","new":{"options":["evisa"],"notes":["International Certificate of Vaccination or Prophylaxis required."],"flags":["Health documentation"],"sourceText":"eVisa"},"extra":[]},{"passport":"AT","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"AZ","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"BA","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"BD","new":{"options":["evisa"],"sourceText":"eVisa required"},"extra":[]},{"passport":"BE","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"BG","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"BH","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"BN","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"BO","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"BT","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"BY","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"BZ","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"CH","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"CL","new":{"options":["evisa"],"notes":["International Certificate of Vaccination or Prophylaxis required."],"flags":["Health documentation"],"sourceText":"eVisa"},"extra":[]},{"passport":"CO","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"CR","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"CU","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"CY","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"CZ","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"DO","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"EC","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"EE","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"ES","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"FI","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"FJ","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"FM","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"GE","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"GR","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"GT","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"HN","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"HT","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"HU","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"ID","new":{"options":["evisa"],"notes":["Visa on arrival or an emergency entry visa may be obtained."],"sourceText":"eVisa"},"extra":["Earlier source mentions special or pre-arranged issuance on arrival; the live official checker directs this nationality to eVisa. Confirm any exceptional arrival route independently."]},{"passport":"IE","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"IN","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"IS","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"IT","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"KG","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"KH","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"KI","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"KP","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"KZ","new":{"options":["evisa"],"notes":["Pre-arranged emergency visa can be picked up on arrival."],"sourceText":"eVisa"},"extra":["Earlier source mentions special or pre-arranged issuance on arrival; the live official checker directs this nationality to eVisa. Confirm any exceptional arrival route independently."]},{"passport":"LA","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"LI","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"LK","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"LT","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"LU","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"LV","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"MC","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"ME","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"MH","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"MK","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"MM","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"MN","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"MO","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"MT","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"MX","new":{"options":["evisa"],"stay":"30 days","sourceText":"eVisa"},"extra":[]},{"passport":"NI","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"NL","new":{"options":["evisa"],"notes":["Pre-approved visa can be picked up on arrival."],"sourceText":"eVisa"},"extra":["Earlier source mentions special or pre-arranged issuance on arrival; the live official checker directs this nationality to eVisa. Confirm any exceptional arrival route independently."]},{"passport":"NO","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"NP","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"NR","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"OM","new":{"options":["evisa"],"stay":"30 days","sourceText":"eVisa"},"extra":[]},{"passport":"PE","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"PG","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"PH","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"PL","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"PT","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"PW","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"PY","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"QA","new":{"options":["evisa"],"notes":["Pre-arranged visa can be picked up on arrival."],"sourceText":"eVisa"},"extra":["Earlier source mentions special or pre-arranged issuance on arrival; the live official checker directs this nationality to eVisa. Confirm any exceptional arrival route independently."]},{"passport":"RS","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"SA","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"SB","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"SE","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"SK","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"SM","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"SR","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"SV","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"SY","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"TH","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"TJ","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"TL","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"TO","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"TR","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"TV","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"UY","new":{"options":["evisa"],"notes":["International Certificate of Vaccination or Prophylaxis required.","Multiple entry visa valid for 1 year from date of issue upon arrival into Ghana is mandatory."],"flags":["Health documentation"],"entry":"See the source notes for the entry window or single- and multiple-entry terms.","sourceText":"eVisa"},"extra":["Earlier source mentions special or pre-arranged issuance on arrival; the live official checker directs this nationality to eVisa. Confirm any exceptional arrival route independently."]},{"passport":"UZ","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"VA","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"VE","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"VN","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"VU","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"WS","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"XK","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"extra":[]},{"passport":"YE","new":{"options":["evisa"],"sourceText":"eVisa"},"extra":[]},{"passport":"AE","new":{"options":["evisa"],"notes":["According to IATA, UAE citizens can no longer obtain a visa on arrival."],"stay":"30 days","sourceText":"eVisa"},"extra":["Earlier Ghana MFA guidance listed a paid arrival visa for UAE citizens. The current Ghana immigration eligibility checker specifically directs UAE citizens to the eVisa route. Do not rely on arrival issuance without separate official authorization."]}];
const rawFinalStatusEvidence = [
  {
    "passport": "ER",
    "destination": "AF",
    "new": {
      "options": [
        "evisa"
      ],
      "notes": [
        "Visa is not required in case born in Afghanistan or can proof that one of their parents is a national of Afghanistan or born in Afghanistan.",
        "e-Visa : Visitors must arrive at Kabul International (KBL)."
      ],
      "condition": "e-Visa : Visitors must arrive at Kabul International (KBL).",
      "sourceText": "eVisa"
    },
    "result": {
      "options": [
        "advance"
      ],
      "official": "https://embassy.mfa.gov.af/en/visa/",
      "condition": "Complete the application and arrange issuance through the embassy or consulate before travel. The online application form is not evidence of an electronically issued visa for this passport.",
      "notes": [
        "Complete the application and arrange issuance through the embassy or consulate before travel. The online application form is not evidence of an electronically issued visa for this passport."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Additional official guidance",
          "url": "https://mfa.gov.af/en/page/38999"
        }
      ]
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "AL",
    "destination": "CF",
    "new": {
      "options": [
        "evisa"
      ],
      "sourceText": "eVisa"
    },
    "result": {
      "options": [
        "advance"
      ],
      "official": "https://paris.diplomatie.gouv.cf/services/24/visa-court-sejour/",
      "condition": "Arrange an approved visa before departure through the appropriate consulate. The short-stay application requires consular processing; electronic issuance for Albanian passports was not established.",
      "notes": [
        "Arrange an approved visa before departure through the appropriate consulate. The short-stay application requires consular processing; electronic issuance for Albanian passports was not established."
      ],
      "viaDocument": false
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "AL",
    "destination": "CG",
    "new": {
      "options": [
        "evisa"
      ],
      "sourceText": "eVisa"
    },
    "result": {
      "options": [
        "advance"
      ],
      "official": "https://us.ambacongo.org/en/consular-services/visa/",
      "condition": "Arrange the visa with the consulate responsible for your place of residence before departure. A government proposal for electronic issuance does not establish a currently operational passport-specific eVisa route.",
      "notes": [
        "Arrange the visa with the consulate responsible for your place of residence before departure. A government proposal for electronic issuance does not establish a currently operational passport-specific eVisa route."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Additional official guidance",
          "url": "https://www.primature.gouv.cg/wp-content/uploads/2026/10/COMPTE-RENDU-DU-CONSEIL-DES-MINISTRES-DU-MERCREDI-14-OCTOBRE-2026.pdf"
        }
      ]
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "PS",
    "destination": "CG",
    "new": {
      "options": [
        "evisa"
      ],
      "stay": "30 days",
      "sourceText": "eVisa"
    },
    "result": {
      "options": [
        "advance"
      ],
      "official": "https://us.ambacongo.org/en/consular-services/visa/",
      "condition": "Arrange the visa with the consulate responsible for your place of residence before departure. A government proposal for electronic issuance does not establish a currently operational passport-specific eVisa route.",
      "notes": [
        "Arrange the visa with the consulate responsible for your place of residence before departure. A government proposal for electronic issuance does not establish a currently operational passport-specific eVisa route."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Additional official guidance",
          "url": "https://www.primature.gouv.cg/wp-content/uploads/2026/10/COMPTE-RENDU-DU-CONSEIL-DES-MINISTRES-DU-MERCREDI-14-OCTOBRE-2026.pdf"
        }
      ]
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "RU",
    "destination": "CG",
    "new": {
      "options": [
        "evisa"
      ],
      "sourceText": "eVisa"
    },
    "result": {
      "options": [
        "advance"
      ],
      "official": "https://us.ambacongo.org/en/consular-services/visa/",
      "condition": "Arrange the visa with the consulate responsible for your place of residence before departure. A government proposal for electronic issuance does not establish a currently operational passport-specific eVisa route.",
      "notes": [
        "Arrange the visa with the consulate responsible for your place of residence before departure. A government proposal for electronic issuance does not establish a currently operational passport-specific eVisa route."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Additional official guidance",
          "url": "https://www.primature.gouv.cg/wp-content/uploads/2026/10/COMPTE-RENDU-DU-CONSEIL-DES-MINISTRES-DU-MERCREDI-14-OCTOBRE-2026.pdf"
        }
      ]
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "PA",
    "destination": "CU",
    "new": {
      "options": [
        "evisa"
      ],
      "notes": [
        "Can be extended up to 180 days"
      ],
      "stay": "90 days",
      "sourceText": "eVisa"
    },
    "result": {
      "options": [
        "pending"
      ],
      "official": "https://evisacuba.cu/en/inicio",
      "condition": "Cuba has a tourist eVisa system, but the specific visa requirement and online eligibility for an ordinary Panama passport were not confirmed. Consult the responsible Cuban consulate, including for arrival by sea.",
      "notes": [
        "Cuba has a tourist eVisa system, but the specific visa requirement and online eligibility for an ordinary Panama passport were not confirmed. Consult the responsible Cuban consulate, including for arrival by sea."
      ],
      "viaDocument": false,
      "reason": "Confirm the current passport-specific tourist entry route with the official authority before booking."
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "IR",
    "destination": "CV",
    "new": {
      "options": [
        "evisa"
      ],
      "notes": [
        "Since November 4, 2026, new regulations have allowed nationals of 91 countries and territories to apply for a visa to Cape Verde online, without reinstating visas on arrival(including Iran). At the same time, the country's airport security fee has increased from 3,400 to 4,400 Cape Verdean escudos, approximately $44, with the new rate now reflected on the official EASE"
      ],
      "flags": [
        "Tourist registration"
      ],
      "stay": "90 days",
      "fee": "$44",
      "sourceText": "eVisa"
    },
    "result": {
      "options": [
        "advance"
      ],
      "official": "https://www.gov.cv/en/paises-com-visto-obrigatorio-para-cabo-verde",
      "condition": "Iran is listed among passports requiring a visa before travel. Check with the responsible embassy or consulate and complete any required registration; the newer digital request provisions do not establish eligibility for issuance on arrival.",
      "notes": [
        "Iran is listed among passports requiring a visa before travel. Check with the responsible embassy or consulate and complete any required registration; the newer digital request provisions do not establish eligibility for issuance on arrival."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Additional official guidance",
          "url": "https://boe.incv.cv/Bulletins/View/114435"
        }
      ]
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "GB",
    "destination": "DJ",
    "new": {
      "options": [
        "evisa",
        "arrival"
      ],
      "stay": "90 days",
      "sourceText": "eVisa / Visa on arrival"
    },
    "result": {
      "options": [
        "evisa"
      ],
      "official": "https://www.evisa.gouv.dj/applicant-api/",
      "condition": "Obtain the electronic visa before travel. UK travel guidance also mentions airport issuance, but Djibouti describes the eVisa as replacing entry-point issuance; check directly before relying on arrival arrangements.",
      "notes": [
        "Obtain the electronic visa before travel. UK travel guidance also mentions airport issuance, but Djibouti describes the eVisa as replacing entry-point issuance; check directly before relying on arrival arrangements."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Additional official guidance",
          "url": "https://www.gov.uk/foreign-travel-advice/djibouti/entry-requirements"
        }
      ]
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "LY",
    "destination": "EC",
    "new": {
      "options": [
        "evisa"
      ],
      "sourceText": "eVisa"
    },
    "result": {
      "options": [
        "evisa"
      ],
      "official": "https://www.cancilleria.gob.ec/suecia/2026/10/19/670/",
      "condition": "Libya is on the visa-required list. The ministry describes online visa processing; secure authorization before departure and check the issued conditions.",
      "notes": [
        "Libya is on the visa-required list. The ministry describes online visa processing; secure authorization before departure and check the issued conditions."
      ],
      "viaDocument": false
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "TW",
    "destination": "ID",
    "new": {
      "options": [
        "evisa",
        "arrival"
      ],
      "notes": [
        "An e-Visa can be applied for through the official website https://evisa.imigrasi.go.id/"
      ],
      "stay": "30 days",
      "sourceText": "e-Visa / Visa on arrival"
    },
    "result": {
      "options": [
        "evisa",
        "arrival"
      ],
      "official": "https://kanwilsultra.imigrasi.go.id/wna/daftar-subjek-voa-bvk-calling-visa",
      "condition": "Taiwan is on the visa-on-arrival eligibility list. Check the approved entry point and use the official electronic visa-on-arrival application or arrange issuance at an eligible arrival point.",
      "notes": [
        "Taiwan is on the visa-on-arrival eligibility list. Check the approved entry point and use the official electronic visa-on-arrival application or arrange issuance at an eligible arrival point."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Additional official guidance",
          "url": "https://evisa.imigrasi.go.id/"
        }
      ]
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "KZ",
    "destination": "IL",
    "new": {
      "options": [
        "evisa"
      ],
      "stay": "90 days",
      "sourceText": "eVisa"
    },
    "result": {
      "options": [
        "evisa"
      ],
      "official": "https://embassies.gov.il/kazakhstan/en/services/foreign-citizens/entry-visa-visiting-or-touring-israel",
      "condition": "Apply for the B/2 tourist visa online and obtain approval before departure. Follow any required appointment or supporting-document instructions.",
      "notes": [
        "Apply for the B/2 tourist visa online and obtain approval before departure. Follow any required appointment or supporting-document instructions."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Additional official guidance",
          "url": "https://embassies.gov.il/singapore/en/announcements/notice-regarding-b-2-tourist-visa-application-evisa"
        }
      ]
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "RU",
    "destination": "KW",
    "new": {
      "options": [
        "evisa",
        "arrival"
      ],
      "notes": [
        "Visa regime was simplified in November 2026"
      ],
      "sourceText": "eVisa / Visa on arrival"
    },
    "result": {
      "options": [
        "pending"
      ],
      "official": "https://kuwaitvisa.moi.gov.kw/",
      "condition": "An expanded electronic or arrival visa route has been reported, but the current passport-specific destination-authority eligibility could not be verified. Confirm before relying on either route.",
      "notes": [
        "An expanded electronic or arrival visa route has been reported, but the current passport-specific destination-authority eligibility could not be verified. Confirm before relying on either route."
      ],
      "viaDocument": false,
      "reason": "Confirm the current passport-specific tourist entry route with the official authority before booking."
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "IR",
    "destination": "PH",
    "new": {
      "options": [
        "evisa"
      ],
      "stay": "59 Days",
      "sourceText": "eVisa"
    },
    "result": {
      "options": [
        "evisa"
      ],
      "official": "https://evisa.gov.ph/visa-policy",
      "condition": "The Philippines announced expansion of eVisa processing to Tehran; the place of application does not by itself establish eligibility for every Iranian passport. Obtain confirmation and approval before travel.",
      "notes": [
        "The Philippines announced expansion of eVisa processing to Tehran; the place of application does not by itself establish eligibility for every Iranian passport. Obtain confirmation and approval before travel."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Additional official guidance",
          "url": "https://www.cab.gov.ph/announcements?args%5B0%5D=37174a296a2edfa387abd1bcc1688d89&element=f85c494b-2b32-4109-b8c1-083cca2b7db6&format=raw&item_id=3947&method=download&task=callelement"
        }
      ]
    },
    "expires": null,
    "verify": "Have you confirmed eligibility for an electronic tourist visa through the Philippine Embassy in Tehran or another participating post?"
  },
  {
    "passport": "RS",
    "destination": "PH",
    "new": {
      "options": [
        "evisa"
      ],
      "notes": [
        "Single-entry and multiple-entry (6-month or 1-year) options are available."
      ],
      "entry": "See the source notes for the entry window or single- and multiple-entry terms.",
      "sourceText": "eVisa"
    },
    "result": {
      "options": [
        "evisa",
        "advance"
      ],
      "official": "https://mfa.rs/en/citizens/travel-abroad/visas-and-states-travel-advisory/philippines",
      "condition": "Serbian citizens need a visa; Serbian foreign ministry guidance identifies both the electronic tourist visa and consular application in Belgrade. Obtain approval before departure and complete required eTravel registration.",
      "notes": [
        "Serbian citizens need a visa; Serbian foreign ministry guidance identifies both the electronic tourist visa and consular application in Belgrade. Obtain approval before departure and complete required eTravel registration."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Additional official guidance",
          "url": "https://evisa.gov.ph"
        }
      ]
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "GY",
    "destination": "SA",
    "new": {
      "options": [
        "evisa"
      ],
      "notes": [
        "eVisa and VoA allowed as of October 2026."
      ],
      "sourceText": "eVisa"
    },
    "result": {
      "options": [
        "evisa"
      ],
      "official": "https://visa.visitsaudi.com/Home/TermsConditions",
      "condition": "Guyana is included in the official tourist eVisa nationality list. Obtain the visa online before departure; arrival issuance was not independently confirmed.",
      "notes": [
        "Guyana is included in the official tourist eVisa nationality list. Obtain the visa online before departure; arrival issuance was not independently confirmed."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Additional official guidance",
          "url": "https://visa.visitsaudi.com/?lang=en"
        }
      ]
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "JP",
    "destination": "SB",
    "new": {
      "options": [
        "evisa",
        "arrival"
      ],
      "notes": [
        "Visitors may obtain a permit valid for 3 months within any 1-year period on arrival."
      ],
      "stay": "3 months",
      "sourceText": "eVisa / Visitor's Permit on arrival"
    },
    "result": {
      "options": [
        "pending"
      ],
      "official": "https://solomons.gov.sb/immigration-briefs-diplomatic-corps-on-new-border-management-and-e-visa-system/",
      "condition": "The government describes pre-travel electronic approval for noncitizens, alongside existing concessions. Confirm the current passport-specific concession and receive the required authorization before boarding; do not assume arrival issuance.",
      "notes": [
        "The government describes pre-travel electronic approval for noncitizens, alongside existing concessions. Confirm the current passport-specific concession and receive the required authorization before boarding; do not assume arrival issuance."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Additional official guidance",
          "url": "https://immigration.gov.sb/wp-content/uploads/2025/06/Countries-with-Concessional-Entry-Arrangement.pdf"
        }
      ],
      "reason": "Confirm the current passport-specific tourist entry route with the official authority before booking."
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "KR",
    "destination": "SB",
    "new": {
      "options": [
        "evisa",
        "arrival"
      ],
      "notes": [
        "Visitors may obtain a permit valid for 3 months within any 1-year period on arrival."
      ],
      "stay": "3 months",
      "sourceText": "eVisa / Visitor's Permit on arrival"
    },
    "result": {
      "options": [
        "pending"
      ],
      "official": "https://solomons.gov.sb/immigration-briefs-diplomatic-corps-on-new-border-management-and-e-visa-system/",
      "condition": "The government describes pre-travel electronic approval for noncitizens, alongside existing concessions. Confirm the current passport-specific concession and receive the required authorization before boarding; do not assume arrival issuance.",
      "notes": [
        "The government describes pre-travel electronic approval for noncitizens, alongside existing concessions. Confirm the current passport-specific concession and receive the required authorization before boarding; do not assume arrival issuance."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Additional official guidance",
          "url": "https://immigration.gov.sb/wp-content/uploads/2025/06/Countries-with-Concessional-Entry-Arrangement.pdf"
        }
      ],
      "reason": "Confirm the current passport-specific tourist entry route with the official authority before booking."
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "CA",
    "destination": "SY",
    "new": {
      "options": [
        "arrival"
      ],
      "notes": [
        "The Canadian government advises its citizens not to visit Syria due to the ongoing armed conflict, terrorism, criminality, arbitrary detention, torture and forced disappearance.",
        "Canadians that were born in Algeria, Jordan, Lebanon, Mauritania, Morocco, Somalia, Sudan, Syria, Tunisia, Yemen or GCC member state do not need a visa.",
        "Canadians of Syrian origin don't need a visa, they must have a proof.",
        "Canadians with a residence permit issued by GCC member state or Lebanon, can obtain a visa upon arrival. They must have a valid address in Syria, a contact number and sufficient funds to cover their stay.",
        "Nationals of countries without any Syrian representation can obtain a visa on arrival.",
        "Syria Visa Fees is 100 USD for Tourism duration of 1 month single entry."
      ],
      "entry": "See the source notes for the entry window or single- and multiple-entry terms.",
      "stay": "30 days",
      "fee": "100 USD",
      "condition": "Canadians of Syrian origin don't need a visa, they must have a proof. Canadians with a residence permit issued by GCC member state or Lebanon, can obtain a visa upon arrival. They must have a valid address in Syria, a contact number and sufficient funds to cover their stay.",
      "sourceText": "Visa on arrival",
      "unreviewedExceptions": [
        {
          "issuers": [
            "LB"
          ],
          "note": "Canadians with a residence permit issued by GCC member state or Lebanon, can obtain a visa upon arrival. They must have a valid address in Syria, a contact number and sufficient funds to cover their stay."
        }
      ]
    },
    "result": {
      "options": [
        "advance"
      ],
      "official": "https://travel.gc.ca/destinations/syria",
      "condition": "Canadian guidance requires a visa before travel for non-Arab nationals and advises against all travel. Confirm any exceptional entry permission separately; do not rely on arrival issuance.",
      "notes": [
        "Canadian guidance requires a visa before travel for non-Arab nationals and advises against all travel. Confirm any exceptional entry permission separately; do not rely on arrival issuance."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Additional official guidance",
          "url": "https://www.eaip.gaca.gov.sy/eaip/SY-AIP-20261028T002236Z-cdec0a9a92c4/document/full-aip-repaired-20261028.pdf"
        }
      ]
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "HR",
    "destination": "SY",
    "new": {
      "options": [
        "evisa",
        "arrival"
      ],
      "stay": "30 days",
      "sourceText": "eVisa / Visa on arrival"
    },
    "result": {
      "options": [
        "pending"
      ],
      "official": "https://www.eaip.gaca.gov.sy/eaip/SY-AIP-20261028T002236Z-cdec0a9a92c4/document/full-aip-repaired-20261028.pdf",
      "condition": "The destination aeronautical publication requires prior authorization unless exempt. Current visa-on-arrival or electronic eligibility for this passport was not established; confirm with the responsible consulate and consult current travel warnings.",
      "notes": [
        "The destination aeronautical publication requires prior authorization unless exempt. Current visa-on-arrival or electronic eligibility for this passport was not established; confirm with the responsible consulate and consult current travel warnings."
      ],
      "viaDocument": false,
      "reason": "Confirm the current passport-specific tourist entry route with the official authority before booking."
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "LT",
    "destination": "SY",
    "new": {
      "options": [
        "arrival"
      ],
      "sourceText": "Visa on arrival"
    },
    "result": {
      "options": [
        "pending"
      ],
      "official": "https://www.eaip.gaca.gov.sy/eaip/SY-AIP-20261028T002236Z-cdec0a9a92c4/document/full-aip-repaired-20261028.pdf",
      "condition": "The destination aeronautical publication requires prior authorization unless exempt. Current visa-on-arrival or electronic eligibility for this passport was not established; confirm with the responsible consulate and consult current travel warnings.",
      "notes": [
        "The destination aeronautical publication requires prior authorization unless exempt. Current visa-on-arrival or electronic eligibility for this passport was not established; confirm with the responsible consulate and consult current travel warnings."
      ],
      "viaDocument": false,
      "reason": "Confirm the current passport-specific tourist entry route with the official authority before booking."
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "PA",
    "destination": "TH",
    "new": {
      "options": [
        "evisa"
      ],
      "stay": "60 days",
      "sourceText": "eVisa"
    },
    "result": {
      "options": [
        "evisa"
      ],
      "official": "https://santiago.thaiembassy.org/es/page/informaci%C3%B3n-sobre-visas-para-ingresar-a-tailandia",
      "condition": "The Thai embassy identifies a visa requirement for ordinary Panama passports from 15 September 2026. Apply using the official eVisa system and travel only after approval.",
      "notes": [
        "The Thai embassy identifies a visa requirement for ordinary Panama passports from 15 September 2026. Apply using the official eVisa system and travel only after approval."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Additional official guidance",
          "url": "https://www.thaievisa.go.th/"
        }
      ]
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "UA",
    "destination": "TM",
    "new": {
      "options": [
        "evisa"
      ],
      "notes": [
        "An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.",
        "10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.",
        "When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."
      ],
      "sourceText": "eVisa"
    },
    "result": {
      "options": [
        "pending"
      ],
      "official": "https://turkmenistaninfo.gov.tm/en/news/turkmenistan-zapusti-1",
      "condition": "The government announced electronic tourist visas, but the Ukraine passport-specific availability and any invitation or approval requirement were not established. Confirm the operative route before travel.",
      "notes": [
        "The government announced electronic tourist visas, but the Ukraine passport-specific availability and any invitation or approval requirement were not established. Confirm the operative route before travel."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Additional official guidance",
          "url": "https://migration.gov.tm/post/kamil-kanuncylyk-ygtybarly-binyat-10923495-69c2-42c8-9d3a-c8ee0afd7ee7"
        }
      ],
      "reason": "Confirm the current passport-specific tourist entry route with the official authority before booking."
    },
    "expires": null,
    "verify": null
  },
  {
    "passport": "JP",
    "destination": "X-SOM",
    "new": {
      "options": [
        "arrival"
      ],
      "sourceText": "Visa on arrival"
    },
    "result": {
      "options": [
        "advance"
      ],
      "official": "https://www.govsomaliland.org/uploads/files/2025/07/2025-07-29-08-35-26-7388-1753821326.pdf",
      "condition": "The published Somaliland circular requires prior visas for nationalities not on the arrival-eligibility list, which does not list Japan. Confirm current instructions before travel, including separate Somaliland and Somalia authorizations.",
      "notes": [
        "The published Somaliland circular requires prior visas for nationalities not on the arrival-eligibility list, which does not list Japan. Confirm current instructions before travel, including separate Somaliland and Somalia authorizations."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Additional official guidance",
          "url": "https://slimmigration.com/services/visa"
        }
      ]
    },
    "expires": null,
    "verify": null
  }
];
const rawNewRowEvidence = [
  {
    "passport": "CF",
    "destination": "AU",
    "new": {
      "reason": "Wikipedia lists “Online Visitor e600 Visa”. The tourist entry status needs review.",
      "notes": [],
      "sourceText": "Online Visitor e600 Visa"
    },
    "result": {
      "options": [
        "advance"
      ],
      "official": "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600/tourist-stream-overseas",
      "condition": "Arrange a Visitor visa (subclass 600, tourist stream) before travel. The official instructions describe online application through ImmiAccount; confirm application access and any biometrics or extra documentation for your passport. Do not travel before receiving approval.",
      "notes": [
        "Arrange a Visitor visa (subclass 600, tourist stream) before travel. The official instructions describe online application through ImmiAccount; confirm application access and any biometrics or extra documentation for your passport. Do not travel before receiving approval."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Australian visa application instructions",
          "url": "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600/tourist-stream-overseas?bk=HowTo"
        }
      ]
    },
    "verify": null,
    "expires": null
  },
  {
    "passport": "TM",
    "destination": "AU",
    "new": {
      "options": [
        "advance"
      ],
      "notes": [
        "May apply online (Online Visitor e600 visa)."
      ],
      "sourceText": "Visa required"
    },
    "result": {
      "options": [
        "advance"
      ],
      "official": "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600/tourist-stream-overseas",
      "condition": "Arrange a Visitor visa (subclass 600, tourist stream) before travel. The official instructions describe online application through ImmiAccount; confirm application access and any biometrics or extra documentation for your passport. Do not travel before receiving approval.",
      "notes": [
        "Arrange a Visitor visa (subclass 600, tourist stream) before travel. The official instructions describe online application through ImmiAccount; confirm application access and any biometrics or extra documentation for your passport. Do not travel before receiving approval."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Australian visa application instructions",
          "url": "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600/tourist-stream-overseas?bk=HowTo"
        }
      ]
    },
    "verify": null,
    "expires": null
  },
  {
    "passport": "VU",
    "destination": "AU",
    "new": {
      "options": [
        "advance"
      ],
      "notes": [
        "Online Visitor e600 visa are not eligible. Please contact your nearest Australian Government Office overseas. Transit visa is not required."
      ],
      "sourceText": "Visa required"
    },
    "result": {
      "options": [
        "advance"
      ],
      "official": "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600/tourist-stream-overseas",
      "condition": "Arrange a Visitor visa (subclass 600, tourist stream) before travel. The official instructions describe online application through ImmiAccount; confirm application access and any biometrics or extra documentation for your passport. Do not travel before receiving approval.",
      "notes": [
        "Arrange a Visitor visa (subclass 600, tourist stream) before travel. The official instructions describe online application through ImmiAccount; confirm application access and any biometrics or extra documentation for your passport. Do not travel before receiving approval."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Australian High Commission in Vanuatu visa application guidance",
          "url": "https://vanuatu.highcommission.gov.au/pvla/Visas_and_Migration.html"
        }
      ]
    },
    "verify": null,
    "expires": null
  },
  {
    "passport": "SV",
    "destination": "FR",
    "new": {
      "options": [
        "free"
      ],
      "notes": [
        "90 days within any 180 day period in the Schengen Area."
      ],
      "cumulative": true,
      "stay": "90 days",
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "free"
      ],
      "official": "https://www.france-visas.gouv.fr/web/france-visas/guatemala",
      "condition": "Ordinary Salvadoran passports are visa-exempt for qualifying short tourist visits to metropolitan France; the 90 days within any 180-day period are shared across Schengen. Check border conditions and any authorization requirement for the date of travel.",
      "notes": [
        "Ordinary Salvadoran passports are visa-exempt for qualifying short tourist visits to metropolitan France; the 90 days within any 180-day period are shared across Schengen. Check border conditions and any authorization requirement for the date of travel."
      ],
      "viaDocument": false,
      "stay": "90 days in any 180 days across Schengen",
      "cumulative": true,
      "routes": [
        {
          "title": "EU visa exemption regulation, Annex II",
          "url": "https://eur-lex.europa.eu/eli/reg/2018/1806/2020-02-01/eng"
        }
      ]
    },
    "verify": null,
    "expires": null
  },
  {
    "passport": "AR",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "free"
      ],
      "notes": [
        "Individual tourists need to select a tour agency and inform them their schedule."
      ],
      "stay": "30 days",
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "free"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147468/c243794/content.html",
      "condition": "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now.",
      "notes": [
        "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now."
      ],
      "viaDocument": false,
      "stay": "Up to 30 days in Hainan",
      "routes": [
        {
          "title": "Official policy expansion and implementation dates",
          "url": "https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"
        }
      ]
    },
    "verify": "Will you arrive in Hainan from outside mainland China and stay in Hainan only?",
    "expires": null,
    "supersedesHainan": true,
    "verifyField": "china:hainan",
    "verifyReason": "Hainan’s regional waiver requires a qualifying route and a stay within Hainan."
  },
  {
    "passport": "AT",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "free"
      ],
      "notes": [
        "Individual tourists need to select a tour agency and inform them their schedule."
      ],
      "stay": "30 days",
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "free"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147468/c243794/content.html",
      "condition": "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now.",
      "notes": [
        "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now."
      ],
      "viaDocument": false,
      "stay": "Up to 30 days in Hainan",
      "routes": [
        {
          "title": "Official policy expansion and implementation dates",
          "url": "https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"
        }
      ]
    },
    "verify": "Will you arrive in Hainan from outside mainland China and stay in Hainan only?",
    "expires": null,
    "supersedesHainan": true,
    "verifyField": "china:hainan",
    "verifyReason": "Hainan’s regional waiver requires a qualifying route and a stay within Hainan."
  },
  {
    "passport": "AU",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "free"
      ],
      "notes": [
        "30 days. Available at Haikou Meilan International Airport and Sanya Phoenix International Airport."
      ],
      "condition": "30 days. Available at Haikou Meilan International Airport and Sanya Phoenix International Airport.",
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "free"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147468/c243794/content.html",
      "condition": "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now.",
      "notes": [
        "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now."
      ],
      "viaDocument": false,
      "stay": "Up to 30 days in Hainan",
      "routes": [
        {
          "title": "Official policy expansion and implementation dates",
          "url": "https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"
        }
      ]
    },
    "verify": "Will you arrive in Hainan from outside mainland China and stay in Hainan only?",
    "expires": null,
    "supersedesHainan": true,
    "verifyField": "china:hainan",
    "verifyReason": "Hainan’s regional waiver requires a qualifying route and a stay within Hainan."
  },
  {
    "passport": "BH",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "free"
      ],
      "notes": [
        "14 days"
      ],
      "stay": "14 days",
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "free"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147463/c243408/content.html",
      "condition": "China’s nationwide unilateral waiver covers this ordinary passport for tourism of up to 30 days through December 31, 2028. The regional Hainan-only waiver is a separate route.",
      "notes": [
        "China’s nationwide unilateral waiver covers this ordinary passport for tourism of up to 30 days through December 31, 2028. The regional Hainan-only waiver is a separate route."
      ],
      "viaDocument": false,
      "stay": "Up to 30 days",
      "routes": [
        {
          "title": "Official extension and validity date",
          "url": "https://kw.china-embassy.gov.cn/eng/lsfw/fhqz/202612/t20261202_12072209.htm"
        }
      ]
    },
    "verify": null,
    "expires": "2029-01-01T00:00:00+08:00",
    "supersedesHainan": true,
    "approvedPendingToFree": true
  },
  {
    "passport": "BZ",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "arrival"
      ],
      "notes": [
        "15 days. Available at Haikou Meilan International Airport and Sanya Phoenix International Airport.Visa not required for 15 days for traveling as part of a tourist group (5 or more people)"
      ],
      "condition": "15 days. Available at Haikou Meilan International Airport and Sanya Phoenix International Airport.Visa not required for 15 days for traveling as part of a tourist group (5 or more people)",
      "sourceText": "Visa on arrival"
    },
    "result": {
      "options": [
        "pending"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147468/c243794/content.html",
      "condition": "This ordinary passport is not on the current Hainan regional waiver list. The source’s claimed visa-on-arrival, group waiver or other route was not independently verified; confirm the appropriate visa or separate nationwide exemption with the responsible Chinese authority before departure.",
      "notes": [
        "This ordinary passport is not on the current Hainan regional waiver list. The source’s claimed visa-on-arrival, group waiver or other route was not independently verified; confirm the appropriate visa or separate nationwide exemption with the responsible Chinese authority before departure."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Official regional policy and effective dates",
          "url": "https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"
        },
        {
          "title": "National visa waiver eligibility",
          "url": "https://en.nia.gov.cn/n147418/n147463/c243408/content.html"
        },
        {
          "title": "Mutual visa exemption list",
          "url": "https://cs.mfa.gov.cn/lh/lhqz_149493/list/202607/t20260713_11981384.html"
        }
      ],
      "reason": "Confirm the passport-specific entry route before relying on visa-free entry or visa issuance on arrival."
    },
    "verify": null,
    "expires": null,
    "supersedesHainan": true
  },
  {
    "passport": "CL",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "free"
      ],
      "stay": "30 days",
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "free"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147468/c243794/content.html",
      "condition": "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now.",
      "notes": [
        "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now."
      ],
      "viaDocument": false,
      "stay": "Up to 30 days in Hainan",
      "routes": [
        {
          "title": "Official policy expansion and implementation dates",
          "url": "https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"
        }
      ]
    },
    "verify": "Will you arrive in Hainan from outside mainland China and stay in Hainan only?",
    "expires": null,
    "supersedesHainan": true,
    "verifyField": "china:hainan",
    "verifyReason": "Hainan’s regional waiver requires a qualifying route and a stay within Hainan."
  },
  {
    "passport": "CZ",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "free"
      ],
      "notes": [
        "Individual tourists need to select a tour agency and inform them their schedule."
      ],
      "stay": "30 days",
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "free"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147468/c243794/content.html",
      "condition": "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now.",
      "notes": [
        "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now."
      ],
      "viaDocument": false,
      "stay": "Up to 30 days in Hainan",
      "routes": [
        {
          "title": "Official policy expansion and implementation dates",
          "url": "https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"
        }
      ]
    },
    "verify": "Will you arrive in Hainan from outside mainland China and stay in Hainan only?",
    "expires": null,
    "supersedesHainan": true,
    "verifyField": "china:hainan",
    "verifyReason": "Hainan’s regional waiver requires a qualifying route and a stay within Hainan."
  },
  {
    "passport": "DE",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "free"
      ],
      "stay": "30 days",
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "free"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147468/c243794/content.html",
      "condition": "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now.",
      "notes": [
        "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now."
      ],
      "viaDocument": false,
      "stay": "Up to 30 days in Hainan",
      "routes": [
        {
          "title": "Official policy expansion and implementation dates",
          "url": "https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"
        }
      ]
    },
    "verify": "Will you arrive in Hainan from outside mainland China and stay in Hainan only?",
    "expires": null,
    "supersedesHainan": true,
    "verifyField": "china:hainan",
    "verifyReason": "Hainan’s regional waiver requires a qualifying route and a stay within Hainan."
  },
  {
    "passport": "ES",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "arrival"
      ],
      "notes": [
        "15 days. Available at Haikou Meilan International Airport and Sanya Phoenix International Airport.Visa not required for 15 days for traveling as part of a tourist group (5 or more people)"
      ],
      "condition": "15 days. Available at Haikou Meilan International Airport and Sanya Phoenix International Airport.Visa not required for 15 days for traveling as part of a tourist group (5 or more people)",
      "sourceText": "Visa on arrival"
    },
    "result": {
      "options": [
        "free"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147468/c243794/content.html",
      "condition": "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now.",
      "notes": [
        "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now."
      ],
      "viaDocument": false,
      "stay": "Up to 30 days in Hainan",
      "routes": [
        {
          "title": "Official policy expansion and implementation dates",
          "url": "https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"
        }
      ]
    },
    "verify": "Will you arrive in Hainan from outside mainland China and stay in Hainan only?",
    "expires": null,
    "supersedesHainan": true,
    "verifyField": "china:hainan",
    "verifyReason": "Hainan’s regional waiver requires a qualifying route and a stay within Hainan."
  },
  {
    "passport": "FR",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "free"
      ],
      "notes": [
        "Individual tourists need to select a tour agency and inform them their schedule."
      ],
      "stay": "30 days",
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "free"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147468/c243794/content.html",
      "condition": "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now.",
      "notes": [
        "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now."
      ],
      "viaDocument": false,
      "stay": "Up to 30 days in Hainan",
      "routes": [
        {
          "title": "Official policy expansion and implementation dates",
          "url": "https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"
        }
      ]
    },
    "verify": "Will you arrive in Hainan from outside mainland China and stay in Hainan only?",
    "expires": null,
    "supersedesHainan": true,
    "verifyField": "china:hainan",
    "verifyReason": "Hainan’s regional waiver requires a qualifying route and a stay within Hainan."
  },
  {
    "passport": "GB",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "free"
      ],
      "notes": [
        "30 days"
      ],
      "stay": "30 days",
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "free"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147468/c243794/content.html",
      "condition": "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now.",
      "notes": [
        "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now."
      ],
      "viaDocument": false,
      "stay": "Up to 30 days in Hainan",
      "routes": [
        {
          "title": "Official policy expansion and implementation dates",
          "url": "https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"
        }
      ]
    },
    "verify": "Will you arrive in Hainan from outside mainland China and stay in Hainan only?",
    "expires": null,
    "supersedesHainan": true,
    "verifyField": "china:hainan",
    "verifyReason": "Hainan’s regional waiver requires a qualifying route and a stay within Hainan."
  },
  {
    "passport": "GD",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "free"
      ],
      "notes": [
        "30 days"
      ],
      "stay": "30 days",
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "free"
      ],
      "official": "https://gd.china-embassy.gov.cn/eng/zggmfw_1/ndfjtz/202604/t20260416_11892725.htm",
      "condition": "The bilateral waiver covers ordinary Grenadian passports for visits of up to 30 days. Hainan is within China; this nationwide agreement is distinct from the regional waiver.",
      "notes": [
        "The bilateral waiver covers ordinary Grenadian passports for visits of up to 30 days. Hainan is within China; this nationwide agreement is distinct from the regional waiver."
      ],
      "viaDocument": false,
      "stay": "Up to 30 days"
    },
    "verify": null,
    "expires": null,
    "supersedesHainan": true,
    "approvedPendingToFree": true
  },
  {
    "passport": "GT",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "advance"
      ],
      "sourceText": "Visa required"
    },
    "result": {
      "options": [
        "pending"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147468/c243794/content.html",
      "condition": "This ordinary passport is not on the current Hainan regional waiver list. The source’s claimed visa-on-arrival, group waiver or other route was not independently verified; confirm the appropriate visa or separate nationwide exemption with the responsible Chinese authority before departure.",
      "notes": [
        "This ordinary passport is not on the current Hainan regional waiver list. The source’s claimed visa-on-arrival, group waiver or other route was not independently verified; confirm the appropriate visa or separate nationwide exemption with the responsible Chinese authority before departure."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Official regional policy and effective dates",
          "url": "https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"
        },
        {
          "title": "National visa waiver eligibility",
          "url": "https://en.nia.gov.cn/n147418/n147463/c243408/content.html"
        },
        {
          "title": "Mutual visa exemption list",
          "url": "https://cs.mfa.gov.cn/lh/lhqz_149493/list/202607/t20260713_11981384.html"
        }
      ],
      "reason": "Confirm the passport-specific entry route before relying on visa-free entry or visa issuance on arrival."
    },
    "verify": null,
    "expires": null,
    "supersedesHainan": true
  },
  {
    "passport": "ID",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "free"
      ],
      "notes": [
        "30 days"
      ],
      "stay": "30 days",
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "free"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147468/c243794/content.html",
      "condition": "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now.",
      "notes": [
        "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now."
      ],
      "viaDocument": false,
      "stay": "Up to 30 days in Hainan",
      "routes": [
        {
          "title": "Official policy expansion and implementation dates",
          "url": "https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"
        }
      ]
    },
    "verify": "Will you arrive in Hainan from outside mainland China and stay in Hainan only?",
    "expires": null,
    "supersedesHainan": true,
    "verifyField": "china:hainan",
    "verifyReason": "Hainan’s regional waiver requires a qualifying route and a stay within Hainan."
  },
  {
    "passport": "JM",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "arrival"
      ],
      "notes": [
        "15 days. Available at Haikou Meilan International Airport and Sanya Phoenix International Airport.Visa not required for 15 days for traveling as part of a tourist group (5 or more people)"
      ],
      "condition": "15 days. Available at Haikou Meilan International Airport and Sanya Phoenix International Airport.Visa not required for 15 days for traveling as part of a tourist group (5 or more people)",
      "sourceText": "Visa on arrival"
    },
    "result": {
      "options": [
        "free"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147468/c243794/content.html",
      "condition": "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now.",
      "notes": [
        "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now."
      ],
      "viaDocument": false,
      "stay": "Up to 30 days in Hainan",
      "routes": [
        {
          "title": "Official policy expansion and implementation dates",
          "url": "https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"
        }
      ]
    },
    "verify": "Will you arrive in Hainan from outside mainland China and stay in Hainan only?",
    "expires": null,
    "supersedesHainan": true,
    "verifyField": "china:hainan",
    "verifyReason": "Hainan’s regional waiver requires a qualifying route and a stay within Hainan."
  },
  {
    "passport": "JO",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "advance"
      ],
      "sourceText": "Visa required"
    },
    "result": {
      "options": [
        "free"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147468/c243794/content.html",
      "condition": "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now.",
      "notes": [
        "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now."
      ],
      "viaDocument": false,
      "stay": "Up to 30 days in Hainan",
      "routes": [
        {
          "title": "Official policy expansion and implementation dates",
          "url": "https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"
        }
      ]
    },
    "verify": "Will you arrive in Hainan from outside mainland China and stay in Hainan only?",
    "expires": null,
    "supersedesHainan": true,
    "verifyField": "china:hainan",
    "verifyReason": "Hainan’s regional waiver requires a qualifying route and a stay within Hainan."
  },
  {
    "passport": "JP",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "free"
      ],
      "notes": [
        "30 days"
      ],
      "stay": "30 days",
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "free"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147468/c243794/content.html",
      "condition": "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now.",
      "notes": [
        "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now."
      ],
      "viaDocument": false,
      "stay": "Up to 30 days in Hainan",
      "routes": [
        {
          "title": "Official policy expansion and implementation dates",
          "url": "https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"
        }
      ]
    },
    "verify": "Will you arrive in Hainan from outside mainland China and stay in Hainan only?",
    "expires": null,
    "supersedesHainan": true,
    "verifyField": "china:hainan",
    "verifyReason": "Hainan’s regional waiver requires a qualifying route and a stay within Hainan."
  },
  {
    "passport": "KH",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "advance"
      ],
      "sourceText": "Visa required"
    },
    "result": {
      "options": [
        "pending"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147468/c243794/content.html",
      "condition": "This ordinary passport is not on the current Hainan regional waiver list. The source’s claimed visa-on-arrival, group waiver or other route was not independently verified; confirm the appropriate visa or separate nationwide exemption with the responsible Chinese authority before departure.",
      "notes": [
        "This ordinary passport is not on the current Hainan regional waiver list. The source’s claimed visa-on-arrival, group waiver or other route was not independently verified; confirm the appropriate visa or separate nationwide exemption with the responsible Chinese authority before departure."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Official regional policy and effective dates",
          "url": "https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"
        },
        {
          "title": "National visa waiver eligibility",
          "url": "https://en.nia.gov.cn/n147418/n147463/c243408/content.html"
        },
        {
          "title": "Mutual visa exemption list",
          "url": "https://cs.mfa.gov.cn/lh/lhqz_149493/list/202607/t20260713_11981384.html"
        }
      ],
      "reason": "Confirm the passport-specific entry route before relying on visa-free entry or visa issuance on arrival."
    },
    "verify": null,
    "expires": null,
    "supersedesHainan": true
  },
  {
    "passport": "KR",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "free"
      ],
      "notes": [
        "30 days"
      ],
      "stay": "30 days",
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "free"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147468/c243794/content.html",
      "condition": "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now.",
      "notes": [
        "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now."
      ],
      "viaDocument": false,
      "stay": "Up to 30 days in Hainan",
      "routes": [
        {
          "title": "Official policy expansion and implementation dates",
          "url": "https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"
        }
      ]
    },
    "verify": "Will you arrive in Hainan from outside mainland China and stay in Hainan only?",
    "expires": null,
    "supersedesHainan": true,
    "verifyField": "china:hainan",
    "verifyReason": "Hainan’s regional waiver requires a qualifying route and a stay within Hainan."
  },
  {
    "passport": "KW",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "arrival"
      ],
      "notes": [
        "15 days. Available at Haikou Meilan International Airport and Sanya Phoenix International Airport.Visa not required for 15 days for traveling as part of a tourist group (5 or more people)"
      ],
      "condition": "15 days. Available at Haikou Meilan International Airport and Sanya Phoenix International Airport.Visa not required for 15 days for traveling as part of a tourist group (5 or more people)",
      "sourceText": "Visa on arrival"
    },
    "result": {
      "options": [
        "free"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147463/c243408/content.html",
      "condition": "China’s nationwide unilateral waiver covers this ordinary passport for tourism of up to 30 days through December 31, 2028. The regional Hainan-only waiver is a separate route.",
      "notes": [
        "China’s nationwide unilateral waiver covers this ordinary passport for tourism of up to 30 days through December 31, 2028. The regional Hainan-only waiver is a separate route."
      ],
      "viaDocument": false,
      "stay": "Up to 30 days",
      "routes": [
        {
          "title": "Official extension and validity date",
          "url": "https://kw.china-embassy.gov.cn/eng/lsfw/fhqz/202612/t20261202_12072209.htm"
        }
      ]
    },
    "verify": null,
    "expires": "2029-01-01T00:00:00+08:00",
    "supersedesHainan": true,
    "approvedPendingToFree": true
  },
  {
    "passport": "LB",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "advance"
      ],
      "notes": [
        "Visa not required for a maximum stay of 15 days for those traveling as part of a tourist group consisting of two or more people."
      ],
      "sourceText": "Visa required"
    },
    "result": {
      "options": [
        "pending"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147468/c243794/content.html",
      "condition": "This ordinary passport is not on the current Hainan regional waiver list. The source’s claimed visa-on-arrival, group waiver or other route was not independently verified; confirm the appropriate visa or separate nationwide exemption with the responsible Chinese authority before departure.",
      "notes": [
        "This ordinary passport is not on the current Hainan regional waiver list. The source’s claimed visa-on-arrival, group waiver or other route was not independently verified; confirm the appropriate visa or separate nationwide exemption with the responsible Chinese authority before departure."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Official regional policy and effective dates",
          "url": "https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"
        },
        {
          "title": "National visa waiver eligibility",
          "url": "https://en.nia.gov.cn/n147418/n147463/c243408/content.html"
        },
        {
          "title": "Mutual visa exemption list",
          "url": "https://cs.mfa.gov.cn/lh/lhqz_149493/list/202607/t20260713_11981384.html"
        }
      ],
      "reason": "Confirm the passport-specific entry route before relying on visa-free entry or visa issuance on arrival."
    },
    "verify": null,
    "expires": null,
    "supersedesHainan": true
  },
  {
    "passport": "MY",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "free"
      ],
      "notes": [
        "30 days; Available at Haikou Meilan International Airport and Sanya Phoenix International Airport."
      ],
      "condition": "30 days; Available at Haikou Meilan International Airport and Sanya Phoenix International Airport.",
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "free"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147468/c243794/content.html",
      "condition": "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now.",
      "notes": [
        "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now."
      ],
      "viaDocument": false,
      "stay": "Up to 30 days in Hainan",
      "routes": [
        {
          "title": "Official policy expansion and implementation dates",
          "url": "https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"
        }
      ]
    },
    "verify": "Will you arrive in Hainan from outside mainland China and stay in Hainan only?",
    "expires": null,
    "supersedesHainan": true,
    "verifyField": "china:hainan",
    "verifyReason": "Hainan’s regional waiver requires a qualifying route and a stay within Hainan."
  },
  {
    "passport": "NZ",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "free"
      ],
      "notes": [
        "30 days"
      ],
      "stay": "30 days",
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "free"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147468/c243794/content.html",
      "condition": "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now.",
      "notes": [
        "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now."
      ],
      "viaDocument": false,
      "stay": "Up to 30 days in Hainan",
      "routes": [
        {
          "title": "Official policy expansion and implementation dates",
          "url": "https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"
        }
      ]
    },
    "verify": "Will you arrive in Hainan from outside mainland China and stay in Hainan only?",
    "expires": null,
    "supersedesHainan": true,
    "verifyField": "china:hainan",
    "verifyReason": "Hainan’s regional waiver requires a qualifying route and a stay within Hainan."
  },
  {
    "passport": "PH",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "free"
      ],
      "notes": [
        "Visa not required for 30 days for traveling"
      ],
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "free"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147468/c243794/content.html",
      "condition": "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now.",
      "notes": [
        "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now."
      ],
      "viaDocument": false,
      "stay": "Up to 30 days in Hainan",
      "routes": [
        {
          "title": "Official policy expansion and implementation dates",
          "url": "https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"
        }
      ]
    },
    "verify": "Will you arrive in Hainan from outside mainland China and stay in Hainan only?",
    "expires": null,
    "supersedesHainan": true,
    "verifyField": "china:hainan",
    "verifyReason": "Hainan’s regional waiver requires a qualifying route and a stay within Hainan."
  },
  {
    "passport": "PL",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "free"
      ],
      "notes": [
        "Individual tourists need to select a tour agency and inform them their schedule."
      ],
      "stay": "30 days",
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "free"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147468/c243794/content.html",
      "condition": "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now.",
      "notes": [
        "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now."
      ],
      "viaDocument": false,
      "stay": "Up to 30 days in Hainan",
      "routes": [
        {
          "title": "Official policy expansion and implementation dates",
          "url": "https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"
        }
      ]
    },
    "verify": "Will you arrive in Hainan from outside mainland China and stay in Hainan only?",
    "expires": null,
    "supersedesHainan": true,
    "verifyField": "china:hainan",
    "verifyReason": "Hainan’s regional waiver requires a qualifying route and a stay within Hainan."
  },
  {
    "passport": "PT",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "free"
      ],
      "notes": [
        "Visa not required for 30 days with an invitation letter from an accredited local tour agency, or present a confirmed hotel reservation and return/onward ticket before immigration."
      ],
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "free"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147468/c243794/content.html",
      "condition": "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now.",
      "notes": [
        "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now."
      ],
      "viaDocument": false,
      "stay": "Up to 30 days in Hainan",
      "routes": [
        {
          "title": "Official policy expansion and implementation dates",
          "url": "https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"
        }
      ]
    },
    "verify": "Will you arrive in Hainan from outside mainland China and stay in Hainan only?",
    "expires": null,
    "supersedesHainan": true,
    "verifyField": "china:hainan",
    "verifyReason": "Hainan’s regional waiver requires a qualifying route and a stay within Hainan."
  },
  {
    "passport": "RO",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "free"
      ],
      "notes": [
        "Individual tourists need to select a tour agency and inform them their schedule."
      ],
      "stay": "30 days",
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "free"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147468/c243794/content.html",
      "condition": "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now.",
      "notes": [
        "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now."
      ],
      "viaDocument": false,
      "stay": "Up to 30 days in Hainan",
      "routes": [
        {
          "title": "Official policy expansion and implementation dates",
          "url": "https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"
        }
      ]
    },
    "verify": "Will you arrive in Hainan from outside mainland China and stay in Hainan only?",
    "expires": null,
    "supersedesHainan": true,
    "verifyField": "china:hainan",
    "verifyReason": "Hainan’s regional waiver requires a qualifying route and a stay within Hainan."
  },
  {
    "passport": "SK",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "free"
      ],
      "notes": [
        "Individual tourists need to select a tour agency and inform them their schedule."
      ],
      "stay": "30 days",
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "free"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147468/c243794/content.html",
      "condition": "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now.",
      "notes": [
        "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now."
      ],
      "viaDocument": false,
      "stay": "Up to 30 days in Hainan",
      "routes": [
        {
          "title": "Official policy expansion and implementation dates",
          "url": "https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"
        }
      ]
    },
    "verify": "Will you arrive in Hainan from outside mainland China and stay in Hainan only?",
    "expires": null,
    "supersedesHainan": true,
    "verifyField": "china:hainan",
    "verifyReason": "Hainan’s regional waiver requires a qualifying route and a stay within Hainan."
  },
  {
    "passport": "SV",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "arrival"
      ],
      "notes": [
        "15 days. Available at Haikou Meilan International Airport and Sanya Phoenix International Airport.Visa not required for 15 days for traveling as part of a tourist group (5 or more people)"
      ],
      "condition": "15 days. Available at Haikou Meilan International Airport and Sanya Phoenix International Airport.Visa not required for 15 days for traveling as part of a tourist group (5 or more people)",
      "sourceText": "Visa on arrival"
    },
    "result": {
      "options": [
        "pending"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147468/c243794/content.html",
      "condition": "This ordinary passport is not on the current Hainan regional waiver list. The source’s claimed visa-on-arrival, group waiver or other route was not independently verified; confirm the appropriate visa or separate nationwide exemption with the responsible Chinese authority before departure.",
      "notes": [
        "This ordinary passport is not on the current Hainan regional waiver list. The source’s claimed visa-on-arrival, group waiver or other route was not independently verified; confirm the appropriate visa or separate nationwide exemption with the responsible Chinese authority before departure."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Official regional policy and effective dates",
          "url": "https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"
        },
        {
          "title": "National visa waiver eligibility",
          "url": "https://en.nia.gov.cn/n147418/n147463/c243408/content.html"
        },
        {
          "title": "Mutual visa exemption list",
          "url": "https://cs.mfa.gov.cn/lh/lhqz_149493/list/202607/t20260713_11981384.html"
        }
      ],
      "reason": "Confirm the passport-specific entry route before relying on visa-free entry or visa issuance on arrival."
    },
    "verify": null,
    "expires": null,
    "supersedesHainan": true
  },
  {
    "passport": "TH",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "free"
      ],
      "notes": [
        "30 days. Available at Haikou Meilan International Airport and Sanya Phoenix International Airport.Visa not required for 30 days for traveling on an organized tour in a tourist group of 5 or more people."
      ],
      "condition": "30 days. Available at Haikou Meilan International Airport and Sanya Phoenix International Airport.Visa not required for 30 days for traveling on an organized tour in a tourist group of 5 or more people.",
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "free"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147468/c243794/content.html",
      "condition": "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now.",
      "notes": [
        "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now."
      ],
      "viaDocument": false,
      "stay": "Up to 30 days in Hainan",
      "routes": [
        {
          "title": "Official policy expansion and implementation dates",
          "url": "https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"
        }
      ]
    },
    "verify": "Will you arrive in Hainan from outside mainland China and stay in Hainan only?",
    "expires": null,
    "supersedesHainan": true,
    "verifyField": "china:hainan",
    "verifyReason": "Hainan’s regional waiver requires a qualifying route and a stay within Hainan."
  },
  {
    "passport": "TT",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "arrival"
      ],
      "notes": [
        "15 days. Available at Haikou Meilan International Airport and Sanya Phoenix International Airport.Visa not required for 15 days for traveling as part of a tourist group (5 or more people)"
      ],
      "condition": "15 days. Available at Haikou Meilan International Airport and Sanya Phoenix International Airport.Visa not required for 15 days for traveling as part of a tourist group (5 or more people)",
      "sourceText": "Visa on arrival"
    },
    "result": {
      "options": [
        "free"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147468/c243794/content.html",
      "condition": "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now.",
      "notes": [
        "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now."
      ],
      "viaDocument": false,
      "stay": "Up to 30 days in Hainan",
      "routes": [
        {
          "title": "Official policy expansion and implementation dates",
          "url": "https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"
        }
      ]
    },
    "verify": "Will you arrive in Hainan from outside mainland China and stay in Hainan only?",
    "expires": null,
    "supersedesHainan": true,
    "verifyField": "china:hainan",
    "verifyReason": "Hainan’s regional waiver requires a qualifying route and a stay within Hainan."
  },
  {
    "passport": "US",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "free"
      ],
      "stay": "30 days",
      "sourceText": "Visa not required"
    },
    "result": {
      "options": [
        "free"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147468/c243794/content.html",
      "condition": "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now.",
      "notes": [
        "Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now."
      ],
      "viaDocument": false,
      "stay": "Up to 30 days in Hainan",
      "routes": [
        {
          "title": "Official policy expansion and implementation dates",
          "url": "https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"
        }
      ]
    },
    "verify": "Will you arrive in Hainan from outside mainland China and stay in Hainan only?",
    "expires": null,
    "supersedesHainan": true,
    "verifyField": "china:hainan",
    "verifyReason": "Hainan’s regional waiver requires a qualifying route and a stay within Hainan."
  },
  {
    "passport": "VE",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "advance"
      ],
      "sourceText": "Visa required"
    },
    "result": {
      "options": [
        "pending"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147468/c243794/content.html",
      "condition": "This ordinary passport is not on the current Hainan regional waiver list. The source’s claimed visa-on-arrival, group waiver or other route was not independently verified; confirm the appropriate visa or separate nationwide exemption with the responsible Chinese authority before departure.",
      "notes": [
        "This ordinary passport is not on the current Hainan regional waiver list. The source’s claimed visa-on-arrival, group waiver or other route was not independently verified; confirm the appropriate visa or separate nationwide exemption with the responsible Chinese authority before departure."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Official regional policy and effective dates",
          "url": "https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"
        },
        {
          "title": "National visa waiver eligibility",
          "url": "https://en.nia.gov.cn/n147418/n147463/c243408/content.html"
        },
        {
          "title": "Mutual visa exemption list",
          "url": "https://cs.mfa.gov.cn/lh/lhqz_149493/list/202607/t20260713_11981384.html"
        }
      ],
      "reason": "Confirm the passport-specific entry route before relying on visa-free entry or visa issuance on arrival."
    },
    "verify": null,
    "expires": null,
    "supersedesHainan": true
  },
  {
    "passport": "XK",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "advance"
      ],
      "notes": [
        "Haikou Meilan International Airport and Sanya Phoenix International Airport.Visa not required for 21 days for travelling as part of a tourist group (2 or more people)."
      ],
      "sourceText": "Visa required"
    },
    "result": {
      "options": [
        "pending"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147468/c243794/content.html",
      "condition": "This ordinary passport is not on the current Hainan regional waiver list. The source’s claimed visa-on-arrival, group waiver or other route was not independently verified; confirm the appropriate visa or separate nationwide exemption with the responsible Chinese authority before departure.",
      "notes": [
        "This ordinary passport is not on the current Hainan regional waiver list. The source’s claimed visa-on-arrival, group waiver or other route was not independently verified; confirm the appropriate visa or separate nationwide exemption with the responsible Chinese authority before departure."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Official regional policy and effective dates",
          "url": "https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"
        },
        {
          "title": "National visa waiver eligibility",
          "url": "https://en.nia.gov.cn/n147418/n147463/c243408/content.html"
        },
        {
          "title": "Mutual visa exemption list",
          "url": "https://cs.mfa.gov.cn/lh/lhqz_149493/list/202607/t20260713_11981384.html"
        }
      ],
      "reason": "Confirm the passport-specific entry route before relying on visa-free entry or visa issuance on arrival."
    },
    "verify": null,
    "expires": null,
    "supersedesHainan": true
  },
  {
    "passport": "ZA",
    "destination": "X-HAINAN",
    "new": {
      "options": [
        "advance"
      ],
      "sourceText": "Visa required"
    },
    "result": {
      "options": [
        "pending"
      ],
      "official": "https://en.nia.gov.cn/n147418/n147468/c243794/content.html",
      "condition": "This ordinary passport is not on the current Hainan regional waiver list. The source’s claimed visa-on-arrival, group waiver or other route was not independently verified; confirm the appropriate visa or separate nationwide exemption with the responsible Chinese authority before departure.",
      "notes": [
        "This ordinary passport is not on the current Hainan regional waiver list. The source’s claimed visa-on-arrival, group waiver or other route was not independently verified; confirm the appropriate visa or separate nationwide exemption with the responsible Chinese authority before departure."
      ],
      "viaDocument": false,
      "routes": [
        {
          "title": "Official regional policy and effective dates",
          "url": "https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"
        },
        {
          "title": "National visa waiver eligibility",
          "url": "https://en.nia.gov.cn/n147418/n147463/c243408/content.html"
        },
        {
          "title": "Mutual visa exemption list",
          "url": "https://cs.mfa.gov.cn/lh/lhqz_149493/list/202607/t20260713_11981384.html"
        }
      ],
      "reason": "Confirm the passport-specific entry route before relying on visa-free entry or visa issuance on arrival."
    },
    "verify": null,
    "expires": null,
    "supersedesHainan": true
  }
];
// Reviewed against exact captured source; shared evidence is scoped to listed passport/destination pairs.
const s19DetailResults = [{"options":["free"],"official":"https://en.nia.gov.cn/n147418/n147463/c243290/content.html","condition":"A valid ordinary passport qualifies for the nationwide short tourist visit waiver of up to 30 days through December 31, 2028. Check eligibility for travel after that date. Complete the official arrival card unless exempt.","notes":["A valid ordinary passport qualifies for the nationwide short tourist visit waiver of up to 30 days through December 31, 2028. Check eligibility for travel after that date. Complete the official arrival card unless exempt."],"viaDocument":false,"routes":[{"title":"Official waiver FAQ","url":"https://us.china-embassy.gov.cn/eng/lsfw/zj/notice/202412/t20241224_11516392.htm"},{"title":"Free official arrival-card instructions","url":"https://en.nia.gov.cn/n147418/n147463/c191530/content.html"}],"stay":"Up to 30 days","flags":["Complete China arrival card unless exempt"]},{"options":["advance"],"official":"https://en.nia.gov.cn/n147418/n147463/c243290/content.html","condition":"An ordinary independent mainland-China tourist visit requires advance visa arrangements unless a distinct exemption covers the itinerary. The nationwide 30-day unilateral waiver does not list this passport. Choose the separate transit or Hainan destination mode only when the actual route qualifies; do not treat those regional rules as general mainland admission. This passport is on the 81-country Hainan list; the separate Guangzhou connection option begins February 1, 2027.","notes":["An ordinary independent mainland-China tourist visit requires advance visa arrangements unless a distinct exemption covers the itinerary. The nationwide 30-day unilateral waiver does not list this passport. Choose the separate transit or Hainan destination mode only when the actual route qualifies; do not treat those regional rules as general mainland admission. This passport is on the 81-country Hainan list; the separate Guangzhou connection option begins February 1, 2027."],"viaDocument":false,"routes":[{"title":"Current nationwide waiver list","url":"https://en.nia.gov.cn/n147418/n147463/c243290/content.html"},{"title":"Mutual visa exemption agreements","url":"https://cs.mfa.gov.cn/lh/lhqz_149493/list/202607/t20260713_11981384.html"},{"title":"Separate transit eligibility","url":"https://en.nia.gov.cn/n147418/n147463/c183412/content.html"},{"title":"Hainan regional waiver and implementation dates","url":"https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"}]},{"options":["advance"],"official":"https://en.nia.gov.cn/n147418/n147463/c243290/content.html","condition":"An ordinary independent mainland-China tourist visit requires advance visa arrangements unless a distinct exemption covers the itinerary. The nationwide 30-day unilateral waiver does not list this passport. Choose the separate transit or Hainan destination mode only when the actual route qualifies; do not treat those regional rules as general mainland admission. The source mixes conditional visa-free labels; no general ordinary-passport mainland tourist waiver was established. This passport is on the 81-country Hainan list; the separate Guangzhou connection option begins February 1, 2027.","notes":["An ordinary independent mainland-China tourist visit requires advance visa arrangements unless a distinct exemption covers the itinerary. The nationwide 30-day unilateral waiver does not list this passport. Choose the separate transit or Hainan destination mode only when the actual route qualifies; do not treat those regional rules as general mainland admission. The source mixes conditional visa-free labels; no general ordinary-passport mainland tourist waiver was established. This passport is on the 81-country Hainan list; the separate Guangzhou connection option begins February 1, 2027."],"viaDocument":false,"routes":[{"title":"Current nationwide waiver list","url":"https://en.nia.gov.cn/n147418/n147463/c243290/content.html"},{"title":"Mutual visa exemption agreements","url":"https://cs.mfa.gov.cn/lh/lhqz_149493/list/202607/t20260713_11981384.html"},{"title":"Separate transit eligibility","url":"https://en.nia.gov.cn/n147418/n147463/c183412/content.html"},{"title":"Hainan regional waiver and implementation dates","url":"https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"},{"title":"Chinese embassy guidance on Indonesian transit eligibility","url":"https://id.china-embassy.gov.cn/eng/zytz/202506/t20250613_11648182.htm"}]},{"options":["advance"],"official":"https://en.nia.gov.cn/n147418/n147463/c243290/content.html","condition":"An ordinary independent mainland-China tourist visit requires advance visa arrangements unless a distinct exemption covers the itinerary. The nationwide 30-day unilateral waiver does not list this passport. Choose the separate transit or Hainan destination mode only when the actual route qualifies; do not treat those regional rules as general mainland admission. The bilateral agreement also describes organized tour groups through authorized agencies; confirm that distinct arrangement with the operator. This passport is on the 81-country Hainan list; the separate Guangzhou connection option begins February 1, 2027.","notes":["An ordinary independent mainland-China tourist visit requires advance visa arrangements unless a distinct exemption covers the itinerary. The nationwide 30-day unilateral waiver does not list this passport. Choose the separate transit or Hainan destination mode only when the actual route qualifies; do not treat those regional rules as general mainland admission. The bilateral agreement also describes organized tour groups through authorized agencies; confirm that distinct arrangement with the operator. This passport is on the 81-country Hainan list; the separate Guangzhou connection option begins February 1, 2027."],"viaDocument":false,"routes":[{"title":"Current nationwide waiver list","url":"https://en.nia.gov.cn/n147418/n147463/c243290/content.html"},{"title":"Mutual visa exemption agreements","url":"https://cs.mfa.gov.cn/lh/lhqz_149493/list/202607/t20260713_11981384.html"},{"title":"Separate transit eligibility","url":"https://en.nia.gov.cn/n147418/n147463/c183412/content.html"},{"title":"Hainan regional waiver and implementation dates","url":"https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"}]},{"options":["advance"],"official":"https://en.nia.gov.cn/n147418/n147463/c243290/content.html","condition":"An ordinary independent mainland-China tourist visit requires advance visa arrangements unless a distinct exemption covers the itinerary. The nationwide 30-day unilateral waiver does not list this passport. Choose the separate transit or Hainan destination mode only when the actual route qualifies; do not treat those regional rules as general mainland admission. The source mixes conditional visa-free labels; no general ordinary-passport mainland tourist waiver was established. This passport is on the 81-country Hainan list; the separate Guangzhou connection option begins February 1, 2027.","notes":["An ordinary independent mainland-China tourist visit requires advance visa arrangements unless a distinct exemption covers the itinerary. The nationwide 30-day unilateral waiver does not list this passport. Choose the separate transit or Hainan destination mode only when the actual route qualifies; do not treat those regional rules as general mainland admission. The source mixes conditional visa-free labels; no general ordinary-passport mainland tourist waiver was established. This passport is on the 81-country Hainan list; the separate Guangzhou connection option begins February 1, 2027."],"viaDocument":false,"routes":[{"title":"Current nationwide waiver list","url":"https://en.nia.gov.cn/n147418/n147463/c243290/content.html"},{"title":"Mutual visa exemption agreements","url":"https://cs.mfa.gov.cn/lh/lhqz_149493/list/202607/t20260713_11981384.html"},{"title":"Separate transit eligibility","url":"https://en.nia.gov.cn/n147418/n147463/c183412/content.html"},{"title":"Hainan regional waiver and implementation dates","url":"https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"},{"title":"Chinese embassy visa application requirements","url":"https://mx.china-embassy.gov.cn/esp/LSFW/consular1/202510/t20251001_11722302.htm"}]},{"options":["evisa"],"official":"https://turkmenistaninfo.gov.tm/en/news/turkmenistan-zapusti-1","condition":"Turkmenistan introduced an electronic visa process in October 2026. For tourism, arrange an authorized local tour sponsor to confirm current eligibility for your passport, apply and obtain the approved electronic visa before travel. Do not assume a self-service application, unconditional visa on arrival, or a general independent-travel exemption. Check separate transit and restricted-area permits with your sponsor.","notes":["Turkmenistan introduced an electronic visa process in October 2026. For tourism, arrange an authorized local tour sponsor to confirm current eligibility for your passport, apply and obtain the approved electronic visa before travel. Do not assume a self-service application, unconditional visa on arrival, or a general independent-travel exemption. Check separate transit and restricted-area permits with your sponsor."],"viaDocument":false,"routes":[{"title":"Sponsor and tourist eVisa procedure (UK government guidance)","url":"https://www.gov.uk/foreign-travel-advice/turkmenistan/entry-requirements"},{"title":"Turkmenistan State Migration Service eVisa requirements","url":"https://evisa.migration.gov.tm/web/visa-requirements"}]},{"options":["free"],"official":"https://en.nia.gov.cn/n147418/n147468/c243794/content.html","condition":"Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now.","notes":["Use a valid ordinary passport, enter through a Hainan port open to international travel and remain within Hainan for a qualifying tourist stay of up to 30 days. The announced Guangzhou connection option takes effect February 1, 2027; confirm routing then, rather than using it now."],"viaDocument":false,"routes":[{"title":"Official policy expansion and implementation dates","url":"https://nl.china-embassy.gov.cn/eng/ls/202612/t20261222_12083870.htm"}],"stay":"Up to 30 days in Hainan"}];
const s19DetailRecords = [{"passport":"AD","destination":"CN","new":{"options":["free"],"notes":["Visa-free from 8 November, 2024 to 31 December, 2028."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"AR","destination":"CN","new":{"options":["free"],"notes":["Visa-free from June 1, 2025 until December 31, 2028."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"AT","destination":"CN","new":{"options":["free"],"notes":["Visa-free from 14 March, 2024 to 31 December, 2028."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"AU","destination":"CN","new":{"options":["free"],"notes":["Visa-free from 1 July 2024 to 31 December 2028.","240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces.","24-hour visa-free transit to a third country or region at most international airports.","Port visas on arrival: 5 days for Shenzhen when arriving from Hong Kong, 3 days for Zhuhai or Xiamen, valid only within that city.","15-day visa-free entry for cruise passengers in tour groups, limited to the coastal provinces and Beijing.","Port visas may also be issued on arrival for urgent reasons; prior clearance is recommended, as airlines may refuse boarding without it."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"BE","destination":"CN","new":{"options":["free"],"notes":["Visa-free from 14 March, 2024 to 31 December, 2028.","240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces.","24-hour visa-free transit to a third country or region at most international airports.","Port visas on arrival: 5 days for Shenzhen when arriving from Hong Kong, 3 days for Zhuhai or Xiamen, valid only within that city.","15-day visa-free entry for cruise passengers in tour groups, limited to the coastal provinces and Beijing.","Port visas may also be issued on arrival for urgent reasons; prior clearance is recommended, as airlines may refuse boarding without it."],"stay":"15 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"BG","destination":"CN","new":{"options":["free"],"notes":["Visa-free from 30 November 2024 to 31 December 2028."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"BH","destination":"CN","new":{"options":["free"],"notes":["Visa free From 9 June 2025 to 31 December 2028."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"BO","destination":"CN","new":{"options":["advance"],"notes":["30-day visa-free stay in Hainan. From 1 February 2027, may also enter or leave via Guangzhou Baiyun International Airport and take a domestic flight to or from Hainan within 24 hours.","24-hour visa-free transit to a third country or region at most international airports.","May get a visa on arrival for 5 days at Shenzhen(SZX) airport."],"sourceText":"Visa required"},"verify":null,"expires":null,"supersedesChinaVisit":true,"resultIndex":1},{"passport":"BR","destination":"CN","new":{"options":["free"],"notes":["Visa-free from June 1, 2025, until December 31, 2028.","240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces.","24-hour visa-free transit to a third country or region at most international airports.","Port visas on arrival: 5 days for Shenzhen when arriving from Hong Kong, 3 days for Zhuhai or Xiamen, valid only within that city.","15-day visa-free entry for cruise passengers in tour groups, limited to the coastal provinces and Beijing.","Port visas may also be issued on arrival for urgent reasons; prior clearance is recommended, as airlines may refuse boarding without it."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"CA","destination":"CN","new":{"options":["free"],"notes":["From 17 February 2026 to 31 December 2028, visas are not required for 30 days for business, tourism, family/friends visit, exchange and transit purposes.","240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces.","24-hour visa-free transit to a third country or region at most international airports.","Port visas on arrival: 5 days for Shenzhen when arriving from Hong Kong, 3 days for Zhuhai or Xiamen, valid only within that city.","15-day visa-free entry for cruise passengers in tour groups, limited to the coastal provinces and Beijing.","Port visas may also be issued on arrival for urgent reasons; prior clearance is recommended, as airlines may refuse boarding without it.","Visa not required for 30 days visiting Hainan Island, if arriving directly on the island from outside Mainland China.","Visas for Canadian citizens are valid for up to 9 years and 11 months."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"CH","destination":"CN","new":{"options":["free"],"notes":["Visa-free from 14 March, 2024 to 31 December, 2028."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"CL","destination":"CN","new":{"options":["free"],"notes":["Visa-free from June 1, 2025 until December 31, 2028.","240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces.","24-hour visa-free transit to a third country or region at most international airports.","Port visas on arrival: 5 days for Shenzhen when arriving from Hong Kong, 3 days for Zhuhai or Xiamen, valid only within that city.","15-day visa-free entry for cruise passengers in tour groups, limited to the coastal provinces and Beijing.","Port visas may also be issued on arrival for urgent reasons; prior clearance is recommended, as airlines may refuse boarding without it."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"CY","destination":"CN","new":{"options":["free"],"notes":["Visa-free from October 15, 2024 to December 31, 2028."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"CZ","destination":"CN","new":{"options":["advance"],"notes":["240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces.","24-hour visa-free transit to a third country or region at most international airports.","Port visas on arrival: 5 days for Shenzhen when arriving from Hong Kong, 3 days for Zhuhai or Xiamen, valid only within that city.","15-day visa-free entry for cruise passengers in tour groups, limited to the coastal provinces and Beijing.","Port visas may also be issued on arrival for urgent reasons; prior clearance is recommended, as airlines may refuse boarding without it."],"sourceText":"Visa required","unreviewedExceptions":[{"issuers":["HK","MO","TW"],"note":"240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces."}]},"verify":null,"expires":null,"supersedesChinaVisit":true,"resultIndex":1},{"passport":"DE","destination":"CN","new":{"options":["free"],"notes":["Visa-free until December 31, 2028.","Visitors must complete an arrival card."],"flags":["Tourist registration"],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"DK","destination":"CN","new":{"options":["free"],"notes":["Temporarily visa-free from 8 November 2024 to 31 December 2028.","240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces.","24-hour visa-free transit to a third country or region at most international airports.","Port visas on arrival: 5 days for Shenzhen when arriving from Hong Kong, 3 days for Zhuhai or Xiamen, valid only within that city.","15-day visa-free entry for cruise passengers in tour groups, limited to the coastal provinces and Beijing.","Port visas may also be issued on arrival for urgent reasons; prior clearance is recommended, as airlines may refuse boarding without it."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"EE","destination":"CN","new":{"options":["free"],"notes":["Visa-free from 30 November, 2024 to 31 December, 2028.","240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces.","24-hour visa-free transit to a third country or region at most international airports.","Port visas on arrival: 5 days for Shenzhen when arriving from Hong Kong, 3 days for Zhuhai or Xiamen, valid only within that city.","15-day visa-free entry for cruise passengers in tour groups, limited to the coastal provinces and Beijing.","Port visas may also be issued on arrival for urgent reasons; prior clearance is recommended, as airlines may refuse boarding without it."],"sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"ES","destination":"CN","new":{"options":["free"],"notes":["Visa-free from December 1, 2023 to December 31, 2028."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"FI","destination":"CN","new":{"options":["free"],"notes":["Visa-free from 8 November, 2024 to 31 December, 2028.","240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces.","24-hour visa-free transit to a third country or region at most international airports.","Port visas on arrival: 5 days for Shenzhen when arriving from Hong Kong, 3 days for Zhuhai or Xiamen, valid only within that city.","15-day visa-free entry for cruise passengers in tour groups, limited to the coastal provinces and Beijing.","Port visas may also be issued on arrival for urgent reasons; prior clearance is recommended, as airlines may refuse boarding without it."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"FM","destination":"CN","new":{"options":["advance"],"notes":["30-day visa-free stay in Hainan. From 1 February 2027, may also enter or leave via Guangzhou Baiyun International Airport and take a domestic flight to or from Hainan within 24 hours.","24-hour visa-free transit to a third country or region at most international airports."],"sourceText":"Visa required"},"verify":null,"expires":null,"supersedesChinaVisit":true,"resultIndex":1},{"passport":"FR","destination":"CN","new":{"options":["free"],"notes":["Temporary visa-free from December 1, 2023 to December 31, 2028.","240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces.","24-hour visa-free transit to a third country or region at most international airports.","Port visas on arrival: 5 days for Shenzhen when arriving from Hong Kong, 3 days for Zhuhai or Xiamen, valid only within that city.","15-day visa-free entry for cruise passengers in tour groups, limited to the coastal provinces and Beijing.","Port visas may also be issued on arrival for urgent reasons; prior clearance is recommended, as airlines may refuse boarding without it."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"GB","destination":"CN","new":{"options":["free"],"notes":["30-day visa-free stay if arriving by December 31, 2028.","30-day visa-free stay in Hainan Island, if arriving on the island directly from outside Mainland China such as Hong Kong, Macau, Taiwan, or any country with direct flights to the island.","240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces.","24-hour visa-free transit to a third country or region at most international airports.","Port visas on arrival: 5 days for Shenzhen when arriving from Hong Kong, 3 days for Zhuhai or Xiamen, valid only within that city.","15-day visa-free entry for cruise passengers in tour groups, limited to the coastal provinces and Beijing.","Port visas may also be issued on arrival for urgent reasons; prior clearance is recommended, as airlines may refuse boarding without it.","Visiting visas issued to British citizens are generally valid for 2 years."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"GR","destination":"CN","new":{"options":["free"],"notes":["Visa-free from November 30, 2024 to December 31, 2028."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"GY","destination":"CN","new":{"options":["advance"],"notes":["30-day visa-free stay in Hainan. From 1 February 2027, may also enter or leave via Guangzhou Baiyun International Airport and take a domestic flight to or from Hainan within 24 hours.","24-hour visa-free transit to a third country or region at most international airports."],"sourceText":"Visa required"},"verify":null,"expires":null,"supersedesChinaVisit":true,"resultIndex":1},{"passport":"HR","destination":"CN","new":{"options":["free"],"notes":["Visa-free from 30 November, 2024 to 31 December, 2028."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"HU","destination":"CN","new":{"options":["free"],"notes":["Visa-free from 14 March 2024 to 31 December 2028."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"ID","destination":"CN","new":{"reason":"Wikipedia lists “Visa required(conditional)Visa not required”. The tourist entry status needs review.","notes":["240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces.","24-hour visa-free transit to a third country or region at most international airports.","Port visas on arrival: 5 days for Shenzhen when arriving from Hong Kong, 3 days for Zhuhai or Xiamen, valid only within that city.","15-day visa-free entry for cruise passengers in tour groups, limited to the coastal provinces and Beijing.","Port visas may also be issued on arrival for urgent reasons; prior clearance is recommended, as airlines may refuse boarding without it.","Visa not required when arriving and departing from Haikou Meilan International Airport, Hainan.","Passengers traveling as tourists can obtain a visa on arrival at Shenzhen Bao'an International Airport, Shenzen, for a maximum stay of 5 days. They must not leave Shenzhen during their stay. This is commonly done by entering Shenzhen from Hong Kong through the Lo Wu border crossing where VoA formalities are done."],"sourceText":"Visa required(conditional)Visa not required"},"verify":null,"expires":null,"supersedesChinaVisit":true,"resultIndex":2},{"passport":"IE","destination":"CN","new":{"options":["free"],"notes":["Temporary visa-free regime, effective from 14 March 2024 until 31 December 2028.","240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces.","24-hour visa-free transit to a third country or region at most international airports.","Port visas on arrival: 5 days for Shenzhen when arriving from Hong Kong, 3 days for Zhuhai or Xiamen, valid only within that city.","15-day visa-free entry for cruise passengers in tour groups, limited to the coastal provinces and Beijing.","Port visas may also be issued on arrival for urgent reasons; prior clearance is recommended, as airlines may refuse boarding without it."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"IS","destination":"CN","new":{"options":["free"],"notes":["Visa-free from 8 November 2024 to 31 December 2028.","240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces.","24-hour visa-free transit to a third country or region at most international airports.","Port visas on arrival: 5 days for Shenzhen when arriving from Hong Kong, 3 days for Zhuhai or Xiamen, valid only within that city.","15-day visa-free entry for cruise passengers in tour groups, limited to the coastal provinces and Beijing.","Port visas may also be issued on arrival for urgent reasons; prior clearance is recommended, as airlines may refuse boarding without it."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"IT","destination":"CN","new":{"options":["free"],"notes":["Visa-free from December 1, 2023 to December 31, 2028.","Visa not required to Hainan for 15 days.","240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces.","24-hour visa-free transit to a third country or region at most international airports.","Port visas on arrival: 5 days for Shenzhen when arriving from Hong Kong, 3 days for Zhuhai or Xiamen, valid only within that city.","15-day visa-free entry for cruise passengers in tour groups, limited to the coastal provinces and Beijing.","Port visas may also be issued on arrival for urgent reasons; prior clearance is recommended, as airlines may refuse boarding without it."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"JM","destination":"CN","new":{"options":["advance"],"notes":["30-day visa-free stay in Hainan. From 1 February 2027, may also enter or leave via Guangzhou Baiyun International Airport and take a domestic flight to or from Hainan within 24 hours.","24-hour visa-free transit to a third country or region at most international airports."],"sourceText":"Visa required"},"verify":null,"expires":null,"supersedesChinaVisit":true,"resultIndex":1},{"passport":"JO","destination":"CN","new":{"options":["advance"],"notes":["Jordanians can transit without a visa if they have an onward ticket for a flight within 24 hours.","Jordanians can obtain a visa upon arrival at Shenzhen (SZX) for a maximum of 5 days if they travel as tourists.","30-day visa-free stay in Hainan. From 1 February 2027, may also enter or leave via Guangzhou Baiyun International Airport and take a domestic flight to or from Hainan within 24 hours."],"sourceText":"Visa required"},"verify":null,"expires":null,"supersedesChinaVisit":true,"resultIndex":1},{"passport":"JP","destination":"CN","new":{"options":["free"],"notes":["Visa waiver is valid until 31 December, 2028.","240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces.","24-hour visa-free transit to a third country or region at most international airports.","Port visas on arrival: 5 days for Shenzhen when arriving from Hong Kong, 3 days for Zhuhai or Xiamen, valid only within that city.","15-day visa-free entry for cruise passengers in tour groups, limited to the coastal provinces and Beijing.","Port visas may also be issued on arrival for urgent reasons; prior clearance is recommended, as airlines may refuse boarding without it."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"KI","destination":"CN","new":{"options":["advance"],"notes":["30-day visa-free stay in Hainan. From 1 February 2027, may also enter or leave via Guangzhou Baiyun International Airport and take a domestic flight to or from Hainan within 24 hours.","24-hour visa-free transit to a third country or region at most international airports."],"sourceText":"Visa required"},"verify":null,"expires":null,"supersedesChinaVisit":true,"resultIndex":1},{"passport":"KR","destination":"CN","new":{"options":["free"],"notes":["Visa waiver is valid until 31 December, 2028.","240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces.","24-hour visa-free transit to a third country or region at most international airports.","Port visas on arrival: 5 days for Shenzhen when arriving from Hong Kong, 3 days for Zhuhai or Xiamen, valid only within that city.","15-day visa-free entry for cruise passengers in tour groups, limited to the coastal provinces and Beijing.","Port visas may also be issued on arrival for urgent reasons; prior clearance is recommended, as airlines may refuse boarding without it."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"KW","destination":"CN","new":{"options":["free"],"notes":["Visa not required to Hong Kong for 30 days","Visa on arrival for Macau","Visa free From June 9, 2025 to December 31, 2028."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"LA","destination":"CN","new":{"options":["advance"],"notes":["30-day visa-free stay in Hainan. From 1 February 2027, may also enter or leave via Guangzhou Baiyun International Airport and take a domestic flight to or from Hainan within 24 hours.","24-hour visa-free transit to a third country or region at most international airports."],"sourceText":"Visa required"},"verify":null,"expires":null,"supersedesChinaVisit":true,"resultIndex":1},{"passport":"LI","destination":"CN","new":{"options":["free"],"notes":["Visa-free from 8 November, 2024 to 31 December, 2028."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"LT","destination":"CN","new":{"options":["advance"],"notes":["240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces.","24-hour visa-free transit to a third country or region at most international airports.","Port visas on arrival: 5 days for Shenzhen when arriving from Hong Kong, 3 days for Zhuhai or Xiamen, valid only within that city.","15-day visa-free entry for cruise passengers in tour groups, limited to the coastal provinces and Beijing.","Port visas may also be issued on arrival for urgent reasons; prior clearance is recommended, as airlines may refuse boarding without it."],"sourceText":"Visa required","unreviewedExceptions":[{"issuers":["HK","MO","TW"],"note":"240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces."}]},"verify":null,"expires":null,"supersedesChinaVisit":true,"resultIndex":1},{"passport":"LU","destination":"CN","new":{"options":["free"],"notes":["Visa-free from 14 March 2024 to 31 December 2028.","30-day visa-free for flight crew members.","240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces.","24-hour visa-free transit to a third country or region at most international airports.","Port visas on arrival: 5 days for Shenzhen when arriving from Hong Kong, 3 days for Zhuhai or Xiamen, valid only within that city.","15-day visa-free entry for cruise passengers in tour groups, limited to the coastal provinces and Beijing.","Port visas may also be issued on arrival for urgent reasons; prior clearance is recommended, as airlines may refuse boarding without it."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"LV","destination":"CN","new":{"options":["free"],"notes":["Visa-free from 30 November, 2024 to 31 December, 2028.","240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces.","24-hour visa-free transit to a third country or region at most international airports.","Port visas on arrival: 5 days for Shenzhen when arriving from Hong Kong, 3 days for Zhuhai or Xiamen, valid only within that city.","15-day visa-free entry for cruise passengers in tour groups, limited to the coastal provinces and Beijing.","Port visas may also be issued on arrival for urgent reasons; prior clearance is recommended, as airlines may refuse boarding without it."],"sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"MC","destination":"CN","new":{"options":["free"],"notes":["Visa-free from 8 November, 2024 to 31 December, 2028.","240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces.","24-hour visa-free transit to a third country or region at most international airports.","Port visas on arrival: 5 days for Shenzhen when arriving from Hong Kong, 3 days for Zhuhai or Xiamen, valid only within that city.","15-day visa-free entry for cruise passengers in tour groups, limited to the coastal provinces and Beijing.","Port visas may also be issued on arrival for urgent reasons; prior clearance is recommended, as airlines may refuse boarding without it."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"MD","destination":"CN","new":{"options":["advance"],"notes":["30-day visa-free stay in Hainan. From 1 February 2027, may also enter or leave via Guangzhou Baiyun International Airport and take a domestic flight to or from Hainan within 24 hours.","24-hour visa-free transit to a third country or region at most international airports.","Visa not required for 30 days for travelling as part of an accredited tour group."],"sourceText":"Visa required"},"verify":null,"expires":null,"supersedesChinaVisit":true,"resultIndex":3},{"passport":"ME","destination":"CN","new":{"options":["free"],"notes":["Visa-free from 30 November, 2024 to 31 December, 2028.","240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces.","24-hour visa-free transit to a third country or region at most international airports.","Port visas on arrival: 5 days for Shenzhen when arriving from Hong Kong, 3 days for Zhuhai or Xiamen, valid only within that city.","15-day visa-free entry for cruise passengers in tour groups, limited to the coastal provinces and Beijing.","Port visas may also be issued on arrival for urgent reasons; prior clearance is recommended, as airlines may refuse boarding without it."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"MK","destination":"CN","new":{"options":["free"],"notes":["Visa-free from 30 November, 2024 to 31 December, 2028.","240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces.","24-hour visa-free transit to a third country or region at most international airports.","Port visas on arrival: 5 days for Shenzhen when arriving from Hong Kong, 3 days for Zhuhai or Xiamen, valid only within that city.","15-day visa-free entry for cruise passengers in tour groups, limited to the coastal provinces and Beijing.","Port visas may also be issued on arrival for urgent reasons; prior clearance is recommended, as airlines may refuse boarding without it.","Visa not required for holders of normal North Macedonia passports endorsed \"on business\"."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"MT","destination":"CN","new":{"options":["free"],"notes":["Visa-free from 30 November 2024 to 31 December 2028."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"MX","destination":"CN","new":{"reason":"Wikipedia lists “Visa required(conditional)Visa not required”. The tourist entry status needs review.","notes":["30-day visa-free entry to Hainan Island, if arriving directly on the island from outside Mainland China.","Exempt for business stays of up to 60 days for holders of an APEC Business Travel Card (ABTC).","240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces.","24-hour visa-free transit to a third country or region at most international airports.","Port visas on arrival: 5 days for Shenzhen when arriving from Hong Kong, 3 days for Zhuhai or Xiamen, valid only within that city.","15-day visa-free entry for cruise passengers in tour groups, limited to the coastal provinces and Beijing.","Port visas may also be issued on arrival for urgent reasons; prior clearance is recommended, as airlines may refuse boarding without it."],"sourceText":"Visa required(conditional)Visa not required"},"verify":null,"expires":null,"supersedesChinaVisit":true,"resultIndex":4},{"passport":"NI","destination":"CN","new":{"options":["advance"],"notes":["30-day visa-free stay in Hainan. From 1 February 2027, may also enter or leave via Guangzhou Baiyun International Airport and take a domestic flight to or from Hainan within 24 hours.","24-hour visa-free transit to a third country or region at most international airports.","Visa on arrival for Macao.","May get a visa on arrival for 5 days at Shenzhen(SZX) airport."],"sourceText":"Visa required"},"verify":null,"expires":null,"supersedesChinaVisit":true,"resultIndex":1},{"passport":"NL","destination":"CN","new":{"options":["free"],"notes":["Visa-free from December 1, 2023 to December 31, 2028.","240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces.","24-hour visa-free transit to a third country or region at most international airports.","Port visas on arrival: 5 days for Shenzhen when arriving from Hong Kong, 3 days for Zhuhai or Xiamen, valid only within that city.","15-day visa-free entry for cruise passengers in tour groups, limited to the coastal provinces and Beijing.","Port visas may also be issued on arrival for urgent reasons; prior clearance is recommended, as airlines may refuse boarding without it.","Holders of ordinary passports, who are part of a journey arranged by a tour agency officially recognised in Hainan, can access China through the border entry points accessible to foreign visitors in Hainan without the need for a Chinese visa. They are permitted to stay for a maximum duration of 30 days."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"NO","destination":"CN","new":{"options":["free"],"notes":["Temporarily visa-free from 8 November 2024 to 31 December 2028.","Permanent visa not required to Hainan for 15 days.","240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces.","24-hour visa-free transit to a third country or region at most international airports.","Port visas on arrival: 5 days for Shenzhen when arriving from Hong Kong, 3 days for Zhuhai or Xiamen, valid only within that city.","15-day visa-free entry for cruise passengers in tour groups, limited to the coastal provinces and Beijing.","Port visas may also be issued on arrival for urgent reasons; prior clearance is recommended, as airlines may refuse boarding without it."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"NP","destination":"CN","new":{"options":["advance"],"notes":["30-day visa-free stay in Hainan. From 1 February 2027, may also enter or leave via Guangzhou Baiyun International Airport and take a domestic flight to or from Hainan within 24 hours.","24-hour visa-free transit to a third country or region at most international airports."],"sourceText":"Visa required"},"verify":null,"expires":null,"supersedesChinaVisit":true,"resultIndex":1},{"passport":"NR","destination":"CN","new":{"options":["advance"],"notes":["30-day visa-free stay in Hainan. From 1 February 2027, may also enter or leave via Guangzhou Baiyun International Airport and take a domestic flight to or from Hainan within 24 hours.","24-hour visa-free transit to a third country or region at most international airports."],"sourceText":"Visa required"},"verify":null,"expires":null,"supersedesChinaVisit":true,"resultIndex":1},{"passport":"NZ","destination":"CN","new":{"options":["free"],"notes":["Visa-free from 1 July 2024 to 31 December 2028.","240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces.","24-hour visa-free transit to a third country or region at most international airports.","Port visas on arrival: 5 days for Shenzhen when arriving from Hong Kong, 3 days for Zhuhai or Xiamen, valid only within that city.","15-day visa-free entry for cruise passengers in tour groups, limited to the coastal provinces and Beijing.","Port visas may also be issued on arrival for urgent reasons; prior clearance is recommended, as airlines may refuse boarding without it."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"OM","destination":"CN","new":{"options":["free"],"notes":["Visa free From June 9, 2025, to December 31, 2028.","24-hour visa-free transit through any international airports of China (except Ürümqi), allows domestic travel through different airports.","Mutual visa exemption agreement was signed with China"],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"PE","destination":"CN","new":{"options":["free"],"notes":["Visa-free from 1 June 2025 until 31 December 2028.","24-hour visa-free transit through any international airports of China, allows domestic travel through different airports.","Visa on arrival available for Shenzhen and Xiamen (5 days stay maximum) and Zhuhai (3 days stay maximum) for CNY 275"],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"PG","destination":"CN","new":{"options":["advance"],"notes":["30-day visa-free stay in Hainan. From 1 February 2027, may also enter or leave via Guangzhou Baiyun International Airport and take a domestic flight to or from Hainan within 24 hours.","24-hour visa-free transit through any international airports of China, allows domestic travel through different airports."],"sourceText":"Visa required"},"verify":null,"expires":null,"supersedesChinaVisit":true,"resultIndex":1},{"passport":"PH","destination":"CN","new":{"options":["advance"],"notes":["30-day visa-free stay in Hainan. From 1 February 2027, may also enter or leave via Guangzhou Baiyun International Airport and take a domestic flight to or from Hainan within 24 hours.","Visa on arrival for Shenzhen, provided that they have a previously issued Chinese visa, whether valid or expired.","24-hour visa-free transit through any international airports of China, allows domestic travel through different airports."],"sourceText":"Visa required"},"verify":null,"expires":null,"supersedesChinaVisit":true,"resultIndex":1},{"passport":"PL","destination":"CN","new":{"options":["free"],"notes":["Visa-free from July 1, 2024 to December 31, 2028.","240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces.","24-hour visa-free transit to a third country or region at most international airports.","Port visas on arrival: 5 days for Shenzhen when arriving from Hong Kong, 3 days for Zhuhai or Xiamen, valid only within that city.","15-day visa-free entry for cruise passengers in tour groups, limited to the coastal provinces and Beijing.","Port visas may also be issued on arrival for urgent reasons; prior clearance is recommended, as airlines may refuse boarding without it."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"PT","destination":"CN","new":{"options":["free"],"notes":["Visa-free from 15 October 2024 to 31 December 2028.","240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces.","24-hour visa-free transit to a third country or region at most international airports.","Port visas on arrival: 5 days for Shenzhen when arriving from Hong Kong, 3 days for Zhuhai or Xiamen, valid only within that city.","15-day visa-free entry for cruise passengers in tour groups, limited to the coastal provinces and Beijing.","Port visas may also be issued on arrival for urgent reasons; prior clearance is recommended, as airlines may refuse boarding without it."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"RO","destination":"CN","new":{"options":["free"],"notes":["Visa-free until December 31, 2028.","Visitors must complete an arrival card."],"flags":["Tourist registration"],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"RU","destination":"CN","new":{"options":["free"],"notes":["From September 15, 2025 to 31 December 2028, Russian national ordinary passport holders can travel to China for business, tourism, family visits, transit and exchange and visit purposes for up to 30 days without a visa under the newly announced visa waiver program.","240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces.","24-hour visa-free transit to a third country or region at most international airports.","Port visas on arrival: 5 days for Shenzhen when arriving from Hong Kong, 3 days for Zhuhai or Xiamen, valid only within that city.","15-day visa-free entry for cruise passengers in tour groups, limited to the coastal provinces and Beijing.","Port visas may also be issued on arrival for urgent reasons; prior clearance is recommended, as airlines may refuse boarding without it.","Visa not required for 15 days for travelling as part of an accredited tour group (5 ~ 50 people).","May visit Suifenhe without a visa for up to 15 days if travelling with at least one companion.","Residents of Amur Oblast may visit Heihe without a visa for a day.","30 days visa-free on Hainan Island through travel agencies provided that nationals of Russia arriving on a direct flight from third countries."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"approvedPendingToFree":true,"resultIndex":0},{"passport":"SA","destination":"CN","new":{"options":["free"],"notes":["Visa-free From 9 June 2025, to 31 December 2028.","24-hour visa-free transit through any international airports of China (except Ürümqi), allows domestic travel through different airports."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"SE","destination":"CN","new":{"options":["free"],"notes":["Temporary visa-free from November 10, 2025 until December 31, 2028.","240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces.","24-hour visa-free transit to a third country or region at most international airports.","Port visas on arrival: 5 days for Shenzhen when arriving from Hong Kong, 3 days for Zhuhai or Xiamen, valid only within that city.","15-day visa-free entry for cruise passengers in tour groups, limited to the coastal provinces and Beijing.","Port visas may also be issued on arrival for urgent reasons; prior clearance is recommended, as airlines may refuse boarding without it."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"SI","destination":"CN","new":{"options":["free"],"notes":["Visa-free from October 15, 2024 to December 31, 2028."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"SK","destination":"CN","new":{"options":["free"],"notes":["Visa-free from 8 November 2024 to 31 December 2028.","240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces.","24-hour visa-free transit to a third country or region at most international airports.","Port visas on arrival: 5 days for Shenzhen when arriving from Hong Kong, 3 days for Zhuhai or Xiamen, valid only within that city.","15-day visa-free entry for cruise passengers in tour groups, limited to the coastal provinces and Beijing.","Port visas may also be issued on arrival for urgent reasons; prior clearance is recommended, as airlines may refuse boarding without it."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"TL","destination":"CN","new":{"options":["advance"],"notes":["Visa free for Hong Kong up to a week.","Visa on arrival for Macau.","30-day visa-free stay in Hainan. From 1 February 2027, may also enter or leave via Guangzhou Baiyun International Airport and take a domestic flight to or from Hainan within 24 hours.","24-hour visa-free transit to a third country or region at most international airports."],"sourceText":"Visa required","unreviewedExceptions":[{"issuers":["HK"],"note":"Visa free for Hong Kong up to a week."}]},"verify":null,"expires":null,"supersedesChinaVisit":true,"resultIndex":1},{"passport":"TN","destination":"CN","new":{"options":["advance"],"notes":["30-day visa-free stay in Hainan. From 1 February 2027, may also enter or leave via Guangzhou Baiyun International Airport and take a domestic flight to or from Hainan within 24 hours.","24-hour visa-free transit to a third country or region at most international airports."],"sourceText":"Visa required"},"verify":null,"expires":null,"supersedesChinaVisit":true,"resultIndex":1},{"passport":"TT","destination":"CN","new":{"options":["advance"],"notes":["30-day visa-free stay in Hainan. From 1 February 2027, may also enter or leave via Guangzhou Baiyun International Airport and take a domestic flight to or from Hainan within 24 hours.","24-hour visa-free transit to a third country or region at most international airports."],"sourceText":"Visa required"},"verify":null,"expires":null,"supersedesChinaVisit":true,"resultIndex":1},{"passport":"TZ","destination":"CN","new":{"options":["advance"],"notes":["30-day visa-free stay in Hainan. From 1 February 2027, may also enter or leave via Guangzhou Baiyun International Airport and take a domestic flight to or from Hainan within 24 hours.","24-hour visa-free transit to a third country or region at most international airports."],"sourceText":"Visa required"},"verify":null,"expires":null,"supersedesChinaVisit":true,"resultIndex":1},{"passport":"US","destination":"CN","new":{"options":["advance"],"notes":["This entry is about formal laws. A China visa travel guide from Wikivoyage is available for more practical guidance.","30-day visa-free stay in Hainan. From 1 February 2027, may also enter or leave via Guangzhou Baiyun International Airport and take a domestic flight to or from Hainan within 24 hours.","240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces.","24-hour visa-free transit to a third country or region at most international airports.","Port visas on arrival: 5 days for Shenzhen when arriving from Hong Kong, 3 days for Zhuhai or Xiamen, valid only within that city.","15-day visa-free entry for cruise passengers in tour groups, limited to the coastal provinces and Beijing.","Port visas may also be issued on arrival for urgent reasons; prior clearance is recommended, as airlines may refuse boarding without it.","Visas for U.S. citizens are valid for up to 10 years."],"sourceText":"Visa required","unreviewedExceptions":[{"issuers":["HK","MO","TW"],"note":"240-hour (10-day) visa-free transit to a third country or region (including Hong Kong, Macau and Taiwan) through an eligible port, with a confirmed onward ticket. Travel is allowed within the 24 eligible provinces."}]},"verify":null,"expires":null,"supersedesChinaVisit":true,"resultIndex":1},{"passport":"UY","destination":"CN","new":{"options":["free"],"notes":["Visa-free from 1 June 2025 until 31 December 2028.","Visa free for Hong Kong and Macao for 90 days."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2029-01-01T00:00:00+08:00","supersedesChinaVisit":true,"resultIndex":0},{"passport":"VU","destination":"CN","new":{"options":["advance"],"notes":["30-day visa-free stay in Hainan. From 1 February 2027, may also enter or leave via Guangzhou Baiyun International Airport and take a domestic flight to or from Hainan within 24 hours.","24-hour visa-free transit to a third country or region at most international airports."],"sourceText":"Visa required"},"verify":null,"expires":null,"supersedesChinaVisit":true,"resultIndex":1},{"passport":"ZM","destination":"CN","new":{"options":["advance"],"notes":["30-day visa-free stay in Hainan. From 1 February 2027, may also enter or leave via Guangzhou Baiyun International Airport and take a domestic flight to or from Hainan within 24 hours.","24-hour visa-free transit to a third country or region at most international airports."],"sourceText":"Visa required"},"verify":null,"expires":null,"supersedesChinaVisit":true,"resultIndex":1},{"passport":"AE","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"AL","destination":"TM","new":{"reason":"Wikipedia gives different rules for this destination.","notes":["Wikipedia row: eVisa","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD.","Wikipedia row: Special permit required","A special permit, issued prior to arrival by Ministry of Foreign Affairs, is required if visiting the following places: Atamurat, Cheleken, Dashoguz, Serakhs and Serhetabat."],"sourceText":"eVisa / Special permit required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"AM","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"AR","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"AT","destination":"TM","new":{"reason":"Wikipedia gives different rules for this destination.","notes":["Wikipedia row: Visa required","An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD.","Wikipedia row: Special permit required","A special permit, issued prior to arrival by Ministry of Foreign Affairs, is required if visiting the following places: Atamurat, Cheleken, Dashoguz, Serakhs and Serhetabat."],"sourceText":"Visa required / Special permit required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"AU","destination":"TM","new":{"options":["evisa"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"eVisa"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"AZ","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"BG","destination":"TM","new":{"reason":"Wikipedia gives different rules for this destination.","notes":["Wikipedia row: Visa required","An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD.","Wikipedia row: Special permit required","A special permit, issued prior to arrival by Ministry of Foreign Affairs, is required if visiting the following places: Atamurat, Cheleken, Dashoguz, Serakhs and Serhetabat."],"sourceText":"Visa required / Special permit required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"BO","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"BR","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"BY","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"CA","destination":"TM","new":{"options":["evisa"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD.","Canadian citizens have the right to visa-free transit through the international transit area of Ashgabat International Airport."],"sourceText":"eVisa"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"CH","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"CL","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"CY","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"DE","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"GB","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"GR","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"HR","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"HU","destination":"TM","new":{"reason":"Wikipedia gives different rules for this destination.","notes":["Wikipedia row: Visa required","An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD.","Wikipedia row: Special permit required","A special permit, issued prior to arrival by Ministry of Foreign Affairs, is required if visiting the following places: Atamurat, Cheleken, Dashoguz, Serakhs and Serhetabat."],"sourceText":"Visa required / Special permit required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"ID","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"IL","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"IN","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"KR","destination":"TM","new":{"reason":"Wikipedia gives different rules for this destination.","notes":["Wikipedia row: eVisa","An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD.","Wikipedia row: Special permit required","A special permit, issued prior to arrival by Ministry of Foreign Affairs, is required if visiting the following places: Atamurat, Cheleken, Dashoguz, Serakhs and Serhetabat."],"sourceText":"eVisa / Special permit required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"KZ","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"LB","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD.","Special permits from the Ministry of Foreign Affairs are required prior to arrival if visiting Atamurat, Cheleken, Dashoguz, Serhas, and Serhetabat.","Departure tax applies."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"MG","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"MT","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"MV","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"MX","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"MY","destination":"TM","new":{"reason":"Wikipedia gives different rules for this destination.","notes":["Wikipedia row: Visa required","An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD.","Wikipedia row: Special permit required","A special permit, issued prior to arrival by Ministry of Foreign Affairs, is required if visiting the following places: Atamurat, Cheleken, Dashoguz, Serakhs and Serhetabat."],"sourceText":"Visa required / Special permit required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"MZ","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"NZ","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"OM","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"PE","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"PH","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"PK","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"PW","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"QA","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"RO","destination":"TM","new":{"reason":"Wikipedia gives different rules for this destination.","notes":["Wikipedia row: Visa required","An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD.","Wikipedia row: Special permit required","A special permit, issued prior to arrival by Ministry of Foreign Affairs, is required if visiting the following places: Atamurat, Cheleken, Dashoguz, Serakhs and Serhetabat."],"sourceText":"Visa required / Special permit required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"RS","destination":"TM","new":{"reason":"Wikipedia gives different rules for this destination.","notes":["Wikipedia row: Visa required","An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD.","Wikipedia row: Special permit required","A special permit, issued prior to arrival by Ministry of Foreign Affairs, is required if visiting the following places: Atamurat, Cheleken, Dashoguz, Serakhs and Serhetabat."],"sourceText":"Visa required / Special permit required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"SA","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"TH","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"TN","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"TR","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"US","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"ZA","destination":"TM","new":{"options":["advance"],"notes":["An eVisa can be obtianed only through the event organiser or a tour agency. Independent travel remains prohibited.","10-day visa on arrival if holding a letter of invitation provided by a company registered in Turkmenistan with a prior approval from the Foreign Ministry. Visitors can apply to extend their stay for an additional 10 days.","When transiting between two non-bordering countries, visitors can obtain a Turkmenistan transit visa for a five-day stay. This must be applied for in advance at the Turkmenistan Embassy. Visitors must also submit copies of the visas for the country of entry into Turkmenistan and the country of departure from Turkmenistan. Visa fee is 20 USD."],"sourceText":"Visa required"},"verify":"Has your authorized Turkmen tour sponsor confirmed that this passport qualifies for the tourist eVisa, and that it can arrange the required approval before departure?","verifyReason":"Confirm passport-specific electronic visa eligibility and the sponsor-arranged route; obtain approval before departure.","expires":null,"supersedesTurkmenTourist":true,"resultIndex":5},{"passport":"BO","destination":"X-HAINAN","new":null,"allowMissing":true,"supersedesHainan":true,"verify":"Will you arrive in Hainan from outside mainland China and stay in Hainan only?","verifyField":"china:hainan","verifyReason":"Hainan’s regional waiver requires a qualifying route and a stay within Hainan.","expires":null,"resultIndex":6},{"passport":"FM","destination":"X-HAINAN","new":null,"allowMissing":true,"supersedesHainan":true,"verify":"Will you arrive in Hainan from outside mainland China and stay in Hainan only?","verifyField":"china:hainan","verifyReason":"Hainan’s regional waiver requires a qualifying route and a stay within Hainan.","expires":null,"resultIndex":6},{"passport":"GY","destination":"X-HAINAN","new":null,"allowMissing":true,"supersedesHainan":true,"verify":"Will you arrive in Hainan from outside mainland China and stay in Hainan only?","verifyField":"china:hainan","verifyReason":"Hainan’s regional waiver requires a qualifying route and a stay within Hainan.","expires":null,"resultIndex":6},{"passport":"KI","destination":"X-HAINAN","new":null,"allowMissing":true,"supersedesHainan":true,"verify":"Will you arrive in Hainan from outside mainland China and stay in Hainan only?","verifyField":"china:hainan","verifyReason":"Hainan’s regional waiver requires a qualifying route and a stay within Hainan.","expires":null,"resultIndex":6},{"passport":"LA","destination":"X-HAINAN","new":null,"allowMissing":true,"supersedesHainan":true,"verify":"Will you arrive in Hainan from outside mainland China and stay in Hainan only?","verifyField":"china:hainan","verifyReason":"Hainan’s regional waiver requires a qualifying route and a stay within Hainan.","expires":null,"resultIndex":6},{"passport":"MD","destination":"X-HAINAN","new":null,"allowMissing":true,"supersedesHainan":true,"verify":"Will you arrive in Hainan from outside mainland China and stay in Hainan only?","verifyField":"china:hainan","verifyReason":"Hainan’s regional waiver requires a qualifying route and a stay within Hainan.","expires":null,"resultIndex":6},{"passport":"NI","destination":"X-HAINAN","new":null,"allowMissing":true,"supersedesHainan":true,"verify":"Will you arrive in Hainan from outside mainland China and stay in Hainan only?","verifyField":"china:hainan","verifyReason":"Hainan’s regional waiver requires a qualifying route and a stay within Hainan.","expires":null,"resultIndex":6},{"passport":"NP","destination":"X-HAINAN","new":null,"allowMissing":true,"supersedesHainan":true,"verify":"Will you arrive in Hainan from outside mainland China and stay in Hainan only?","verifyField":"china:hainan","verifyReason":"Hainan’s regional waiver requires a qualifying route and a stay within Hainan.","expires":null,"resultIndex":6},{"passport":"NR","destination":"X-HAINAN","new":null,"allowMissing":true,"supersedesHainan":true,"verify":"Will you arrive in Hainan from outside mainland China and stay in Hainan only?","verifyField":"china:hainan","verifyReason":"Hainan’s regional waiver requires a qualifying route and a stay within Hainan.","expires":null,"resultIndex":6},{"passport":"PG","destination":"X-HAINAN","new":null,"allowMissing":true,"supersedesHainan":true,"verify":"Will you arrive in Hainan from outside mainland China and stay in Hainan only?","verifyField":"china:hainan","verifyReason":"Hainan’s regional waiver requires a qualifying route and a stay within Hainan.","expires":null,"resultIndex":6},{"passport":"TL","destination":"X-HAINAN","new":null,"allowMissing":true,"supersedesHainan":true,"verify":"Will you arrive in Hainan from outside mainland China and stay in Hainan only?","verifyField":"china:hainan","verifyReason":"Hainan’s regional waiver requires a qualifying route and a stay within Hainan.","expires":null,"resultIndex":6},{"passport":"TN","destination":"X-HAINAN","new":null,"allowMissing":true,"supersedesHainan":true,"verify":"Will you arrive in Hainan from outside mainland China and stay in Hainan only?","verifyField":"china:hainan","verifyReason":"Hainan’s regional waiver requires a qualifying route and a stay within Hainan.","expires":null,"resultIndex":6},{"passport":"TZ","destination":"X-HAINAN","new":null,"allowMissing":true,"supersedesHainan":true,"verify":"Will you arrive in Hainan from outside mainland China and stay in Hainan only?","verifyField":"china:hainan","verifyReason":"Hainan’s regional waiver requires a qualifying route and a stay within Hainan.","expires":null,"resultIndex":6},{"passport":"VU","destination":"X-HAINAN","new":null,"allowMissing":true,"supersedesHainan":true,"verify":"Will you arrive in Hainan from outside mainland China and stay in Hainan only?","verifyField":"china:hainan","verifyReason":"Hainan’s regional waiver requires a qualifying route and a stay within Hainan.","expires":null,"resultIndex":6},{"passport":"ZM","destination":"X-HAINAN","new":null,"allowMissing":true,"supersedesHainan":true,"verify":"Will you arrive in Hainan from outside mainland China and stay in Hainan only?","verifyField":"china:hainan","verifyReason":"Hainan’s regional waiver requires a qualifying route and a stay within Hainan.","expires":null,"resultIndex":6}];
const detailEvidence = s19DetailRecords.map(({resultIndex,...row})=>({...row,result:s19DetailResults[resultIndex]}));

const rawFiveDestinationsEvidence = [{"passport":"DE","destination":"BY","new":{"options":["free"],"notes":["Visa-free until 31 December 2027."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2028-01-01T00:00:00+03:00","result":{"options":["free"],"official":"https://president.gov.by/be/events/prezident-prynau-rasenne-ab-padauzenni-na-2027-god-bazvizu-u-adnosinah-da-gramadzan-38-krain","condition":"The European passport visa waiver is extended through 31 December 2027. Use an authorized international entry/exit crossing; the waiver does not cover transit through Russia. Check medical insurance, registration and border operation requirements.","notes":["The European passport visa waiver is extended through 31 December 2027. Use an authorized international entry/exit crossing; the waiver does not cover transit through Russia. Check medical insurance, registration and border operation requirements."],"viaDocument":false,"stay":"Up to 30 days per visit; up to 90 days per calendar year","routes":[{"title":"Belarus consular visa-free conditions","url":"https://belarusfacts.by/en/belarus/consul/visa_free/europe/"}]}},{"passport":"MK","destination":"BY","new":{"options":["free"],"notes":["Visa-free until 31 December 2027."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2028-01-01T00:00:00+03:00","result":{"options":["free"],"official":"https://president.gov.by/be/events/prezident-prynau-rasenne-ab-padauzenni-na-2027-god-bazvizu-u-adnosinah-da-gramadzan-38-krain","condition":"The European passport visa waiver is extended through 31 December 2027. Use an authorized international entry/exit crossing; the waiver does not cover transit through Russia. Check medical insurance, registration and border operation requirements.","notes":["The European passport visa waiver is extended through 31 December 2027. Use an authorized international entry/exit crossing; the waiver does not cover transit through Russia. Check medical insurance, registration and border operation requirements."],"viaDocument":false,"stay":"Up to 30 days per visit; up to 90 days per calendar year","routes":[{"title":"Belarus consular visa-free conditions","url":"https://belarusfacts.by/en/belarus/consul/visa_free/europe/"}]}},{"passport":"RO","destination":"BY","new":{"options":["free"],"notes":["Visa-free until 31 December 2027."],"stay":"30 days","sourceText":"Visa not required"},"verify":null,"expires":"2028-01-01T00:00:00+03:00","result":{"options":["free"],"official":"https://president.gov.by/be/events/prezident-prynau-rasenne-ab-padauzenni-na-2027-god-bazvizu-u-adnosinah-da-gramadzan-38-krain","condition":"The European passport visa waiver is extended through 31 December 2027. Use an authorized international entry/exit crossing; the waiver does not cover transit through Russia. Check medical insurance, registration and border operation requirements.","notes":["The European passport visa waiver is extended through 31 December 2027. Use an authorized international entry/exit crossing; the waiver does not cover transit through Russia. Check medical insurance, registration and border operation requirements."],"viaDocument":false,"stay":"Up to 30 days per visit; up to 90 days per calendar year","routes":[{"title":"Belarus consular visa-free conditions","url":"https://belarusfacts.by/en/belarus/consul/visa_free/europe/"}]}},{"passport":"SK","destination":"BY","new":{"options":["free"],"stay":"90 days","sourceText":"Visa not required"},"verify":null,"expires":"2028-01-01T00:00:00+03:00","result":{"options":["free"],"official":"https://president.gov.by/be/events/prezident-prynau-rasenne-ab-padauzenni-na-2027-god-bazvizu-u-adnosinah-da-gramadzan-38-krain","condition":"The European passport visa waiver is extended through 31 December 2027. Use an authorized international entry/exit crossing; the waiver does not cover transit through Russia. Check medical insurance, registration and border operation requirements.","notes":["The European passport visa waiver is extended through 31 December 2027. Use an authorized international entry/exit crossing; the waiver does not cover transit through Russia. Check medical insurance, registration and border operation requirements."],"viaDocument":false,"stay":"Up to 30 days per visit; up to 90 days per calendar year","routes":[{"title":"Belarus consular visa-free conditions","url":"https://belarusfacts.by/en/belarus/consul/visa_free/europe/"}]}},{"passport":"BF","destination":"GH","new":{"options":["free"],"notes":["As a citizen of an ECOWAS/AES member state, visa or an Electronic Travel Authorisation is not required to enter Ghana. May travel using a valid passport. No application or fee is required."],"sourceText":"Visa not required"},"verify":null,"expires":null,"result":{"options":["free"],"official":"https://evisa.immigration.gov.gh/visa-information","condition":"The official Ghana eligibility checker confirms ordinary passport visa-free entry; no visa or ETA application is required. Carry a valid passport and required yellow fever vaccination certificate. Confirm the permitted stay on arrival.","notes":["The official Ghana eligibility checker confirms ordinary passport visa-free entry; no visa or ETA application is required. Carry a valid passport and required yellow fever vaccination certificate. Confirm the permitted stay on arrival."],"viaDocument":false,"flags":["Health documentation"],"routes":[{"title":"Ghana Immigration Service visa guidance","url":"https://gis.gov.gh/visas/"}]}},{"passport":"BJ","destination":"GH","new":{"options":["free"],"notes":["As a citizen of an ECOWAS/AES member state, you do not require a visa or an Electronic Travel Authorisation to enter Ghana. You may travel using your valid passport. No application or fee is required."],"sourceText":"Visa not required"},"verify":null,"expires":null,"result":{"options":["free"],"official":"https://evisa.immigration.gov.gh/visa-information","condition":"The official Ghana eligibility checker confirms ordinary passport visa-free entry; no visa or ETA application is required. Carry a valid passport and required yellow fever vaccination certificate. Confirm the permitted stay on arrival.","notes":["The official Ghana eligibility checker confirms ordinary passport visa-free entry; no visa or ETA application is required. Carry a valid passport and required yellow fever vaccination certificate. Confirm the permitted stay on arrival."],"viaDocument":false,"flags":["Health documentation"],"routes":[{"title":"Ghana Immigration Service visa guidance","url":"https://gis.gov.gh/visas/"}]}},{"passport":"CA","destination":"GH","new":{"options":["evisa"],"notes":["High Commission of Ghana,Ottawa"],"stay":"60 days","sourceText":"eVisa"},"verify":null,"expires":null,"result":{"options":["evisa"],"official":"https://evisa.immigration.gov.gh/visa-information","condition":"Obtain the approved standard tourist eVisa before departure. Single-entry visa validity is 90 days from issue; immigration authorizes a stay of up to 60 days. Carry the required yellow fever certificate. Separate multiple-entry or preapproved arrival arrangements are not confirmed by this standard application route.","notes":["Obtain the approved standard tourist eVisa before departure. Single-entry visa validity is 90 days from issue; immigration authorizes a stay of up to 60 days. Carry the required yellow fever certificate. Separate multiple-entry or preapproved arrival arrangements are not confirmed by this standard application route."],"viaDocument":false,"stay":"Up to 60 days, as authorized on entry","entry":"Single entry","fee":"USD 260 (standard service; verify current fee)","flags":["Obtain approved eVisa before travel","Health documentation"],"routes":[{"title":"Ghana eVisa applicant guide","url":"https://evisa.immigration.gov.gh/applicant-guide.html"}]}},{"passport":"CV","destination":"GH","new":{"options":["free"],"notes":["As a citizen of an ECOWAS/AES member state a visa or an Electronic Travel Authorisation to enter Ghana is not required.May travel using your valid passport. No application or fee is required"],"stay":"90 days","sourceText":"Visa not required"},"verify":null,"expires":null,"result":{"options":["free"],"official":"https://evisa.immigration.gov.gh/visa-information","condition":"The official Ghana eligibility checker confirms ordinary passport visa-free entry; no visa or ETA application is required. Carry a valid passport and required yellow fever vaccination certificate. Confirm the permitted stay on arrival.","notes":["The official Ghana eligibility checker confirms ordinary passport visa-free entry; no visa or ETA application is required. Carry a valid passport and required yellow fever vaccination certificate. Confirm the permitted stay on arrival."],"viaDocument":false,"flags":["Health documentation"],"routes":[{"title":"Ghana Immigration Service visa guidance","url":"https://gis.gov.gh/visas/"}]}},{"passport":"PS","destination":"GH","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"verify":null,"expires":null,"result":{"options":["evisa"],"official":"https://evisa.immigration.gov.gh/visa-information","condition":"Obtain the approved standard tourist eVisa before departure. Single-entry visa validity is 90 days from issue; immigration authorizes a stay of up to 60 days. Carry the required yellow fever certificate. Separate multiple-entry or preapproved arrival arrangements are not confirmed by this standard application route.","notes":["Obtain the approved standard tourist eVisa before departure. Single-entry visa validity is 90 days from issue; immigration authorizes a stay of up to 60 days. Carry the required yellow fever certificate. Separate multiple-entry or preapproved arrival arrangements are not confirmed by this standard application route."],"viaDocument":false,"stay":"Up to 60 days, as authorized on entry","entry":"Single entry","fee":"USD 260 (standard service; verify current fee)","flags":["Obtain approved eVisa before travel","Health documentation"],"routes":[{"title":"Ghana eVisa applicant guide","url":"https://evisa.immigration.gov.gh/applicant-guide.html"}]}},{"passport":"US","destination":"GH","new":{"options":["evisa"],"notes":["Pre approved visa can be obtained on arrival.","International Certificate of Vaccination or Prophylaxis required.","Visas for US citizens are either single entry or multiple entry and valid for 5 years. The fee for single entry is 260 USD."],"flags":["Health documentation"],"entry":"See the source notes for the entry window or single- and multiple-entry terms.","fee":"260 USD","sourceText":"eVisa"},"verify":null,"expires":null,"result":{"options":["evisa"],"official":"https://evisa.immigration.gov.gh/visa-information","condition":"Obtain the approved standard tourist eVisa before departure. Single-entry visa validity is 90 days from issue; immigration authorizes a stay of up to 60 days. Carry the required yellow fever certificate. Separate multiple-entry or preapproved arrival arrangements are not confirmed by this standard application route.","notes":["Obtain the approved standard tourist eVisa before departure. Single-entry visa validity is 90 days from issue; immigration authorizes a stay of up to 60 days. Carry the required yellow fever certificate. Separate multiple-entry or preapproved arrival arrangements are not confirmed by this standard application route."],"viaDocument":false,"stay":"Up to 60 days, as authorized on entry","entry":"Single entry","fee":"USD 260 (standard service; verify current fee)","flags":["Obtain approved eVisa before travel","Health documentation"],"routes":[{"title":"Ghana eVisa applicant guide","url":"https://evisa.immigration.gov.gh/applicant-guide.html"}]}},{"passport":"DE","destination":"IQ","new":{"options":["evisa"],"notes":["There exits a federal eVisa valid for the whole territory of Iraq.","Visa on arrival or eVisa for up to 30 days for travel to Iraqi Kurdistan."],"stay":"30 days","sourceText":"eVisa"},"verify":"Has the federal Iraqi visa portal or Iraqi consulate confirmed the electronic tourist visa route for this passport and itinerary?","expires":null,"verifyReason":"Confirm current federal Iraqi passport-specific eligibility; regional visas are not equivalent.","result":{"options":["evisa"],"official":"https://www.viaggiaresicuri.it/schede_paese/pdf/IRQ.pdf","condition":"Federal Iraqi electronic visa processing is described for EU ordinary passports. Confirm the currently available passport-specific route in the federal portal before relying on it; Kurdistan regional visa arrangements are separate. Entry validity and stay depend on the visa granted.","notes":["Federal Iraqi electronic visa processing is described for EU ordinary passports. Confirm the currently available passport-specific route in the federal portal before relying on it; Kurdistan regional visa arrangements are separate. Entry validity and stay depend on the visa granted."],"viaDocument":false,"routes":[{"title":"Federal Iraqi visa portal","url":"https://eservice.evisa.iq"},{"title":"Kurdistan regional visa portal","url":"https://visit.gov.krd/en/how-to-apply?country_list_a=true"}]}},{"passport":"JO","destination":"IQ","new":{"options":["arrival"],"notes":["Jordanian citizens can apply visa on arrival.","\"directors of Iraqi residency and passport departments at air and land border crossings to grant entry visas to Jordanian citizens upon their arrival in Iraq, which is subject to the payment of the legally prescribed fees, effective as of November 1.\""],"condition":"\"directors of Iraqi residency and passport departments at air and land border crossings to grant entry visas to Jordanian citizens upon their arrival in Iraq, which is subject to the payment of the legally prescribed fees, effective as of November 1.\"","sourceText":"Visa on arrival"},"verify":null,"expires":null,"result":{"options":["arrival"],"official":"https://www.petra.gov.jo/en/news/iraq-grants-entry-visas-on-arrival-to-jordanians-as-of-nov-1-embassy","condition":"The Iraqi embassy announced visas on arrival for Jordanian citizens at air and land crossings effective November 1, subject to legally prescribed fees. Confirm current border operations and permitted stay before travel.","notes":["The Iraqi embassy announced visas on arrival for Jordanian citizens at air and land crossings effective November 1, subject to legally prescribed fees. Confirm current border operations and permitted stay before travel."],"viaDocument":false,"routes":[{"title":"Federal Iraqi visa portal","url":"https://eservice.evisa.iq"}]}},{"passport":"PS","destination":"IQ","new":{"options":["evisa"],"notes":["May apply online in Kurdistan region."],"stay":"30 days","sourceText":"eVisa"},"verify":null,"expires":null,"result":{"options":["pending"],"official":"https://visit.gov.krd/en/how-to-apply?country_list_b=true","condition":"The Kurdistan Region visa portal lists Palestine under sponsor-required List B. That regional application does not establish permission to enter federal Iraq. Confirm the applicable regional and federal rules before travel.","notes":["The Kurdistan Region visa portal lists Palestine under sponsor-required List B. That regional application does not establish permission to enter federal Iraq. Confirm the applicable regional and federal rules before travel."],"viaDocument":false,"reason":"Federal Iraq tourist entry eligibility is not established; Kurdistan has separate sponsor rules.","routes":[{"title":"Federal Iraqi visa portal","url":"https://eservice.evisa.iq"}]}},{"passport":"RO","destination":"IQ","new":{"options":["evisa"],"notes":["There exits a federal eVisa valid for the whole territory of Iraq.","Visa on arrival or eVisa for up to 30 days for travel to Iraqi Kurdistan."],"stay":"60 days","sourceText":"eVisa"},"verify":"Has the federal Iraqi visa portal or Iraqi consulate confirmed the electronic tourist visa route for this passport and itinerary?","expires":null,"verifyReason":"Confirm current federal Iraqi passport-specific eligibility; regional visas are not equivalent.","result":{"options":["evisa"],"official":"https://www.viaggiaresicuri.it/schede_paese/pdf/IRQ.pdf","condition":"Federal Iraqi electronic visa processing is described for EU ordinary passports. Confirm the currently available passport-specific route in the federal portal before relying on it; Kurdistan regional visa arrangements are separate. Entry validity and stay depend on the visa granted.","notes":["Federal Iraqi electronic visa processing is described for EU ordinary passports. Confirm the currently available passport-specific route in the federal portal before relying on it; Kurdistan regional visa arrangements are separate. Entry validity and stay depend on the visa granted."],"viaDocument":false,"routes":[{"title":"Federal Iraqi visa portal","url":"https://eservice.evisa.iq"},{"title":"Kurdistan regional visa portal","url":"https://visit.gov.krd/en/how-to-apply?country_list_a=true"}]}},{"passport":"CN","destination":"KR","new":{"options":["evisa"],"notes":["Visa not required for direct or transit visitors to Jeju Island up to 30 days.","Visa not required for 30 days as a transit tourist (category B-2) to or from the United States, Canada, Australia, New Zealand, the United Kingdom, Ireland, Cyprus and 29 Schengen member states. They must hold an onward ticket and a physical visa sticker affixed to the passport (except for Australia and the United Kingdom where VEVO and eVisa services are accepted). Residence cards are not accepted. Any layovers between South Korea and the above state must not (1) be in China (including Hong Kong and Macau); (2) exceed 3 days.","Chinese group tourists departing from China (including Hong Kong and Macau) to Incheon, Gimpo, Gimhae, Cheongju, Muan, Daegu, and Yangyang International Airport in South Korea, travel within 5 days (10 days at Yangyang Airport) and then transfer to domestic flights in Korea Flight to Jeju Island.","Chinese group tourists departing from China via South Korea to Japan with a Japanese group tourist visa, and Chinese group tourists departing from Japan via South Korea to China or a third country.","From 29 September 2025 to 31 December 2027, Chinese tourists traveling in groups more than 3 people who have registered with designated travel agencies do not need a visa to visit South Korea for up to 15 days."],"sourceText":"Online Visa required","unreviewedExceptions":[{"issuers":["X-JEJ"],"note":"Visa not required for direct or transit visitors to Jeju Island up to 30 days."},{"issuers":["AU","CA","CN","CY","GB","HK","IE","MO","NZ","US","X-SCH"],"note":"Visa not required for 30 days as a transit tourist (category B-2) to or from the United States, Canada, Australia, New Zealand, the United Kingdom, Ireland, Cyprus and 29 Schengen member states. They must hold an onward ticket and a physical visa sticker affixed to the passport (except for Australia and the United Kingdom where VEVO and eVisa services are accepted). Residence cards are not accepted. Any layovers between South Korea and the above state must not (1) be in China (including Hong Kong and Macau); (2) exceed 3 days."}]},"verify":null,"expires":null,"result":{"options":["advance"],"official":"https://www.mofa.go.kr/ie-en/brd/m_23773/view.do?itm_seq_1=0&itm_seq_2=0&multi_itm_seq=0&seq=761792","condition":"For ordinary independent mainland tourism, arrange the appropriate visa in advance. Separate qualifying transit and Jeju-only exemptions may apply. The designated organized Chinese group tourist exemption (up to 15 days) is extended through 31 December 2027; confirm all group and route requirements with the organizer. Do not assume this is an individual eVisa.","notes":["For ordinary independent mainland tourism, arrange the appropriate visa in advance. Separate qualifying transit and Jeju-only exemptions may apply. The designated organized Chinese group tourist exemption (up to 15 days) is extended through 31 December 2027; confirm all group and route requirements with the organizer. Do not assume this is an individual eVisa."],"viaDocument":false,"routes":[{"title":"Korean visa portal","url":"https://www.visa.go.kr/"},{"title":"Chinese group waiver extension","url":"https://www.mofa.go.kr/cn-xian-zh/brd/m_692/view.do?seq=760985"}]}},{"passport":"CO","destination":"KR","new":{"options":["free"],"notes":["*e-Arrival Card required."],"flags":["Tourist registration"],"stay":"90 days","sourceText":"Visa not required"},"verify":null,"expires":null,"result":{"options":["free"],"official":"https://overseas.mofa.go.kr/co-es/wpge/m_6692/contents.do","condition":"Ordinary tourist visa waiver; obtain K-ETA before departure unless exempt under current official eligibility rules. Complete the e-Arrival card within three days before arrival unless exempt (including holders of valid K-ETA).","notes":["Ordinary tourist visa waiver; obtain K-ETA before departure unless exempt under current official eligibility rules. Complete the e-Arrival card within three days before arrival unless exempt (including holders of valid K-ETA)."],"viaDocument":false,"stay":"Up to 90 days","flags":["Check K-ETA eligibility before travel","Complete e-Arrival card unless exempt"],"routes":[{"title":"Official K-ETA eligibility and exemption notice","url":"https://k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=332884&locale=en"},{"title":"Official e-Arrival card navigator","url":"https://www.e-arrivalcard.go.kr/portal/guide/navigator.do?locale=E"}]}},{"passport":"PT","destination":"KR","new":{"options":["free"],"notes":["Portuguese are exempt from K-ETA until 31 December 2027.","The validity period of a K-ETA is 3 years from the date of approval."],"flags":["Electronic travel authorization"],"stay":"90 days","sourceText":"Visa not required"},"verify":null,"expires":null,"result":{"options":["free"],"official":"https://overseas.mofa.go.kr/pt-pt/brd/m_24371/view.do?page=1&seq=7","condition":"Ordinary tourist visa waiver; the consular notice confirms a K-ETA exemption through 2026. The central extension covers currently exempt nationalities through 2027; confirm the passport-specific exemption in the K-ETA checker before departure. Complete the e-Arrival card within three days before arrival unless exempt (including holders of valid K-ETA).","notes":["Ordinary tourist visa waiver; the consular notice confirms a K-ETA exemption through 2026. The central extension covers currently exempt nationalities through 2027; confirm the passport-specific exemption in the K-ETA checker before departure. Complete the e-Arrival card within three days before arrival unless exempt (including holders of valid K-ETA)."],"viaDocument":false,"stay":"Up to 90 days in a 180-day period","flags":["Check K-ETA eligibility before travel","Complete e-Arrival card unless exempt"],"routes":[{"title":"Official K-ETA eligibility and exemption notice","url":"https://k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=332884&locale=en"},{"title":"Official e-Arrival card navigator","url":"https://www.e-arrivalcard.go.kr/portal/guide/navigator.do?locale=E"}]}},{"passport":"RO","destination":"KR","new":{"options":["free"],"notes":["K-ETA exemption until the end of 2027.","Visitors without a K-ETA must complete a digital e-Arrival card."],"flags":["Electronic travel authorization","Tourist registration"],"stay":"90 days","sourceText":"Visa not required"},"verify":null,"expires":null,"result":{"options":["free"],"official":"https://overseas.mofa.go.kr/ro-ro/wpge/m_24738/contents.do","condition":"Ordinary tourist visa waiver; the Korean embassy in Romania states K-ETA is mandatory. Do not assume the 2027 temporary exemption applies; obtain K-ETA unless the official checker confirms an exemption. Complete the e-Arrival card within three days before arrival unless exempt (including holders of valid K-ETA).","notes":["Ordinary tourist visa waiver; the Korean embassy in Romania states K-ETA is mandatory. Do not assume the 2027 temporary exemption applies; obtain K-ETA unless the official checker confirms an exemption. Complete the e-Arrival card within three days before arrival unless exempt (including holders of valid K-ETA)."],"viaDocument":false,"stay":"Up to 90 days","flags":["Check K-ETA eligibility before travel","Complete e-Arrival card unless exempt"],"routes":[{"title":"Official K-ETA eligibility and exemption notice","url":"https://k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=332884&locale=en"},{"title":"Official e-Arrival card navigator","url":"https://www.e-arrivalcard.go.kr/portal/guide/navigator.do?locale=E"}]}},{"passport":"SG","destination":"KR","new":{"options":["free"],"notes":["Singapore citizens can enter South Korea up to 90 days without a visa.","A K-ETA application can be completed up to 24 hours before boarding a flight. It will be valid for 3 years.","Singapore citizens are exempt from the K-ETA requirement from 1 April 2023 until 31 December 2027."],"flags":["Electronic travel authorization"],"stay":"90 days","sourceText":"Visa not required"},"verify":null,"expires":null,"result":{"options":["free"],"official":"https://www.mofa.go.kr/sg-en/wpge/m_2443/contents.do","condition":"Ordinary tourist visa waiver; Singapore ordinary passports are exempt from K-ETA through 31 December 2027. Check current K-ETA eligibility thereafter. Complete the e-Arrival card within three days before arrival unless exempt (including holders of valid K-ETA).","notes":["Ordinary tourist visa waiver; Singapore ordinary passports are exempt from K-ETA through 31 December 2027. Check current K-ETA eligibility thereafter. Complete the e-Arrival card within three days before arrival unless exempt (including holders of valid K-ETA)."],"viaDocument":false,"stay":"Up to 90 days","flags":["Check K-ETA eligibility before travel","Complete e-Arrival card unless exempt"],"routes":[{"title":"Official K-ETA eligibility and exemption notice","url":"https://k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=332884&locale=en"},{"title":"Official e-Arrival card navigator","url":"https://www.e-arrivalcard.go.kr/portal/guide/navigator.do?locale=E"}]}},{"passport":"AT","destination":"LR","new":{"options":["evisa"],"notes":["The Liberia Visa on Arrival (VoA) allows travelers to obtain a Visa upon arrival in Liberia by plane. Travelers must pre-apply for the visa online. The platform is availabe for citizens of countries where Liberia does not have an embassy."],"stay":"90 days","sourceText":"eVisa"},"verify":"Has Liberian Immigration confirmed this passport and your consular jurisdiction qualify for the preapproved visa on arrival at Roberts International Airport?","expires":null,"verifyReason":"Confirm passport-specific eligibility, embassy jurisdiction and airport route before relying on preapproved arrival.","result":{"options":["arrival"],"official":"https://visaonarrival.lis.gov.lr/","condition":"This is a preapproved visa on arrival at Roberts International Airport, not an eVisa. Confirm consular jurisdiction and eligibility, apply online before travel, and receive the approval PDF/QR. Single entry for 30 or 90 days as granted; the portal recommends applying at least seven days ahead.","notes":["This is a preapproved visa on arrival at Roberts International Airport, not an eVisa. Confirm consular jurisdiction and eligibility, apply online before travel, and receive the approval PDF/QR. Single entry for 30 or 90 days as granted; the portal recommends applying at least seven days ahead."],"viaDocument":false,"stay":"30 or 90 days as granted","entry":"Single entry","fee":"USD 102.50 (verify current fee)","flags":["Obtain preapproval before travel"],"routes":[{"title":"Liberian foreign missions","url":"https://mofa.gov.lr/general/foreign-missions"}]}},{"passport":"CY","destination":"LR","new":{"options":["evisa"],"notes":["The Liberia Visa on Arrival (VoA) allows travelers to obtain a Visa upon arrival in Liberia by plane. Travelers must pre-apply for the visa online. The platform is availabe for citizens of countries where Liberia does not have an embassy."],"stay":"90 days","sourceText":"eVisa"},"verify":"Has Liberian Immigration confirmed this passport and your consular jurisdiction qualify for the preapproved visa on arrival at Roberts International Airport?","expires":null,"verifyReason":"Confirm passport-specific eligibility, embassy jurisdiction and airport route before relying on preapproved arrival.","result":{"options":["arrival"],"official":"https://visaonarrival.lis.gov.lr/","condition":"This is a preapproved visa on arrival at Roberts International Airport, not an eVisa. Confirm consular jurisdiction and eligibility, apply online before travel, and receive the approval PDF/QR. Single entry for 30 or 90 days as granted; the portal recommends applying at least seven days ahead.","notes":["This is a preapproved visa on arrival at Roberts International Airport, not an eVisa. Confirm consular jurisdiction and eligibility, apply online before travel, and receive the approval PDF/QR. Single entry for 30 or 90 days as granted; the portal recommends applying at least seven days ahead."],"viaDocument":false,"stay":"30 or 90 days as granted","entry":"Single entry","fee":"USD 102.50 (verify current fee)","flags":["Obtain preapproval before travel"],"routes":[{"title":"Liberian foreign missions","url":"https://mofa.gov.lr/general/foreign-missions"}]}},{"passport":"DE","destination":"LR","new":{"options":["advance"],"notes":["The Liberia Visa on Arrival (VoA) allows travelers to obtain a Visa upon arrival in Liberia by plane. Travelers must pre-apply for the visa online. The platform is availabe for citizens of countries where Liberia does not have an embassy."],"sourceText":"Visa required"},"verify":null,"expires":null,"result":{"options":["advance"],"official":"https://visaonarrival.lis.gov.lr/","condition":"Apply through the Liberian embassy or consulate handling your application before departure. Liberia has an embassy in Germany; the preapproved airport visa route is not a general substitute for embassy processing.","notes":["Apply through the Liberian embassy or consulate handling your application before departure. Liberia has an embassy in Germany; the preapproved airport visa route is not a general substitute for embassy processing."],"viaDocument":false,"routes":[{"title":"Liberia Ministry of Foreign Affairs missions","url":"https://mofa.gov.lr/general/foreign-missions"},{"title":"German government listing of Liberian embassy","url":"https://www.auswaertiges-amt.de/de/reiseundsicherheit/vertretungen-anderer-staaten/vertretungenliberia-222368"}]}},{"passport":"HR","destination":"LR","new":{"options":["evisa"],"notes":["The Liberia Visa on Arrival (VoA) allows travelers to obtain a Visa upon arrival in Liberia by plane. Travelers must pre-apply for the visa online. The platform is availabe for citizens of countries where Liberia does not have an embassy.","Visa can only be obtained online if there is no Liberian embassy in the country of citizenship, which is the case in Croatia. This visa is valid for a single visit only."],"stay":"90 days / 30 days","sourceText":"eVisa"},"verify":"Has Liberian Immigration confirmed this passport and your consular jurisdiction qualify for the preapproved visa on arrival at Roberts International Airport?","expires":null,"verifyReason":"Confirm passport-specific eligibility, embassy jurisdiction and airport route before relying on preapproved arrival.","result":{"options":["arrival"],"official":"https://visaonarrival.lis.gov.lr/","condition":"This is a preapproved visa on arrival at Roberts International Airport, not an eVisa. Confirm consular jurisdiction and eligibility, apply online before travel, and receive the approval PDF/QR. Single entry for 30 or 90 days as granted; the portal recommends applying at least seven days ahead.","notes":["This is a preapproved visa on arrival at Roberts International Airport, not an eVisa. Confirm consular jurisdiction and eligibility, apply online before travel, and receive the approval PDF/QR. Single entry for 30 or 90 days as granted; the portal recommends applying at least seven days ahead."],"viaDocument":false,"stay":"30 or 90 days as granted","entry":"Single entry","fee":"USD 102.50 (verify current fee)","flags":["Obtain preapproval before travel"],"routes":[{"title":"Liberian foreign missions","url":"https://mofa.gov.lr/general/foreign-missions"}]}},{"passport":"PS","destination":"LR","new":{"options":["evisa"],"notes":["Must apply online for the visa on arrival.","May apply online"],"stay":"30 days","sourceText":"eVisa"},"verify":"Has Liberian Immigration confirmed this passport and your consular jurisdiction qualify for the preapproved visa on arrival at Roberts International Airport?","expires":null,"verifyReason":"Confirm passport-specific eligibility, embassy jurisdiction and airport route before relying on preapproved arrival.","result":{"options":["arrival"],"official":"https://visaonarrival.lis.gov.lr/","condition":"This is a preapproved visa on arrival at Roberts International Airport, not an eVisa. Confirm consular jurisdiction and eligibility, apply online before travel, and receive the approval PDF/QR. Single entry for 30 or 90 days as granted; the portal recommends applying at least seven days ahead.","notes":["This is a preapproved visa on arrival at Roberts International Airport, not an eVisa. Confirm consular jurisdiction and eligibility, apply online before travel, and receive the approval PDF/QR. Single entry for 30 or 90 days as granted; the portal recommends applying at least seven days ahead."],"viaDocument":false,"stay":"30 or 90 days as granted","entry":"Single entry","fee":"USD 102.50 (verify current fee)","flags":["Obtain preapproval before travel"],"routes":[{"title":"Liberian foreign missions","url":"https://mofa.gov.lr/general/foreign-missions"}]}}];
const rawPriorityBatch44 = [{"passport":"DE","destination":"AG","new":{"options":["free"],"notes":["Passengers must complete the digital arrival form within 72 hours before arrival."],"flags":["Tourist registration"],"stay":"180 days","sourceText":"Visa not required"},"expires":null,"verify":null,"result":{"options":["free"],"official":"https://immigration.gov.ag/visa-services/countries-exempt-from-visa/","condition":"Visa-exempt ordinary tourists may be admitted for up to six months at immigration discretion. The EU treaty provides 90 days in any 180-day period; check any longer local permission. Air travelers can complete ArriveAntigua within 72 hours before the flight; assistance is available on arrival.","notes":["Visa-exempt ordinary tourists may be admitted for up to six months at immigration discretion. The EU treaty provides 90 days in any 180-day period; check any longer local permission. Air travelers can complete ArriveAntigua within 72 hours before the flight; assistance is available on arrival."],"viaDocument":false,"stay":"Up to 6 months, as authorized on arrival","flags":["Complete or check digital arrival declaration"],"routes":[{"title":"Immigration entry requirements","url":"https://immigration.gov.ag/general-services/entry-requirements/"},{"title":"Airport arrival declaration","url":"https://vcbia.com/customs-and-immigration/"},{"title":"EU visa waiver treaty","url":"https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=celex%3A22019A0121%2801%29"}]}},{"passport":"RO","destination":"AG","new":{"options":["free"],"notes":["Passengers must complete the digital arrival form within 72 hours before arrival."],"flags":["Tourist registration"],"stay":"180 days","sourceText":"Visa not required"},"expires":null,"verify":null,"result":{"options":["free"],"official":"https://immigration.gov.ag/visa-services/countries-exempt-from-visa/","condition":"Visa-exempt ordinary tourists may be admitted for up to six months at immigration discretion. The EU treaty provides 90 days in any 180-day period; check any longer local permission. Air travelers can complete ArriveAntigua within 72 hours before the flight; assistance is available on arrival.","notes":["Visa-exempt ordinary tourists may be admitted for up to six months at immigration discretion. The EU treaty provides 90 days in any 180-day period; check any longer local permission. Air travelers can complete ArriveAntigua within 72 hours before the flight; assistance is available on arrival."],"viaDocument":false,"stay":"Up to 6 months, as authorized on arrival","flags":["Complete or check digital arrival declaration"],"routes":[{"title":"Immigration entry requirements","url":"https://immigration.gov.ag/general-services/entry-requirements/"},{"title":"Airport arrival declaration","url":"https://vcbia.com/customs-and-immigration/"},{"title":"EU visa waiver treaty","url":"https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=celex%3A22019A0121%2801%29"}]}},{"passport":"DE","destination":"BB","new":{"options":["free"],"notes":["Passengers may complete the Immigration/Customs Form within 72 hours before arrival."],"stay":"90 days","sourceText":"Visa not required"},"expires":null,"verify":null,"result":{"options":["free"],"official":"https://www.foreign.gov.bb/wp-content/uploads/2025/11/Updated-visa-list-May-09-2025-002.pdf","condition":"Complete the immigration and customs declaration online within 72 hours before travel. Carry a valid passport, return/onward ticket and accommodation or support information.","notes":["Complete the immigration and customs declaration online within 72 hours before travel. Carry a valid passport, return/onward ticket and accommodation or support information."],"viaDocument":false,"stay":"Up to 3 months in any 6 months","flags":["Complete online immigration/customs declaration"],"routes":[{"title":"Barbados visitor requirements","url":"https://immigration.gov.bb/pages/visitor.aspx"},{"title":"Visa waiver announcement","url":"https://www.foreign.gov.bb/43-countries-granted-temporary-visa-waivers/"}]}},{"passport":"RO","destination":"BB","new":{"options":["free"],"notes":["Passengers may complete the Immigration/Customs Form within 72 hours before arrival."],"stay":"90 days","sourceText":"Visa not required"},"expires":null,"verify":null,"result":{"options":["free"],"official":"https://www.foreign.gov.bb/wp-content/uploads/2025/11/Updated-visa-list-May-09-2025-002.pdf","condition":"Complete the immigration and customs declaration online within 72 hours before travel. Carry a valid passport, return/onward ticket and accommodation or support information.","notes":["Complete the immigration and customs declaration online within 72 hours before travel. Carry a valid passport, return/onward ticket and accommodation or support information."],"viaDocument":false,"stay":"Up to 3 months in any 6 months","flags":["Complete online immigration/customs declaration"],"routes":[{"title":"Barbados visitor requirements","url":"https://immigration.gov.bb/pages/visitor.aspx"},{"title":"Visa waiver announcement","url":"https://www.foreign.gov.bb/43-countries-granted-temporary-visa-waivers/"}]}},{"passport":"MK","destination":"BB","new":{"options":["free"],"notes":["style=\"background:#9EFF9E;color:black;vertical-align:middle;text-align:center;\" class=\"table-yes skin-invert\"|✓"],"stay":"90 days","sourceText":"Visa not required"},"expires":null,"verify":null,"result":{"options":["free"],"official":"https://www.foreign.gov.bb/wp-content/uploads/2025/11/Updated-visa-list-May-09-2025-002.pdf","condition":"Complete the immigration and customs declaration online within 72 hours before travel. Carry a valid passport, return/onward ticket and accommodation or support information.","notes":["Complete the immigration and customs declaration online within 72 hours before travel. Carry a valid passport, return/onward ticket and accommodation or support information."],"viaDocument":false,"stay":"Up to 90 days","flags":["Complete online immigration/customs declaration"],"routes":[{"title":"Barbados visitor requirements","url":"https://immigration.gov.bb/pages/visitor.aspx"},{"title":"Visa waiver announcement","url":"https://www.foreign.gov.bb/43-countries-granted-temporary-visa-waivers/"}]}},{"passport":"DE","destination":"BZ","new":{"options":["free"],"notes":["Passengers can complete the Immigration Form online before arrival."],"stay":"30 days","sourceText":"Visa not required"},"expires":null,"verify":null,"result":{"options":["free"],"official":"https://immigration.gov.bz/visa/visa-who-qualify/","condition":"Ordinary passport visa exemption; entry permission is determined by immigration. Apply for a visitor permit extension if needed beyond the initial period. Electronic embarkation form available; confirm current procedure.","notes":["Ordinary passport visa exemption; entry permission is determined by immigration. Apply for a visitor permit extension if needed beyond the initial period. Electronic embarkation form available; confirm current procedure."],"viaDocument":false,"stay":"Initial admission normally up to 30 days","routes":[{"title":"Belize immigration and online forms","url":"https://immigration.gov.bz/"}]}},{"passport":"RO","destination":"BZ","new":{"options":["free"],"notes":["Passengers can complete the Immigration Form online before arrival."],"sourceText":"Visa not required"},"expires":null,"verify":null,"result":{"options":["free"],"official":"https://immigration.gov.bz/visa/visa-who-qualify/","condition":"Ordinary passport visa exemption; entry permission is determined by immigration. Apply for a visitor permit extension if needed beyond the initial period. Electronic embarkation form available; confirm current procedure.","notes":["Ordinary passport visa exemption; entry permission is determined by immigration. Apply for a visitor permit extension if needed beyond the initial period. Electronic embarkation form available; confirm current procedure."],"viaDocument":false,"stay":"Initial admission normally up to 30 days","routes":[{"title":"Belize immigration and online forms","url":"https://immigration.gov.bz/"}]}},{"passport":"PH","destination":"CR","new":{"options":["free"],"notes":["Philippines is in Group 2 (visa exemption up to 30 days); passport must be valid for at least 90 days."],"stay":"30 days","sourceText":"Visa not required"},"expires":null,"verify":null,"result":{"options":["free"],"official":"https://www.imprentanacional.go.cr/pub/2025/11/17/ALCA148_17_11_2025.pdf#page=93","condition":"Group 2 visa exemption; passport valid at least 90 days. Extension up to a total of 90 days is subject to immigration approval.","notes":["Group 2 visa exemption; passport valid at least 90 days. Extension up to a total of 90 days is subject to immigration approval."],"viaDocument":false,"stay":"Up to 30 days"}},{"passport":"KM","destination":"CR","new":{"options":["advance"],"sourceText":"Visa required"},"expires":null,"verify":null,"result":{"options":["advance"],"official":"https://www.imprentanacional.go.cr/pub/2025/11/17/ALCA148_17_11_2025.pdf#page=93","condition":"Ordinary passport requires consular visa; passport valid at least 180 days. Use the visa within 60 working days of issuance; a stay extension is subject to immigration approval.","notes":["Ordinary passport requires consular visa; passport valid at least 180 days. Use the visa within 60 working days of issuance; a stay extension is subject to immigration approval."],"viaDocument":false,"stay":"Up to 30 days; extension up to a total of 90 days","entry":"Single entry"}},{"passport":"CN","destination":"BR","new":{"options":["free"],"notes":["Visa-exemption up to 30 days in 12 months until 31 Dec 2028.","As of 19 February 2024, visas are issued with a 10-year validity period for holidays, business and family visit purposes."],"cumulative":true,"stay":"30 days","sourceText":"Visa not required"},"expires":"2029-01-01T00:00:00-03:00","verify":null,"result":{"options":["free"],"official":"https://concordia.itamaraty.gov.br/ApiConcordia/Documento/download/57077#page=1","condition":"The ordinary tourist passport waiver is extended through December 31, 2028. The extension does not expressly remove the existing cumulative restriction; observe the 30-day total per immigration year and confirm repeat visits with the visa centre.","notes":["The ordinary tourist passport waiver is extended through December 31, 2028. The extension does not expressly remove the existing cumulative restriction; observe the 30-day total per immigration year and confirm repeat visits with the visa centre."],"viaDocument":false,"stay":"Up to 30 days total in 12 months from first entry; no extension","routes":[{"title":"Brazil-China joint announcement","url":"https://www.gov.br/turismo/pt-br/assuntos/noticias/extensao-da-isencao-reciproca-de-vistos-entre-brasil-e-china-nota-conjunta-mtur-mre"},{"title":"Visa centre repeat visit guidance","url":"https://visa.vfsglobal.com/chn/en/bra/news/chinese-citizens"}],"cumulative":true},"supersedesBrazilWaiver":true},{"passport":"KW","destination":"US","new":{"options":["advance"],"notes":["May not apply for an Immigrant visa https://www.financialexpress.com/business/investing-abroad-us-border-crackdown-39-countries-face-travel-entry-ban-38-need-visa-bonds-4107113/"],"sourceText":"Visa required"},"expires":null,"verify":null,"result":{"options":["advance"],"official":"https://travel.state.gov/content/travel/en/us-visas/Visa-Reciprocity-and-Civil-Documents-by-Country/Kuwait.html","condition":"Obtain a visitor visa before travel. The standard B1/B2 visa may be valid for 120 months and multiple entries; CBP determines each permitted stay. Immigrant visa issuance restrictions do not by themselves restrict tourist visa applications.","notes":["Obtain a visitor visa before travel. The standard B1/B2 visa may be valid for 120 months and multiple entries; CBP determines each permitted stay. Immigrant visa issuance restrictions do not by themselves restrict tourist visa applications."],"viaDocument":false,"routes":[{"title":"Immigrant visa processing FAQ","url":"https://travel.state.gov/en/newsroom/visas/2026/immigrant-visa-processing-updates-for-nationalities-at-high-risk-of-public-benefits-usage.html"}]}},{"passport":"ML","destination":"US","new":{"reason":"Wikipedia lists “Visa restricted”. The tourist entry status needs review.","notes":["Effective 9 June 2025, U.S. visas will no longer be issued to citizens of 12 countries, with certain exemptions."],"sourceText":"Visa restricted"},"expires":null,"verify":"Were you outside the United States on January 1, 2026, without a valid US visa covering this trip on that date, and do none of the official exceptions apply?","result":{"options":["denied"],"official":"https://travel.state.gov/en/newsroom/visas/2026/suspension-of-visa-issuance-to-foreign-nationals-to-protect-the-security-of-the-united-states.html","condition":"New tourist visa issuance and entry are suspended under the January 1, 2026 proclamation for Mali nationals and persons traveling on Palestinian Authority-issued or endorsed documents. Existing visas valid on the effective date and qualifying exceptions may be treated separately.","notes":["New tourist visa issuance and entry are suspended under the January 1, 2026 proclamation for Mali nationals and persons traveling on Palestinian Authority-issued or endorsed documents. Existing visas valid on the effective date and qualifying exceptions may be treated separately."],"viaDocument":false},"verifyReason":"Confirm effective-date visa status and exceptions before applying the tourist entry restriction."},{"passport":"PS","destination":"US","new":{"options":["advance"],"notes":["Multiple Entry visa is given for a duration of 5 years.","May apply online","As of 1 September 2025, holders of Palestinian Passports for Non Immigrant Visa applications will be rejected"],"entry":"See the source notes for the entry window or single- and multiple-entry terms.","sourceText":"Visa required"},"expires":null,"verify":"Were you outside the United States on January 1, 2026, without a valid US visa covering this trip on that date, and do none of the official exceptions apply?","result":{"options":["denied"],"official":"https://travel.state.gov/en/newsroom/visas/2026/suspension-of-visa-issuance-to-foreign-nationals-to-protect-the-security-of-the-united-states.html","condition":"New tourist visa issuance and entry are suspended under the January 1, 2026 proclamation for Mali nationals and persons traveling on Palestinian Authority-issued or endorsed documents. Existing visas valid on the effective date and qualifying exceptions may be treated separately.","notes":["New tourist visa issuance and entry are suspended under the January 1, 2026 proclamation for Mali nationals and persons traveling on Palestinian Authority-issued or endorsed documents. Existing visas valid on the effective date and qualifying exceptions may be treated separately."],"viaDocument":false},"verifyReason":"Confirm effective-date visa status and exceptions before applying the tourist entry restriction."},{"passport":"RO","destination":"ID","new":{"reason":"Wikipedia lists “e-VOA / Visa on arrival”. The tourist entry status needs review.","notes":["VoA fee of 500,000 IDR payable by card (Visa, Mastercard, JCB) only.","Extendable for 30 days."],"sourceText":"e-VOA / Visa on arrival"},"expires":null,"verify":null,"result":{"options":["evisa","arrival"],"official":"https://jakartapusat.imigrasi.go.id/faqs","condition":"Eligible for B1 tourist visa on arrival or electronic visa on arrival before departure. Use a designated port, passport validity at least six months and return/onward ticket. Complete the required electronic arrival form.","notes":["Eligible for B1 tourist visa on arrival or electronic visa on arrival before departure. Use a designated port, passport validity at least six months and return/onward ticket. Complete the required electronic arrival form."],"viaDocument":false,"stay":"30 days; one extension up to 60 days total","fee":"IDR 500,000","flags":["Complete All Indonesia arrival declaration"],"routes":[{"title":"B1 visa conditions","url":"https://jakartapusat.imigrasi.go.id/layanan/warga-negara-asing-wna/visa-republik-indonesia/b1-visa-saat-kedatangan-wisata"},{"title":"Official eVisa","url":"https://evisa.imigrasi.go.id/"},{"title":"All Indonesia","url":"https://allindonesia.imigrasi.go.id/"}],"entry":"Single entry"}},{"passport":"IN","destination":"MY","new":{"options":["free"],"notes":["Visa required prior to travelling from 1 Jan 2027.","Until 31 December 2026, visa-exempt for Indians for 30 days for tourist purposes only.","Submission of the Malaysia Digital Arrival Card (MDAC) within 3 days is mandatory. The online MDAC form is available- https://imigresen-online.imi.gov.my/mdac/main?registerMain"],"flags":["Tourist registration"],"stay":"30 days","sourceText":"Visa not required"},"expires":"2027-01-01T00:00:00+08:00","verify":null,"result":{"options":["free"],"official":"https://www.kln.gov.my/web/ind_new-delhi/post/-9","condition":"Visa exemption for tourism ends December 31, 2026; a valid visa is required from January 1, 2027. Carry passport valid six months, return ticket, accommodation details and complete MDAC within three days.","notes":["Visa exemption for tourism ends December 31, 2026; a valid visa is required from January 1, 2027. Carry passport valid six months, return ticket, accommodation details and complete MDAC within three days."],"viaDocument":false,"stay":"Up to 30 days","flags":["Complete Malaysia Digital Arrival Card"],"routes":[{"title":"Visa requirements","url":"https://www.imi.gov.my/index.php/en/main-services/visa/visa-requirement-by-country/"},{"title":"Apply for visits from January 1, 2027","url":"https://malaysiavisa.imi.gov.my/"},{"title":"MDAC","url":"https://imigresen-online.imi.gov.my/mdac/main"}]}},{"passport":"CA","destination":"SG","new":{"options":["free"],"notes":["Submitting the SG Arrival Card (SGAC) before arrival is a must via the mobile application or the website."],"flags":["Tourist registration"],"stay":"30 days","sourceText":"Visa not required"},"expires":null,"verify":null,"result":{"options":["free"],"official":"https://www.ica.gov.sg/information-and-e-services/entry-and-departure/entering-singapore/visa-guidelines","condition":"Short visit visa exemption. The actual authorized period is shown on the electronic Visit Pass; complete the SG Arrival Card within three days including arrival.","notes":["Short visit visa exemption. The actual authorized period is shown on the electronic Visit Pass; complete the SG Arrival Card within three days including arrival."],"viaDocument":false,"stay":"Up to 90 days, subject to the e-Pass","flags":["Complete SG Arrival Card"],"routes":[{"title":"Singapore ICA visitor advice","url":"https://www.ica.gov.sg/about-ica/news-and-publications/public-advisories/visiting-singapore"},{"title":"Canadian government travel guidance","url":"https://travel.gc.ca/destinations/singapore"}]}},{"passport":"CO","destination":"BT","new":{"options":["evisa"],"notes":["Visa fee is 40 USD per person and visa application may be processed within 5 business days with duration of stay of 90 days.","The Sustainable Development Fee (SDF) of 200 USD per person, per night for almost all visitors to Bhutan. Additionally, if payment is made in US dollars from 1 September 2023 to 31 August 2027, the SDF is 100 USD."],"stay":"90 days","sourceText":"eVisa"},"expires":null,"verify":null,"result":{"options":["evisa"],"official":"https://bhutan.travel/visa","condition":"Apply for approved visa before departure, directly or through an authorized operator or hotel. The approved itinerary determines the stay. Sustainable Development Fee is currently USD 100 per adult per night; check current fees before booking.","notes":["Apply for approved visa before departure, directly or through an authorized operator or hotel. The approved itinerary determines the stay. Sustainable Development Fee is currently USD 100 per adult per night; check current fees before booking."],"viaDocument":false,"fee":"USD 40 visa fee plus applicable Sustainable Development Fee"}},{"passport":"DE","destination":"MM","new":{"options":["evisa"],"notes":["e-Visa holders must arrive via Yangon, Nay Pyi Taw or Mandalay airports or via land border crossings with Thailand — Tachileik, Myawaddy and Kawthaung or India — Rih Khaw Dar and Tamu.","e-Visa available for both tourism or business purposes."],"stay":"28 days","condition":"e-Visa holders must arrive via Yangon, Nay Pyi Taw or Mandalay airports or via land border crossings with Thailand — Tachileik, Myawaddy and Kawthaung or India — Rih Khaw Dar and Tamu.","sourceText":"eVisa"},"expires":null,"verify":null,"result":{"options":["evisa"],"official":"https://tourism.gov.mm/en/e-visa","condition":"Obtain tourist eVisa approval before departure; use Yangon, Mandalay or Nay Pyi Taw airport or Kawthaung land checkpoint. Passport valid at least six months; return ticket and accommodation or itinerary required. Check whether border operations permit the trip.","notes":["Obtain tourist eVisa approval before departure; use Yangon, Mandalay or Nay Pyi Taw airport or Kawthaung land checkpoint. Passport valid at least six months; return ticket and accommodation or itinerary required. Check whether border operations permit the trip."],"viaDocument":false,"stay":"28 days; approval valid for 90 days","routes":[],"entry":"Single entry"}},{"passport":"RO","destination":"MM","new":{"options":["evisa"],"notes":["e-Visa holders must arrive via Yangon, Nay Pyi Taw or Mandalay airports or via land border crossings with Thailand — Tachileik, Myawaddy and Kawthaung or India — Rih Khaw Dar and Tamu.","e-Visa available for both tourism or business purposes."],"stay":"28 days","condition":"e-Visa holders must arrive via Yangon, Nay Pyi Taw or Mandalay airports or via land border crossings with Thailand — Tachileik, Myawaddy and Kawthaung or India — Rih Khaw Dar and Tamu.","sourceText":"eVisa"},"expires":null,"verify":null,"result":{"options":["evisa"],"official":"https://tourism.gov.mm/en/e-visa","condition":"Obtain tourist eVisa approval before departure; use Yangon, Mandalay or Nay Pyi Taw airport or Kawthaung land checkpoint. Passport valid at least six months; return ticket and accommodation or itinerary required. Check whether border operations permit the trip.","notes":["Obtain tourist eVisa approval before departure; use Yangon, Mandalay or Nay Pyi Taw airport or Kawthaung land checkpoint. Passport valid at least six months; return ticket and accommodation or itinerary required. Check whether border operations permit the trip."],"viaDocument":false,"stay":"28 days; approval valid for 90 days","routes":[],"entry":"Single entry"}},{"passport":"KR","destination":"MM","new":{"options":["evisa","arrival"],"notes":["Visa on arrival - from October 21, 2026 for 1 year.","Must arrive via Yangon, Nay Pyi Taw or Mandalay airports or via land border crossings with Thailand — Tachileik, Myawaddy and Kawthaung.","As of 1 May 2024, due to safety concerns, the South Korean government bans its citizens from visiting Rakhine State."],"stay":"28 days / 30 days","condition":"Must arrive via Yangon, Nay Pyi Taw or Mandalay airports or via land border crossings with Thailand — Tachileik, Myawaddy and Kawthaung.","sourceText":"eVisa / Visa on arrival"},"expires":null,"verify":null,"result":{"options":["evisa"],"official":"https://tourism.gov.mm/en/e-visa","condition":"Obtain tourist eVisa approval before departure; use Yangon, Mandalay or Nay Pyi Taw airport or Kawthaung land checkpoint. Passport valid at least six months; return ticket and accommodation or itinerary required. Check whether border operations permit the trip. Separate airport-only tourist visa on arrival trial through October 20, 2027 allows 30 days for USD 50, no extension; confirm this alternative before relying on it.","notes":["Obtain tourist eVisa approval before departure; use Yangon, Mandalay or Nay Pyi Taw airport or Kawthaung land checkpoint. Passport valid at least six months; return ticket and accommodation or itinerary required. Check whether border operations permit the trip. Separate airport-only tourist visa on arrival trial through October 20, 2027 allows 30 days for USD 50, no extension; confirm this alternative before relying on it."],"viaDocument":false,"stay":"28 days; approval valid for 90 days","routes":[{"title":"Visa on arrival extension notice","url":"https://www.myanmargeneva.org/announcement-3/"}],"entry":"Single entry"}},{"passport":"PH","destination":"TH","new":{"options":["free"],"notes":["Visa-free stay reduced from 60 to 30 days from 15 September 2026.","Maximum 2 visits annually if not arriving by air."],"stay":"30 days","sourceText":"Visa not required"},"expires":null,"verify":null,"result":{"options":["free"],"official":"https://oslo.thaiembassy.org/en/page/visa-exemption?menu=60b77e3017c601673a27f782","condition":"Ordinary tourist visa exemption reduced to 30 days effective September 15, 2026. Confirm repeat entry limits, carry onward travel proof and submit the digital arrival card.","notes":["Ordinary tourist visa exemption reduced to 30 days effective September 15, 2026. Confirm repeat entry limits, carry onward travel proof and submit the digital arrival card."],"viaDocument":false,"stay":"Up to 30 days","flags":["Complete Thailand Digital Arrival Card"],"routes":[{"title":"TDAC","url":"https://tdac.immigration.go.th/"}]}},{"passport":"TR","destination":"TH","new":{"options":["free"],"stay":"30 days","sourceText":"Visa not required"},"expires":null,"verify":null,"result":{"options":["free"],"official":"https://oslo.thaiembassy.org/en/page/visa-exemption?menu=60b77e3017c601673a27f782","condition":"Ordinary tourist visa exemption reduced to 30 days effective September 15, 2026. Confirm repeat entry limits, carry onward travel proof and submit the digital arrival card.","notes":["Ordinary tourist visa exemption reduced to 30 days effective September 15, 2026. Confirm repeat entry limits, carry onward travel proof and submit the digital arrival card."],"viaDocument":false,"stay":"Up to 30 days","flags":["Complete Thailand Digital Arrival Card"],"routes":[{"title":"TDAC","url":"https://tdac.immigration.go.th/"}]}},{"passport":"PS","destination":"TH","new":{"options":["evisa"],"notes":["Thailand launched digital arrival card(TDAC) for visitors starting from 1 May 2025 that could be filled up to 3 days before the arrival date."],"flags":["Tourist registration"],"stay":"30 days","sourceText":"eVisa"},"expires":null,"verify":null,"result":{"options":["advance"],"official":"https://amman.thaiembassy.org/en/publicservice/tourist-visa-single-and-multiple-entry?cate=5ddbe42115e39c4768007d78","condition":"Obtain a tourist visa before travel. Confirm the competent Thai mission and passport-specific application process; the eVisa website is an application channel, not unconditional eligibility. Complete the Thailand Digital Arrival Card before arrival.","notes":["Obtain a tourist visa before travel. Confirm the competent Thai mission and passport-specific application process; the eVisa website is an application channel, not unconditional eligibility. Complete the Thailand Digital Arrival Card before arrival."],"viaDocument":false,"flags":["Complete Thailand Digital Arrival Card"],"routes":[{"title":"Official Thai visa application","url":"https://www.thaievisa.go.th/"},{"title":"TDAC","url":"https://tdac.immigration.go.th/"}]}},{"passport":"CN","destination":"PH","new":{"options":["free"],"notes":["eVisas issued to Chinese citizens are good for single-entry only. Holders of a valid eVisa must arrive via Ninoy Aquino International Airport (in Manila) or Mactan-Cebu International Airport (in Cebu).","Holders of a visa issued by Australia, Japan, Canada, USA or Schengen area do not require a visa for stay up to 7 days for tourism purpose.","Trial visa-exemption up to 14 days from 16 Jan 2026 to 15 Jan 2028. Must enter through Ninoy Aquino International Airport or Mactan-Cebu International Airport."],"entry":"See the source notes for the entry window or single- and multiple-entry terms.","cumulative":true,"stay":"14 days","condition":"eVisas issued to Chinese citizens are good for single-entry only. Holders of a valid eVisa must arrive via Ninoy Aquino International Airport (in Manila) or Mactan-Cebu International Airport (in Cebu). Trial visa-exemption up to 14 days from 16 Jan 2026 to 15 Jan 2028. Must enter through Ninoy Aquino International Airport or Mactan-Cebu International Airport.","sourceText":"Visa not required"},"expires":"2027-01-16T00:00:00+08:00","verify":"Will you enter through NAIA or Mactan-Cebu, for a qualifying short visit with the required passport, hotel and onward ticket, and meet the immigration eligibility conditions?","result":{"options":["free"],"official":"https://immigration.gov.ph/wp-content/uploads/2026/01/OPERATIONS-ORDER-No.-2026-%E2%80%93-001.pdf","condition":"Trial exemption for ordinary Chinese passport tourist or business visitors entering via NAIA Manila or Mactan-Cebu only. Nonextendable and nonconvertible. Passport valid six months beyond stay, confirmed hotel, return/onward ticket and eTravel; no adverse immigration record. Separate existing-visa exceptions are not covered by this trial.","notes":["Trial exemption for ordinary Chinese passport tourist or business visitors entering via NAIA Manila or Mactan-Cebu only. Nonextendable and nonconvertible. Passport valid six months beyond stay, confirmed hotel, return/onward ticket and eTravel; no adverse immigration record. Separate existing-visa exceptions are not covered by this trial."],"viaDocument":false,"stay":"Up to 14 days","routes":[{"title":"Official eTravel","url":"https://etravel.gov.ph/"}]},"verifyReason":"Confirm the designated airport and all conditions of the temporary 14-day visa waiver."},{"passport":"DE","destination":"AF","new":{"options":["evisa"],"notes":["A visa is not required for individuals born in Afghanistan or for those who can provide proof that one of their parents is an Afghan national or was born in Afghanistan.","e-Visa : Visitors must arrive at Kabul International (KBL)."],"stay":"30 days","condition":"e-Visa : Visitors must arrive at Kabul International (KBL).","sourceText":"eVisa"},"expires":null,"verify":"Has an Afghan consular authority confirmed this passport is eligible for an electronic tourist visa and the intended entry route?","result":{"options":["evisa"],"official":"https://embassy.mfa.gov.af/en/visa/","condition":"Tourist visa must be obtained before travel. The official consular portal permits electronic applications if eligible; other applications require an embassy or consulate appointment. Confirm passport recognition, approved visa, and eligible port. Separate Afghan-origin exemptions require documented eligibility.","notes":["Tourist visa must be obtained before travel. The official consular portal permits electronic applications if eligible; other applications require an embassy or consulate appointment. Confirm passport recognition, approved visa, and eligible port. Separate Afghan-origin exemptions require documented eligibility."],"viaDocument":false,"stay":"Up to 30 days","routes":[{"title":"Afghan tourist visa requirements","url":"https://mfa.gov.af/en/page/38999"},{"title":"Official visa application","url":"https://econsulate.mfa.gov.af/InfoVisa.aspx"},{"title":"Afghan origin entry rules","url":"https://mfa.gov.af/en/page/38993"}]},"verifyReason":"Electronic tourist visa availability is confirmed, but individual passport and route eligibility must be established."},{"passport":"PS","destination":"AF","new":{"options":["evisa"],"notes":["Visa is not required in case born in Afghanistan or can proof that one of their parents is a national of Afghanistan or born in Afghanistan.","e-Visa: Visitors must arrive at Kabul International (KBL)."],"stay":"30 days","condition":"e-Visa: Visitors must arrive at Kabul International (KBL).","sourceText":"eVisa"},"expires":null,"verify":"Has an Afghan consular authority confirmed this passport is eligible for an electronic tourist visa and the intended entry route?","result":{"options":["evisa"],"official":"https://embassy.mfa.gov.af/en/visa/","condition":"Tourist visa must be obtained before travel. The official consular portal permits electronic applications if eligible; other applications require an embassy or consulate appointment. Confirm passport recognition, approved visa, and eligible port. Separate Afghan-origin exemptions require documented eligibility.","notes":["Tourist visa must be obtained before travel. The official consular portal permits electronic applications if eligible; other applications require an embassy or consulate appointment. Confirm passport recognition, approved visa, and eligible port. Separate Afghan-origin exemptions require documented eligibility."],"viaDocument":false,"stay":"Up to 30 days","routes":[{"title":"Afghan tourist visa requirements","url":"https://mfa.gov.af/en/page/38999"},{"title":"Official visa application","url":"https://econsulate.mfa.gov.af/InfoVisa.aspx"},{"title":"Afghan origin entry rules","url":"https://mfa.gov.af/en/page/38993"}]},"verifyReason":"Electronic tourist visa availability is confirmed, but individual passport and route eligibility must be established."},{"passport":"RO","destination":"JO","new":{"options":["evisa","arrival"],"notes":["Visa on arrival for 40 JOD obtainable at most ports of entry, including land border crossings (except King Hussein/Allenby Bridge).","Visa is free of charge if entering and leaving through the Aqaba Special Economic Zone (ASEZA)."],"stay":"30 days","condition":"Visa on arrival for 40 JOD obtainable at most ports of entry, including land border crossings (except King Hussein/Allenby Bridge).","sourceText":"eVisa / Visa on arrival"},"expires":null,"verify":null,"result":{"options":["arrival"],"official":"https://moi.gov.jo/en/pages/restricted_and_non_restricted_countries_nationalities","condition":"Ordinary Romanian passport is not listed as restricted; visa on arrival at most ports including Queen Alia Airport. Do not rely on visa on arrival at King Hussein/Allenby Bridge; confirm current crossing conditions.","notes":["Ordinary Romanian passport is not listed as restricted; visa on arrival at most ports including Queen Alia Airport. Do not rely on visa on arrival at King Hussein/Allenby Bridge; confirm current crossing conditions."],"viaDocument":false,"stay":"Up to one month","fee":"JOD 40 standard single-entry airport visa","routes":[{"title":"Jordan visa fees","url":"https://www.mota.gov.jo/EN/Pages/Visa_information"},{"title":"Border procedures","url":"https://international.visitjordan.com/page/16/just-the-acts/"}],"entry":"Single entry"}},{"passport":"RO","destination":"KW","new":{"options":["evisa","arrival"],"stay":"90 days","sourceText":"eVisa / Visa on arrival"},"expires":null,"verify":null,"result":{"options":["evisa","arrival"],"official":"https://kuwaitvisa.moi.gov.kw/tourist-visa-instructions","condition":"Romania is expressly eligible for tourist eVisa or visa on arrival at Kuwait International Airport. Passport valid six months, confirmed ticket and hotel reservation; visa valid for use within one month.","notes":["Romania is expressly eligible for tourist eVisa or visa on arrival at Kuwait International Airport. Passport valid six months, confirmed ticket and hotel reservation; visa valid for use within one month."],"viaDocument":false,"stay":"Up to three months","fee":"KWD 3 standard; nationality variation possible","entry":"Single entry"}},{"passport":"AU","destination":"SA","new":{"options":["evisa","arrival"],"notes":["Non-Muslim residents are prohibited from visiting Mecca and its holy sites. Other religious places may also be restricted to Non-Muslim people.","Due to security concerns, the Australian government advises its citizens not to visit Saudi Arabia."],"stay":"90 days","sourceText":"eVisa / Visa on arrival"},"expires":null,"verify":null,"result":{"options":["evisa"],"official":"https://visa.visitsaudi.com/Home/TermsConditions","condition":"Australian ordinary passports are eligible for a tourist eVisa. One-year multiple-entry visa; maximum three months of stay under the visa. Tourist visa excludes Hajj; check applicable religious access restrictions and current travel advisories.","notes":["Australian ordinary passports are eligible for a tourist eVisa. One-year multiple-entry visa; maximum three months of stay under the visa. Tourist visa excludes Hajj; check applicable religious access restrictions and current travel advisories."],"viaDocument":false,"stay":"Up to 90 days under the visa","routes":[{"title":"Official tourist eVisa portal","url":"https://visa.visitsaudi.com/"}],"entry":"Multiple entry, valid one year"}},{"passport":"BY","destination":"OM","new":{"options":["free"],"notes":["A total of 90 days is granted within a 1 calendar year period."],"stay":"30 days","sourceText":"Visa not required"},"expires":null,"verify":null,"result":{"options":["free"],"official":"https://www.fm.gov.om/en/39389/","condition":"Mutual ordinary passport waiver effective March 17, 2026. Passport valid at least six months; no paid work or business activities under this waiver. Carry appropriate health insurance.","notes":["Mutual ordinary passport waiver effective March 17, 2026. Passport valid at least six months; no paid work or business activities under this waiver. Carry appropriate health insurance."],"viaDocument":false,"stay":"Up to 30 days per visit; 90 days in a calendar year","routes":[{"title":"Royal Oman Police visa exemption","url":"https://www.rop.gov.om/english/VisaExempt.aspx"},{"title":"Ratification of mutual waiver","url":"https://www.fm.gov.om/en/10076/"}],"cumulative":true}},{"passport":"LT","destination":"PK","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"expires":null,"verify":null,"result":{"options":["evisa"],"official":"https://mofa.gov.pk/warsaw-visa-to-pakistan","condition":"Lithuanian passport holders may use the Pakistan online visa system. Obtain the approved Visa Grant Notice before travel; verify eligibility for the particular tourist category, route and stay as granted.","notes":["Lithuanian passport holders may use the Pakistan online visa system. Obtain the approved Visa Grant Notice before travel; verify eligibility for the particular tourist category, route and stay as granted."],"viaDocument":false,"routes":[{"title":"Pakistan online visa system","url":"https://visa.nadra.gov.pk"},{"title":"Tourist visa requirements","url":"https://mofa.gov.pk/minsk-visa"}]}},{"passport":"RU","destination":"AL","new":{"options":["evisa"],"notes":["Visa-free entry for up to 90 days for valid United States, United Kingdom or Schengen Member State ('C' or 'D' visa) visa holders."],"stay":"90 days","sourceText":"eVisa","unreviewedExceptions":[{"issuers":["GB","US","X-SCH"],"note":"Visa-free entry for up to 90 days for valid United States, United Kingdom or Schengen Member State ('C' or 'D' visa) visa holders."}]},"expires":null,"verify":null,"result":{"options":["evisa"],"official":"https://punetejashtme.gov.al/en/regjimi-i-vizave-per-te-huajt/","condition":"Ordinary Russian passport requires a visa for tourism; apply through the official electronic visa system. Separate exemptions may apply for qualifying previously used multiple-entry Schengen visas, other qualifying visas or residence permits; check exact document terms.","notes":["Ordinary Russian passport requires a visa for tourism; apply through the official electronic visa system. Separate exemptions may apply for qualifying previously used multiple-entry Schengen visas, other qualifying visas or residence permits; check exact document terms."],"viaDocument":false,"stay":"Up to 90 days in any 180 as granted","routes":[{"title":"Official nationality visa table","url":"https://punetejashtme.gov.al/wp-content/uploads/2024/09/2-REGJIMI-I-VIZAVE-PER-TE-HUAJT-18.09.2024.pdf"},{"title":"Official application","url":"https://e-visa.al/"}]}},{"passport":"IQ","destination":"AM","new":{"options":["evisa"],"notes":["Eligible for an eVisa if holding the following mandatory documents:","Travel (Medical) Insurance","A valid residence permit or valid visa issued by the EU and Schengen member states, the USA, Australia, New Zealand, the Republic of Korea, the UK, Canada, the Russian Federation, or Japan, or a valid residence permit issued by the GCC member states.","Temporary Visa Exemption for 180 days to Iraqi citizes holding a valid residence permit issued by the USA, UK, European Union Member States, Schengen Area States and the GCC member state which supposed to be valid for at least six months from the date of entry into the Republic of Armenia, are exempt from the visa requirement starting from July1st ,2026 till July1st, 2027."],"cumulative":true,"sourceText":"eVisa","unreviewedExceptions":[{"issuers":["GB","US","X-SCH"],"note":"Temporary Visa Exemption for 180 days to Iraqi citizes holding a valid residence permit issued by the USA, UK, European Union Member States, Schengen Area States and the GCC member state which supposed to be valid for at least six months from the date of entry into the Republic of Armenia, are exempt from the visa requirement starting from July1st ,2026 till July1st, 2027."}]},"expires":null,"verify":null,"result":{"options":["evisa"],"official":"https://www.arlis.am/en/acts/231881","condition":"The previous requirement for specific supporting visa/residence and insurance documentation was repealed effective October 9, 2026. Ordinary tourist eVisa application available. Check visa grant duration and other required documents. A separate temporary qualifying foreign residence permit waiver may apply; do not infer eligibility from nationality alone. A separate temporary exemption until July 1, 2027 applies to eligible US/EU/Schengen/GCC residence permits valid at least six months on entry, subject to the official 111-country list and 180-day calendar-year cap. Both Iraqi and Palestinian ordinary passports are listed; the residence permit must qualify.","notes":["The previous requirement for specific supporting visa/residence and insurance documentation was repealed effective October 9, 2026. Ordinary tourist eVisa application available. Check visa grant duration and other required documents. A separate temporary qualifying foreign residence permit waiver may apply; do not infer eligibility from nationality alone. A separate temporary exemption until July 1, 2027 applies to eligible US/EU/Schengen/GCC residence permits valid at least six months on entry, subject to the official 111-country list and 180-day calendar-year cap. Both Iraqi and Palestinian ordinary passports are listed; the residence permit must qualify."],"viaDocument":false,"routes":[{"title":"Official Armenian visa portal","url":"https://evisa.mfa.am/"},{"title":"Armenian MFA visa rules","url":"https://www.mfa.am/en/visa"},{"title":"Temporary residence permit waiver nationality list","url":"https://www.mfa.am/filemanager/consular/visa/2025/2026-06-30-LIST-OF-COUNTRIES-TEMPORARY-VISA-EXEMPTION.pdf"}]}},{"passport":"PS","destination":"AM","new":{"options":["advance"],"notes":["Palestinians with ordinary passports are required to hold a visa when travelling to Armenia.","The visa must be obtained in advance at the Embassies (Consulates) of Armenia by invitation only.","Invitations can be submitted to the Ministry of Foreign Affairs by:","a legal entity registered in Armenia,","authorities of Armenia and foreign diplomatic representations, international organizations or their representatives accredited in Armenia.","Individuals must submit an invitation to the Migration and Citizenship Service of the Ministry of Internal Affairs of Armenia.","The invitation must be submitted by a person or legal entity interested in the applicant’s visit to Armenia.","Temporary Visa Exemption for 180 days to Palestinians holding a valid residence permit issued by the USA, UK, European Union Member States, Schengen Area States and the GCC member state which supposed to be valid for at least six months from the date of entry into the Republic of Armenia, are exempt from the visa requirement from 1 July 2026 till 1 July 2027."],"cumulative":true,"sourceText":"Visa required","unreviewedExceptions":[{"issuers":["GB","US","X-SCH"],"note":"Temporary Visa Exemption for 180 days to Palestinians holding a valid residence permit issued by the USA, UK, European Union Member States, Schengen Area States and the GCC member state which supposed to be valid for at least six months from the date of entry into the Republic of Armenia, are exempt from the visa requirement from 1 July 2026 till 1 July 2027."}]},"expires":null,"verify":null,"result":{"options":["advance"],"official":"https://www.mfa.am/en/invitation_only/","condition":"Ordinary Palestinian passport requires prior visa issued on the basis of an approved invitation by an Armenian diplomatic or consular mission. Check exact document recognition and any qualifying residence permit exception. A separate temporary exemption until July 1, 2027 applies to eligible US/EU/Schengen/GCC residence permits valid at least six months on entry, subject to the official 111-country list and 180-day calendar-year cap. Both Iraqi and Palestinian ordinary passports are listed; the residence permit must qualify.","notes":["Ordinary Palestinian passport requires prior visa issued on the basis of an approved invitation by an Armenian diplomatic or consular mission. Check exact document recognition and any qualifying residence permit exception. A separate temporary exemption until July 1, 2027 applies to eligible US/EU/Schengen/GCC residence permits valid at least six months on entry, subject to the official 111-country list and 180-day calendar-year cap. Both Iraqi and Palestinian ordinary passports are listed; the residence permit must qualify."],"viaDocument":false,"routes":[{"title":"Armenian MFA visa rules","url":"https://www.mfa.am/en/visa"},{"title":"Temporary residence permit waiver nationality list","url":"https://www.mfa.am/filemanager/consular/visa/2025/2026-06-30-LIST-OF-COUNTRIES-TEMPORARY-VISA-EXEMPTION.pdf"}]}},{"passport":"KR","destination":"AZ","new":{"options":["free"],"notes":["As of 1 July 2026 to 30 June 2027, temporary visa-free for South Korean and Japanese.","As of 15 April 2023, due to safety concerns, the South Korean government bans its citizens from visiting within 5km from the Armenian border.","Upon arrival at the any international airport, visitors can obtain visa through a kiosk."],"stay":"30 days","sourceText":"Visa not required"},"expires":"2027-07-01T00:00:00+04:00","verify":null,"result":{"options":["free"],"official":"https://mfa.gov.az/en/category/visa/visa-free-countries","condition":"Temporary ordinary passport waiver from July 1, 2026 to July 1, 2027; up to three entries, not exceeding 30 days each. Confirm current border operations and permitted visit.","notes":["Temporary ordinary passport waiver from July 1, 2026 to July 1, 2027; up to three entries, not exceeding 30 days each. Confirm current border operations and permitted visit."],"viaDocument":false,"stay":"Up to 30 days per entry; maximum 3 entries"}},{"passport":"RU","destination":"CZ","new":{"options":["denied"],"notes":["From 25 October 2022, Russian citizens are banned from entering Czech Republic for tourism, sports or culture"],"sourceText":"Admission refused"},"expires":null,"verify":null,"result":{"options":["denied"],"official":"https://mzv.gov.cz/tashkent/ru/consular/x2022_10_17.html","condition":"Ordinary tourist entry for Russian nationals is restricted, including entry with Schengen visas issued for tourism, sporting or cultural purposes. Other purposes or qualifying existing status may have separate exceptions; verify with the Czech authority.","notes":["Ordinary tourist entry for Russian nationals is restricted, including entry with Schengen visas issued for tourism, sporting or cultural purposes. Other purposes or qualifying existing status may have separate exceptions; verify with the Czech authority."],"viaDocument":false,"routes":[{"title":"Czech embassy notice","url":"https://mzv.gov.cz/moscow/ru/vizy_i_konsulskaja/novosti/x2022_10_17%241325.html?action=setMonth&day=1&month=9&year=2026"}]}},{"passport":"CN","destination":"IE","new":{"options":["advance"],"notes":["National visa may be substituted with a valid C visa (until December 2026) or visas endorsed with BIVS issued by the United Kingdom. Entry is permitted only if a first point of entry to the Common Travel Area was in the UK."],"condition":"National visa may be substituted with a valid C visa (until December 2026) or visas endorsed with BIVS issued by the United Kingdom. Entry is permitted only if a first point of entry to the Common Travel Area was in the UK.","sourceText":"Visa required"},"expires":null,"verify":null,"result":{"options":["advance"],"official":"https://www.irishimmigration.ie/coming-to-visit-ireland/short-stay-visa-waiver-programme/","condition":"Ordinary Chinese passport requires an Irish visa unless a qualifying UK short-stay visa waiver or BIVS route applies after lawful entry into the UK. UK ETA does not qualify; duration and eligibility depend on visa and UK permission. Check current waiver validity and specific documents.","notes":["Ordinary Chinese passport requires an Irish visa unless a qualifying UK short-stay visa waiver or BIVS route applies after lawful entry into the UK. UK ETA does not qualify; duration and eligibility depend on visa and UK permission. Check current waiver validity and specific documents."],"viaDocument":false,"routes":[{"title":"British Irish Visa Scheme","url":"https://www.irishimmigration.ie/coming-to-visit-ireland/british-irish-visa-scheme/"}]}},{"passport":"VA","destination":"IT","new":{"options":["free"],"notes":["Under bilateral agreements, visa is not required in any case."],"stay":"90 days","sourceText":"Freedom of movement"},"expires":null,"verify":null,"result":{"options":["free"],"official":"https://conssanfrancisco.esteri.it/en/servizi-consolari-e-visti/servizi-per-il-cittadino-straniero/visti/instructions-for-visas/","condition":"Ordinary passport visa-exempt for short tourist stays. Separate bilateral residence and movement arrangements are outside this tourist classification.","notes":["Ordinary passport visa-exempt for short tourist stays. Separate bilateral residence and movement arrangements are outside this tourist classification."],"viaDocument":false,"stay":"Up to 90 days in any 180-day period"}},{"passport":"PS","destination":"MD","new":{"options":["evisa"],"notes":["Visa not required if holding a valid visa /residence permit that is issued by a European Union member state or Schengen Area, Canada, Ireland, UK, or US."],"cumulative":true,"sourceText":"eVisa","unreviewedExceptions":[{"issuers":["CA","GB","IE","US","X-SCH"],"note":"Visa not required if holding a valid visa /residence permit that is issued by a European Union member state or Schengen Area, Canada, Ireland, UK, or US."}]},"expires":null,"verify":null,"result":{"options":["evisa"],"official":"https://mfa.gov.md/en/content/visa-regime-foreigners","condition":"Ordinary Palestinian passport requires a visa and an approved invitation. Apply via the type C visa portal; confirm accepted passport and sponsorship documents. Invitation exemptions are not necessarily visa exemptions.","notes":["Ordinary Palestinian passport requires a visa and an approved invitation. Apply via the type C visa portal; confirm accepted passport and sponsorship documents. Invitation exemptions are not necessarily visa exemptions."],"viaDocument":false,"routes":[{"title":"Moldova eVisa rules","url":"https://evisa.gov.md/Info/ThingsYouShouldKnow?c=en-US"},{"title":"Official invitation instructions","url":"https://igm.gov.md/en/services/invitation-for-foreigners"}]}},{"passport":"RU","destination":"MK","new":{"options":["advance"],"notes":["Visa-free entry for up to 15 days for valid United States, United Kingdom or Schengen Member State (multiple 'C' visa) visa holders."],"sourceText":"Visa required","unreviewedExceptions":[{"issuers":["GB","US","X-SCH"],"note":"Visa-free entry for up to 15 days for valid United States, United Kingdom or Schengen Member State (multiple 'C' visa) visa holders."}]},"expires":null,"verify":null,"result":{"options":["advance"],"official":"https://www.kdmid.ru/docs/macedonia/information-about-the-country/","condition":"Ordinary passport requires a visa. Separate qualifying EU or Schengen residence permits and multiple-entry Schengen visas can allow up to 15 days per visit, within the overall 90/180 limit. The qualifying multiple-entry US/UK/Canada visa sticker exception is published through December 31, 2026; check renewal and document validity at least five days beyond stay.","notes":["Ordinary passport requires a visa. Separate qualifying EU or Schengen residence permits and multiple-entry Schengen visas can allow up to 15 days per visit, within the overall 90/180 limit. The qualifying multiple-entry US/UK/Canada visa sticker exception is published through December 31, 2026; check renewal and document validity at least five days beyond stay."],"viaDocument":false,"routes":[{"title":"North Macedonia entry requirements","url":"https://mfa.gov.mk/en-GB/konzularni-uslugi/informacii-za-vlez-vo-rsm"}]}},{"passport":"MW","destination":"MK","new":{"options":["advance"],"notes":["Visa is not required for stays up to 15 days if holding a valid multiple entry visa of Canada, the United States, United Kingdom, Schengen Area member state, or residence permit of Schengen Area member state."],"entry":"See the source notes for the entry window or single- and multiple-entry terms.","cumulative":true,"sourceText":"Visa required","unreviewedExceptions":[{"issuers":["CA","GB","US","X-SCH"],"note":"Visa is not required for stays up to 15 days if holding a valid multiple entry visa of Canada, the United States, United Kingdom, Schengen Area member state, or residence permit of Schengen Area member state."}]},"expires":null,"verify":null,"result":{"options":["advance"],"official":"https://mfa.gov.mk/en-GB/konzularni-uslugi/dali-ti-e-potrebna-viza?region=africa","condition":"Ordinary passport requires a visa. Separate qualifying EU or Schengen residence permits and multiple-entry Schengen visas can allow up to 15 days per visit, within the overall 90/180 limit. The qualifying multiple-entry US/UK/Canada visa sticker exception is published through December 31, 2026; check renewal and document validity at least five days beyond stay.","notes":["Ordinary passport requires a visa. Separate qualifying EU or Schengen residence permits and multiple-entry Schengen visas can allow up to 15 days per visit, within the overall 90/180 limit. The qualifying multiple-entry US/UK/Canada visa sticker exception is published through December 31, 2026; check renewal and document validity at least five days beyond stay."],"viaDocument":false,"routes":[{"title":"Current official country checker","url":"https://mfa.gov.mk/en-GB/konzularni-uslugi/dali-ti-e-potrebna-viza?region=africa"},{"title":"North Macedonia entry requirements","url":"https://mfa.gov.mk/en-GB/konzularni-uslugi/informacii-za-vlez-vo-rsm"}]}},{"passport":"PS","destination":"RO","new":{"options":["advance"],"notes":["Visa is not required for holders of a valid Schengen Member State Visa.","May apply pnline."],"sourceText":"Visa required","unreviewedExceptions":[{"issuers":["X-SCH"],"note":"Visa is not required for holders of a valid Schengen Member State Visa."}]},"expires":null,"verify":null,"result":{"options":["advance"],"official":"https://eviza.mae.ro/ShortStayVisa","condition":"Ordinary Palestinian passport requires a short-stay visa before travel; apply through the official Romanian eVisa application portal and confirm any invitation approval requirement. Separate qualifying Schengen visas may permit entry under their terms.","notes":["Ordinary Palestinian passport requires a short-stay visa before travel; apply through the official Romanian eVisa application portal and confirm any invitation approval requirement. Separate qualifying Schengen visas may permit entry under their terms."],"viaDocument":false,"routes":[{"title":"Romanian visa portal","url":"https://eviza.mae.ro/"}]}},{"passport":"KW","destination":"RS","new":{"options":["free"],"notes":["90 days visa free if holders of valid visa or residents of the Cyprus, Ireland, Schengen Area member states, United Kingdom or the United States"],"cumulative":true,"stay":"90 days","sourceText":"Visa not required"},"expires":null,"verify":"Has the Serbian visa portal or consulate confirmed that your passport qualifies for a digital tourist visa?","result":{"options":["evisa"],"official":"https://www.mfa.gov.rs/en/citizens/travel-serbia/visa-regime/kuvajt","condition":"Ordinary passport requires a visa before travel; Serbia introduced digital visa applications in April 2025. Confirm passport-specific eligibility for the electronic application or use a consular route. Separate qualifying Schengen/UK/EU/US visas or eligible residence permits may permit entry within document validity and stay limits.","notes":["Ordinary passport requires a visa before travel; Serbia introduced digital visa applications in April 2025. Confirm passport-specific eligibility for the electronic application or use a consular route. Separate qualifying Schengen/UK/EU/US visas or eligible residence permits may permit entry within document validity and stay limits."],"viaDocument":false,"routes":[{"title":"Serbia visa requirements","url":"https://www.mfa.gov.rs/en/citizens/travel-serbia/visa-requirements"}]},"verifyReason":"Visa requirement confirmed; the digital application route must be confirmed for this passport."},{"passport":"PS","destination":"RS","new":{"options":["evisa"],"notes":["Visa isn't required for holders of a valid visa issued by Switzerland, United Kingdom, USA or an EEA Member State or a residence permit issued by Switzerland, USA or an EEA Member State for a maximum of 90 days."],"sourceText":"eVisa"},"expires":null,"verify":"Has the Serbian visa portal or consulate confirmed that your passport qualifies for a digital tourist visa?","result":{"options":["evisa"],"official":"https://www.mfa.gov.rs/en/citizens/travel-serbia/visa-regime/palestina","condition":"Ordinary passport requires a visa before travel; Serbia introduced digital visa applications in April 2025. Confirm passport-specific eligibility for the electronic application or use a consular route. Separate qualifying Schengen/UK/EU/US visas or eligible residence permits may permit entry within document validity and stay limits.","notes":["Ordinary passport requires a visa before travel; Serbia introduced digital visa applications in April 2025. Confirm passport-specific eligibility for the electronic application or use a consular route. Separate qualifying Schengen/UK/EU/US visas or eligible residence permits may permit entry within document validity and stay limits."],"viaDocument":false,"routes":[{"title":"Serbia visa requirements","url":"https://www.mfa.gov.rs/en/citizens/travel-serbia/visa-requirements"}]},"verifyReason":"Visa requirement confirmed; the digital application route must be confirmed for this passport."}];
const rawFinal41Evidence = [{"passport":"PS","destination":"MG","new":{"options":["denied"],"notes":["Palestinians can apply online for the eVisa at the platform, but holders of a Palestinian Authority passport are not allowed to enter and transit."],"sourceText":"Admission refused"},"expires":null,"verify":null,"result":{"options":["pending"],"official":"https://www.diplomatie.gouv.fr/fr/information-par-pays/madagascar/conseils-aux-voyageurs-entree-sejour","condition":"The reported passport recognition restriction is not established by a current Madagascar authority; online application availability does not establish admissibility. Confirm the exact Palestinian travel document with a competent consular authority before travel.","notes":["The reported passport recognition restriction is not established by a current Madagascar authority; online application availability does not establish admissibility. Confirm the exact Palestinian travel document with a competent consular authority before travel."],"viaDocument":false,"reason":"Palestinian passport recognition and tourist entry route require direct confirmation."}},{"passport":"LT","destination":"MR","new":{"options":["evisa"],"sourceText":"eVisa"},"expires":null,"verify":null,"result":{"options":["evisa"],"official":"https://anrpts.gov.mr/visa/requestvisa","condition":"Obtain approved electronic visa before departure. Official portal lists 30, 90 and 360-day visa packages and international ports of entry; confirm applicable category, biometrics, fee and authorized stay.","notes":["Obtain approved electronic visa before departure. Official portal lists 30, 90 and 360-day visa packages and international ports of entry; confirm applicable category, biometrics, fee and authorized stay."],"viaDocument":false,"routes":[{"title":"Mauritania official electronic approval portal","url":"https://anrpts.gov.mr/visa/requestvisa"}]}},{"passport":"NG","destination":"NE","new":{"options":["free"],"notes":["Nigerian citizens entering Niger cannot use their ECOWAS travel certificates to enter, instead having to use the Nigerian international passports due to Niger leaving ECOWAS."],"sourceText":"Visa not required"},"expires":null,"verify":"Has Niger immigration confirmed that your valid Nigerian international passport qualifies for visa-free entry at your intended crossing?","result":{"options":["free"],"official":"https://diplomatie.gouv.ne/index.php/services-aux-usagers/entree-au-niger?tmpl=component","condition":"Niger permits visa exemptions under applicable bilateral or community agreements. Following Niger’s ECOWAS withdrawal, the Nigerian Institute of International Affairs reported rejection of ECOWAS travel certificates/passports used in lieu of a valid international passport. Confirm that visa-free admission of this nationality remains available and carry the valid Nigerian international passport; do not assume ECOWAS document acceptance.","notes":["Niger permits visa exemptions under applicable bilateral or community agreements. Following Niger’s ECOWAS withdrawal, the Nigerian Institute of International Affairs reported rejection of ECOWAS travel certificates/passports used in lieu of a valid international passport. Confirm that visa-free admission of this nationality remains available and carry the valid Nigerian international passport; do not assume ECOWAS document acceptance."],"viaDocument":false,"routes":[{"title":"Nigerian Institute of International Affairs report","url":"https://niia.gov.ng/wp-content/uploads/2025/02/GLIC-Weekly-Report-February-21.pdf"},{"title":"ECOWAS withdrawal statement","url":"https://www.ecowas.int/wp-content/uploads/2025/01/FINAL_Press-Statement-_-ECOWAS-_-Withdrawal-BURKINA_MALI_NIGER.pdf"}]},"verifyReason":"Current Nigerian passport-specific admission after ECOWAS withdrawal requires confirmation."},{"passport":"HK","destination":"TD","new":{"options":["free"],"stay":"14 days","sourceText":"Visa not required"},"expires":null,"verify":null,"result":{"options":["pending"],"official":"https://evisa.td/applicants/login","condition":"The Chad official exemption list does not list Hong Kong SAR despite the Hong Kong Immigration Department listing Chad as a visa-free or arrival destination. Clarify the applicable treatment of the exact HKSAR passport with Chad Immigration before travel; do not rely on an unconfirmed 14-day exemption.","notes":["The Chad official exemption list does not list Hong Kong SAR despite the Hong Kong Immigration Department listing Chad as a visa-free or arrival destination. Clarify the applicable treatment of the exact HKSAR passport with Chad Immigration before travel; do not rely on an unconfirmed 14-day exemption."],"viaDocument":false,"routes":[{"title":"HKSAR visa-free and arrival guidance","url":"https://www.immd.gov.hk/eng/service/travel_document/visa_free_access.html"},{"title":"Chad electronic visa procedure","url":"https://www.evisa.td/articles/8/nouvelles-tarifications-des-visas-en-republique-du-tchad"}],"reason":"Conflicting official visa exemption information for HKSAR ordinary passports."}},{"passport":"SG","destination":"TD","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"expires":null,"verify":null,"result":{"options":["evisa"],"official":"https://evisa.td/applicants/login","condition":"Singapore is not on the official Chad exemption list. Obtain the approved electronic tourist visa via the official platform before travel; apply at least seven days ahead and confirm permitted stay as granted and vaccination documentation.","notes":["Singapore is not on the official Chad exemption list. Obtain the approved electronic tourist visa via the official platform before travel; apply at least seven days ahead and confirm permitted stay as granted and vaccination documentation."],"viaDocument":false,"flags":["Health documentation","Obtain eVisa before travel"],"routes":[{"title":"Official online visa requirements","url":"https://www.evisa.td/articles/8/nouvelles-tarifications-des-visas-en-republique-du-tchad"},{"title":"Chad eVisa official portal","url":"https://evisa.td/"}]}},{"passport":"DZ","destination":"ZA","new":{"reason":"Wikipedia lists “Electronic Travel Authorization”. The tourist entry status needs review.","notes":[],"sourceText":"Electronic Travel Authorization"},"expires":null,"verify":null,"result":{"options":["pending"],"official":"https://eta.dha.gov.za/eta-landing","condition":"The electronic travel authorization for eligible visa-required travelers is distinct from visa-free entry. The portal identifies four approved airports; confirm Algeria passport eligibility and port on the official application route before travel.","notes":["The electronic travel authorization for eligible visa-required travelers is distinct from visa-free entry. The portal identifies four approved airports; confirm Algeria passport eligibility and port on the official application route before travel."],"viaDocument":false,"routes":[{"title":"Official ETA eligibility and application","url":"https://eta.dha.gov.za/eta-landing"}],"reason":"Algerian passport ETA eligibility must be confirmed with Home Affairs."}},{"passport":"IN","destination":"DM","new":{"options":["free"],"notes":["Up to 6 months for holders of a valid visa issued by Canada, the United States, the United Kingdom or a Schengen state."],"stay":"21 days","sourceText":"Visa not required"},"expires":null,"verify":null,"result":{"options":["free"],"official":"https://dominica.gov.dm/services/passports-and-travel-documents-non-nationals/do-i-need-a-visa-to-enter-into-dominica","condition":"Indian passport holders are Commonwealth citizens eligible for visa-free visits, subject to the period permitted and entry conditions. Carry return/onward ticket and sufficient funds.","notes":["Indian passport holders are Commonwealth citizens eligible for visa-free visits, subject to the period permitted and entry conditions. Carry return/onward ticket and sufficient funds."],"viaDocument":false,"stay":"Up to 6 months"}},{"passport":"PS","destination":"DO","new":{"options":["advance"],"notes":["Holders of a valid visa or a residence permit of any member state of the Schengen Area, Canada, Cyprus, Ireland, the United Kingdom or the United States may enter the Dominican Republic without a visa.","Travelers who want to enter must submit an E-Ticket when enter/exit and present the QR code at immigration."],"flags":["Tourist registration"],"cumulative":true,"sourceText":"Visa required","unreviewedExceptions":[{"issuers":["CA","CY","GB","IE","US","X-SCH"],"note":"Holders of a valid visa or a residence permit of any member state of the Schengen Area, Canada, Cyprus, Ireland, the United Kingdom or the United States may enter the Dominican Republic without a visa."}]},"expires":null,"verify":null,"result":{"options":["advance"],"official":"https://consultas.mirex.gob.do/servicios/visas/consulta-de-requisitos-para-extranjeros-ingresar-a-la-republica-dominicana/results?condicion=Extranjeros&country=174&tipoPasaporte=Ordinario&tipoVisa=visa_ts","condition":"Ordinary Palestinian passport requires a tourist visa before travel. A qualifying existing visa or permanent residence document from an eligible country may be a separate exemption. Complete the official electronic arrival and departure ticket.","notes":["Ordinary Palestinian passport requires a tourist visa before travel. A qualifying existing visa or permanent residence document from an eligible country may be a separate exemption. Complete the official electronic arrival and departure ticket."],"viaDocument":false,"flags":["Complete entry and exit E-Ticket"],"routes":[{"title":"Dominican Republic E-Ticket","url":"https://eticket.migracion.gob.do/"},{"title":"Consular travel FAQs","url":"https://usa.mirex.gob.do/preguntas-frecuentes/"}]}},{"passport":"PG","destination":"MS","new":{"options":["free"],"sourceText":"Visa not required"},"expires":null,"verify":null,"result":{"options":["free"],"official":"https://www.gov.ms/wp-content/uploads/2026/02/13.01-Immigration-Act.pdf#page=83","condition":"Papua New Guinea is specifically visa-exempt in the Immigration Order; admission and duration depend on the immigration officer.","notes":["Papua New Guinea is specifically visa-exempt in the Immigration Order; admission and duration depend on the immigration officer."],"viaDocument":false,"stay":"Up to 6 months at officer discretion"}},{"passport":"AU","destination":"MU","new":{"options":["free"],"stay":"120 days","sourceText":"Visa not required"},"expires":null,"verify":null,"result":{"options":["free"],"official":"https://passport.govmu.org/passport/wp-content/uploads/2021/03/Visa-Requirement-Country-2025.pdf#page=1","condition":"Australian ordinary passports exempt for tourism. Immigration sets the actual stay, subject to the tourist maximum; the 120-day rule applies to business, not tourism.","notes":["Australian ordinary passports exempt for tourism. Immigration sets the actual stay, subject to the tourist maximum; the 120-day rule applies to business, not tourism."],"viaDocument":false,"stay":"Up to 6 months in a calendar year as authorized","routes":[{"title":"Mauritius passport and immigration guidance","url":"https://passport.govmu.org/passport/?page_id=605"}]}},{"passport":"RU","destination":"MX","new":{"reason":"Wikipedia lists “Electronic Authorization (SAE)”. The tourist entry status needs review.","notes":["Electronic permit gives the right to enter the country only by air.","180 days visa-free for valid Canada, Japan, United States, United Kingdom or a Schengen Member State visa holders."],"sourceText":"Electronic Authorization (SAE)"},"expires":null,"verify":"Will you fly into Mexico on a participating airline and obtain a valid SAE authorization before departure?","result":{"options":["free"],"official":"https://embamex.sre.gob.mx/austria/es/english?catid=2&id=338%3Asistema-de-autorizacion-electronica-sae&view=article","condition":"Electronic Authorization System (SAE) is a pre-travel authorization, not a conventional visa. Single entry; valid for use within 30 days. Air only with participating carrier; land or sea requires a consular visa unless a separate document exemption applies. Print authorization.","notes":["Electronic Authorization System (SAE) is a pre-travel authorization, not a conventional visa. Single entry; valid for use within 30 days. Air only with participating carrier; land or sea requires a consular visa unless a separate document exemption applies. Print authorization."],"viaDocument":false,"stay":"Up to 180 days as authorized on entry","flags":["Obtain SAE before air travel"],"routes":[{"title":"Mexican government visa guidance","url":"https://embamex.sre.gob.mx/alemania/es/sc/753-visas-for-foreigners"}]},"verifyReason":"Confirm the air-only SAE route; other arrival routes may require a visa."},{"passport":"TM","destination":"NI","new":{"options":["evisa"],"notes":["Citizens of Turkmenistan are eligible to obtain an electronic visa in advance.","Transit without a visa is generally allowed for travelers who normally require a visa but are transiting within 24 hours and hold onward tickets."],"sourceText":"eVisa"},"expires":null,"verify":null,"result":{"options":["advance"],"official":"https://www.mint.gob.ni/migracion/disposicion-n-002-2026-cambio-de-categorias-migratorias-de-visa-para-ingresar-a-nicaragua/","condition":"Under Disposition 002-2026 effective February 16, 2026, Turkmenistan is Category C, requiring a consulted visa and prior immigration authorization. Do not rely on standalone eVisa or visa on arrival.","notes":["Under Disposition 002-2026 effective February 16, 2026, Turkmenistan is Category C, requiring a consulted visa and prior immigration authorization. Do not rely on standalone eVisa or visa on arrival."],"viaDocument":false,"routes":[{"title":"Government visa category notice","url":"https://www.el19digital.com/articulos/ver/173675-cambio-de-categorias-migratorias-de-visas-para-ingresar-a-nicaragua"}]}},{"passport":"LT","destination":"NR","new":{"options":["advance"],"notes":["Visa applications can be submitted by email prior to arrival."],"sourceText":"Visa required"},"expires":null,"verify":null,"result":{"options":["advance"],"official":"https://naoero.gov.nr/about-naoero/visiting-naoero/visa-requirements.aspx","condition":"Visa required before arrival; apply by email. Lithuania appears in Schedule 4 simplified visa procedure, not a visa waiver.","notes":["Visa required before arrival; apply by email. Lithuania appears in Schedule 4 simplified visa procedure, not a visa waiver."],"viaDocument":false,"routes":[{"title":"Nauru immigration legislation","url":"https://ronlaw.gov.nr/assets/docs/acts/2014/Immigration%20Act%202014_serv6.pdf"}]}},{"passport":"MW","destination":"PN","new":{"options":["free"],"notes":["14 days visa free and landing fee US$35 or tax of US$5 if not going ashore."],"sourceText":"Visa not required"},"expires":null,"verify":"Will you arrive and depart on the same vessel within 14 days and meet the short visitor entry requirements?","result":{"options":["arrival"],"official":"https://www.government.pn/immigration","condition":"Short-term visitor visa at arrival for eligible visitors departing on the same vessel within 14 days. Confirm character, health, insurance, funds and biosecurity requirements; different vessel or longer stay requires a separate advance route.","notes":["Short-term visitor visa at arrival for eligible visitors departing on the same vessel within 14 days. Confirm character, health, insurance, funds and biosecurity requirements; different vessel or longer stay requires a separate advance route."],"viaDocument":false,"stay":"Up to 14 days"}},{"passport":"AU","destination":"SV","new":{"options":["free"],"stay":"6 months","sourceText":"Visa not required"},"expires":null,"verify":null,"result":{"options":["free"],"official":"https://rree.gob.sv/visas-para-extranjeros/","condition":"Tourist visa exemption, tourist card required; immigration sets actual period. CA-4 shared stay clock begins at first regional entry, not each country.","notes":["Tourist visa exemption, tourist card required; immigration sets actual period. CA-4 shared stay clock begins at first regional entry, not each country."],"viaDocument":false,"stay":"Generally up to 90 days within CA-4","routes":[{"title":"Australian government travel entry advice","url":"https://www.smartraveller.gov.au/destinations/americas/el-salvador"}]}},{"passport":"BY","destination":"GI","new":{"options":["advance"],"notes":["Visitos with a \"C\" or \"D\" visa issued by another Schengen Member State do not need a visa for a maximum of 90 days."],"sourceText":"Visa required"},"expires":null,"verify":null,"result":{"options":["advance"],"official":"https://www.gibraltar.gov.gi/press-releases/technical-notice-reminder-concerning-visa-arrangements-5582026-12201","condition":"From July 15, 2026 the treaty provisionally applies: a Schengen short-stay visa is required for this nationality; Spain is competent if Gibraltar is the main destination. Qualifying existing visa separately recognized; combined Gibraltar and Schengen 90/180 clock.","notes":["From July 15, 2026 the treaty provisionally applies: a Schengen short-stay visa is required for this nationality; Spain is competent if Gibraltar is the main destination. Qualifying existing visa separately recognized; combined Gibraltar and Schengen 90/180 clock."],"viaDocument":false,"stay":"Up to 90 days in any 180 days, combined"}},{"passport":"CA","destination":"KZ","new":{"options":["free"],"notes":["QazETA November 1, 2026: start of deployment at Aktaou International Airport and at four road border posts: Ourlioutobé (Pavlodar region), Aoukhatti (Jambyl region), Atameken (Turkestan region), and Nourly Zhol (Jetyssu region)."],"stay":"30 days","sourceText":"Visa not required"},"expires":null,"verify":null,"result":{"options":["free"],"official":"https://www.gov.kz/org/mfa-ottawa/press/news/details/1324789?lang=en","condition":"Canadian ordinary passport visa-free stay. QazETA phased rollout starts November 2026; voluntary through June 30, 2027 and scheduled mandatory July 1, 2027. Check current ports and application requirements; apply 72 hours before travel when required. Authorization validity is not length of stay.","notes":["Canadian ordinary passport visa-free stay. QazETA phased rollout starts November 2026; voluntary through June 30, 2027 and scheduled mandatory July 1, 2027. Check current ports and application requirements; apply 72 hours before travel when required. Authorization validity is not length of stay."],"viaDocument":false,"stay":"Up to 30 days per visit; 90 in 180","routes":[{"title":"Kazakhstan consular QazETA guidance","url":"https://www.gov.kz/org/mfa-toronto/activities/52809?lang=en"},{"title":"Canadian government travel guidance","url":"https://travel.gc.ca/destinations/kazakhstan"}]}},{"passport":"DE","destination":"IR","new":{"options":["evisa"],"notes":["Visa applications with status waiting for verification are not accepted. Travelers must have a printed e-visa confirmation."],"stay":"30 days","condition":"Visa applications with status waiting for verification are not accepted. Travelers must have a printed e-visa confirmation.","sourceText":"eVisa"},"expires":null,"verify":null,"result":{"options":["advance"],"official":"https://evisa.mfa.ir/en/","condition":"For mainland Iran obtain the actual visitor visa before travel; the online application is the first step and may require consular issuance or interview. Do not rely on a pending application or reference alone. Carry the granted visa and check current route, validity, health and safety advice.","notes":["For mainland Iran obtain the actual visitor visa before travel; the online application is the first step and may require consular issuance or interview. Do not rely on a pending application or reference alone. Carry the granted visa and check current route, validity, health and safety advice."],"viaDocument":false,"routes":[{"title":"Iran MFA online visa application","url":"https://evisatraveller.mfa.ir/en/request/applyrequest/"}]},"supersedesIranMainland":true},{"passport":"MW","destination":"LK","new":{"reason":"Wikipedia lists “Electronic Travel Authorization/ Visa on arrival”. The tourist entry status needs review.","notes":["Electronic Travel Authorization can also be obtained on arrival.","30 days extendable to 6 months.","The standard visitor visa allows a stay of 60 days within any 6-month period.","Visa fees (for Standard visitor visa): SAARC - USD 35 Non SAARC - USD 75","e-Visa categories will be charged an additional US$18.50 service fee.","If transiting from any of the Sri Lankan airports, An e-Visa is exempted (2 day transit period)."],"sourceText":"Electronic Travel Authorization/ Visa on arrival"},"expires":null,"verify":null,"result":{"options":["evisa"],"official":"https://www.eta.gov.lk/slvisa/visainfo/center.jsp?locale=en_US","condition":"Obtain tourist ETA before arrival; prior online authorization is mandatory under the published May 2026 rules. Standard tourist visa double entry; Malawi is not on the free country list.","notes":["Obtain tourist ETA before arrival; prior online authorization is mandatory under the published May 2026 rules. Standard tourist visa double entry; Malawi is not on the free country list."],"viaDocument":false,"stay":"Up to 30 days, double entry","fee":"USD 50 standard online fee","flags":["Obtain approved ETA before travel"],"routes":[{"title":"Sri Lanka immigration free ETA list","url":"https://immigration.gov.lk/pages_e.php?id=60"},{"title":"Sri Lanka visa fees","url":"https://immigration.gov.lk/pages_e.php?id=45"}]}},{"passport":"KW","destination":"LS","new":{"options":["evisa"],"notes":["eVisa is suspended"],"sourceText":"eVisa"},"expires":null,"verify":"Has Lesotho Immigration or the competent embassy confirmed and arranged your advance visa?","result":{"options":["advance"],"official":"https://www.homeaffairs.gov.ls/e-visa/","condition":"The official Lesotho eVisa portal is suspended. Contact Immigration or the competent embassy and arrange the approved visa before travel; current applications may be submitted by email. Do not rely on the suspended self-service eVisa.","notes":["The official Lesotho eVisa portal is suspended. Contact Immigration or the competent embassy and arrange the approved visa before travel; current applications may be submitted by email. Do not rely on the suspended self-service eVisa."],"viaDocument":false,"routes":[{"title":"Lesotho missions","url":"https://foreignaffairs.gov.ls/Home/Missions"}]},"verifyReason":"Confirm current consular or email visa procedure while the electronic portal is suspended."},{"passport":"TR","destination":"LY","new":{"reason":"Wikipedia lists “Visa not required (conditional) / eVisa”. The tourist entry status needs review.","notes":["Visitors under 16 years of age and over 55 years of age can enter without a visa.","Persons with passports indication previous travel to Israel will be denied entry to Libya.","Libyan East (Hafter) Government approves visa exemption for Turkish nationals."],"sourceText":"Visa not required (conditional) / eVisa"},"expires":null,"verify":null,"result":{"options":["pending"],"official":"https://www.mfa.gov.tr/turk-vatandaslarinin-tabi-oldugu-vize-uygulamalari.tr.mfa","condition":"Official Turkish consular sources describe visa requirements and conflicting age-related exceptions; current regional authority, age and itinerary matter. Verify eVisa eligibility and any approved invitation or age exception directly; do not assume the general exemption.","notes":["Official Turkish consular sources describe visa requirements and conflicting age-related exceptions; current regional authority, age and itinerary matter. Verify eVisa eligibility and any approved invitation or age exception directly; do not assume the general exemption."],"viaDocument":false,"routes":[{"title":"Turkish MFA Libya travel guidance","url":"https://www.mfa.gov.tr/libya-seyahat.tr.mfa"},{"title":"Libyan eVisa portal","url":"https://evisa.gov.ly/"}],"reason":"Conflicting regional and age-based visa information for Turkish ordinary passports."}},{"passport":"AU","destination":"PS","new":{"options":["free"],"notes":["Arrival by sea to Gaza Strip not allowed.","Due to security concerns, ongoing war, armed conflict, civil unrest and terrorism, the Australian government advises its citizens not to visit Gaza and the West Bank (excluding Jerusalem)."],"condition":"Arrival by sea to Gaza Strip not allowed.","sourceText":"Visa not required"},"expires":null,"verify":null,"result":{"options":["pending"],"official":"https://www.smartraveller.gov.au/destinations/middle-east/palestine","condition":"West Bank and Gaza access and permissions depend on the crossing and applicable authorities; Australian travel guidance records severe restrictions. Confirm lawful entry and any Israeli or Palestinian controls. Do not equate passport exemption with access to Gaza.","notes":["West Bank and Gaza access and permissions depend on the crossing and applicable authorities; Australian travel guidance records severe restrictions. Confirm lawful entry and any Israeli or Palestinian controls. Do not equate passport exemption with access to Gaza."],"viaDocument":false,"reason":"Confirm the intended crossing and applicable permissions."}},{"passport":"JO","destination":"RU","new":{"options":["free"],"notes":["For a maximum total stay of 90 days within one calendar year period"],"cumulative":true,"stay":"30 days","sourceText":"Visa not required"},"expires":null,"verify":null,"result":{"options":["free"],"official":"https://www.kdmid.ru/cons/visas/conditions-of-entry-foreign-citizens-in-russian-federation/","condition":"Mutual ordinary passport visa-free agreement effective December 13, 2025; passport must meet eligibility including national number. Not for employment, study or residence. Check route requirements.","notes":["Mutual ordinary passport visa-free agreement effective December 13, 2025; passport must meet eligibility including national number. Not for employment, study or residence. Check route requirements."],"viaDocument":false,"stay":"Up to 30 days per visit; 90 days per calendar year","routes":[{"title":"Russian MFA Jordan bilateral agreement","url":"https://www.kdmid.ru/docs/jordan/regulatory-framework-for-bilateral-consular-relations/"}],"cumulative":true}},{"passport":"VN","destination":"RU","new":{"options":["free"],"notes":["For a maximum total stay of 90 days within one calendar year period","Visa not required from 15 October 2026 to 15 October 2027"],"cumulative":true,"stay":"30 days","sourceText":"Visa not required"},"expires":"2027-10-16T00:00:00+03:00","verify":null,"result":{"options":["free"],"official":"https://www.kdmid.ru/cons/visas/conditions-of-entry-foreign-citizens-in-russian-federation/","condition":"Temporary ordinary-passport tourist waiver through October 15, 2027. Confirm trip conditions and cumulative limits before repeat visits. Separate unified eVisa route may be available after the waiver; do not automatically reinstate it.","notes":["Temporary ordinary-passport tourist waiver through October 15, 2027. Confirm trip conditions and cumulative limits before repeat visits. Separate unified eVisa route may be available after the waiver; do not automatically reinstate it."],"viaDocument":false,"stay":"Up to 30 days per visit","routes":[{"title":"Vietnam government confirmation","url":"https://en.baochinhphu.vn/viet-nam-welcomes-russias-visa-free-entry-offer-to-vietnamese-citizens-111261016101232532.htm"},{"title":"Unified Russian eVisa official portal","url":"https://electronic-visa.kdmid.ru/pages/en/country_en.html"}]}},{"passport":"UA","destination":"SY","new":{"options":["arrival"],"notes":["e-Visa website is not working.","Holders of passports containing an Israeli stamp or visa will be refused entry in Syria."],"stay":"15 days","sourceText":"Visa on arrival"},"expires":null,"verify":null,"result":{"options":["pending"],"official":"https://www.eaip.gaca.gov.sy/eaip/SY-AIP-20261028T002236Z-cdec0a9a92c4/document/full-aip-repaired-20261028.pdf#page=18","condition":"Current Syrian aviation publication requires visas in advance except exempt travelers. The Ukrainian passport-specific arrival route and reported 15-day stay were not confirmed. Check the current consular route and port before travel.","notes":["Current Syrian aviation publication requires visas in advance except exempt travelers. The Ukrainian passport-specific arrival route and reported 15-day stay were not confirmed. Check the current consular route and port before travel."],"viaDocument":false,"reason":"Ukrainian passport-specific visa-on-arrival status not established."}},{"passport":"KR","destination":"X-SOM","new":{"reason":"Wikipedia lists “Visa on arrival}}</ref>Travel banned”. The tourist entry status needs review.","notes":["As of 2007, due to safety concerns, the South Korean government bans its citizens from visiting Somalia. The travel ban includes visiting Somaliland."],"sourceText":"Visa on arrival}}</ref>Travel banned"},"expires":null,"verify":null,"result":{"options":["pending"],"official":"https://www.0404.go.kr/bbs/safetyNtc/1343100/detail2?ntnCd=75","condition":"South Korean authorities publish a Somalia travel ban through July 31, 2027 with statutory exception permission. Confirm applicability to Somaliland and any required permission separately from local immigration. Somaliland sources conflict about visa on arrival for this passport.","notes":["South Korean authorities publish a Somalia travel ban through July 31, 2027 with statutory exception permission. Confirm applicability to Somaliland and any required permission separately from local immigration. Somaliland sources conflict about visa on arrival for this passport."],"viaDocument":false,"routes":[{"title":"Korean statutory travel advisory","url":"https://www.0404.go.kr/ntnSafetyInfo/120/detail"},{"title":"Somaliland official immigration circular","url":"https://www.govsomaliland.org/uploads/files/2025/07/2025-07-29-08-35-26-7388-1753821326.pdf#page=2"}],"reason":"Confirm Korean statutory travel permission and Somaliland admission requirements."}},{"passport":"AU","destination":"X-ABK","new":{"options":["advance"],"notes":["Tourists from all countries (except Georgia) can visit Abkhazia for a period not exceeding 24 hours as part of an organized tourist group.","Due to the risk of landmines, violence and fighting, the Australian government advises its citizens not to visit Abkhazia."],"sourceText":"Visa required"},"expires":null,"verify":null,"result":{"options":["pending"],"official":"https://www.smartraveller.gov.au/destinations/europe/georgia","condition":"The Georgian government restricts entry via these regions; Australian government guidance warns against travel and identifies entering Georgia via the regions as illegal. Confirm lawful route and permission with Georgian authorities; a de facto entry permit does not establish lawful travel.","notes":["The Georgian government restricts entry via these regions; Australian government guidance warns against travel and identifies entering Georgia via the regions as illegal. Confirm lawful route and permission with Georgian authorities; a de facto entry permit does not establish lawful travel."],"viaDocument":false,"routes":[{"title":"Georgian law on occupied territories","url":"https://matsne.gov.ge/en/document/view/19132"}],"reason":"Lawful access and competent authority permission require confirmation."}},{"passport":"AU","destination":"X-SOS","new":{"options":["advance"],"notes":["To enter South Ossetia, visitors must have a multiple-entry visa for Russia and register their stay with the Migration Service of the Ministry of Internal Affairs within 3 days.","Due to the risk of landmines, violence and fighting, the Australian government advises its citizens not to visit South Ossetia."],"entry":"See the source notes for the entry window or single- and multiple-entry terms.","condition":"To enter South Ossetia, visitors must have a multiple-entry visa for Russia and register their stay with the Migration Service of the Ministry of Internal Affairs within 3 days.","sourceText":"Visa required"},"expires":null,"verify":null,"result":{"options":["pending"],"official":"https://www.smartraveller.gov.au/destinations/europe/georgia","condition":"The Georgian government restricts entry via these regions; Australian government guidance warns against travel and identifies entering Georgia via the regions as illegal. Confirm lawful route and permission with Georgian authorities; a de facto entry permit does not establish lawful travel.","notes":["The Georgian government restricts entry via these regions; Australian government guidance warns against travel and identifies entering Georgia via the regions as illegal. Confirm lawful route and permission with Georgian authorities; a de facto entry permit does not establish lawful travel."],"viaDocument":false,"routes":[{"title":"Georgian law on occupied territories","url":"https://matsne.gov.ge/en/document/view/19132"}],"reason":"Lawful access and competent authority permission require confirmation."}},{"passport":"AL","destination":"YE","new":{"reason":"Wikipedia gives different rules for this destination.","notes":["Wikipedia row: eVisa","Yemen introduced an e-Visa system for visitors who meet certain eligibility requirements (group travel of 10 or more people, business trips, and transit etc.).","Wikipedia row: Special permission required","Special permission needed for travel outside Sanaa or Aden."],"sourceText":"eVisa / Special permission required"},"expires":null,"verify":null,"result":{"options":["pending"],"official":"https://www.mofa-ye.org/Pages/32929/","condition":"Yemen MFA identifies an electronic visa portal for eligible categories; tourist group applications require recognized tourism agency documentation and group of at least ten. Individual Albanian eligibility, visa issuance, route and relevant authority permission are not established.","notes":["Yemen MFA identifies an electronic visa portal for eligible categories; tourist group applications require recognized tourism agency documentation and group of at least ten. Individual Albanian eligibility, visa issuance, route and relevant authority permission are not established."],"viaDocument":false,"routes":[{"title":"Official Yemen visa categories","url":"https://yemenevisa.org/Types-of-Visas"},{"title":"Official visa FAQ","url":"https://yemenevisa.org/FAQ"}],"reason":"Confirm passport, authorized tour and controlling-authority entry conditions."}},{"passport":"RO","destination":"BI","new":{"options":["evisa","arrival"],"stay":"1 month","sourceText":"eVisa / Visa on arrival"},"expires":null,"verify":null,"result":{"options":["evisa","arrival"],"official":"https://migration.gov.bi/Apply/step1/8","condition":"Visa required; apply online or obtain visa at Bujumbura Melchior Ndadaye International Airport. Consular alternative; official fee sources conflict, confirm actual fee and permitted entry point.","notes":["Visa required; apply online or obtain visa at Bujumbura Melchior Ndadaye International Airport. Consular alternative; official fee sources conflict, confirm actual fee and permitted entry point."],"viaDocument":false,"stay":"Up to one month","routes":[{"title":"Burundi tourism visa guidance","url":"https://tourisme.gov.bi/en/visa_/"}],"entry":"Single entry"}},{"passport":"DE","destination":"CD","new":{"options":["evisa"],"notes":["A Letter of Invitation and a local contact are required in order to apply.","The eVisa is usually processed within 72 hours and costs $300. An additional $90 must be paid at the point of entry. According to the eVisa website it can be used at any point of entry (land, sea, air)."],"stay":"7 days","sourceText":"eVisa"},"expires":null,"verify":null,"result":{"options":["evisa"],"official":"https://www.auswaertiges-amt.de/de/service/laender/kongodemokratischerepublik-node/kongodemokratischerepubliksicherheit-203202?isLocal=false&isPreview=false","condition":"German ordinary passports may apply online for the seven-day flying visa. Obtain approval before travel; do not assume border issuance without approval. Host/contact requirements apply; standard consular visa for longer visits. Carry yellow fever vaccination certificate.","notes":["German ordinary passports may apply online for the seven-day flying visa. Obtain approval before travel; do not assume border issuance without approval. Host/contact requirements apply; standard consular visa for longer visits. Carry yellow fever vaccination certificate."],"viaDocument":false,"stay":"Up to 7 days","flags":["Obtain visa approval before departure","Health documentation"],"routes":[{"title":"DR Congo DGM eVisa portal","url":"https://evisa.gouv.cd/"}]}},{"passport":"RO","destination":"CD","new":{"options":["evisa"],"notes":["A Letter of Invitation and a local contact are required in order to apply.","The eVisa is usually processed within 72 hours and costs $300. An additional $90 must be paid at the point of entry. According to the eVisa website it can be used at any point of entry (land, sea, air)."],"stay":"7 days","sourceText":"eVisa"},"expires":null,"verify":"Has DRC Immigration confirmed that your ordinary Romanian passport, invitation and intended entry point qualify for the approved flying visa?","result":{"options":["evisa"],"official":"https://evisa.gouv.cd/","condition":"The online seven-day flying visa requires immigration approval; host documentation and passport-specific availability must be confirmed. Standard tourist visa from consular mission may be required. Do not assume unconditional airport issuance. Carry yellow fever vaccination certificate.","notes":["The online seven-day flying visa requires immigration approval; host documentation and passport-specific availability must be confirmed. Standard tourist visa from consular mission may be required. Do not assume unconditional airport issuance. Carry yellow fever vaccination certificate."],"viaDocument":false,"stay":"Up to 7 days if flying visa granted","flags":["Health documentation"],"routes":[{"title":"SADC entry and investment guidance","url":"https://invest.sadc.int/how-invest/dr-congo"}]},"verifyReason":"Confirm passport-specific eligibility and host/route approval before relying on the seven-day electronic visa."},{"passport":"US","destination":"CD","new":{"options":["evisa"],"notes":["A Letter of Invitation and a local contact are required in order to apply.","The eVisa is usually processed within 72 hours and costs $300. An additional $90 must be paid at the point of entry. According to the eVisa website it can be used at any point of entry (land, sea, air).","International Certificate of Vaccination or Prophylaxis required.","Registration required."],"flags":["Health documentation"],"stay":"7 days","sourceText":"eVisa"},"expires":null,"verify":null,"result":{"options":["advance"],"official":"https://travel.state.gov/en/international-travel/travel-advisories/democratic-republic-of-the-congo.html","condition":"US government advises obtaining the visa before arrival in country of residence. Seven-day electronic flying visa may be possible if DGM confirms eligibility and route; do not assume approval on arrival. Carry required yellow fever vaccination certificate.","notes":["US government advises obtaining the visa before arrival in country of residence. Seven-day electronic flying visa may be possible if DGM confirms eligibility and route; do not assume approval on arrival. Carry required yellow fever vaccination certificate."],"viaDocument":false,"flags":["Health documentation"],"routes":[{"title":"DR Congo DGM flying visa portal","url":"https://evisa.gouv.cd/"}]}},{"passport":"CA","destination":"CF","new":{"options":["advance"],"notes":["The Canadian government advises its citizens not to visit the Central African Republic due to the unstable security situation activities of armed rebel groups and the high level of violent crime.","A letter of invitation to the Central African Republic must be applied 2 weeks in advance before the planned date of travel.","e-Visa portal exists,however it's operating in a \"Test mode\" and claims that \"electronic visa processing is currently not possible\""],"sourceText":"Visa required"},"expires":null,"verify":null,"result":{"options":["advance"],"official":"https://travel.gc.ca/destinations/central-african-republic","condition":"Obtain tourist visa from competent consular authority before travel. The reported electronic portal is operating in test mode; do not rely on electronic issuance. Check invitation and health documentation.","notes":["Obtain tourist visa from competent consular authority before travel. The reported electronic portal is operating in test mode; do not rely on electronic issuance. Check invitation and health documentation."],"viaDocument":false,"routes":[{"title":"Central African Republic embassy visa requirements","url":"https://www.usrcaembassy.org/visa"}]}},{"passport":"CA","destination":"CG","new":{"options":["evisa"],"notes":["Visas and invitation letters are only approved via tour operators except passengers with a VIP invitation.","Travelers must obtain a visa from the Republic of the Congo embassy. However, they can also apply for the visa online at the website of at the Republic of the Congo embassy in France."],"stay":"30 days","condition":"Travelers must obtain a visa from the Republic of the Congo embassy. However, they can also apply for the visa online at the website of at the Republic of the Congo embassy in France.","sourceText":"eVisa"},"expires":null,"verify":null,"result":{"options":["advance"],"official":"https://travel.gc.ca/destinations/congo-brazzaville","condition":"Obtain visa from the competent Republic of Congo embassy before departure; Canadian guidance identifies the embassy in Ottawa. Online filing elsewhere is not automatic eligibility. Check invitation or accommodation and required health documentation.","notes":["Obtain visa from the competent Republic of Congo embassy before departure; Canadian guidance identifies the embassy in Ottawa. Online filing elsewhere is not automatic eligibility. Check invitation or accommodation and required health documentation."],"viaDocument":false}},{"passport":"US","destination":"CG","new":{"options":["advance"],"notes":["International Certificate of Vaccination or Prophylaxis required."],"flags":["Health documentation"],"sourceText":"Visa required"},"expires":null,"verify":null,"result":{"options":["advance"],"official":"https://www.ambacongo-us.org/en/embassy-services/consular/visa","condition":"Obtain consular visa before travel; port issuance is not an ordinary alternative. Provide required accommodation or invitation and trip documents; carry yellow fever vaccination certificate.","notes":["Obtain consular visa before travel; port issuance is not an ordinary alternative. Provide required accommodation or invitation and trip documents; carry yellow fever vaccination certificate."],"viaDocument":false,"flags":["Health documentation"],"routes":[{"title":"US Department of State Congo entry guidance","url":"https://travel.state.gov/en/international-travel/travel-advisories/republic-of-congo.html"}]}},{"passport":"PS","destination":"CV","new":{"options":["free"],"notes":["As of 1 January 2026 visitors must register online before arrival","Also pay the airport security fee of CVE 3400 online."],"flags":["Tourist registration"],"stay":"30 days","condition":"As of 1 January 2026 visitors must register online before arrival","sourceText":"EASE"},"expires":null,"verify":null,"result":{"options":["advance"],"official":"https://www.gov.cv/en/paises-com-visto-obrigatorio-para-cabo-verde","condition":"Palestine is expressly visa-required; obtain a visa from the competent consular authority before travel. EASE preregistration and applicable airport security fee are separate from a visa; submit the registration at least five days before travel.","notes":["Palestine is expressly visa-required; obtain a visa from the competent consular authority before travel. EASE preregistration and applicable airport security fee are separate from a visa; submit the registration at least five days before travel."],"viaDocument":false,"flags":["Complete EASE preregistration and applicable airport security fee"],"routes":[{"title":"Cabo Verde visa and registration guidance","url":"https://www.gov.cv/en/pedir-visto"},{"title":"Consular guidance","url":"https://portalconsular.mnec.gov.cv/en/vistos"}]}},{"passport":"RO","destination":"CV","new":{"options":["free"],"notes":["Must register online at least five days prior to arrival.","Visitors must pay the Airport Security Fee (TSA) before visiting. The cost is 3,400 CVE (approx. 31 EUR) and can be paid via the online platform (EASE)."],"flags":["Tourist registration"],"stay":"30 days","condition":"Must register online at least five days prior to arrival. Visitors must pay the Airport Security Fee (TSA) before visiting. The cost is 3,400 CVE (approx. 31 EUR) and can be paid via the online platform (EASE).","sourceText":"Visa not required"},"expires":null,"verify":null,"result":{"options":["free"],"official":"https://www.gov.cv/en/paises-isentos-de-visto-para-cabo-verde","condition":"Romania is expressly visa-exempt for short visits. EASE preregistration and applicable airport security fee are separate from a visa; submit the registration at least five days before travel.","notes":["Romania is expressly visa-exempt for short visits. EASE preregistration and applicable airport security fee are separate from a visa; submit the registration at least five days before travel."],"viaDocument":false,"stay":"Up to 30 days","flags":["Complete EASE preregistration and applicable airport security fee"],"routes":[{"title":"Cabo Verde visa and registration guidance","url":"https://www.gov.cv/en/pedir-visto"},{"title":"Consular guidance","url":"https://portalconsular.mnec.gov.cv/en/vistos"}]}},{"passport":"PS","destination":"DZ","new":{"options":["advance"],"notes":["Visa Issuance for passengers with a boarding authorization traveling as tourists to Algeria can obtain a visa on arrival for a maximum of 30 days. They must have: a return/onward ticket, a hotel reservation confirmation."],"condition":"Visa Issuance for passengers with a boarding authorization traveling as tourists to Algeria can obtain a visa on arrival for a maximum of 30 days. They must have: a return/onward ticket, a hotel reservation confirmation.","sourceText":"Visa required"},"expires":null,"verify":null,"result":{"options":["advance"],"official":"https://mfa.gov.dz/services-for-foreigners/entry-visa-to-algeria","condition":"Obtain consular tourist visa before travel; passport valid at least six months, insurance and accommodation documentation. Organized southern Sahara tourism may have a separate preauthorized agency arrival visa route, not a general visa on arrival.","notes":["Obtain consular tourist visa before travel; passport valid at least six months, insurance and accommodation documentation. Organized southern Sahara tourism may have a separate preauthorized agency arrival visa route, not a general visa on arrival."],"viaDocument":false,"stay":"Up to 90 days as granted","routes":[{"title":"Southern Algeria organized tour visa guidance","url":"https://embwashington.mfa.gov.dz/en/announcements/introduction-of-regularization-visas-visas-upon-arrival-for-tourists-traveling-to-the-south-of-algeria-1"},{"title":"Palestinian travel document official report","url":"https://www.ecoi.net/en/file/local/2105663/notat_algeria-entry-residence-and-readmission-for-palestinians-2024.pdf"}]}},{"passport":"SG","destination":"GA","new":{"options":["evisa"],"stay":"90 days","sourceText":"eVisa"},"expires":null,"verify":"Has Gabon Immigration confirmed that this Singapore passport requires and qualifies for the electronic tourist visa and your Libreville air arrival?","result":{"options":["evisa"],"official":"https://evisa.dgdi.ga/?lang=en","condition":"Gabon published Singapore in a proposed 30-day exemption list, but implementation is not established. The DGDI eVisa route is by air to Libreville, with preapproval receipt. Confirm whether visa exemption or electronic tourist visa actually applies before travel.","notes":["Gabon published Singapore in a proposed 30-day exemption list, but implementation is not established. The DGDI eVisa route is by air to Libreville, with preapproval receipt. Confirm whether visa exemption or electronic tourist visa actually applies before travel."],"viaDocument":false,"routes":[{"title":"Gabon MFA exemption policy document","url":"https://affaires-etrangeres.gouv.ga/object.getObject.do?id=1681&mime=file-mime&object=file#page=4"},{"title":"Singapore MFA official travel guidance","url":"https://www.mfa.gov.sg/travelling-overseas/travel-advisories-notices-and-visa-information/gabon/"}]},"verifyReason":"Official waiver and visa route information conflict; confirm which route applies to this passport."},{"passport":"RU","destination":"GM","new":{"options":["advance"],"notes":["Listed under \"Countries With Visa Exemption Agreement\" by Gambia Immigration Department. However, visa exemption agreement signed in 2017 only covers service and diplomatic passports","Listed under \"Visa-exempt foreign nationals\" on the Banjul International Airport's website. However, the page hasn't been updated since 2019 and contains erroneous information (e.g. Slovakia's status)"],"sourceText":"Visa required","unreviewedExceptions":[{"issuers":["SK"],"note":"Listed under \"Visa-exempt foreign nationals\" on the Banjul International Airport's website. However, the page hasn't been updated since 2019 and contains erroneous information (e.g. Slovakia's status)"}]},"expires":null,"verify":null,"result":{"options":["advance"],"official":"https://www.kdmid.ru/docs/gambia/information-about-the-country/","condition":"Russian ordinary passports require a visa per Russian MFA; the bilateral agreement concerns diplomatic and service passports. Gambia immigration generic agreement list is ambiguous; confirm the competent consular route, not unconditional visa on arrival.","notes":["Russian ordinary passports require a visa per Russian MFA; the bilateral agreement concerns diplomatic and service passports. Gambia immigration generic agreement list is ambiguous; confirm the competent consular route, not unconditional visa on arrival."],"viaDocument":false,"routes":[{"title":"Gambia immigration visa list","url":"https://gid.gov.gm/visa/"},{"title":"Gambia 2026 new visa policy","url":"https://gambiahcsenegal.com/wp-content/uploads/2026/02/ENTRY-REQUIREMENTS-TO-THE-GAMBIA-NEW-VISA-POLICY-3.pdf"}]}}];
export const rawPriorityEvidence = [...rawFinal41Evidence, ...rawPriorityBatch44, ...rawFiveDestinationsEvidence, ...rawPriorityInitialEvidence, ...detailEvidence, ...rawNewRowEvidence, ...rawFinalStatusEvidence, ...ghanaEvisaEvidence.map(({passport,new: raw,extra}) => ({passport,destination:"GH",new:raw,result:{...ghanaEvisaResult,notes:[...ghanaEvisaResult.notes,...extra]},expires:null,verify:null}))];
const rawPriorityByPair = new Map(rawPriorityEvidence.map(row => [row.destination+':'+row.passport,row]));
const stableRaw = value => JSON.stringify(value, (_key, v) => v && typeof v === 'object' && !Array.isArray(v)
  ? Object.fromEntries(Object.entries(v).sort(([a],[b]) => a.localeCompare(b))) : v);
const rawSnapshotMatches = (row,base) => !!row && (row.allowMissing === true ? base == null && row.new === null : stableRaw(base) === stableRaw(row.new));
function rawPriorityRule(passenger, destination, base) {
  const row = rawPriorityByPair.get(destination+':'+passenger.passport);
  if (!rawSnapshotMatches(row,base)) return undefined;
  const result = row.result;
  if (row.expires && Date.now() >= Date.parse(row.expires))
    return unknown('The reviewed temporary waiver has expired. Confirm current entry rules.',result.official,row.supersedesChinaVisit ? 'China nationwide tourist visa waiver renewal after December 31, 2028' : row.supersedesBrazilWaiver ? 'Brazil China reciprocal tourist visa waiver renewal after December 31, 2028' : 'Current tourist entry requirements',[],{condition:result.condition,routes:result.routes});
  if (row.verify) {
    const control = fact(row.verifyField ?? 's19:raw:'+destination+':'+passenger.passport,row.verify);
    if (values(passenger)[control.field] !== 'yes')
      return unknown(row.verifyReason ?? (destination==='PH' && passenger.passport==='IR' ? 'Verify passport-specific eligibility before relying on the electronic visa route.' : 'Verify the passport-specific eligibility condition before relying on the visa waiver.'),result.official,row.supersedesTurkmenTourist ? 'Turkmenistan tourist eVisa sponsor and invitation requirements' : 'Current tourist entry requirements',[control],{condition:result.condition,routes:result.routes});
    return {...result,controls:[control]};
  }
  return {...result};
}

export function reviewedRule(passenger, destination, base, data) {
  const prior = previouslyReviewedRule(passenger, destination, base, data);
  const group = refreshGroupByPair.get(destination + ':' + passenger.passport);
  const replaceGenericZA = group?.replaceGenericZA && destination === 'ZA' &&
    prior?.reason === 'The source gives an ETA label without confirming eligibility for this passport. Check the available visa route and participating entry points.';
  const update = rawPriorityByPair.get(destination+':'+passenger.passport);
  const replaceHainan = destination === 'X-HAINAN' && prior?.official === official.hainan &&
    update?.supersedesHainan === true && rawSnapshotMatches(update,base);
  const replaceChinaVisit = destination === 'CN' && update?.supersedesChinaVisit === true && rawSnapshotMatches(update,base) &&
    (values(passenger)['china:route'] ?? 'visit') === 'visit' &&
    (!prior?.official || (passenger.passport === 'BR' && prior.official === official.brChina) ||
      (passenger.passport === 'RU' && prior.official === 'https://en.nia.gov.cn/n147418/n147463/c183390/content.html'));
  const replaceIranMainland = destination === 'IR' && passenger.passport === 'DE' && update?.supersedesIranMainland === true && rawSnapshotMatches(update,base) && (values(passenger)['iran:route'] ?? 'mainland') === 'mainland' && !prior?.official;
  const replaceBrazilWaiver = destination === 'BR' && passenger.passport === 'CN' && update?.supersedesBrazilWaiver === true && rawSnapshotMatches(update,base) && prior?.official === official.brChina;
  const replaceTurkmenTourist = destination === 'TM' && update?.supersedesTurkmenTourist === true && rawSnapshotMatches(update,base) &&
    (!prior?.official || prior.official === official.tm);
  if ((!replaceGenericZA && !replaceHainan && !replaceChinaVisit && !replaceTurkmenTourist && !replaceBrazilWaiver && !replaceIranMainland && (prior !== base || prior?.official)) || passenger.documents?.length) return prior;
  const rawPriority = rawPriorityRule(passenger, destination, base);
  // Do not let an exact mainland visitor record replace existing transit controls.
  if (rawPriority && (!update?.supersedesChinaVisit || replaceChinaVisit))
    return replaceChinaVisit ? {...rawPriority,controls:[routeOptions['china:route'],...(rawPriority.controls??[])]} : replaceIranMainland ? {...rawPriority,controls:[routeOptions['iran:route'],...(rawPriority.controls??[])]} : rawPriority;
  if (!group || base?.sourceText !== group.labelsByPassport[passenger.passport] ||
      base?.options?.length || !reviewedWaiverLabel(base, [group.labelsByPassport[passenger.passport]])) return prior;
  const { destination: _destination, labelsByPassport: _labels, verify, expires, expiryReason, replaceGenericZA: _replaceGenericZA, ...result } = group;
  if (expires && Date.now() >= Date.parse(expires))
    return unknown(expiryReason || 'This time-limited exemption has expired; check current official eligibility.',
      result.official, 'Current tourism authorization requirements', [], { condition: result.condition, routes: result.routes });
  if (verify) {
    const control = fact('s19:' + destination + ':' + passenger.passport, verify);
    if (values(passenger)[control.field] !== 'yes')
      return unknown('Confirm the passport-specific eligibility condition with the official authority before relying on this route.',
        result.official, 'Current passport-specific tourist entry eligibility', [control], { condition: result.condition, routes: result.routes });
    return { ...result, controls: [control] };
  }
  return { ...result, viaDocument: false };
}

const researchSources = {
  US: official.us, ZA: official.za, NZ: official.nzVisitor, CN: official.china,
  'X-HAINAN': official.hainan, SJ: official.svalbard, 'X-JAN': official.mayen,
  KN: official.kn, RU: official.ru, BY: official.by, IR: official.ir, HT: official.haiti, TM: official.tm
};
export const officialFor = destination => researchSources[destination] ?? (schengen.has(destination) ? official.schengen : undefined);
