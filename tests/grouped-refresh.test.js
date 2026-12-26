import test from 'node:test';
import assert from 'node:assert/strict';
import { reviewedRule, refreshGroupEvidence } from '../site/reviewed.js';
const passenger = (passport,facts={},documents=[])=>({passport,facts,documents});
const pending = sourceText => ({sourceText, notes:[], reason:`Wikipedia lists “${sourceText}”. The tourist entry status needs review.`});
test('Each grouped route is nationality- and exact captured label-scoped, official-backed and conservatively conditional', () => {
  const seen = new Set();
  for(const g of refreshGroupEvidence)for(const [p,label] of Object.entries(g.labelsByPassport)){
    const key=g.destination+':'+p;
    assert.ok(!seen.has(key),key);seen.add(key);
    const raw=pending(label), r=reviewedRule(passenger(p),g.destination,raw,{});
    assert.equal(r.official,g.official,key);
    assert.deepEqual(r.options,g.verify||g.expires&&Date.now()>=Date.parse(g.expires)?['pending']:g.options,key);
    if(g.verify){
      assert.equal(r.questions[0].field,'s19:'+key,key);
      assert.deepEqual(reviewedRule(passenger(p,{['s19:'+key]:'yes'}),g.destination,raw,{}).options,g.options,key);
    }
    // A source that explicitly conflicts or changes label cannot use the group fallback.
    const wrong={...raw,reason:'Conflicting eligibility'};
    const conflictResult=reviewedRule(passenger(p),g.destination,wrong,{});
    if(g.replaceGenericZA)assert.deepEqual(conflictResult.options,['pending'],key);else assert.equal(conflictResult.reason,wrong.reason,key);
    const changed=pending('Unverified different label');
    assert.equal(reviewedRule(passenger(p),g.destination,changed,{}).reason,changed.reason,key);
    const denied={...raw,options:['advance'],reason:undefined};
    assert.deepEqual(reviewedRule(passenger(p),g.destination,denied,{}).options,g.replaceGenericZA?['pending']:['advance'],key);
    const conflict={...raw,notes:['Visa required.']};
    const conflictingNote=reviewedRule(passenger(p),g.destination,conflict,{});
    if(g.replaceGenericZA)assert.deepEqual(conflictingNote.options,['pending'],key);else assert.equal(conflictingNote.reason,conflict.reason,key);
    if(g.options.includes('free'))assert.ok(g.flags?.length||g.condition,key);
  }
});
test('No generic ETA promotion for unreviewed nationality or withheld passport type',()=>{
  for(const [p,d,label] of [['PS','KE','Electronic Travel Authorisation'],['CN','KN','Electronic Travel Authorisation'],['TW','CA','Electronic Travel Authority']]){
    const raw=pending(label);
    assert.equal(reviewedRule(passenger(p),d,raw,{}).reason,raw.reason);
  }
});

test('Three priority cases have passport-specific official evidence and restrictions',()=>{
 for(const p of ['AG','LC']){
   const r=reviewedRule(passenger(p),'GH',pending('Electronic Travel Authorisation (ETA)'),{});
   assert.deepEqual(r.options,['free']); assert.match(r.flags.join(' '),/ETA before travel/);
   assert.match(r.condition,/90 days/); assert.ok(r.official);
 }
 const so=reviewedRule(passenger('SO'),'AU',pending('Admission restricted'),{});
 assert.deepEqual(so.options,['denied']); assert.match(so.condition,/4021\(b\)/);
 assert.match(so.condition,/not a blanket nationality ban/); assert.ok(so.official);
});

test('Exact Ghana checker routes require ETA and do not assume blanket eligibility',()=>{
  for(const p of 'AO BB BI BS CD CF CG CM DJ DM DZ EG ER ET GA GD GQ GY JM KE KM KN LS MG MR MU MW MZ NA RW SC SD SG SO SS SZ TD TN TT TZ UG VC ZA ZM ZW'.split(' ')){
    const label=p==='DZ'?'ETA (Electronic travel authorization)':'Electronic Travel Authorisation (ETA)';
    const raw=pending(label), r=reviewedRule(passenger(p),'GH',raw,{});
    assert.deepEqual(r.options,['free'],p);assert.equal(r.official,'https://evisa.immigration.gov.gh/visa-information',p);
    assert.match(r.flags.join(' '),/ETA before travel/);assert.match(r.condition,/Confirm the authorized stay/);
  }
  const raw=pending('Electronic Travel Authorisation (ETA)');
  assert.equal(reviewedRule(passenger('CN'),'GH',raw,{}).reason,raw.reason);
});
