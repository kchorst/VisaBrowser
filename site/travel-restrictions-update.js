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
  ]
};
for (const [code, notes] of Object.entries(additions)) {
  (travelRestrictions[code] ??= []).push(...notes);
}

export { travelRestrictions };
