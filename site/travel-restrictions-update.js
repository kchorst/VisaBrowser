import { travelRestrictions } from './travel-restrictions.js';

const additions = {
  "DO": [
    {
      "id": "review-20261207-r3-do-during-visit-curfews",
      "phase": "during_visit",
      "title": "Curfews, movement and security restrictions",
      "text": "Dominican civil aviation currently lists Cap-Haïtien International as the sole exception to the suspension of passenger and cargo flights between the Dominican Republic and Haiti. Confirm the current notice and flight availability before booking a trip between the two countries.",
      "scope": "Dominican Republic–Haiti air routes under current NOTAM A0743/26. This route restriction does not establish a curfew or land/sea rule.",
      "type": "Sourced travel guidance",
      "authority": "Dominican Civil Aviation Institute, NOTAM A0743/26 citing JAC Resolution 141-2026",
      "url": "https://aip.sna.gob.do/Nof/NotamsInForce#page=1",
      "checked": "2026-12-07"
    }
  ],
  "MA": [
    {
      "id": "review-20261207-r2-ma-during-visit-curfews",
      "phase": "during_visit",
      "title": "Curfews, movement and security restrictions",
      "text": "The Morocco–Algeria land and sea borders are closed according to UK government travel advice. Plan an authorized route and check official guidance before approaching the border by land or sea.",
      "scope": "Morocco–Algeria border only. This is a border-area movement restriction. No active general curfew was verified.",
      "type": "Sourced travel guidance",
      "authority": "UK Foreign, Commonwealth & Development Office, Morocco regional risks",
      "url": "https://www.gov.uk/foreign-travel-advice/morocco/regional-risks",
      "checked": "2026-12-07"
    }
  ],
  "NA": [
    {
      "id": "review-20261207-r3-na-before-go-drone-import",
      "phase": "before_go",
      "title": "Drone import, customs declaration, temporary admission and permits",
      "text": "Obtain a Namibia Civil Aviation Authority permit before bringing a drone to Namibia. The Canadian government advises that approval can take several weeks. Have the permit available if Customs asks for it.",
      "scope": "Namibia, visitors bringing a drone. Namibia Revenue Agency also names the permit for imports ordered from abroad.",
      "type": "Sourced travel guidance",
      "authority": "Global Affairs Canada and Namibia Revenue Agency",
      "url": "https://travel.gc.ca/destinations/namibia#laws",
      "checked": "2026-12-07"
    },
    {
      "id": "review-20261211-r5-na-before_go-driving_docs",
      "phase": "before_go",
      "title": "Driving permits and vehicle documentation",
      "text": "UK driving-abroad guidance lists a 1949 IDP for car hire in Namibia.",
      "scope": "Namibia car hire with a UK licence",
      "type": "Government travel advisory",
      "authority": "UK Government",
      "url": "https://www.gov.uk/driving-abroad/international-driving-permit",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261213-rm-na-before_go-exit_export",
      "phase": "before_go",
      "title": "Departure paperwork and export controls",
      "text": "NamRA's export guidance instructs departing travelers to declare currency at customs.",
      "scope": "Currency on departure from Namibia",
      "type": "Sourced travel guidance",
      "authority": "Namibia Revenue Agency",
      "url": "https://www.namra.org.na/documents/cms/uploaded/exportation-of-goods-guidelines-3160cebc0b.pdf#page=6",
      "checked": "2026-12-13"
    }
  ],
  "ST": [
    {
      "id": "review-20261207-st-before-go-pets",
      "phase": "before_go",
      "title": "Pets and animal importation",
      "text": "For noncommercial dogs or cats traveling from Portugal to São Tomé and Príncipe, arrange the route-specific veterinary certificate published by Portugal's DGAV. São Tomé and Príncipe's published customs tariff also lists prior veterinary-inspection authorization for live animals. Confirm how the authorization applies to your pet before booking.",
      "scope": "Certificate is for Portugal-origin noncommercial dogs and cats, accompanied or unaccompanied. Customs tariff describes live-animal imports generally.",
      "type": "Sourced travel guidance",
      "authority": "Portugal Direção-Geral de Alimentação e Veterinária and São Tomé and Príncipe Assembleia Nacional",
      "url": "https://www.dgav.pt/wp-content/uploads/2021/04/CERTIFICACAO-SANITARIA-S-TOME-E-PRINCIPE-CAES-E-GATOS.pdf",
      "checked": "2026-12-07"
    },
    {
      "id": "review-20261211-r7-st-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "TAP permits a maximum of two power banks of up to 100 Wh each in cabin baggage and prohibits their onboard use.",
      "scope": "TAP-operated sectors serving São Tomé and Príncipe",
      "type": "Sourced travel guidance",
      "authority": "TAP Air Portugal",
      "url": "https://www.flytap.com/en-lu/information/baggage/dangerous-items",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261213-rc-st-before_go-media",
      "phase": "before_go",
      "title": "Books, religious media and publications",
      "text": "The published code lists specified pornographic material and certain counterfeit literary works among import prohibitions.",
      "scope": "São Tomé and Príncipe, customs imports",
      "type": "Sourced travel guidance",
      "authority": "São Tomé and Príncipe Customs Code, Diário da República",
      "url": "https://portaldocomercio.leadershipbt.com/wp-content/uploads/2022/05/Codigo-aduaneiro-e-GUE-1.pdf#page=47",
      "checked": "2026-12-13"
    }
  ],
  "TK": [
    {
      "id": "review-20261207-r4-tk-before-go-area-permits",
      "phase": "before_go",
      "title": "Regional and protected area authorizations",
      "text": "Tokelau's Support Services issues foreign visitor entry permits subject to approval from the relevant village. Request approval for the atoll you plan to visit and ask the village separately about access to any conservation area on your itinerary.",
      "scope": "Tokelau, foreign visitor permits and local village approval. Protected-area-specific permission remains open.",
      "type": "Sourced travel guidance",
      "authority": "Government of Tokelau, Support Services",
      "url": "https://www.tokelau.org.nz/Tokelau%2BGovernment/Government%2BDepartments/BDM%2BCertificates.html",
      "checked": "2026-12-07"
    }
  ],
  "TV": [
    {
      "id": "review-20261207-r4-tv-before-go-clothing",
      "phase": "before_go",
      "title": "Camouflage, uniforms and symbolic attire",
      "text": "Leave covered service uniforms and their official buttons or badges at home unless an exemption applies or you have the minister's written permission. Tuvalu's Penal Code restricts imports of the UK and specified related military and police uniforms and insignia described in section 175.",
      "scope": "Tuvalu, listed military and police service uniforms and their buttons or badges, Penal Code section 175(1) and (3).",
      "type": "Sourced travel guidance",
      "authority": "Tuvalu Penal Code, 2022 Revised Edition",
      "url": "https://tuvalu-legislation.tv/cms/images/LEGISLATION/PRINCIPAL/1965/1965-0007/1965-0007_2.pdf#page=80",
      "checked": "2026-12-07"
    },
    {
      "id": "review-20261212-r8-tv-before_go-driving_docs",
      "phase": "before_go",
      "title": "Driving permits and vehicle documentation",
      "text": "Section 19 recognizes qualifying foreign licences for visitors within two weeks of arrival, provided the Chief of Police is satisfied that the licence is valid in a country and authorizes driving the vehicle concerned.",
      "scope": "Visitors driving in Tuvalu on a foreign licence",
      "type": "Sourced travel guidance",
      "authority": "Tuvalu legislation, Traffic Act section 19",
      "url": "https://tuvalu-legislation.tv/cms/images/LEGISLATION/PRINCIPAL/1952/1952-0002/1952-0002_2.pdf#page=12",
      "checked": "2026-12-12"
    }
  ],
  "UA": [
    {
      "id": "review-20261207-r2-ua-during-visit-registration",
      "phase": "during_visit",
      "title": "Accommodation and local registration",
      "text": "Present your passport to the Ukrainian border officer for registration at entry. The resulting immigration registration applies throughout Ukraine during the authorized stay. Check with the State Migration Service about extensions or residence permits if your plans change.",
      "scope": "Ukraine, ordinary short-stay foreign travelers. Separate rules apply to residence or special status.",
      "type": "Sourced travel guidance",
      "authority": "Ministry of Foreign Affairs of Ukraine; foreign national legal status law, Article 16",
      "url": "https://mfa.gov.ua/consul/foreigners/entry-and-stay/pravila-vyizdu-ta-perebuvannya-v-ukrayini",
      "checked": "2026-12-07"
    },
    {
      "id": "review-20261213-r3-ua-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "Ukraine's government service portal publishes a process for permits or certificates for import, export and re-export of covered wild fauna and flora specimens.",
      "scope": "Ukraine CITES documents for covered specimens",
      "type": "Sourced travel guidance",
      "authority": "Ukraine Diia services portal",
      "url": "https://guide.diia.gov.ua/view/dozvil-na-import-ta-eksport-zrazkiv-vydiv-dykoi-fauny-i-flory-sertyfikata-na-peresuvni-vystavky-reeksport-ta-introduktsiiu-z-mor-d4127234-2d4f-4dd1-a328-7b6e172f3b7a",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-r4-ua-before_go-exit_export",
      "phase": "before_go",
      "title": "Departure paperwork and export controls",
      "text": "Ukraine's Customs training department describes controls against illegal export of cultural property across the state border.",
      "scope": "Ukraine outbound cultural property controls",
      "type": "Sourced travel guidance",
      "authority": "Ukraine State Customs Service training department",
      "url": "https://dspkz.customs.gov.ua/en/movement-of-cultural-values-across-the-state-border-of-ukraine-what-to-pay-attention-to-when-performing-customs-control/",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-r4-ua-before_go-electronics",
      "phase": "before_go",
      "title": "Drones, satellite phones, radio and GPS",
      "text": "Ukraine Customs publishes guidance distinguishing personal phones from new purchases subject to general traveler allowances and declaration rules.",
      "scope": "Ukraine accompanied passenger mobile phones",
      "type": "Sourced travel guidance",
      "authority": "State Customs Service of Ukraine",
      "url": "https://customs.gov.ua/news/zagalne-20/post/planuiete-pridbati-novii-iphone-shcho-potribno-znati-pro-iogo-vvezennia-v-ukrayinu-2989",
      "checked": "2026-12-13"
    }
  ],
  "UG": [
    {
      "id": "review-20261207-r4-ug-before-go-drone-import",
      "phase": "before_go",
      "title": "Drone import, customs declaration, temporary admission and permits",
      "text": "Before bringing a drone or its components into Uganda, contact the Uganda Civil Aviation Authority about the required import notification and clearance. Declare it to Customs at entry and present it for inspection and clearance as directed.",
      "scope": "Uganda, import and border clearance of unmanned aircraft systems and components under regulation 16.",
      "type": "Sourced travel guidance",
      "authority": "Uganda Civil Aviation Authority, Unmanned Aircraft Systems Regulations 2022",
      "url": "https://caa.go.ug/Download/81/unmanned-aircraft-systems-drones/5508/caa-unmanned-aircraft-systems-regulations-2022#page=18",
      "checked": "2026-12-07"
    },
    {
      "id": "review-20261207-r4-ug-before-go-pets",
      "phase": "before_go",
      "title": "Pets and animal importation",
      "text": "Apply for a Ugandan import permit from the Commissioner for Animal Health before bringing a dog or cat. Carry an official veterinary health certificate from the origin country's veterinary authority, in English or with an English translation, that meets the permit's conditions. Use the port named in the permit.",
      "scope": "Uganda, travelers importing dogs and cats. Conditions can depend on origin and the permit.",
      "type": "Sourced travel guidance",
      "authority": "Uganda Ministry of Agriculture, Animal Industry and Fisheries",
      "url": "https://www.agriculture.go.ug/dogs-and-cats/",
      "checked": "2026-12-07"
    }
  ],
  "NP": [
    {
      "id": "review-20261211-r1-np-before_go-currency",
      "phase": "before_go",
      "title": "Cash, valuables and currency controls",
      "text": "Tribhuvan International Airport says travelers can carry foreign currency up to US$5,000 or equivalent and should declare amounts beyond that to customs.",
      "scope": "Tribhuvan International Airport and foreign currency",
      "type": "Sourced travel guidance",
      "authority": "Tribhuvan International Airport",
      "url": "https://tiairport.com.np/faq/en",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261211-r3-np-before_go-drone_import",
      "phase": "before_go",
      "title": "Drone import, customs declaration, temporary admission and permits",
      "text": "Nepal’s aviation authority lists a Tribhuvan International Airport drone customs declaration among documents for foreign applicants registering a drone. Obtain the customs paperwork at the airport if planning to register after arrival.",
      "scope": "Foreign drone registration applicants entering via Tribhuvan International Airport",
      "type": "Sourced travel guidance",
      "authority": "Civil Aviation Authority of Nepal",
      "url": "https://caanepal.gov.np/storage/app/media/drone/update/required-documents-for-uav-drone-registrationfor-foreigner-with-link.pdf#page=1",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261211-r4-np-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "Nepal’s government checklist explains that CITES-listed plant specimens can require an export permit or re-export certificate. Check species and documentation before carrying commercially acquired protected plant products.",
      "scope": "CITES-listed flora from Nepal, including products subject to the relevant listing",
      "type": "Sourced travel guidance",
      "authority": "Nepal Department of Plant Resources",
      "url": "https://dpr.gov.np/wp-content/uploads/2023/08/Checklist-of-CITES-listed-Flora-of-Nepal_2017.pdf#page=11",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261213-re-np-before_go-area_permits",
      "phase": "before_go",
      "title": "Regional and protected area authorizations",
      "text": "Treks into designated restricted areas require a trekking permit from the Department of Immigration.",
      "scope": "Nepal, restricted trekking areas",
      "type": "Sourced travel guidance",
      "authority": "Nepal Tourism Board",
      "url": "https://ntb.gov.np/en/plan-your-trip/before-you-come/trekking-permit",
      "checked": "2026-12-13"
    }
  ],
  "GA": [
    {
      "id": "review-20261211-r1-ga-before_go-currency",
      "phase": "before_go",
      "title": "Cash, valuables and currency controls",
      "text": "Gabon Customs says travelers crossing the external CEMAC border must declare currency, securities or valuables above XAF 5 million. It separately says incoming foreign notes and coins are declarable and describes supporting evidence for non-resident re-export.",
      "scope": "Gabon Customs at the external CEMAC border; separate foreign-currency entry and re-export provisions",
      "type": "Sourced travel guidance",
      "authority": "Gabon Directorate General of Customs and Indirect Duties",
      "url": "https://douanes.ga/particuliers/controle-des-changes",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261211-r7-ga-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "Air France’s Gabon passenger guidance prohibits power banks in checked baggage. Check cabin storage, permitted capacity and whether approval is needed.",
      "scope": "Air France-operated flights serving Gabon",
      "type": "Sourced travel guidance",
      "authority": "Air France",
      "url": "https://wwws.airfrance.ga/information/bagages/produits-interdits-et-reglementes",
      "checked": "2026-12-11"
    }
  ],
  "TG": [
    {
      "id": "review-20261211-r3-tg-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "ASKY limits passengers to two power banks in the cabin or on their person, individually protected from short circuit. Do not recharge a power bank on board. The carrier advises against using power banks to charge devices in flight.",
      "scope": "ASKY-operated flights, including those serving Togo",
      "type": "Sourced travel guidance",
      "authority": "ASKY Airlines",
      "url": "https://www.flyasky.com/aa/en/plan/essentials/permitted-goods",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261211-r4-tg-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "Togo’s trade portal says international movement of CITES-listed wildlife and plant specimens or their products requires the corresponding permit or certificate from its CITES management authority.",
      "scope": "CITES-listed specimens and products entering or leaving Togo",
      "type": "Sourced travel guidance",
      "authority": "InterCom Togo / Directorate of Forest Resources",
      "url": "https://www.intercom.tg/en/procedures/fiche/certificat-cites",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261211-r4-tg-before_go-exit_export",
      "phase": "before_go",
      "title": "Departure paperwork and export controls",
      "text": "Togo’s Directorate of Cultural Heritage issues export authorization for covered handicrafts and cultural property. Check whether the specific item requires certification before departure.",
      "scope": "Handicrafts and covered cultural goods leaving Togo",
      "type": "Sourced travel guidance",
      "authority": "Togo Directorate of Cultural Heritage",
      "url": "https://service-public.gouv.tg/service/696a2cfcf08be43ffe90214e/telecommunication-communication-et-culture/341llfsrf3j73",
      "checked": "2026-12-11"
    }
  ],
  "TW": [
    {
      "id": "review-20261211-r3-tw-before_go-drone_import",
      "phase": "before_go",
      "title": "Drone import, customs declaration, temporary admission and permits",
      "text": "Taiwan’s civil aviation authority publishes a customs procedure for travelers carrying drones for personal use. Drones meeting the stated inspection exemption conditions are processed using the relevant customs code; weight, navigation equipment and quantity affect the exemption.",
      "scope": "Personal drones carried by travelers entering Taiwan",
      "type": "Sourced travel guidance",
      "authority": "Taiwan Civil Aviation Administration",
      "url": "https://www.caa.gov.tw/Article.aspx?a=4462&lang=1",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261212-rb-tw-before_go-exit_export",
      "phase": "before_go",
      "title": "Departure paperwork and export controls",
      "text": "Taiwan’s finance ministry says covered cash and valuables must be presented for customs inspection even when the declaration information was pre-filed online.",
      "scope": "Departing passengers carrying regulated cash or valuables from Taiwan",
      "type": "Sourced travel guidance",
      "authority": "Taiwan Ministry of Finance",
      "url": "https://www.mof.gov.tw/eng/singlehtml/f48d641f159a4866b1d31c0916fbcc71?cntId=a842154d9f5840bcb0623dcb8a4c767e",
      "checked": "2026-12-12"
    },
    {
      "id": "review-20261213-r5-tw-before_go-area_permits",
      "phase": "before_go",
      "title": "Regional and protected area authorizations",
      "text": "Taroko’s official FAQ explains separate park-entry and police mountain-entry permits for routes where both apply.",
      "scope": "Applicable Taiwanese national park and mountain routes",
      "type": "Sourced travel guidance",
      "authority": "Taroko National Park",
      "url": "https://www.taroko.gov.tw/en/listicle/faq/519",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-r7-tw-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "Taipei Customs says protected wildlife and its products may not be imported or exported by passengers without a CITES permit.",
      "scope": "Travelers moving protected wildlife or its products into or out of Taiwan",
      "type": "Sourced travel guidance",
      "authority": "Taipei Customs",
      "url": "https://web.customs.gov.tw/etaipei/singlehtml/1367?cntId=cus12_86127_1367",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-rb-tw-before_go-vaping",
      "phase": "before_go",
      "title": "Vaping devices, tobacco and alcohol",
      "text": "Taiwan Customs says passengers may not bring electronic cigarettes or e-liquids into Taiwan.",
      "scope": "Taiwan passenger imports of e-cigarettes and e-liquids",
      "type": "Sourced travel guidance",
      "authority": "Taiwan Customs Administration",
      "url": "https://web.customs.gov.tw/en/singlehtml/3457?cntId=cus16_175758_3457",
      "checked": "2026-12-13"
    }
  ],
  "BY": [
    {
      "id": "review-20261211-r3-by-before_go-drone_import",
      "phase": "before_go",
      "title": "Drone import, customs declaration, temporary admission and permits",
      "text": "Belarusian Customs reiterates the prohibition under Presidential Decree No. 297 on individuals importing civil drones, model aircraft and spare parts for them.",
      "scope": "Civil drones and model aircraft imported by individuals into Belarus",
      "type": "Sourced travel guidance",
      "authority": "Belarusian Customs official channel",
      "url": "https://t.me/s/customs_bel?before=11185",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261211-r4-by-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "Russian consular guidance says that species in Belarus’s Red Book and their parts or derivatives require authorization from Belarus’s environmental ministry.",
      "scope": "Belarus border guidance for protected species",
      "type": "Government travel advisory",
      "authority": "Russian Ministry of Foreign Affairs Consular Department",
      "url": "https://www.kdmid.ru/docs/belarus/information-about-the-country/",
      "checked": "2026-12-11"
    }
  ],
  "TT": [
    {
      "id": "review-20261211-r3-tt-before_go-drone_import",
      "phase": "before_go",
      "title": "Drone import, customs declaration, temporary admission and permits",
      "text": "Customs Notice 09 of 2025 reiterates that drone clearance requires telecommunications equipment certification or a letter of non-objection under Notice 12 of 2021.",
      "scope": "Drone imports to Trinidad and Tobago",
      "type": "Sourced travel guidance",
      "authority": "Trinidad and Tobago Customs and Excise Division",
      "url": "https://ns2.customs.gov.tt/content/Notice%20To%20Importers_19_08_2025_23_30_02.pdf#page=1",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261211-r7-tt-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "The authority instructs passengers to keep power banks and spare batteries in carry-on and protect against short circuits.",
      "scope": "Air passenger carriage within Trinidad and Tobago aviation guidance",
      "type": "Sourced travel guidance",
      "authority": "Trinidad and Tobago Civil Aviation Authority",
      "url": "https://caa.gov.tt/safety-security-2/dangerous-goods/information-for-passengers/",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261213-rj-tt-before_go-area_permits",
      "phase": "before_go",
      "title": "Regional and protected area authorizations",
      "text": "The Trinidad and Tobago agriculture ministry announces a permit process for guided turtle viewing during nesting season at covered beaches.",
      "scope": "Trinidad and Tobago designated marine turtle nesting beaches",
      "type": "Sourced travel guidance",
      "authority": "Trinidad and Tobago Ministry of Agriculture",
      "url": "https://agriculture.gov.tt/media-releases/2025-sea-turtle-nesting-season-begins-march-1st/",
      "checked": "2026-12-13"
    }
  ],
  "UY": [
    {
      "id": "review-20261211-r3-uy-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "LATAM limits power banks to two units per passenger, each up to 100 Wh, in carry-on and accessible under the seat. It prohibits checked carriage and use during the flight.",
      "scope": "LATAM-operated flight sectors serving Uruguay",
      "type": "Sourced travel guidance",
      "authority": "LATAM Airlines",
      "url": "https://www.latamairlines.com/es/en/centro-ayuda/preguntas/baggage/restricted-articles/restricted-cabin",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261211-r4-uy-before_go-electronics",
      "phase": "before_go",
      "title": "Drones, satellite phones, radio and GPS",
      "text": "Uruguay's foreign-trade single window identifies equipment whose import is subject to URSEC controls and published exemptions. Check technical classification for a radio or satellite communications device.",
      "scope": "Uruguay imports of covered telecommunications and radio equipment",
      "type": "Sourced travel guidance",
      "authority": "VUCE and URSEC",
      "url": "https://vuce.gub.uy/equipos-controlados-por-ursec/",
      "checked": "2026-12-11"
    }
  ],
  "AO": [
    {
      "id": "review-20261211-r3-ao-before_go-drone_import",
      "phase": "before_go",
      "title": "Drone import, customs declaration, temporary admission and permits",
      "text": "Angola's published customs tariff specifies prior authorization from the defence authority or civil aviation authority, as applicable, for covered drones and parts.",
      "scope": "Angola imports covered by the customs tariff's drone provisions",
      "type": "Sourced travel guidance",
      "authority": "Angola Ministry of Finance",
      "url": "https://www.ucm.minfin.gov.ao/cs/groups/public/documents/document/aw4y/odc4/~edisp/minfin2878038.pdf#page=74",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261211-r4-ao-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "INBAC publishes Angola's CITES information and implementing instrument for import, export and re-export controls on covered specimens.",
      "scope": "Angola's CITES licensing framework",
      "type": "Sourced travel guidance",
      "authority": "Angola National Institute for Biodiversity and Conservation",
      "url": "https://inbac.gov.ao/Site/convecoes/cites",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261213-rb-ao-before_go-pets",
      "phase": "before_go",
      "title": "Pets and animal importation",
      "text": "TAAG lists an import certificate from Angola's veterinary authorities among requirements for bringing a pet to Angola.",
      "scope": "Pets arriving in Angola with TAAG",
      "type": "Sourced travel guidance",
      "authority": "TAAG Angola Airlines",
      "url": "https://flytaag.com/en/Plan/Legal-formalities/Importing-goods",
      "checked": "2026-12-13"
    }
  ],
  "SN": [
    {
      "id": "review-20261211-r3-sn-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "For international air travel involving Senegal, ICAO’s 27 March 2026 instructions limit travelers to two power banks, carried in the cabin and individually protected against short circuits. Recharging the power bank on board is prohibited.",
      "scope": "International aviation standard; carrier and route can impose further limits",
      "type": "Sourced travel guidance",
      "authority": "International Civil Aviation Organization (ICAO)",
      "url": "https://www.icao.int/sites/default/files/publications/DocSeries/9284_2025_2026_add_01_en.pdf#page=4",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261211-r4-sn-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "Senegal’s wildlife decree calls for a wildlife authority identification certificate and a sanitary visa for exports or re-exports of wild animals, remains, trophies and articles made from them.",
      "scope": "Senegal, wildlife and trophy exports, Decree 86-844 article D.32",
      "type": "Sourced travel guidance",
      "authority": "Senegal wildlife decree archived by UNODC",
      "url": "https://sherloc.unodc.org/cld/fr/document/sen/1986/decret_no._86-844_portant_code_de_la_chasse_et_de_la_protection_de_la_faune.html",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261211-r4-sn-before_go-exit_export",
      "phase": "before_go",
      "title": "Departure paperwork and export controls",
      "text": "Senegal’s heritage law prohibits export of listed and proposed-for-listing historical objects except in narrowly authorized cases. Export of certain unlisted objects of significant cultural importance also requires prior authorization.",
      "scope": "Senegal, cultural heritage exports, Law 71-12 articles 10–11",
      "type": "Sourced travel guidance",
      "authority": "Senegal legislative repository, Law 71-12",
      "url": "https://www.vie-publique.sn/docs/cdcc3c38-4221-4752-bda0-4145ee2e76bd/loi-n-71-12-du-06-avril-1971-fixant-le-regime-des-monuments-historiques-et-celui-des-fouilles-et-dec-6302.pdf#page=31",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261211-r4-sn-before_go-media",
      "phase": "before_go",
      "title": "Books, religious media and publications",
      "text": "Senegal’s trade portal lists obscene publications, including print and audiovisual materials, among prohibited imports.",
      "scope": "Senegal, import prohibition for the content stated in the government trade guide",
      "type": "Sourced travel guidance",
      "authority": "Senegal government trade information portal",
      "url": "https://senegalcommerce.sec.gouv.sn/ProcedureImportAnglais.aspx",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261211-r4-sn-before_go-electronics",
      "phase": "before_go",
      "title": "Drones, satellite phones, radio and GPS",
      "text": "Senegal’s communications regulator identifies radio equipment and certain network-connected terminal equipment as subject to its approval regime for import.",
      "scope": "Senegal, equipment approval for specified radio and terminal devices",
      "type": "Sourced travel guidance",
      "authority": "Senegal Telecommunications and Postal Regulatory Authority (ARTP)",
      "url": "https://artp.sn/procedures-et-formulaires/radiocommunications/agrements",
      "checked": "2026-12-11"
    }
  ],
  "RS": [
    {
      "id": "review-20261211-r3-rs-before_go-drone_import",
      "phase": "before_go",
      "title": "Drone import, customs declaration, temporary admission and permits",
      "text": "Serbia Customs directs passengers temporarily bringing a drone into Serbia, including travelers in transit through the country, to declare it at the border and submit two copies of the accompanying document. Separate import or export permits depend on the model’s control-list classification.",
      "scope": "Serbia, temporary passenger drone import or transit through a border crossing",
      "type": "Sourced travel guidance",
      "authority": "Serbia Customs Administration",
      "url": "https://carina.rs/en/passengers/passenger-custom-clerance/useful-information-for-passengers.html",
      "checked": "2026-12-11"
    }
  ],
  "JM": [
    {
      "id": "review-20261211-r3-jm-before_go-drone_import",
      "phase": "before_go",
      "title": "Drone import, customs declaration, temporary admission and permits",
      "text": "The U.S. State Department recommends contacting the Jamaica Civil Aviation Authority in advance when bringing a drone to Jamaica to avoid customs or enforcement issues.",
      "scope": "Jamaica, consular guidance on bringing a drone",
      "type": "Government travel advisory",
      "authority": "U.S. Department of State",
      "url": "https://travel.state.gov/en/international-travel/travel-advisories/jamaica.html",
      "checked": "2026-12-11"
    }
  ],
  "BH": [
    {
      "id": "review-20261211-r3-bh-before_go-drone_import",
      "phase": "before_go",
      "title": "Drone import, customs declaration, temporary admission and permits",
      "text": "Bahrain’s Decree-Law 41 of 2026 makes unlicensed import or bringing in of a drone, including its parts or systems, an offense. Confirm licensing with Bahrain’s aviation and customs authorities before packing a drone.",
      "scope": "Bahrain, entry and import of drones, their parts and systems",
      "type": "Sourced travel guidance",
      "authority": "Bahrain Legislation and Legal Opinion Commission, Decree-Law 41 of 2026, article 147(1)(c)",
      "url": "https://www.lloc.gov.bh/Legislation/HTM/L4126",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261211-r4-bh-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "Bahrain’s government portal provides a customs clearance process for specimens and species covered by the CITES appendices at Bahrain entry points. Check the applicable import and exporting-country paperwork before carrying a protected souvenir.",
      "scope": "Bahrain, CITES import clearance",
      "type": "Sourced travel guidance",
      "authority": "Bahrain Supreme Council for Environment",
      "url": "https://www.bahrain.bh/wps/portal/en/BNP/ServicesCatalogue/GSX-UI-PServiceDetails?psID=2384",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261211-r7-bh-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "Gulf Air allows a maximum of two lithium-ion power banks of no more than 100 Wh each under its conditions of carriage. Read the provisions for stowage and use.",
      "scope": "Gulf Air-operated flights, Bahrain route relevance",
      "type": "Sourced travel guidance",
      "authority": "Gulf Air",
      "url": "https://www.gulfair.com/en/transparency/conditions-of-carriage",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261213-rl-bh-before_go-pets",
      "phase": "before_go",
      "title": "Pets and animal importation",
      "text": "Bahrain provides a personal live animal import permit application requiring supporting documents.",
      "scope": "Bahrain, personal animal imports",
      "type": "Sourced travel guidance",
      "authority": "Bahrain Ministry of Municipalities Affairs and Agriculture",
      "url": "https://services.bahrain.bh/wps/portal/en/BSP/GSX-UI-EServiceDetails?esID=2177",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-rm-bh-before_go-exit_export",
      "phase": "before_go",
      "title": "Departure paperwork and export controls",
      "text": "The Bahrain advisory lists a departure currency declaration threshold of 6,000 Bahraini dinars.",
      "scope": "Bahrain departures, cash declaration",
      "type": "Government travel advisory",
      "authority": "U.S. State Department",
      "url": "https://travel.state.gov/en/international-travel/travel-advisories/destination.bhr.html",
      "checked": "2026-12-13"
    }
  ],
  "AI": [
    {
      "id": "review-20261211-r4-ai-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "Anguilla publishes a permit application process under its endangered species law for covered specimens. Confirm documentation with the department and Customs before importing or removing regulated plants, animals or products.",
      "scope": "Anguilla, CITES-controlled items at the border",
      "type": "Sourced travel guidance",
      "authority": "Anguilla Department of Natural Resources",
      "url": "https://gov.ai/document/nationalresources/CITES%20Application%20Process-%20Anguilla.pdf",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261212-ra-ai-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "American Airlines keeps portable chargers out of checked baggage and restricts large portable power sources.",
      "scope": "American Airlines services involving Anguilla",
      "type": "Carrier policy",
      "authority": "American Airlines",
      "url": "https://www.aa.com/web/i18n/travel-info/baggage/restricted-items.html",
      "checked": "2026-12-12"
    }
  ],
  "GS": [
    {
      "id": "review-20261211-r4-gs-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "The government’s yacht guidance states that natural and human-made artefacts on South Georgia are protected. Leave shells, bones, eggs, plants and other specimens in place unless the government has issued the applicable permit.",
      "scope": "South Georgia landings and souvenir collection or removal",
      "type": "Sourced travel guidance",
      "authority": "Government of South Georgia and the South Sandwich Islands",
      "url": "https://gov.gs/wp-content/uploads/2025/08/Information-for-Yachts-FINAL.pdf",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261213-r9-gs-before_go-area_permits",
      "phase": "before_go",
      "title": "Regional and protected area authorizations",
      "text": "An entry permit has been required since August 1, 2025 for workers and visitors unless exempt.",
      "scope": "South Georgia and South Sandwich Islands entry permit regime",
      "type": "Sourced travel guidance",
      "authority": "Government of South Georgia and the South Sandwich Islands",
      "url": "https://gov.gs/entry-control-order-permit-application/",
      "checked": "2026-12-13"
    }
  ],
  "SZ": [
    {
      "id": "review-20261211-r4-sz-before_go-exit_export",
      "phase": "before_go",
      "title": "Departure paperwork and export controls",
      "text": "The Act provides for export approval and certification of covered animal products and meat for human consumption.",
      "scope": "Eswatini exports of covered meat and animal products",
      "type": "Sourced travel guidance",
      "authority": "Government of Eswatini, Veterinary Public Health Act",
      "url": "https://gov.sz/images/veterinary%20public%20health%20act_%202013.pdf#page=19",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261211-r4-sz-before_go-media",
      "phase": "before_go",
      "title": "Books, religious media and publications",
      "text": "The Act prohibits import of material designated as a proscribed publication, subject to statutory exceptions.",
      "scope": "Eswatini import of individually proscribed publications",
      "type": "Sourced travel guidance",
      "authority": "Eswatini legislation, Proscribed Publications Act via EswatiniLII",
      "url": "https://eswatinilii.org/akn/sz/act/1968/17/eng%401998-12-01",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261213-r3-sz-before_go-vaping",
      "phase": "before_go",
      "title": "Vaping devices, tobacco and alcohol",
      "text": "Eswatini Revenue Service publishes tobacco and alcohol allowances for personal imports by bona fide travelers coming from outside the customs union.",
      "scope": "Personal customs allowances on entry to Eswatini from outside the Southern African Customs Union",
      "type": "Sourced travel guidance",
      "authority": "Eswatini Revenue Service",
      "url": "https://ers.org.sz/CustomExcise/GeneralRules",
      "checked": "2026-12-13"
    }
  ],
  "KZ": [
    {
      "id": "review-20261211-r4-kz-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "Kazakhstan customs lists rare plants and animals without CITES documents among restricted passenger goods.",
      "scope": "Passenger baggage and covered wildlife in Kazakhstan",
      "type": "Sourced travel guidance",
      "authority": "Kazakhstan State Revenue Committee, Akmola Region",
      "url": "https://www.gov.kz/org/kgd-akmola/press/news/details/1243585?lang=en",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261211-r7-kz-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "FlyArystan requires power banks in hand baggage, limits passengers to two, and prohibits charging power banks on board.",
      "scope": "FlyArystan-operated flights",
      "type": "Sourced travel guidance",
      "authority": "FlyArystan",
      "url": "https://flyarystan.com/en/baggage/",
      "checked": "2026-12-11"
    }
  ],
  "GH": [
    {
      "id": "review-20261211-r4-gh-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "Ghana’s Forestry Commission provides CITES export permits and re-export certificates for covered specimens. Check the permit requirement for wildlife-derived souvenirs before purchasing or taking them out of Ghana.",
      "scope": "Ghana, protected wildlife and CITES documents",
      "type": "Sourced travel guidance",
      "authority": "Ghana Forestry Commission, CITES Management Authority",
      "url": "https://cites.gov.gh/services",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261212-ra-gh-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "Emirates allows one marked power bank under 100 Wh in the cabin, accessible in the seat pocket or under the seat. Onboard use and charging are prohibited.",
      "scope": "Emirates-operated sectors serving Ghana",
      "type": "Sourced travel guidance",
      "authority": "Emirates",
      "url": "https://www.emirates.com/media-centre/emirates-safety-rules-for-customer-usage-of-power-banks-onboard---now-in-full-effect/",
      "checked": "2026-12-12"
    }
  ],
  "GQ": [
    {
      "id": "review-20261211-r5-gq-before_go-driving_docs",
      "phase": "before_go",
      "title": "Driving permits and vehicle documentation",
      "text": "Rental drivers should carry the vehicle registration, passport and International Driving Permit according to Canadian travel advice.",
      "scope": "Rental driving in Equatorial Guinea",
      "type": "Government travel advisory",
      "authority": "Global Affairs Canada",
      "url": "https://travel.gc.ca/destinations/equatorial-guinea",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261213-r1-gq-before_go-area_permits",
      "phase": "before_go",
      "title": "Regional and protected area authorizations",
      "text": "Canadian consular guidance identifies a security permit requirement for visits to these three areas.",
      "scope": "Visitors planning travel to Moka, Pico Basilé or San Antonio de Ureca on Bioko Island",
      "type": "Government travel advisory",
      "authority": "Global Affairs Canada",
      "url": "https://travel.gc.ca/destinations/equatorial-guinea",
      "checked": "2026-12-13"
    }
  ],
  "PY": [
    {
      "id": "review-20261211-r5-py-before_go-driving_docs",
      "phase": "before_go",
      "title": "Driving permits and vehicle documentation",
      "text": "British travel advice says visitors may use a UK photocard driving licence and should carry the passport showing the entry stamp. UK paper licence holders may need an IDP.",
      "scope": "Paraguay driving on UK-issued licences",
      "type": "Government travel advisory",
      "authority": "UK FCDO",
      "url": "https://www.gov.uk/foreign-travel-advice/paraguay/safety-and-security",
      "checked": "2026-12-11"
    }
  ],
  "LY": [
    {
      "id": "review-20261211-r5-ly-before_go-driving_docs",
      "phase": "before_go",
      "title": "Driving permits and vehicle documentation",
      "text": "The US State Department says US citizens need a valid US driver's licence and valid IDP to drive in Libya.",
      "scope": "Libya driving on US-issued licences",
      "type": "Government travel advisory",
      "authority": "US Department of State",
      "url": "https://travel.state.gov/en/international-travel/travel-advisories/destination.lby.html",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261213-r7-ly-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "Libya’s decision restricts hunting, possession, trade and certain cross-border movements for covered wild animals and birds.",
      "scope": "Trade in covered wild animals and birds in Libya",
      "type": "Sourced travel guidance",
      "authority": "Libyan Ministry of Environment decision, via FAOLEX",
      "url": "https://www.fao.org/faolex/ar/documents/LEX-FAOC242843/minister-of-environment-decision-no-1046-of-2024-establishin-lby-2024",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-rb-ly-before_go-vaping",
      "phase": "before_go",
      "title": "Vaping devices, tobacco and alcohol",
      "text": "Canada places alcohol on the list of goods subject to a strict Libyan import or export prohibition.",
      "scope": "Libya in-country alcohol law and border scope gap",
      "type": "Government travel advisory",
      "authority": "Global Affairs Canada",
      "url": "https://travel.gc.ca/destinations/libya",
      "checked": "2026-12-13"
    }
  ],
  "TC": [
    {
      "id": "review-20261211-r5-tc-before_go-driving_docs",
      "phase": "before_go",
      "title": "Driving permits and vehicle documentation",
      "text": "Section 7 allows eligible non-residents holding a US or Commonwealth licence or IDP to apply for a three-month visitor driving permit covering the corresponding private vehicle class.",
      "scope": "Turks and Caicos visitor driving permit procedure",
      "type": "Sourced travel guidance",
      "authority": "Turks and Caicos DMV",
      "url": "https://gov.tc/dmv/images/docs/ordinances/13.02-motor-vehicles-driving-licences-ordinance-v2.pdf#page=9",
      "checked": "2026-12-11"
    }
  ],
  "KH": [
    {
      "id": "review-20261211-r5-kh-before_go-driving_docs",
      "phase": "before_go",
      "title": "Driving permits and vehicle documentation",
      "text": "Australian travel advice says an Australian licence plus an IDP, or a Cambodian licence, is required to drive a car or a motorcycle larger than 125 cc.",
      "scope": "Cambodia driving on Australian-issued licences and specified vehicles",
      "type": "Government travel advisory",
      "authority": "Australian DFAT",
      "url": "https://www.smartraveller.gov.au/destinations/asia/cambodia",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261212-ra-kh-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "Air Cambodia places removable batteries and power banks in carry-on baggage only. Its table lists separate conditions above 100 Wh and prohibits power banks over 160 Wh.",
      "scope": "Air Cambodia only",
      "type": "Sourced travel guidance",
      "authority": "Air Cambodia",
      "url": "https://www.aircambodia.com/en/baggage",
      "checked": "2026-12-12"
    },
    {
      "id": "review-20261213-r1-kh-before_go-area_permits",
      "phase": "before_go",
      "title": "Regional and protected area authorizations",
      "text": "The official site offers a dated Angkor Pass for entry, available through its digital ticketing service or official ticket office.",
      "scope": "Admission to Angkor visitor sites covered by the Angkor Pass in Cambodia",
      "type": "Sourced travel guidance",
      "authority": "Angkor Enterprise",
      "url": "https://www.angkorenterprise.gov.kh/en/group-help-center/6837c62019ea3a8905440140/help-center?id=682d4cc694e04eb3eb8fc946",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-r7-kh-before_go-drone_import",
      "phase": "before_go",
      "title": "Drone import, customs declaration, temporary admission and permits",
      "text": "Cambodia’s restricted-goods schedule says toy drones classified under subheading 9503.00.99 require authorization from the Ministries of National Defense and Post and Telecommunications.",
      "scope": "Cambodia import of toy drones in the named tariff classification",
      "type": "Sourced travel guidance",
      "authority": "Cambodia General Department of Customs and Excise, restricted-goods schedule",
      "url": "https://tools.customs.gov.kh/documents/reader/16357/17170663763358226/THE%20ENFORCEMENT%20OF%20THE%20LIST%20OF%20PROHIBETED%20AND%20RESTRICTED%20GOODS#page=108",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-rb-kh-before_go-pets",
      "phase": "before_go",
      "title": "Pets and animal importation",
      "text": "The manual specifies a summary e-customs declaration and supporting pet health certificate, pet passport and vaccination record.",
      "scope": "Domestic pets such as dogs and cats entering Cambodia, excluding CITES-listed animals",
      "type": "Sourced travel guidance",
      "authority": "Cambodia General Department of Customs and Excise",
      "url": "https://tools.customs.gov.kh/documents/reader/17709/17373560374410226/Manual%20on%20Customs%20Procedures%20in%20Cambodia%20%28English%29#page=71",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-rb-kh-before_go-vaping",
      "phase": "before_go",
      "title": "Vaping devices, tobacco and alcohol",
      "text": "Cambodia’s current WTO notification reports import and export prohibitions under Sub-Decree 370. The listed goods include electronic cigarettes, similar personal vaporizing devices and e-cigarette liquid or gel.",
      "scope": "Personal vaping devices and liquids arriving in Cambodian baggage",
      "type": "Sourced travel guidance",
      "authority": "Government of Cambodia, official WTO quantitative restrictions notification",
      "url": "https://qr.wto.org/en/qrs/10830/11324",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-rh-kh-before_go-exit_export",
      "phase": "before_go",
      "title": "Departure paperwork and export controls",
      "text": "Cambodia Airports states that taking foreign currency above USD 10,000 out of Cambodia requires the specified National Bank and Customs permission.",
      "scope": "Cambodia airport departure with foreign currency",
      "type": "Sourced travel guidance",
      "authority": "Cambodia Airports",
      "url": "https://corp.cambodia-airports.aero/km/node/79",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-rm-kh-before_go-electronics",
      "phase": "before_go",
      "title": "Drones, satellite phones, radio and GPS",
      "text": "Air Cambodia publishes battery and packing requirements for portable electronics, including laptops, phones and cameras. Its rules distinguish installed batteries from spare batteries and power banks.",
      "scope": "Flights operated by Air Cambodia, portable electronics",
      "type": "Sourced travel guidance",
      "authority": "Air Cambodia",
      "url": "https://www.aircambodia.com/en/page/restricted-baggage",
      "checked": "2026-12-13"
    }
  ],
  "CY": [
    {
      "id": "review-20261211-r5-cy-before_go-area_permits",
      "phase": "before_go",
      "title": "Regional and protected area authorizations",
      "text": "The Green Line regulation limits crossings to authorized points and sets identity and eligibility conditions for third-country nationals.",
      "scope": "Green Line crossings under Council Regulation 866/2004",
      "type": "Sourced travel guidance",
      "authority": "Council of the European Union",
      "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32004R0866",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261213-rh-cy-before_go-electronics",
      "phase": "before_go",
      "title": "Drones, satellite phones, radio and GPS",
      "text": "Cyprus Customs lists devices such as portable computers, tablets and mobile phones as personal effects that may qualify for temporary admission when applicable conditions are met.",
      "scope": "Republic of Cyprus, qualifying temporary admission under EU customs rules",
      "type": "Sourced travel guidance",
      "authority": "Cyprus Customs and Excise",
      "url": "https://www.mof.gov.cy/mof/customs/customs.nsf/0/b5a660c537a0874ac22587e600324841/%24FILE/4.TA-personal%20effects-article219DA-%CE%95%CE%9D.pdf#page=3",
      "checked": "2026-12-13"
    }
  ],
  "KG": [
    {
      "id": "review-20261211-r5-kg-before_go-area_permits",
      "phase": "before_go",
      "title": "Regional and protected area authorizations",
      "text": "Kyrgyzstan publishes a pass for entry, temporary stay or movement in designated border strips.",
      "scope": "Designated Kyrgyz border strips",
      "type": "Sourced travel guidance",
      "authority": "Kyrgyz Republic licensing portal",
      "url": "https://elicense.gov.kg/license/id/332",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261213-rl-kg-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "The ministry operates a CITES permitting portal for regulated movement of listed specimens.",
      "scope": "CITES-regulated specimens moved across Kyrgyzstan's border",
      "type": "Sourced travel guidance",
      "authority": "Kyrgyz Ministry of Natural Resources",
      "url": "https://cites.mnr.gov.kg/",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-rm-kg-before_go-exit_export",
      "phase": "before_go",
      "title": "Departure paperwork and export controls",
      "text": "The official CITES system provides export permitting for covered specimens.",
      "scope": "Departure carrying regulated wildlife specimens",
      "type": "Sourced travel guidance",
      "authority": "Kyrgyz Ministry of Natural Resources",
      "url": "https://cites.mnr.gov.kg/",
      "checked": "2026-12-13"
    }
  ],
  "ER": [
    {
      "id": "review-20261211-r7-er-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "Ethiopian Airlines places power banks in carry-on baggage only and publishes capacity, quantity and other conditions. Verify the current limit and approval requirements against any connecting carrier.",
      "scope": "Ethiopian Airlines-operated flights serving Eritrea",
      "type": "Sourced travel guidance",
      "authority": "Ethiopian Airlines Eritrea site",
      "url": "https://www.ethiopianairlines.com/er/information/baggage-information/restricted-items/restricted-items",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261212-rd-er-before_go-plastics",
      "phase": "before_go",
      "title": "Plastic bags, disposable products and packaging",
      "text": "The published rule prohibits importing covered high-density or low-density polyethylene bags with thickness of two millimetres or less.",
      "scope": "Specified polyethylene bags imported into Eritrea",
      "type": "Sourced travel guidance",
      "authority": "Eritrean legal notice 63 of 2002 as archived by FAO, UNEP and IUCN ECOLEX",
      "url": "https://www.ecolex.org/details/legislation/regulations-to-prohibit-the-production-sale-or-distribution-of-plastic-bags-in-eritrea-ln-no-63-of-2002-lex-faoc042429/",
      "checked": "2026-12-12"
    }
  ],
  "MM": [
    {
      "id": "review-20261211-r7-mm-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "Myanmar National Airlines tells international passengers to carry no more than two power banks in cabin baggage and says permitted units must be rated under 100 Wh. It prohibits charging or using them in flight.",
      "scope": "Myanmar National Airlines international flights only",
      "type": "Sourced travel guidance",
      "authority": "Myanmar National Airlines booking and travel information",
      "url": "https://flymna.zapways.com/travel-info",
      "checked": "2026-12-11"
    }
  ],
  "SO": [
    {
      "id": "review-20261211-r7-so-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "Daallo tells passengers to carry power banks and spare lithium batteries in cabin baggage and protect terminals individually.",
      "scope": "Daallo-operated air segments, including Somalia service",
      "type": "Sourced travel guidance",
      "authority": "Daallo Airlines",
      "url": "https://www.daallo.com/plan/",
      "checked": "2026-12-11"
    }
  ],
  "AW": [
    {
      "id": "review-20261211-r7-aw-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "The airport treats power banks as spare batteries, requires carry-on carriage and individual short-circuit protection, and lists 100 Wh for lithium-ion spares.",
      "scope": "Queen Beatrix International Airport passenger security, Aruba",
      "type": "Sourced travel guidance",
      "authority": "Aruba Airport Authority",
      "url": "https://www.airportaruba.com/index.php/frequently-asked-questions",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261213-r9-aw-before_go-area_permits",
      "phase": "before_go",
      "title": "Regional and protected area authorizations",
      "text": "A valid conservation pass is required to enter Arikok National Park.",
      "scope": "Arikok National Park, Aruba",
      "type": "Sourced travel guidance",
      "authority": "Aruba Conservation Foundation",
      "url": "https://www.acf.aw/experiences",
      "checked": "2026-12-13"
    }
  ],
  "FM": [
    {
      "id": "review-20261211-r7-fm-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "FAA rules require power banks and other spare lithium batteries in carry-on with terminals protected. United publishes service via Guam to Pohnpei, Chuuk and Yap.",
      "scope": "U.S.-regulated air carriage, relevant to United’s Guam-Micronesia operation",
      "type": "Sourced travel guidance",
      "authority": "U.S. Federal Aviation Administration",
      "url": "https://www.faa.gov/hazmat/packsafe/airline-passengers-and-batteries",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261213-r9-fm-before_go-area_permits",
      "phase": "before_go",
      "title": "Regional and protected area authorizations",
      "text": "FSM's World Heritage nomination records that visitors to Nan Madol are asked to seek permission from the Nahnmwarki first.",
      "scope": "Nan Madol customary access, Pohnpei",
      "type": "Sourced travel guidance",
      "authority": "FSM nomination dossier via UNESCO",
      "url": "https://whc.unesco.org/uploads/nominations/1503.pdf#page=11",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-rb-fm-before_go-pets",
      "phase": "before_go",
      "title": "Pets and animal importation",
      "text": "The FSM Quarantine Service publishes a live animal import permit application.",
      "scope": "Federated States of Micronesia live animal imports",
      "type": "Sourced travel guidance",
      "authority": "FSM Quarantine Service via FSM Embassy",
      "url": "https://fsmembassy.fm/wp-content/uploads/2021/04/LiveAnimal_PermitApp_Rev.pdf#page=1",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-rl-fm-before_go-vaping",
      "phase": "before_go",
      "title": "Vaping devices, tobacco and alcohol",
      "text": "Public Law 23-72 prohibits any person from bringing nicotine delivery systems, including vapes, e-cigarettes and device components, into the country. It also prohibits sending them outside the country.",
      "scope": "Federated States of Micronesia, travelers and other persons",
      "type": "Sourced travel guidance",
      "authority": "Congress of the Federated States of Micronesia",
      "url": "https://www.cfsm.gov.fm/wp-content/uploads/2024/06/PUBLIC-LAW-NO.-23-72.pdf#page=4",
      "checked": "2026-12-13"
    }
  ],
  "CM": [
    {
      "id": "review-20261211-r7-cm-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "Air France prohibits power banks in checked baggage. Keep them accessible in the cabin, protect them from short circuit and check the carrier’s quantity, capacity and approval rules before flying.",
      "scope": "Air France-operated flights serving Cameroon",
      "type": "Sourced travel guidance",
      "authority": "Air France",
      "url": "https://wwws.airfrance.cm/information/bagages/produits-interdits-et-reglementes",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261213-rb-cm-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "Cameroon’s wildlife law requires covered exports to have a certificate of origin, export permit and CITES certificate as applicable.",
      "scope": "Cameroon export of wild animals, remains and trophies",
      "type": "Sourced travel guidance",
      "authority": "Presidency of the Republic of Cameroon, Law 2024/008",
      "url": "https://www.prc.cm/files/da/a6/b3/6cd7f707ce070b5ba5e2a14dcaa69444.pdf#page=36",
      "checked": "2026-12-13"
    }
  ],
  "GN": [
    {
      "id": "review-20261211-r7-gn-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "Air France says external batteries are cabin-only, must be protected from short circuit and are subject to capacity and approval rules. Confirm before traveling with a power bank.",
      "scope": "Air France-operated flights serving Guinea",
      "type": "Sourced travel guidance",
      "authority": "Air France",
      "url": "https://wwws.airfrance.fr/en/information/bagages/popin_produits-interdits-et-reglementes/produits-interdits-et-reglementes-3",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261213-r7-gn-before_go-pets",
      "phase": "before_go",
      "title": "Pets and animal importation",
      "text": "The ministry’s veterinary services guide specifies vaccination booklets for animals entering or leaving and describes an application through the national veterinary authority.",
      "scope": "Republic of Guinea animal border paperwork",
      "type": "Sourced travel guidance",
      "authority": "Guinea Ministry of Agriculture and Livestock",
      "url": "https://magel.gov.gn/wp-content/uploads/2023/02/Identification-des-services-offert-par-le-MAGEL-aux-citoyens.pdf#page=6",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-r7-gn-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "CITES maintains a recommendation to suspend commercial trade with Guinea in specimens of all listed species. Travelers should check the item’s listing, noncommercial treatment and authorizations before buying or carrying it across borders.",
      "scope": "Republic of Guinea, CITES commercial trade recommendation",
      "type": "Sourced travel guidance",
      "authority": "CITES Secretariat, notification 2023/128",
      "url": "https://cites.org/sites/default/files/notifications/E-Notif-2023-128.pdf#page=1",
      "checked": "2026-12-13"
    }
  ],
  "MD": [
    {
      "id": "review-20261211-r7-md-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "FLYONE’s published rules allow up to two power banks of up to 100 Wh each in cabin baggage. They must not be used to charge devices during the flight.",
      "scope": "FLYONE-operated flights serving Moldova",
      "type": "Sourced travel guidance",
      "authority": "FLYONE",
      "url": "https://flyone.eu/ro/Before-flights/Security-articles-prohibited",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261212-re-md-before_go-drone_import",
      "phase": "before_go",
      "title": "Drone import, customs declaration, temporary admission and permits",
      "text": "Moldova Customs reports enforcing declaration requirements for specific drones in accompanied baggage at the airport, including in the case of a foreign traveler.",
      "scope": "Moldova airport baggage cases involving drones subject to declaration",
      "type": "Sourced travel guidance",
      "authority": "Customs Service of Moldova",
      "url": "https://customs.gov.md/en/articles/3910-ro",
      "checked": "2026-12-12"
    },
    {
      "id": "review-20261213-r1-md-before_go-area_permits",
      "phase": "before_go",
      "title": "Regional and protected area authorizations",
      "text": "Border Police says nonresidents need an access permit for the covered border area. The permit identifies the authorized sector, dates and activities.",
      "scope": "Nonresidents of designated Moldovan border areas",
      "type": "Sourced travel guidance",
      "authority": "Moldovan Border Police",
      "url": "https://www.border.gov.md/en/en/border-zone-access",
      "checked": "2026-12-13"
    }
  ],
  "PW": [
    {
      "id": "review-20261211-r7-pw-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "Nauru Airlines prohibits recalled power banks and some listed models. It prohibits use or charging on board and requires accepted devices to remain accessible on the passenger or under the seat or in the seat pocket.",
      "scope": "Nauru Airlines-operated flights serving Palau",
      "type": "Sourced travel guidance",
      "authority": "Nauru Airlines",
      "url": "https://www.nauruair.com/travel-info/dangerous-goods",
      "checked": "2026-12-11"
    }
  ],
  "IQ": [
    {
      "id": "review-20261211-r7-iq-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "Qatar Airways published a route-specific notice prohibiting power banks in cabin baggage for departures from Baghdad or Basra. Confirm whether the published airport restriction remains in force before departure and do not move a power bank into checked baggage.",
      "scope": "Qatar Airways departures from Baghdad or Basra, published 2023 notice",
      "type": "Sourced travel guidance",
      "authority": "Qatar Airways",
      "url": "https://www.qatarairways.com/tradeportal/en-us/news-updates/2023/Restrictions-on-the-carriage-of-power-banks.html",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261213-r5-iq-before_go-area_permits",
      "phase": "before_go",
      "title": "Regional and protected area authorizations",
      "text": "The Kurdistan Region portal publishes entry document and visa requirements for its territory.",
      "scope": "Kurdistan Region of Iraq only",
      "type": "Sourced travel guidance",
      "authority": "Kurdistan Regional Government",
      "url": "https://visit.gov.krd/travel-to-kri",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-r7-iq-before_go-drone_import",
      "phase": "before_go",
      "title": "Drone import, customs declaration, temporary admission and permits",
      "text": "The US State Department says travelers may not enter Iraq with drones through an airport.",
      "scope": "Iraq airport passenger entry with drones",
      "type": "Government travel advisory",
      "authority": "US Department of State",
      "url": "https://travel.state.gov/en/international-travel/travel-advisories/iraq.html",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-r7-iq-before_go-pets",
      "phase": "before_go",
      "title": "Pets and animal importation",
      "text": "USDA APHIS posts pet travel instructions from the US to Iraq, including a health certificate and no USDA endorsement requirement under the published procedure.",
      "scope": "Covered pet movements from the United States to Iraq",
      "type": "Sourced travel guidance",
      "authority": "USDA Animal and Plant Health Inspection Service",
      "url": "https://www.aphis.usda.gov/pet-travel/us-to-another-country-export/pet-travel-us-iraq",
      "checked": "2026-12-13"
    }
  ],
  "BB": [
    {
      "id": "review-20261211-r7-bb-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "British Airways limits passengers to two power banks of up to 100 Wh each, with capacity markings, in cabin baggage and accessible by the seat.",
      "scope": "British Airways-operated Barbados route sectors",
      "type": "Sourced travel guidance",
      "authority": "British Airways",
      "url": "https://www.britishairways.com/content/information/baggage-essentials/liquids-and-restrictions",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261213-r3-bb-before_go-drone_import",
      "phase": "before_go",
      "title": "Drone import, customs declaration, temporary admission and permits",
      "text": "Barbados’s Telecommunications Unit publishes a temporary exemption process for visiting drone owners and instructs applicants to declare their drone to a customs officer at entry.",
      "scope": "Temporary visitor drones entering Barbados",
      "type": "Sourced travel guidance",
      "authority": "Barbados Telecommunications Unit",
      "url": "https://www.telecoms.gov.bb/indexe9ba.html?catid=8%3Apages&id=95%3Adrones-how-to-apply-for-a-temporary-exemption&option=com_content&view=article",
      "checked": "2026-12-13"
    }
  ],
  "CV": [
    {
      "id": "review-20261211-r7-cv-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "Cabo Verde Airlines identifies power banks as loose lithium batteries, permits the listed up-to-100 Wh spares in the cabin only and prohibits onboard use or charging.",
      "scope": "Cabo Verde Airlines-operated sectors",
      "type": "Sourced travel guidance",
      "authority": "Cabo Verde Airlines",
      "url": "https://www.caboverdeairlines.com/en/?catid=56&id=378:items-prohibited&view=article",
      "checked": "2026-12-11"
    }
  ],
  "ME": [
    {
      "id": "review-20261211-r7-me-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "Air Montenegro permits up to two power banks of up to 100 Wh each in cabin baggage or on the person, with short-circuit protection, and prohibits checking or using them inflight.",
      "scope": "Air Montenegro-operated sectors",
      "type": "Sourced travel guidance",
      "authority": "Air Montenegro",
      "url": "https://cdn.airmontenegro.com/public/dangerous_goods_and_restricted_items.pdf#page=1",
      "checked": "2026-12-11"
    }
  ],
  "BO": [
    {
      "id": "review-20261211-r7-bo-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "LATAM allows up to two power banks of up to 100 Wh each in carry-on only, kept accessible under the seat, with no onboard use.",
      "scope": "LATAM-operated flight sectors serving Bolivia",
      "type": "Sourced travel guidance",
      "authority": "LATAM Airlines",
      "url": "https://www.latamairlines.com/us/en/help-center/faq/baggage/restricted-articles/restricted-cabin",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261213-r4-bo-before_go-media",
      "phase": "before_go",
      "title": "Books, religious media and publications",
      "text": "Bolivia’s passenger baggage guide lists books, magazines and printed matter among items that may be brought in accompanied baggage, including business travelers’ promotional documents.",
      "scope": "Bolivia accompanied baggage, ordinary printed matter",
      "type": "Sourced travel guidance",
      "authority": "Bolivia National Customs",
      "url": "https://www.aduana.gob.bo/sites/default/files/orientacionAduanera/RegimenViajeros.pdf#page=2",
      "checked": "2026-12-13"
    }
  ],
  "SD": [
    {
      "id": "review-20261211-r7-sd-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "ICAO’s 2026 international air instructions cap power banks at two per passenger, cabin baggage only and protected against short circuits. Recharging the power bank in flight is prohibited.",
      "scope": "International flight legs on a Sudan itinerary",
      "type": "Sourced travel guidance",
      "authority": "International Civil Aviation Organization (ICAO)",
      "url": "https://www.icao.int/sites/default/files/publications/DocSeries/9284_2025_2026_add_01_en.pdf#page=4",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261213-r3-sd-before_go-vaping",
      "phase": "before_go",
      "title": "Vaping devices, tobacco and alcohol",
      "text": "Canada advises that importing alcohol into Sudan is prohibited.",
      "scope": "Alcohol in passenger baggage to Sudan",
      "type": "Government travel advisory",
      "authority": "Global Affairs Canada",
      "url": "https://travel.gc.ca/destinations/sudan",
      "checked": "2026-12-13"
    }
  ],
  "DJ": [
    {
      "id": "review-20261211-r7-dj-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "Air France’s Djibouti baggage guidance prohibits checking power banks. ICAO’s 2026 international cap is two per passenger, in cabin baggage.",
      "scope": "Air France operated legs on a Djibouti itinerary and ICAO international framework",
      "type": "Sourced travel guidance",
      "authority": "Air France",
      "url": "https://wwws.airfrance.dj/information/bagages/produits-interdits-et-reglementes",
      "checked": "2026-12-11"
    },
    {
      "id": "review-20261213-r7-dj-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "Article 8 prohibits the capture, trade and export of coral and the collection of shells, with the decree addressing scientific activity separately.",
      "scope": "Protected wildlife products and souvenirs in Djibouti",
      "type": "Sourced travel guidance",
      "authority": "Djibouti Official Gazette",
      "url": "https://www.journalofficiel.dj/texte-juridique/decret-n2004-0065-pr-mhueat-portant-protection-de-la-biodiversite/",
      "checked": "2026-12-13"
    }
  ],
  "HN": [
    {
      "id": "review-20261211-r7-hn-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "ICAO’s 2026 international air instructions cap power banks at two per passenger, cabin baggage only and protected against short circuits. Recharging the power bank in flight is prohibited.",
      "scope": "International flight legs on a Honduras itinerary",
      "type": "Sourced travel guidance",
      "authority": "International Civil Aviation Organization (ICAO)",
      "url": "https://www.icao.int/sites/default/files/publications/DocSeries/9284_2025_2026_add_01_en.pdf#page=4",
      "checked": "2026-12-11"
    }
  ],
  "SX": [
    {
      "id": "review-20261211-r7-sx-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "WINAIR lists power banks as permitted in hand baggage and forbidden in checked baggage. ICAO’s 2026 international cap is two per passenger.",
      "scope": "WINAIR-operated Sint Maarten itinerary and international ICAO baseline",
      "type": "Sourced travel guidance",
      "authority": "WINAIR",
      "url": "https://www.winair.sx/dash/files/Pages__auto/info-21/50o__baggage-restrictions_2025-10-16at16h01m10s___YmFnZ2FnZS1yZXN0cmljdGlvbnM%3Db_64.pdf#page=1",
      "checked": "2026-12-11"
    }
  ],
  "VU": [
    {
      "id": "review-20261211-r7-vu-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "ICAO’s 2026 international air instructions cap power banks at two per passenger, cabin baggage only and protected against short circuits. Recharging the power bank in flight is prohibited.",
      "scope": "International flight legs on a Vanuatu itinerary",
      "type": "Sourced travel guidance",
      "authority": "International Civil Aviation Organization (ICAO)",
      "url": "https://www.icao.int/sites/default/files/publications/DocSeries/9284_2025_2026_add_01_en.pdf#page=4",
      "checked": "2026-12-11"
    }
  ],
  "AL": [
    {
      "id": "review-20261211-r7-al-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "Ryanair allows up to two power banks of no more than 100 Wh each. Keep them on your person or in your underseat cabin bag, with terminals protected. Ryanair prohibits recharging power banks on board.",
      "scope": "Ryanair-operated flights, including flights serving Tirana. Other carriers may have different limits.",
      "type": "Carrier policy",
      "authority": "Ryanair",
      "url": "https://help.ryanair.com/hc/en-gb/articles/12890774807569-What-items-are-permitted-on-board",
      "checked": "2026-12-11"
    }
  ],
  "ML": [
    {
      "id": "review-20261212-ra-ml-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "Royal Air Maroc lists a maximum of two power banks per passenger in the cabin. Its route site lists flights from Bamako.",
      "scope": "Royal Air Maroc-operated flights serving Mali",
      "type": "Sourced travel guidance",
      "authority": "Royal Air Maroc",
      "url": "https://www.royalairmaroc.com/cm-en/baggage-information",
      "checked": "2026-12-12"
    }
  ],
  "NI": [
    {
      "id": "review-20261212-ra-ni-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "Avianca allows a maximum of two power banks, carried with the passenger in the cabin. The airline lists flights serving Managua.",
      "scope": "Avianca-operated flights serving Nicaragua",
      "type": "Sourced travel guidance",
      "authority": "Avianca",
      "url": "https://ayuda.avianca.com/hc/en-us/articles/13522878045467-What-items-should-I-carry-in-my-carry-on-baggage",
      "checked": "2026-12-12"
    }
  ],
  "AM": [
    {
      "id": "review-20261212-ra-am-before_go-vaping",
      "phase": "before_go",
      "title": "Vaping devices, tobacco and alcohol",
      "text": "Armenian Customs’ guide lists adult traveler concessions including 200 cigarettes or 200 heated tobacco sticks as alternatives, with separate limits for cigars and tobacco.",
      "scope": "Armenia customs baggage concessions, travelers age 18 or older",
      "type": "Sourced travel guidance",
      "authority": "Armenia State Revenue Committee",
      "url": "https://src.am/storage/menu_contents_266/tv_without_payment_taxes_670fb8cf8e06c.pdf#page=3",
      "checked": "2026-12-12"
    },
    {
      "id": "review-20261212-rb-am-before_go-electronics",
      "phase": "before_go",
      "title": "Drones, satellite phones, radio and GPS",
      "text": "Armenian Customs distinguishes listed or registered civil radio-electronic and high-frequency devices from equipment that may need specific authorization. Check the exact model, frequency, and any temporary import paperwork before carrying specialized gear.",
      "scope": "Armenia entry with specialist personal-use radio equipment",
      "type": "Sourced travel guidance",
      "authority": "Armenia State Revenue Committee",
      "url": "https://src.am/storage/menu_contents_266/tv_non_personal_goods_670fb8cf91c62.pdf#page=13",
      "checked": "2026-12-12"
    }
  ],
  "CW": [
    {
      "id": "review-20261212-ra-cw-before_go-vaping",
      "phase": "before_go",
      "title": "Vaping devices, tobacco and alcohol",
      "text": "Curaçao Customs distinguishes tax-free tobacco allowances for residents and nonresidents. Its guide lists up to 200 cigarettes or 125 g of smoking tobacco for nonresidents as alternatives.",
      "scope": "Curaçao arrivals, nonresident tobacco allowance",
      "type": "Sourced travel guidance",
      "authority": "Douane Curaçao",
      "url": "https://douane.cw/wp-content/uploads/2019/05/Aiport_folder_DUTCH_2.pdf#page=1",
      "checked": "2026-12-12"
    }
  ],
  "BD": [
    {
      "id": "review-20261212-ra-bd-before_go-vaping",
      "phase": "before_go",
      "title": "Vaping devices, tobacco and alcohol",
      "text": "Bangladesh’s import-policy amendment lists e-cigarettes and electronic nicotine delivery systems as prohibited imports. Confirm personal baggage and transit applicability before packing.",
      "scope": "Bangladesh, published import prohibition",
      "type": "Sourced travel guidance",
      "authority": "Bangladesh Ministry of Commerce, SRO 426 of 2024",
      "url": "https://www.dpp.gov.bd/upload_file/gazettes/56596_41334.pdf",
      "checked": "2026-12-12"
    }
  ],
  "VC": [
    {
      "id": "review-20261212-ra-vc-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "American Airlines allows up to two portable chargers per passenger, each up to 100 Wh, with cabin stowage and use restrictions.",
      "scope": "American Airlines-operated sectors serving Saint Vincent",
      "type": "Sourced travel guidance",
      "authority": "American Airlines",
      "url": "https://www.aa.com/web/i18n/travel-info/baggage/restricted-items.html",
      "checked": "2026-12-12"
    },
    {
      "id": "review-20261213-r1-vc-before_go-area_permits",
      "phase": "before_go",
      "title": "Regional and protected area authorizations",
      "text": "The government says visitors can pay Tobago Cays Marine Park user and mooring fees online before arrival.",
      "scope": "Tobago Cays Marine Park visitor and mooring fees",
      "type": "Sourced travel guidance",
      "authority": "Government of Saint Vincent and the Grenadines",
      "url": "https://www.gov.vc/index.php/media-center/2814-tobago-cays-marine-park-launches-electronic-payment-system",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-rb-vc-before_go-vaping",
      "phase": "before_go",
      "title": "Vaping devices, tobacco and alcohol",
      "text": "The customs department lists passenger allowances for specified tobacco and alcohol on arrival.",
      "scope": "Incoming travelers’ tobacco and alcohol allowances",
      "type": "Sourced travel guidance",
      "authority": "Saint Vincent and the Grenadines Customs and Excise Department",
      "url": "https://customs.gov.vc/bag-allowances.php",
      "checked": "2026-12-13"
    }
  ],
  "IR": [
    {
      "id": "review-20261212-ra-ir-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "Turkish Airlines permits up to two power banks per passenger in the cabin, up to 100 Wh each for lithium-ion units or up to 2 g lithium metal.",
      "scope": "Turkish Airlines-operated sectors serving Iran when operating",
      "type": "Sourced travel guidance",
      "authority": "Turkish Airlines",
      "url": "https://www.turkishairlines.com/en-us/any-questions/restrictions/",
      "checked": "2026-12-12"
    },
    {
      "id": "review-20261212-re-ir-before_go-drone_import",
      "phase": "before_go",
      "title": "Drone import, customs declaration, temporary admission and permits",
      "text": "France's foreign ministry strongly advises travelers against taking a drone to Iran and against capturing images with one there.",
      "scope": "Iran drone carriage risk in French consular advice",
      "type": "Government travel advisory",
      "authority": "France Ministry for Europe and Foreign Affairs",
      "url": "https://www.diplomatie.gouv.fr/fr/information-par-pays/iran/conseils-aux-voyageurs-informations-utiles",
      "checked": "2026-12-12"
    }
  ],
  "WS": [
    {
      "id": "review-20261212-ra-ws-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "Fiji's aviation bulletin requires power banks in carry-on and limits them to two per person. Apply this only to sectors governed by Fiji rules, such as a departure from Fiji to Samoa.",
      "scope": "Fiji-regulated flight sectors on Samoa itineraries",
      "type": "Sourced travel guidance",
      "authority": "Civil Aviation Authority of Fiji",
      "url": "https://www.caaf.org.fj/wp-content/uploads/2026/07/Aviation-Safety-Bulletin-Qtr-2-2026.pdf#page=17",
      "checked": "2026-12-12"
    }
  ],
  "AD": [
    {
      "id": "review-20261212-ra-ad-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "Iberia limits portable chargers to two per passenger, each up to 100 Wh. Check the operating airline for a flight into Spain or France used to reach Andorra.",
      "scope": "Iberia sectors on an itinerary to Andorra",
      "type": "Sourced travel guidance",
      "authority": "Iberia",
      "url": "https://www.iberia.com/es/luggage/hand-luggage/?language=en",
      "checked": "2026-12-12"
    }
  ],
  "GI": [
    {
      "id": "review-20261212-ra-gi-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "British Airways permits up to two power banks up to 100 Wh each within its spare battery allowance. Carry them in cabin baggage and protect against short circuits.",
      "scope": "British Airways-operated flights serving Gibraltar",
      "type": "Carrier policy",
      "authority": "British Airways",
      "url": "https://www.britishairways.com/content/information/baggage-essentials/liquids-and-restrictions",
      "checked": "2026-12-12"
    }
  ],
  "DM": [
    {
      "id": "review-20261212-ra-dm-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "American Airlines lists a maximum of two power banks rated up to 100 Wh each in carry-on baggage.",
      "scope": "American Airlines-operated flights serving Dominica",
      "type": "Carrier policy",
      "authority": "American Airlines",
      "url": "https://www.aa.com/web/i18n/travel-info/baggage/restricted-items.html?locale=en_US",
      "checked": "2026-12-12"
    }
  ],
  "TO": [
    {
      "id": "review-20261212-ra-to-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "ICAO’s 2026 Technical Instructions addendum limits passengers to two power banks, requires cabin carriage and short-circuit protection, and prohibits recharging a power bank in flight.",
      "scope": "International passenger air journeys to and from Tonga",
      "type": "Sourced travel guidance",
      "authority": "International Civil Aviation Organization",
      "url": "https://www.icao.int/sites/default/files/publications/DocSeries/9284_2025_2026_add_01_en.pdf#page=4",
      "checked": "2026-12-12"
    },
    {
      "id": "review-20261213-r7-to-before_go-vaping",
      "phase": "before_go",
      "title": "Vaping devices, tobacco and alcohol",
      "text": "The traveler page lists adult alcohol alternatives of 2.25 L spirits, 4.5 L wine or 4.5 L beer, and 250 g for tobacco products. Verify the separate cigar and cigarette counts before packing.",
      "scope": "Tonga arrivals, adult tobacco and alcohol allowances",
      "type": "Sourced travel guidance",
      "authority": "Tonga Ministry of Revenue and Customs",
      "url": "https://www.revenue.gov.to/duty-%20free-allowances",
      "checked": "2026-12-13"
    }
  ],
  "YE": [
    {
      "id": "review-20261212-ra-ye-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "ICAO’s 2026 Technical Instructions addendum limits passengers to two power banks, requires cabin carriage and short-circuit protection, and prohibits recharging a power bank in flight.",
      "scope": "International passenger air journeys to and from Yemen",
      "type": "Sourced travel guidance",
      "authority": "International Civil Aviation Organization",
      "url": "https://www.icao.int/sites/default/files/publications/DocSeries/9284_2025_2026_add_01_en.pdf#page=4",
      "checked": "2026-12-12"
    }
  ],
  "PS": [
    {
      "id": "review-20261212-ra-ps-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "The ICAO 2026 Technical Instructions addendum limits passengers to two cabin power banks, with short-circuit protection and no recharging of the power bank during flight.",
      "scope": "International flight segments used to reach the Palestinian Territories via regional airports",
      "type": "Sourced travel guidance",
      "authority": "International Civil Aviation Organization",
      "url": "https://www.icao.int/sites/default/files/publications/DocSeries/9284_2025_2026_add_01_en.pdf#page=4",
      "checked": "2026-12-12"
    },
    {
      "id": "review-20261213-rm-ps-before_go-exit_export",
      "phase": "before_go",
      "title": "Departure paperwork and export controls",
      "text": "The Allenby terminal operator lists a passage fee for departing travelers and publishes the applicable fee schedule.",
      "scope": "West Bank–Jordan travel through Allenby / King Hussein Bridge only",
      "type": "Sourced travel guidance",
      "authority": "Israel Airports Authority",
      "url": "https://www.iaa.gov.il/en/land-border-crossings/alenbi/fees/",
      "checked": "2026-12-13"
    }
  ],
  "AQ": [
    {
      "id": "review-20261212-ra-aq-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "The program requires power banks in carry-on baggage or on the person and prohibits their use during flight.",
      "scope": "Australian Antarctic Program intercontinental passenger flights",
      "type": "Sourced travel guidance",
      "authority": "Australian Antarctic Program",
      "url": "https://www.antarctica.gov.au/antarctic-operations/travel-and-logistics/aviation/intercontinental-operations/passenger-flight-information/",
      "checked": "2026-12-12"
    },
    {
      "id": "review-20261213-ra-aq-before_go-plastics",
      "phase": "before_go",
      "title": "Plastic bags, disposable products and packaging",
      "text": "IAATO visitor guidance calls for reducing single-use plastics and unnecessary packaging before Antarctic travel.",
      "scope": "IAATO expedition visitor waste practices",
      "type": "Sourced travel guidance",
      "authority": "International Association of Antarctica Tour Operators",
      "url": "https://iaato.org/system/files/2025-01/Reducing-waste-visitor-guidelines.pdf#page=1",
      "checked": "2026-12-13"
    }
  ],
  "FK": [
    {
      "id": "review-20261212-ra-fk-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "The RAF publishes power-bank carriage restrictions and says any use to charge devices is under crew direction and must be monitored.",
      "scope": "RAF passenger service into or out of Mount Pleasant",
      "type": "Sourced travel guidance",
      "authority": "Royal Air Force Mount Pleasant Complex",
      "url": "https://www.raf.mod.uk/our-organisation/stations/mount-pleasant-complex/passenger-info1/?pubDate=20260506",
      "checked": "2026-12-12"
    }
  ],
  "LA": [
    {
      "id": "review-20261212-ra-la-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "Lao Airlines lists power banks with individually protected spare batteries in carry-on only. Remove them from bags before gate-checking.",
      "scope": "Lao Airlines dangerous-goods guidance",
      "type": "Carrier policy",
      "authority": "Lao Airlines",
      "url": "https://www.laoairlines.com/dangerous-goods/",
      "checked": "2026-12-12"
    },
    {
      "id": "review-20261213-r3-la-before_go-drone_import",
      "phase": "before_go",
      "title": "Drone import, customs declaration, temporary admission and permits",
      "text": "Laos requires the Department of Civil Aviation’s permission to import drones weighing more than 200 g, including for personal use.",
      "scope": "Lao PDR, import of drones over 200 g",
      "type": "Sourced travel guidance",
      "authority": "Lao Trade Portal and Department of Civil Aviation",
      "url": "https://www.laotradeportal.gov.la/en-gb/site/display/1861",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-r7-la-before_go-pets",
      "phase": "before_go",
      "title": "Pets and animal importation",
      "text": "Laos publishes an animal health certificate specifically for importing dogs and cats.",
      "scope": "Dogs and cats imported into Laos",
      "type": "Sourced travel guidance",
      "authority": "Lao Trade Portal",
      "url": "https://www.laotradeportal.gov.la/en-gb/search-form/view/45",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-r7-la-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "The government’s trade portal lists an import prohibition for the covered wild fauna in its CITES Type I measure.",
      "scope": "Covered wildlife imports into Laos",
      "type": "Sourced travel guidance",
      "authority": "Lao Trade Portal",
      "url": "https://laotradeportal.gov.la/en-gb/search-measure/view/894",
      "checked": "2026-12-13"
    }
  ],
  "CU": [
    {
      "id": "review-20261212-ra-cu-before_go-power_bank_air",
      "phase": "before_go",
      "title": "Power banks and lithium batteries: flight route, carrier, safety and markings",
      "text": "FAA guidance requires power banks and spare lithium batteries in carry-on baggage, with gate-checked baggage emptied of those devices.",
      "scope": "U.S.-regulated Cuba flight segments",
      "type": "Sourced travel guidance",
      "authority": "U.S. Federal Aviation Administration",
      "url": "https://www.faa.gov/newsroom/lithium-batteries-baggage",
      "checked": "2026-12-12"
    }
  ],
  "CD": [
    {
      "id": "review-20261212-rb-cd-before_go-exit_export",
      "phase": "before_go",
      "title": "Departure paperwork and export controls",
      "text": "DRC Customs tells departing travelers to present a Ministry of Culture export authorization for covered art, craft and ethnographic items. It describes a separate temporary authorization for qualifying cultural heritage goods.",
      "scope": "Democratic Republic of the Congo outbound cultural goods",
      "type": "Sourced travel guidance",
      "authority": "DRC Directorate General of Customs and Excise",
      "url": "https://douane.gouv.cd/particulier/vous-voyagez/biens-culturels/",
      "checked": "2026-12-12"
    },
    {
      "id": "review-20261213-r7-cd-before_go-pets",
      "phase": "before_go",
      "title": "Pets and animal importation",
      "text": "The Democratic Republic of the Congo publishes an international sanitary certificate service for domestic animals. Confirm the certificate the veterinary authorities require for the pet’s itinerary.",
      "scope": "Domestic animals traveling to or from the Democratic Republic of the Congo",
      "type": "Sourced travel guidance",
      "authority": "Democratic Republic of the Congo public services catalogue",
      "url": "https://servicepublic.gouv.cd/service/4129",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-r7-cd-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "The Democratic Republic of the Congo customs authority publishes border requirements for protected plant and animal species and specimens. Check permits before bringing protected wildlife products across the border.",
      "scope": "Protected species, specimens and derived goods crossing Democratic Republic of the Congo borders",
      "type": "Sourced travel guidance",
      "authority": "Democratic Republic of the Congo Directorate General of Customs and Excise",
      "url": "https://douane.gouv.cd/particulier/vous-voyagez/especes-protegees-de-faune-et-de-flore-et-vegetaux/",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-ra-cd-before_go-plastics",
      "phase": "before_go",
      "title": "Plastic bags, disposable products and packaging",
      "text": "DRC Customs lists plastic bags, films and other packaging among goods subject to special regulation.",
      "scope": "Democratic Republic of the Congo specified plastic packaging",
      "type": "Sourced travel guidance",
      "authority": "DRC Directorate General of Customs and Excise",
      "url": "https://douane.gouv.cd/entreprises/commerce-international/produits-soumis-a-reglementation-particulieres-embargos/",
      "checked": "2026-12-13"
    }
  ],
  "HR": [
    {
      "id": "review-20261212-rb-hr-before_go-electronics",
      "phase": "before_go",
      "title": "Drones, satellite phones, radio and GPS",
      "text": "Croatian Customs allows eligible visitors resident outside the EU to temporarily bring personal items such as cameras and laptops with duty relief, subject to re-export and the stated declaration procedure.",
      "scope": "Croatia temporary admission into the EU for eligible non-EU residents",
      "type": "Sourced travel guidance",
      "authority": "Croatia Customs Administration",
      "url": "https://carina.gov.hr/featured/information-for-passengers-natural-persons/temporary-import-and-export/6719",
      "checked": "2026-12-12"
    }
  ],
  "BA": [
    {
      "id": "review-20261212-rb-ba-before_go-exit_export",
      "phase": "before_go",
      "title": "Departure paperwork and export controls",
      "text": "The Federation's culture ministry publishes an approval procedure for export permits for works of art and antiques. Ask before taking protected objects out.",
      "scope": "Works of art and antiques under Federation of Bosnia and Herzegovina export procedures",
      "type": "Sourced travel guidance",
      "authority": "Federal Ministry of Culture and Sport",
      "url": "https://fmks.gov.ba/en/documents/rulebook-on-the-procedure-for-granting-approvals-for-the-issuance-of-permits-for-the-export-of-works-of-art-and-antiques/",
      "checked": "2026-12-12"
    },
    {
      "id": "review-20261212-re-ba-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "The ministry describes permits and trade controls for listed wildlife species, including covered parts and derivatives that may be found in souvenirs.",
      "scope": "CITES-controlled wildlife materials moving into or out of Bosnia and Herzegovina",
      "type": "Sourced travel guidance",
      "authority": "Bosnia and Herzegovina Ministry of Foreign Trade and Economic Relations",
      "url": "https://mvteo.vijeceministara.gov.ba/bs/cites",
      "checked": "2026-12-12"
    }
  ],
  "MZ": [
    {
      "id": "review-20261212-rb-mz-before_go-exit_export",
      "phase": "before_go",
      "title": "Departure paperwork and export controls",
      "text": "Mozambique's cultural industries institute lists a regulation governing licences for export of works of art and handicrafts. Check whether your item needs export authorization.",
      "scope": "Works of art and handicrafts exported from Mozambique",
      "type": "Sourced travel guidance",
      "authority": "Mozambique National Institute of Cultural and Creative Industries",
      "url": "https://inicc.gov.mz/en/decretos",
      "checked": "2026-12-12"
    },
    {
      "id": "review-20261213-r7-mz-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "Mozambique's conservation administration describes CITES permits for import, export or re-export of listed specimens.",
      "scope": "Mozambique protected-specimen border documentation",
      "type": "Sourced travel guidance",
      "authority": "Mozambique National Administration of Conservation Areas",
      "url": "https://www.anac.gov.mz/turismo/turismo-cinegetico/",
      "checked": "2026-12-13"
    }
  ],
  "MW": [
    {
      "id": "review-20261212-rb-mw-before_go-media",
      "phase": "before_go",
      "title": "Books, religious media and publications",
      "text": "The Act provides for import restrictions on publications, pictures and certain other material falling within its prohibited categories.",
      "scope": "Malawi imports of legally prohibited publications and certain other content",
      "type": "Sourced travel guidance",
      "authority": "Malawi Trade Portal, Censorship and Control of Entertainments Act",
      "url": "https://portal.trade.gov.mw/upload/files/Censorship%20%26%20Control%20of%20Entertainment%20Act--SECTION%2023_.pdf#page=15",
      "checked": "2026-12-12"
    }
  ],
  "GW": [
    {
      "id": "review-20261212-re-gw-before_go-vaping",
      "phase": "before_go",
      "title": "Vaping devices, tobacco and alcohol",
      "text": "Guinea-Bissau Customs lists 200 cigarettes or 200 g of tobacco among its passenger duty-free alternatives and instructs travelers to declare amounts above the applicable limits.",
      "scope": "Guinea-Bissau passenger tobacco allowance",
      "type": "Sourced travel guidance",
      "authority": "Guinea-Bissau Directorate-General of Customs",
      "url": "https://dga.mef.gw/viajar-para-guine-bissau",
      "checked": "2026-12-12"
    }
  ],
  "NR": [
    {
      "id": "review-20261212-re-nr-before_go-drone_import",
      "phase": "before_go",
      "title": "Drone import, customs declaration, temporary admission and permits",
      "text": "Nauru’s published rules and related form establish a drone import permit tied to the specified shipment for presentation to customs.",
      "scope": "Drone imports into Nauru by sea or air",
      "type": "Sourced travel guidance",
      "authority": "Government of Nauru Gazette",
      "url": "https://www.nauru.gov.nr/media/133682/gazette_177_-20.pdf#page=9",
      "checked": "2026-12-12"
    }
  ],
  "KW": [
    {
      "id": "review-20261213-r3-kw-before_go-pets",
      "phase": "before_go",
      "title": "Pets and animal importation",
      "text": "USDA publishes Kuwait’s current health certificate and lists prohibited dog breeds. Travelers bringing a pet from the United States should follow the Kuwaiti certificate and import requirements before departure.",
      "scope": "Pet dogs and cats from the United States to Kuwait",
      "type": "Government travel advisory",
      "authority": "USDA Animal and Plant Health Inspection Service",
      "url": "https://www.aphis.usda.gov/pet-travel/us-to-another-country-export/pet-travel-us-kuwait",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-r3-kw-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "Kuwait’s report to CITES describes a prior Kuwaiti CITES import permit and the corresponding export document for regulated specimens.",
      "scope": "CITES-covered wildlife and plant specimens entering Kuwait",
      "type": "Sourced travel guidance",
      "authority": "Kuwait national report to CITES",
      "url": "https://cites.org/sites/default/files/reports/07-08Kuwait.pdf#page=40",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-r4-kw-before_go-exit_export",
      "phase": "before_go",
      "title": "Departure paperwork and export controls",
      "text": "Kuwait Customs provides a disclosure form for travelers entering or leaving with reportable cash or other covered instruments. Submit the form when the applicable threshold is met.",
      "scope": "Currency and covered instruments leaving Kuwait",
      "type": "Sourced travel guidance",
      "authority": "Kuwait General Administration of Customs",
      "url": "https://www.customs.gov.kw/Currency",
      "checked": "2026-12-13"
    }
  ],
  "TJ": [
    {
      "id": "review-20261213-r3-tj-before_go-vaping",
      "phase": "before_go",
      "title": "Vaping devices, tobacco and alcohol",
      "text": "Tajikistan’s October 2026 tobacco-control amendment restricts importing electronic cigarettes and related vaping products. Check which devices and liquids the rule covers before travel.",
      "scope": "Vaping products entering Tajikistan under Law No. 2331",
      "type": "Sourced travel guidance",
      "authority": "Tajikistan Ministry of Justice legal database",
      "url": "https://mmih.adlia.tj/Search/DocumentView?DocumentId=174662",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-r4-tj-before_go-exit_export",
      "phase": "before_go",
      "title": "Departure paperwork and export controls",
      "text": "Australian government guidance warns that exporting Tajik artifacts or cultural items requires official permission.",
      "scope": "Artifacts and cultural goods taken out of Tajikistan",
      "type": "Government travel advisory",
      "authority": "Australian Department of Foreign Affairs and Trade",
      "url": "https://www.smartraveller.gov.au/destinations/asia/tajikistan",
      "checked": "2026-12-13"
    }
  ],
  "KI": [
    {
      "id": "review-20261213-r3-ki-before_go-pets",
      "phase": "before_go",
      "title": "Pets and animal importation",
      "text": "Kiribati’s agriculture ministry requires an import permit before importing live animals and states that consignments are inspected on arrival.",
      "scope": "Live animals arriving in Kiribati",
      "type": "Sourced travel guidance",
      "authority": "Kiribati Ministry of Environment, Lands and Agricultural Development",
      "url": "https://www.melad.gov.ki/images/ald/applications/application_1.pdf#page=1",
      "checked": "2026-12-13"
    }
  ],
  "BN": [
    {
      "id": "review-20261213-r3-bn-before_go-drone_import",
      "phase": "before_go",
      "title": "Drone import, customs declaration, temporary admission and permits",
      "text": "Brunei's Civil Aviation drone guidelines list the AITI import permit among required drone registration documents. AITI provides a personal-import permit procedure for covered equipment.",
      "scope": "Brunei drone import authorization and its relationship to DCA registration",
      "type": "Sourced travel guidance",
      "authority": "Brunei Department of Civil Aviation",
      "url": "https://www.dca.gov.bn/Forms/Registration%20Operation%20Guidelines%20for%20UA%20Drone.pdf#page=1",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-r5-bn-before_go-area_permits",
      "phase": "before_go",
      "title": "Regional and protected area authorizations",
      "text": "The government portal lists a park entry-pass application and a separate travel-agent permit application.",
      "scope": "Visits to Ulu Temburong National Park",
      "type": "Sourced travel guidance",
      "authority": "Government of Brunei Darussalam",
      "url": "https://www.gov.bn/services/Home.aspx/?lang=en",
      "checked": "2026-12-13"
    }
  ],
  "AG": [
    {
      "id": "review-20261213-r3-ag-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "Antigua and Barbuda's Environmental Protection and Management Act designates the Department to receive CITES applications and administer related permit matters.",
      "scope": "Antigua and Barbuda national CITES administration for covered specimens",
      "type": "Sourced travel guidance",
      "authority": "Antigua and Barbuda official legislation",
      "url": "https://laws.gov.ag/wp-content/uploads/2025/03/No.-10-of-2019-Environmental-Protection-and-Management-2019.pdf#page=57",
      "checked": "2026-12-13"
    }
  ],
  "MS": [
    {
      "id": "review-20261213-r3-ms-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "Section 37 provides a personal-effects exemption with exceptions, including Appendix I specimens acquired abroad and specified Appendix II specimens acquired abroad under the stated conditions.",
      "scope": "CITES-listed specimens carried as personal or household effects into Montserrat",
      "type": "Sourced travel guidance",
      "authority": "Government of Montserrat",
      "url": "https://www.gov.ms/wp-content/uploads/2026/02/12.01-Trade-in-Endangered-Species-Act.pdf",
      "checked": "2026-12-13"
    }
  ],
  "KM": [
    {
      "id": "review-20261213-r3-km-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "Comoros’s law requires advance permits for import, export or re-export of specimens of species in CITES Appendices I–III.",
      "scope": "Union of the Comoros border, covered species and products",
      "type": "Sourced travel guidance",
      "authority": "Union of Comoros promulgated Law 25-005/AU, arts. 9–11",
      "url": "https://www.munganyo.km/storage/2gPYmrkDJRaiEHPIDAeVd3rg3qrFKB-metaRMOpY3JldCBOwrAyNS0xNDFQUiBkdSAxNyBkw6ljIDIwMjUgcG9ydGFudCBwcm9tdSBsb2kgTsKwMjUtMDA1QVUgcmVsYXRpdmUgQ29tIGludGVybiBkZXMgc3DDqWNpbWVucyBkZSBmYXVuZSBldCBmbG9yZXMgc2F1dmFnZXMgbcOpbmFjw6lzIGQnZXh0aW5jdGlvbi5wZGY%3D-.pdf#page=1",
      "checked": "2026-12-13"
    }
  ],
  "BT": [
    {
      "id": "review-20261213-r3-bt-before_go-drone_import",
      "phase": "before_go",
      "title": "Drone import, customs declaration, temporary admission and permits",
      "text": "Bhutan requires prior approval from the Bhutan Civil Aviation Authority before importing an unmanned aircraft system. Customs procedures also apply.",
      "scope": "Bhutan drone border import",
      "type": "Sourced travel guidance",
      "authority": "Royal Government of Bhutan UAS regulation",
      "url": "https://moit.gov.bt/wp-content/uploads/2026/03/UAS-Regulation-2017.pdf#page=9",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-rl-bt-before_go-pets",
      "phase": "before_go",
      "title": "Pets and animal importation",
      "text": "The authority lists an import permit and official veterinary documentation among the conditions for bringing dogs or cats.",
      "scope": "Dogs and cats imported to Bhutan",
      "type": "Sourced travel guidance",
      "authority": "Bhutan Food and Drug Authority",
      "url": "https://bfda.gov.bt/wp-content/uploads/2026/02/Import-conditions-for-pet-dogs-and-cats_Feb-2026-revised.pdf",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-rl-bt-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "The official forestry system lists permit services for CITES export and re-export.",
      "scope": "Bhutan's forestry services",
      "type": "Sourced travel guidance",
      "authority": "Bhutan Department of Forests and Park Services",
      "url": "https://ofs.dofps.gov.bt/",
      "checked": "2026-12-13"
    }
  ],
  "AZ": [
    {
      "id": "review-20261213-r3-az-before_go-pets",
      "phase": "before_go",
      "title": "Pets and animal importation",
      "text": "Azerbaijan publishes veterinary import conditions for dogs and cats, including rabies and other species-specific vaccinations. Contact the agency for the correct certificate for the origin and route.",
      "scope": "Import of dogs and cats into Azerbaijan",
      "type": "Sourced travel guidance",
      "authority": "Azerbaijan Food Safety Agency",
      "url": "https://nfsa.gov.az/storage/postFile/1682479816-1pdf_22-02-2025_15-50-11.pdf#page=1",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-rc-az-before_go-media",
      "phase": "before_go",
      "title": "Books, religious media and publications",
      "text": "Article 22 establishes an approval framework for import and export of religious literature and other religious-content material by natural and legal persons.",
      "scope": "Azerbaijan, religious content covered by Article 22",
      "type": "Sourced travel guidance",
      "authority": "Azerbaijan legislature via ILO NATLEX",
      "url": "https://natlex.ilo.org/dyn/natlex2/natlex2/files/download/64876/AZE-64876.pdf#page=13",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-rk-az-before_go-clothing",
      "phase": "before_go",
      "title": "Camouflage, uniforms and symbolic attire",
      "text": "The customs committee exempts necessary non-commercial personal effects, such as clothing for one's own trip, from duty under its traveler procedures.",
      "scope": "Azerbaijan, ordinary personal effects under adult traveler procedures",
      "type": "Sourced travel guidance",
      "authority": "Azerbaijan State Customs Committee",
      "url": "https://customs.gov.az/en/ferdler-ucun/fiziki-sexsler-ucun-melumat",
      "checked": "2026-12-13"
    }
  ],
  "BQ": [
    {
      "id": "review-20261213-r3-bq-before_go-vaping",
      "phase": "before_go",
      "title": "Vaping devices, tobacco and alcohol",
      "text": "The Caribbean Netherlands Customs exemption lists traveler allowances including 200 cigarettes or 125 g of smoking tobacco, with separate allowances for alcohol.",
      "scope": "Bonaire, Sint Eustatius and Saba traveler tax exemption",
      "type": "Sourced travel guidance",
      "authority": "Belastingdienst Caribisch Nederland",
      "url": "https://english.belastingdienst-cn.nl/topics/customs-individuals/traveller-luggage/traveller-exemption",
      "checked": "2026-12-13"
    }
  ],
  "LS": [
    {
      "id": "review-20261213-r4-ls-before_go-exit_export",
      "phase": "before_go",
      "title": "Departure paperwork and export controls",
      "text": "A notice published by the Central Bank says travelers entering or leaving Lesotho must declare currency or bearer negotiable instruments above M25,000 to an authorized officer.",
      "scope": "Lesotho port-of-entry or departure cash and instruments declaration",
      "type": "Sourced travel guidance",
      "authority": "Central Bank of Lesotho",
      "url": "https://centralbank.org.ls/wp-content/uploads/Financial-Consumer-Protection-Advertisement-and-Marketing-Regulations-2024.pdf#page=12",
      "checked": "2026-12-13"
    }
  ],
  "NG": [
    {
      "id": "review-20261213-r4-ng-before_go-media",
      "phase": "before_go",
      "title": "Books, religious media and publications",
      "text": "Nigeria Customs lists indecent or obscene prints, books and other articles among items absolutely prohibited under its non-trade import list.",
      "scope": "Nigeria non-trade import, covered content",
      "type": "Sourced travel guidance",
      "authority": "Nigeria Customs Service, CET Schedule 4 absolute import prohibitions",
      "url": "https://customs.gov.ng/wp-content/uploads/2025/12/CET-Schedules.pdf#page=5",
      "checked": "2026-12-13"
    }
  ],
  "MH": [
    {
      "id": "review-20261213-r7-mh-before_go-pets",
      "phase": "before_go",
      "title": "Pets and animal importation",
      "text": "USDA publishes health certificate guidance for pets traveling from the United States to the Marshall Islands. Obtain the applicable permit and certificate before travel.",
      "scope": "Dogs and cats traveling from the United States to the Marshall Islands",
      "type": "Government travel advisory",
      "authority": "USDA Animal and Plant Health Inspection Service",
      "url": "https://www.aphis.usda.gov/pet-travel/us-to-another-country-export/pet-travel-us-marshall-islands",
      "checked": "2026-12-13"
    }
  ],
  "UZ": [
    {
      "id": "review-20261213-r7-uz-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "Uzbekistan publishes separate authorization guidance for importing and exporting wild animals and their parts and products. Verify the CITES procedure for a listed specimen before travel.",
      "scope": "Regulated wildlife items crossing Uzbekistan’s border",
      "type": "Sourced travel guidance",
      "authority": "Uzbekistan Ministry of Justice information service",
      "url": "https://advice.adliya.uz/ru/document/409",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-rm-uz-before_go-exit_export",
      "phase": "before_go",
      "title": "Departure paperwork and export controls",
      "text": "Uzbekistan's tourism authority says outbound cash up to UZS 100 million equivalent may be carried without declaration; higher amounts are subject to customs requirements, including the inbound declaration for foreign visitors where relevant.",
      "scope": "Uzbekistan outbound cash",
      "type": "Sourced travel guidance",
      "authority": "Uzbekistan Tourism Committee",
      "url": "https://gov.uz/en/uzbektourism/news/view/240965",
      "checked": "2026-12-13"
    }
  ],
  "PN": [
    {
      "id": "review-20261213-r7-pn-before_go-pets",
      "phase": "before_go",
      "title": "Pets and animal importation",
      "text": "Pitcairn's Biosecurity Ordinance establishes prohibited and controlled import classes and allows the Chief Biosecurity Officer to specify licensing and clearance conditions for regulated articles.",
      "scope": "Pitcairn Islands import clearance for regulated animals",
      "type": "Sourced travel guidance",
      "authority": "Government of the Pitcairn Islands",
      "url": "https://static1.squarespace.com/static/6526ff6fef608a3828c13d05/t/65e7ca6ff9453c3a0135d826/1709689480959/2024-03-03_Biosecurity_Ordinance_signed_and_dated_with_legal_report.pdf#page=10",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-rb-pn-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "Pitcairn's CITES ordinance regulates imports and exports of listed specimens under a permit framework.",
      "scope": "Pitcairn, Henderson, Ducie and Oeno Islands",
      "type": "Sourced travel guidance",
      "authority": "Pitcairn Islands legislature via FAOLEX",
      "url": "https://faolex.fao.org/docs/pdf/pit75220.pdf",
      "checked": "2026-12-13"
    }
  ],
  "KN": [
    {
      "id": "review-20261213-r7-kn-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "Section 34 provides a conditional exemption for legally acquired noncommercial personal effects consisting of dead specimens, parts or derivatives already exempt under CITES and compliant with regulations.",
      "scope": "CITES-listed wildlife souvenirs and personal effects imported or exported by travellers",
      "type": "Sourced travel guidance",
      "authority": "Saint Kitts and Nevis Law Commission",
      "url": "https://lawcommission.gov.kn/wp-content/documents/Revised-Acts-of-St-Kitts-and-Nevis/Revised-Acts-of-St-Kitts-and-Nevis-2020/Ch-11_08-International-trade-in-wild-Fauna-and-Flora-Act.pdf",
      "checked": "2026-12-13"
    }
  ],
  "ET": [
    {
      "id": "review-20261213-r7-et-before_go-vaping",
      "phase": "before_go",
      "title": "Vaping devices, tobacco and alcohol",
      "text": "The proclamation makes importing electronic nicotine delivery systems and related cigarette-like technology punishable. The cited clause provides no explicit traveller exemption.",
      "scope": "Import of electronic nicotine delivery systems and related cigarette-like products into Ethiopia",
      "type": "Sourced travel guidance",
      "authority": "Ethiopian Food and Drug Authority, Federal Negarit Gazette",
      "url": "https://www.efda.gov.et/wp-content/uploads/2020/06/Food-and-Medicine-Administration-Proclamation-1112.pdf#page=70",
      "checked": "2026-12-13"
    }
  ],
  "MO": [
    {
      "id": "review-20261213-r8-mo-before_go-exit_export",
      "phase": "before_go",
      "title": "Departure paperwork and export controls",
      "text": "Macao Customs states that outgoing travelers must submit a cash or bearer-instrument declaration form if requested by the customs officer.",
      "scope": "Macao departure cash and bearer negotiable instrument declarations",
      "type": "Sourced travel guidance",
      "authority": "Macao Customs Service",
      "url": "https://www.customs.gov.mo/download/form/en_SA213.pdf#page=2",
      "checked": "2026-12-13"
    }
  ],
  "PM": [
    {
      "id": "review-20261213-r8-pm-before_go-exit_export",
      "phase": "before_go",
      "title": "Departure paperwork and export controls",
      "text": "Saint-Pierre-et-Miquelon Customs requires vessel operators to contact Customs and provide a departure manifest for covered maritime departures.",
      "scope": "Departing vessels from Saint-Pierre-et-Miquelon",
      "type": "Sourced travel guidance",
      "authority": "Saint-Pierre-et-Miquelon Customs",
      "url": "https://www.douane975.fr/navigation-maritime/",
      "checked": "2026-12-13"
    }
  ],
  "LI": [
    {
      "id": "review-20261213-r8-li-before_go-exit_export",
      "phase": "before_go",
      "title": "Departure paperwork and export controls",
      "text": "Liechtenstein is within the Swiss customs territory. Swiss federal customs handles export clearance under the customs treaty, so verify controls and documentation if departing that common customs territory with a restricted item.",
      "scope": "Liechtenstein departures across the Swiss customs territory’s external border",
      "type": "Sourced travel guidance",
      "authority": "Liechtenstein National Administration",
      "url": "https://www.llv.li/en/individuals/mobility-travel-and-abroad/border-crossing-and-goods-traffic",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-rl-li-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "The Swiss federal office describes conditional personal-effects exemptions for certain protected plant or animal products. Liechtenstein is in the common customs territory under its customs treaty.",
      "scope": "Crossing into the shared Swiss–Liechtenstein customs area with protected wildlife products",
      "type": "Sourced travel guidance",
      "authority": "Swiss Federal Food Safety and Veterinary Office",
      "url": "https://www.blv.admin.ch/en/travelling-personal-effects",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-rl-li-before_go-vaping",
      "phase": "before_go",
      "title": "Vaping devices, tobacco and alcohol",
      "text": "The customs guide includes nicotine e-cigarette cartridges in its combined personal tobacco allowance.",
      "scope": "Passenger entry into the shared Swiss–Liechtenstein customs territory with covered nicotine cartridges",
      "type": "Sourced travel guidance",
      "authority": "Swiss Federal Office for Customs and Border Security",
      "url": "https://www.bazg.admin.ch/dam/en/sd-web/v4auIkpAqjnc/Publikation_Info-Zoll-alle-wichtigen-Informationen-auf-einen-Blick_e.pdf#page=3",
      "checked": "2026-12-13"
    }
  ],
  "VE": [
    {
      "id": "review-20261213-r8-ve-before_go-media",
      "phase": "before_go",
      "title": "Books, religious media and publications",
      "text": "The published tariff decree prohibits the import and transit of pornographic material.",
      "scope": "Venezuela import and transit of covered pornographic material",
      "type": "Sourced travel guidance",
      "authority": "Venezuelan Official Gazette, issue 6.804",
      "url": "https://upload.wikimedia.org/wikipedia/commons/1/11/2024-04-24_Gaceta_Oficial_de_Venezuela_%28Extraordinaria%29.pdf#page=4",
      "checked": "2026-12-13"
    }
  ],
  "EC": [
    {
      "id": "review-20261213-r8-ec-before_go-electronics",
      "phase": "before_go",
      "title": "Drones, satellite phones, radio and GPS",
      "text": "Ecuador Customs lists one drone, new or used, valued up to USD 1,000 as a personal effect in the covered air passenger process.",
      "scope": "Passenger air baggage entering Ecuador",
      "type": "Sourced travel guidance",
      "authority": "Ecuador National Customs Service",
      "url": "https://www.aduana.gob.ec/servicio-al-ciudadano/viajeros-por-via-aerea/",
      "checked": "2026-12-13"
    }
  ],
  "SC": [
    {
      "id": "review-20261213-r9-sc-before_go-area_permits",
      "phase": "before_go",
      "title": "Regional and protected area authorizations",
      "text": "The Seychelles Islands Foundation limits tourist access to areas of Aldabra and sets conditions for escorted visits.",
      "scope": "Aldabra Special Reserve",
      "type": "Sourced travel guidance",
      "authority": "Seychelles Islands Foundation",
      "url": "https://www.sif.sc/aldabra",
      "checked": "2026-12-13"
    }
  ],
  "HT": [
    {
      "id": "review-20261213-ra-ht-before_go-plastics",
      "phase": "before_go",
      "title": "Plastic bags, disposable products and packaging",
      "text": "The government source records an import, sale and use prohibition on covered polyethylene bags and listed single-use expanded polystyrene food articles.",
      "scope": "Covered polyethylene bags and certain expanded polystyrene products in Haiti",
      "type": "Sourced travel guidance",
      "authority": "Haiti Ministry of Public Works, quoting the 2013 official gazette",
      "url": "https://www.mtptc.gouv.ht/media/upload/doc/publications/PGES_TRAITEMENT_DES_POINTS_CRITIQUES_URGENCES_CHERETTE.pdf#page=10",
      "checked": "2026-12-13"
    }
  ],
  "TN": [
    {
      "id": "review-20261213-rb-tn-before_go-pets",
      "phase": "before_go",
      "title": "Pets and animal importation",
      "text": "Tunisia's veterinary health control guidance requires imported animals to have health documents from official veterinary authorities.",
      "scope": "Tunisia regulated live animal imports",
      "type": "Sourced travel guidance",
      "authority": "Tunisia electronic foreign trade portal",
      "url": "https://pce.tn/le-controle-sanitaire-veterinaire/?lang=en",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-re-tn-before_go-area_permits",
      "phase": "before_go",
      "title": "Regional and protected area authorizations",
      "text": "The advisory identifies special authorization for entry into the military zone, such as travel to Borma. It distinguishes routes through Remada from travel farther south.",
      "scope": "Visitors planning access to Tunisia’s desert military zone south of Remada",
      "type": "Government travel advisory",
      "authority": "U.S. Department of State",
      "url": "https://travel.state.gov/en/international-travel/travel-advisories/tunisia.html",
      "checked": "2026-12-13"
    }
  ],
  "GP": [
    {
      "id": "review-20261213-rb-gp-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "Guadeloupe’s environment authority describes documentation for protected CITES specimens. Confirm the applicable permit before carrying a protected item.",
      "scope": "Guadeloupe CITES-listed specimens",
      "type": "Sourced travel guidance",
      "authority": "DEAL Guadeloupe",
      "url": "https://www.guadeloupe.developpement-durable.gouv.fr/la-cites-a3669.html",
      "checked": "2026-12-13"
    }
  ],
  "GF": [
    {
      "id": "review-20261213-rb-gf-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "French Customs requires the relevant CITES documents for covered specimens at import or re-export, with documents depending on annex and direction of travel.",
      "scope": "French Guiana, applicable French customs routes and CITES-listed specimens",
      "type": "Sourced travel guidance",
      "authority": "French Customs",
      "url": "https://www.douane.gouv.fr/demarche/vous-voyagez-avec-des-specimens-proteges-cites",
      "checked": "2026-12-13"
    }
  ],
  "HK": [
    {
      "id": "review-20261213-re-hk-before_go-area_permits",
      "phase": "before_go",
      "title": "Regional and protected area authorizations",
      "text": "Tourists visiting the Sha Tau Kok Frontier Closed Area need an approved permit and can stay in the area from 7 am to 9 pm.",
      "scope": "Sha Tau Kok tourism access, Hong Kong",
      "type": "Sourced travel guidance",
      "authority": "Hong Kong Police Force",
      "url": "https://www.police.gov.hk/ppp_en/11_useful_info/licences/cap_ap.html",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-rh-hk-before_go-exit_export",
      "phase": "before_go",
      "title": "Departure paperwork and export controls",
      "text": "The passenger clearance page identifies controlled items on departure, including protected wildlife, certain drugs and telecommunications equipment.",
      "scope": "Departures from Hong Kong",
      "type": "Sourced travel guidance",
      "authority": "Hong Kong Customs and Excise Department",
      "url": "https://www.customs.gov.hk/en/service-enforcement-information/passenger-clearance/prohibited-controlled-items/index.html",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-rh-hk-before_go-electronics",
      "phase": "before_go",
      "title": "Drones, satellite phones, radio and GPS",
      "text": "OFCA describes a permit requirement for import and export of radio transmitting apparatus subject to statutory exceptions.",
      "scope": "Hong Kong, radio transmitting apparatus covered by the Telecommunications Ordinance",
      "type": "Sourced travel guidance",
      "authority": "Hong Kong OFCA",
      "url": "https://www.ofca.gov.hk/filemanager/ofca/common/electronic_services/licenses_application/A120.pdf",
      "checked": "2026-12-13"
    }
  ],
  "YT": [
    {
      "id": "review-20261213-re-yt-before_go-area_permits",
      "phase": "before_go",
      "title": "Regional and protected area authorizations",
      "text": "The decree creating the Îlot Mbouzi reserve says access by sea is regulated by the State representative at sea. Movement on the islet is on foot and can be regulated by the State representative.",
      "scope": "Mayotte Îlot Mbouzi reserve, sea access and on-islet movement",
      "type": "Sourced travel guidance",
      "authority": "Légifrance",
      "url": "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000819767/2025-01-11",
      "checked": "2026-12-13"
    }
  ],
  "WF": [
    {
      "id": "review-20261213-rf-wf-before_go-plastics",
      "phase": "before_go",
      "title": "Plastic bags, disposable products and packaging",
      "text": "The territorial gazette prohibits import of specified plastic carrier bags and disposable plastic tableware, including plates, cutlery and straws, from 1 June 2020.",
      "scope": "Wallis and Futuna plastics rules and passenger scope gap",
      "type": "Sourced travel guidance",
      "authority": "Wallis and Futuna territorial gazette",
      "url": "https://www.wallis-et-futuna.gouv.fr/content/download/7300/47983/file/JOWF%20N%C2%B0%20511%20du%2015%20DECEMBRE%202019.pdf#page=40",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-rg-wf-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "The environmental code applies specific controls to the entry and exit of listed species and provides an authority for permits and certificates.",
      "scope": "CITES-listed species moving into or out of Wallis and Futuna",
      "type": "Sourced travel guidance",
      "authority": "Wallis and Futuna territorial environmental code",
      "url": "https://www.wallis-et-futuna.gouv.fr/contenu/telechargement/10753/69855/file/Code%20de%20l%27environnement.pdf#page=31",
      "checked": "2026-12-13"
    },
    {
      "id": "review-20261213-rg-wf-before_go-vaping",
      "phase": "before_go",
      "title": "Vaping devices, tobacco and alcohol",
      "text": "The territorial customs service says visitors must be at least 18 to import tobacco or alcohol and publishes passenger allowances.",
      "scope": "Wallis and Futuna passenger customs and vaping scope gap",
      "type": "Sourced travel guidance",
      "authority": "Wallis and Futuna territorial customs service",
      "url": "https://www.wallis-et-futuna.gouv.fr/Demarches/Formalites-douanieres",
      "checked": "2026-12-13"
    }
  ],
  "X-GAL": [
    {
      "id": "review-20261213-rf-x-gal-before_go-clothing",
      "phase": "before_go",
      "title": "Camouflage, uniforms and symbolic attire",
      "text": "The visitor code instructs travelers to inspect and clean clothing, footwear, and luggage before travel to the islands or between islands to avoid introducing invasive species.",
      "scope": "Travel to and between the Galápagos Islands",
      "type": "Sourced travel guidance",
      "authority": "Galápagos National Park Directorate",
      "url": "https://galapagos.gob.ec/wp-content/uploads/2026/09/Galapagos-Islands-Visitor-Code-of-Conduct-EN-Full-version.pdf#page=3",
      "checked": "2026-12-13"
    }
  ],
  "PF": [
    {
      "id": "review-20261213-rf-pf-before_go-clothing",
      "phase": "before_go",
      "title": "Camouflage, uniforms and symbolic attire",
      "text": "French Customs says ordinary articles for personal use can enter without customs or tax formalities when type and quantity are non-commercial. This general personal-effects guidance covers clothing carried for personal use.",
      "scope": "French Polynesia, arriving passengers",
      "type": "Sourced travel guidance",
      "authority": "French Customs",
      "url": "https://www.douane.gouv.fr/fiche/vous-voyagez-en-polynesie-francaise",
      "checked": "2026-12-13"
    }
  ],
  "XK": [
    {
      "id": "review-20261213-rh-xk-before_go-electronics",
      "phase": "before_go",
      "title": "Drones, satellite phones, radio and GPS",
      "text": "For goods brought in, including newly purchased electronics, Kosovo Customs lists an allowance of €430 per traveler by air and €300 by road or rail, with a €150 limit for travelers under 15. Declare goods exceeding the applicable limit or for commercial purposes.",
      "scope": "Kosovo, ordinary non-commercial passenger imports",
      "type": "Sourced travel guidance",
      "authority": "Kosovo Customs",
      "url": "https://dogana.rks-gov.net/Individs/Index?individId=1075",
      "checked": "2026-12-13"
    }
  ],
  "TL": [
    {
      "id": "review-20261213-rh-tl-before_go-exit_export",
      "phase": "before_go",
      "title": "Departure paperwork and export controls",
      "text": "The portal lists a cultural heritage export prohibition with an exception for temporary cultural exports authorized by the government member responsible for culture.",
      "scope": "Timor-Leste, protected cultural heritage exports",
      "type": "Sourced travel guidance",
      "authority": "Timor-Leste Trade Information Portal / Customs",
      "url": "https://mail.tip.mci.gov.tl/en-gb/search-measure/view/1331",
      "checked": "2026-12-13"
    }
  ],
  "LR": [
    {
      "id": "review-20261213-rh-lr-before_go-exit_export",
      "phase": "before_go",
      "title": "Departure paperwork and export controls",
      "text": "The cross-border regulation directs people carrying covered currency or instruments above USD 10,000 equivalent to complete Form OR101 before departure.",
      "scope": "Outbound currency and monetary instruments from Liberia",
      "type": "Sourced travel guidance",
      "authority": "Liberia customs cross-border cash regulation",
      "url": "https://www.fialiberia.gov.lr/wp-content/uploads/2020/07/REGULATION-DEALING-WITH-CROSS-BORDER-TRANSPORTATION-OF-CURRENCY.pdf",
      "checked": "2026-12-13"
    }
  ],
  "MG": [
    {
      "id": "review-20261213-rj-mg-before_go-area_permits",
      "phase": "before_go",
      "title": "Regional and protected area authorizations",
      "text": "The park operator publishes site-category and nationality-dependent entry charges, with operating hours and circuit information varying by park.",
      "scope": "Visitors to protected sites operated by Madagascar National Parks",
      "type": "Sourced travel guidance",
      "authority": "Madagascar National Parks",
      "url": "https://parcs-madagascar.com/questions-frequenteset-reponses/",
      "checked": "2026-12-13"
    }
  ],
  "PK": [
    {
      "id": "review-20261213-rl-pk-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "The published order subjects import of covered wildlife and plant specimens, including parts and derivatives, to authorization under the listed procedures.",
      "scope": "Covered imports of wild species, parts and derivatives into Pakistan",
      "type": "Sourced travel guidance",
      "authority": "Pakistan Trade Information Portal, Import Policy Order",
      "url": "https://www.tipp.gov.pk/upload/files/legal_20261119112048.pdf#page=30",
      "checked": "2026-12-13"
    }
  ],
  "PA": [
    {
      "id": "review-20261213-rl-pa-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "Panama's environment ministry publishes its remit for personal and CITES permits for import, export and re-export of covered fauna and flora.",
      "scope": "Panama protected specimens at the border",
      "type": "Sourced travel guidance",
      "authority": "Panama Ministry of Environment",
      "url": "https://www.miambiente.gob.pa/ma-documentos/manuales_de_procedimientos/MANUAL_DE_ORGANIZACION_Y_FUNCIONES_DE_LA_ANAM.pdf#page=114",
      "checked": "2026-12-13"
    }
  ],
  "BJ": [
    {
      "id": "review-20261213-rl-bj-before_go-cites",
      "phase": "before_go",
      "title": "Protected wildlife products and souvenirs",
      "text": "Benin's public service catalogue publishes a CITES export permit procedure administered by the forestry authority.",
      "scope": "Benin covered wildlife specimen exports",
      "type": "Sourced travel guidance",
      "authority": "Benin Public Service Catalogue",
      "url": "https://catis.xroad.bj/publicservices/PS01468",
      "checked": "2026-12-13"
    }
  ],
  "GM": [
    {
      "id": "review-20261213-rm-gm-before_go-exit_export",
      "phase": "before_go",
      "title": "Departure paperwork and export controls",
      "text": "The Gambia's currency reporting statute covers people arriving or leaving with amounts prescribed by the Central Bank.",
      "scope": "The Gambia outbound currency reporting",
      "type": "Sourced travel guidance",
      "authority": "Central Bank of The Gambia",
      "url": "https://www.cbg.gm/downloads-file/920931d9-f378-11e9-876c-02e599c15748#page=50",
      "checked": "2026-12-13"
    }
  ],
  "MN": [
    {
      "id": "review-20261213-rm-mn-before_go-exit_export",
      "phase": "before_go",
      "title": "Departure paperwork and export controls",
      "text": "Mongolia's anti-money-laundering law requires travelers crossing the border with over MNT 15 million or equivalent covered currency or instruments to declare them.",
      "scope": "Mongolia outbound monetary instruments under the reporting requirement",
      "type": "Sourced travel guidance",
      "authority": "Mongolia legal information system",
      "url": "https://legalinfo.mn/en/edtl/16758406004751",
      "checked": "2026-12-13"
    }
  ],
  "SI": [
    {
      "id": "review-20261213-rm-si-before_go-electronics",
      "phase": "before_go",
      "title": "Drones, satellite phones, radio and GPS",
      "text": "Travelers normally resident outside the EU customs territory can temporarily bring in personal baggage needed for their stay duty-free. Personal electronics used for the trip may fall under that baggage rule.",
      "scope": "Slovenia, temporary admission for travelers normally resident outside the EU customs territory",
      "type": "Sourced travel guidance",
      "authority": "Financial Administration of Slovenia",
      "url": "https://www.fu.gov.si/en/life_events_individuals/travellers_personal_luggage/",
      "checked": "2026-12-13"
    }
  ]
};
for (const [code, notes] of Object.entries(additions)) {
  (travelRestrictions[code] ??= []).push(...notes);
}

import {entryGuidance} from './entry-guidance.js';
for (const [code,notes] of Object.entries(entryGuidance)) {
  (travelRestrictions[code] ??= []).push(...notes);
}
export { travelRestrictions };
