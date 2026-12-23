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
    assert.equal(reviewedRule(passenger(p),g.destination,wrong,{}).reason,wrong.reason,key);
    const changed=pending('Unverified different label');
    assert.equal(reviewedRule(passenger(p),g.destination,changed,{}).reason,changed.reason,key);
    const denied={...raw,options:['advance'],reason:undefined};
    assert.deepEqual(reviewedRule(passenger(p),g.destination,denied,{}).options,['advance'],key);
    const conflict={...raw,notes:['Visa required.']};
    assert.equal(reviewedRule(passenger(p),g.destination,conflict,{}).reason,conflict.reason,key);
    if(g.options.includes('free'))assert.ok(g.flags?.length||g.condition,key);
  }
});
test('No generic ETA promotion for unreviewed nationality or withheld passport type',()=>{
  for(const [p,d,label] of [['PS','KE','Electronic Travel Authorisation'],['CN','KN','Electronic Travel Authorisation'],['LC','GH','Electronic Travel Authorisation (ETA)'],['SO','AU','Admission restricted'],['TW','CA','Electronic Travel Authority']]){
    const raw=pending(label);
    assert.equal(reviewedRule(passenger(p),d,raw,{}).reason,raw.reason);
  }
});
