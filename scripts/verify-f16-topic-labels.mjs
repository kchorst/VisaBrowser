import fs from 'node:fs';
import { organizeGuidance } from '../travel-prep/travel-topics.mjs';
for (const batch of ['f01', 'f02', 'f03', 'f04', 'f05', 'f06', 'f07', 'f08', 'f09', 'f10', 'f11', 'f12', 'f13', 'f14', 'f15', 'f16']) {
  const rows = JSON.parse(fs.readFileSync(new URL('../research/s19-'+batch+'-candidates.json', import.meta.url), 'utf8'));
  for (const {record} of rows) {
    const buckets = organizeGuidance({restrictions:[record], alerts:[]});
    if (buckets.length !== 1 || buckets[0].items[0].evidence[0].note.id !== record.id) {
      throw new Error('Incorrect guidance mapping for '+record.id);
    }
  }
  console.log(batch+': '+rows.length+' candidate labels mapped');
}
