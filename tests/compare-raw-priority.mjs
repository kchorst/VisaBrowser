import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {reviewedRule,rawPriorityEvidence} from '../site/reviewed.js';
import {compare} from '../site/rules.js';
const [oldDir,newDir,previousStage,outDir,fixtureName,expectedCount]=process.argv.slice(2);
const {reviewedRule: previous}=await import(pathToFileURL(path.resolve(previousStage,'reviewed.js')));
const {compare: previousCompare}=await import(pathToFileURL(path.resolve(previousStage,'rules.js')));
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const fixtureSpec=read(new URL('./fixtures/'+fixtureName,import.meta.url));
const fixture=Array.isArray(fixtureSpec)?fixtureSpec:fixtureSpec.include.flatMap(name=>read(new URL('./fixtures/'+name,import.meta.url)));
function load(dir){
 const index=read(path.join(dir,'index.json')),data={};
 for(const pc of index.passports){
  const f=path.join(dir,'passports',pc+'.json');
  data[pc]={...index.sources[pc],homeCountry:index.homeCountries.includes(pc)?pc:undefined,...(fs.existsSync(f)?read(f):{})};
 }
 return {index,data};
}
const old=load(oldDir),fresh=load(newDir),data=fresh.data;
const rows=[], target=new Set(fixture.map(r=>r.passport+':'+r.destination));
assert.equal(target.size,Number(expectedCount));
assert.equal(rawPriorityEvidence.length,434);
const passenger=passport=>({passport,documents:[],facts:{},id:passport,name:passport});
for(const row of fixture){
 const {passport,destination,new:raw,result,verify,expires}=row;
 const p=passenger(passport),base=data[passport].rules[destination];
 assert.deepEqual(row.allowMissing ? (base??null) : base,raw,'wrong captured rule');
 assert.equal(rawPriorityEvidence.find(r=>r.passport===passport&&r.destination===destination).result.official,result.official);
 const prior=previous(p,destination,base,data),next=reviewedRule(p,destination,base,data);
 const overridden=JSON.stringify(prior)!==JSON.stringify(next);
 const ui=compare([p],destination,data).rows[0],priorUi=previousCompare([p],destination,data).rows[0];
 if(overridden){
   assert.equal(next.official,result.official);
   assert.deepEqual(ui.options,verify?['pending']:result.options);
   if(verify){
     const confirmed={...p,facts:{[row.verifyField ?? 's19:raw:'+destination+':'+passport]:'yes'}};
     assert.deepEqual(compare([confirmed],destination,data).rows[0].options,result.options);
   }
   if(expires){
     const clock=Date.now;
     try{
       Date.now=()=>Date.parse(expires)+1;
       const confirmed={...p,facts:{[row.verifyField ?? 's19:raw:'+destination+':'+passport]:'yes'}};
       assert.deepEqual(reviewedRule(confirmed,destination,base,data).options,['pending']);
     }finally{Date.now=clock;}
   }
 }else{
   assert.ok(prior!==base||prior?.official,'unreviewed raw row escaped guard');
 }
 // A change to any source field must disable the exact-match rule, as must a document-specific context.
 const altered={...base,notes:[...(base?.notes??[]),'synthetic changed source revision']};
 assert.deepEqual(reviewedRule(p,destination,altered,data),previous(p,destination,altered,data));
 if(row.supersedesChinaVisit){
   for(const route of ['24h','240h']){
     const transit={...p,facts:{'china:route':route}};
     assert.deepEqual(reviewedRule(transit,destination,base,data),previous(transit,destination,base,data),'transit controls changed');
   }
 }
 if(row.supersedesIranMainland){
   for(const route of ['kish','qeshm']){
     const island={...p,facts:{'iran:route':route}};
     assert.deepEqual(reviewedRule(island,destination,base,data),previous(island,destination,base,data),'Iran regional route changed');
   }
   assert.ok(next.controls.some(c=>c.field==='iran:route'),'Iran route selector missing');
 }
 const withDoc={...p,documents:[{id:'test',issuer:'US',type:'visa',valid:true}]};
 assert.deepEqual(reviewedRule(withDoc,destination,base,data),previous(withDoc,destination,base,data));
 rows.push({passport,destination,disposition:row.disposition,priorOptions:priorUi.options,uiOptions:ui.options,
   official:next?.official,overridden,reason:ui.reason});
}
let compared=0,changed=0;
for(const passport of fresh.index.passports)for(const destination of fresh.index.destinations){
 const p=passenger(passport),base=data[passport]?.rules?.[destination];
 compared++;
 if(JSON.stringify(previous(p,destination,base,data))!==JSON.stringify(reviewedRule(p,destination,base,data))){
   changed++;
   assert.ok(target.has(passport+':'+destination),'change outside exact scope');
 }
}
const counts={total:rows.length,compared,changed,protected:rows.filter(r=>!r.overridden).length,
 classified:rows.filter(r=>!r.uiOptions.includes('pending')).length,pending:rows.filter(r=>r.uiOptions.includes('pending')).length};
fs.mkdirSync(outDir,{recursive:true});fs.writeFileSync(path.join(outDir,fixtureName.replace('.json','-outcomes.json')),JSON.stringify({counts,rows},null,2)+'\n');
console.log('RAW_PRIORITY_SUMMARY '+JSON.stringify(counts));
