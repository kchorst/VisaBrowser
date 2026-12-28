import fs from 'node:fs';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { compare } from '../site/rules.js';
import { reviewedRule } from '../site/reviewed.js';
const rows=JSON.parse(fs.readFileSync(new URL('./fixtures/mongolia-expiry.json',import.meta.url)));
const target=new Set('AT BE HU GR DK ES IT LV LT LI LU MT NL PL PT SK SI FI FR HR CZ SE EE NO IS CH BG IE CY RO MC GB AU NZ KR'.split(' '));
test('Mongolia: local date, target set, source and independent routes', () => {
 assert.equal(target.size,35);assert.equal(rows.length,39);
 const now=Date.now; let tests=0,changes=0;
 try {
   for(const time of ['2026-12-31T15:59:59.999Z','2026-12-31T16:00:00.000Z','2027-01-01T00:00:00.000Z']){
    Date.now=()=>Date.parse(time);
    for(const row of rows)for(const fresh of [false,true])for(const docs of [[],[{issuer:'US',type:'visa',valid:true}]]){
     const passenger={id:'p',name:'Test',passport:row.code,documents:docs};
     const data={[row.code]:{lastSuccess:fresh?new Date(Date.now()).toISOString():row.lastSuccess,rules:{MN:row.rule}}};
     const actual=compare([passenger],'MN',data).rows[0];
     if(Date.now()>=Date.parse('2027-01-01T00:00:00+08:00')&&target.has(row.code)){
       assert.deepEqual(actual.options,['pending']);assert.match(actual.reason,/December 31, 2026/);
       assert.match(actual.reason,/does not mean an advance visa/);
       assert.ok(actual.official.startsWith('https://immigration.gov.mn/'));
       if(row.code==='KR') assert.match(actual.reason,/report citing the Korean Embassy/);
       else assert.match(actual.reason,/last verified temporary/);
       changes++;
     } else assert.deepEqual(reviewedRule(passenger,'MN',row.rule,data),row.rule);
     tests++;
     for(const alternative of ['arrival','evisa','advance']){
      assert.deepEqual(reviewedRule(passenger,'MN',{options:[alternative]},data),{options:[alternative]}); tests++;
      if(Date.now()>=Date.parse('2027-01-01T00:00:00+08:00')&&target.has(row.code)) {
        assert.deepEqual(reviewedRule(passenger,'MN',{options:['free',alternative]},data).options,['pending',alternative]); tests++;
      }
     }
    }
   }
 } finally { Date.now=now; }
 assert.equal(changes,280);
 assert.equal(tests,2712);
});
