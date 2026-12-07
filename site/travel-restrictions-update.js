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
  ]
};
for (const [code, notes] of Object.entries(additions)) {
  (travelRestrictions[code] ??= []).push(...notes);
}

export { travelRestrictions };
