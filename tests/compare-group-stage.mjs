import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { reviewedRule, refreshGroupEvidence } from '../site/reviewed.js';
import { compare } from '../site/rules.js';
const [oldDir,newDir,deltaFile,outDir] = process.argv.slice(2);
const { reviewedRule: oldReviewed } = await import(pathToFileURL(path.resolve(oldDir,'../reviewed.js')));
const { compare: oldCompare } = await import(pathToFileURL(path.resolve(oldDir,'../rules.js')));
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
function load(dir){
 const idx=read(path.join(dir,'index.json')),result={};
 for(const pc of idx.passports){
  const f=path.join(dir,'passports',pc+'.json');
  result[pc]={...idx.sources[pc],homeCountry:idx.homeCountries.includes(pc)?pc:undefined,...(fs.existsSync(f)?read(f):{})};
 }
 return result;
}
const old=load(oldDir),fresh=load(newDir), rows=read(deltaFile).pairs;
const groups=new Map(refreshGroupEvidence.flatMap(g=>Object.keys(g.labelsByPassport).map(p=>[g.destination+':'+p,g])));
const outcomes=[];
for(const {passport,destination,label} of rows){
 const p={passport,documents:[],facts:{},id:passport,name:passport};
 const prior=oldCompare([p],destination,old).rows[0], next=compare([p],destination,fresh).rows[0];
 const r=reviewedRule(p,destination,fresh[passport]?.rules?.[destination],fresh), g=groups.get(destination+':'+passport);
 const status=next.options.includes('pending')?'pending':'classified';
 outcomes.push({passport,destination,label,old_reviewed_options:oldReviewed(p,destination,old[passport]?.rules?.[destination],old)?.options,
 old_ui_options:prior.options,new_ui_options:next.options,official:r?.official,status,scoped:!!g,conditional:!!g?.verify,
 reason:next.reason,verification:g?.verify});
}
const counts={total:outcomes.length,scoped:0,classified:0,pending:0,conditionalPending:0,unscoped:0,scopedPendingOther:0};
for(const r of outcomes){
 if(r.scoped)counts.scoped++;else counts.unscoped++;
 if(r.status==='classified')counts.classified++;else{counts.pending++;if(r.conditional)counts.conditionalPending++;else if(r.scoped)counts.scopedPendingOther++;}
}
fs.mkdirSync(outDir,{recursive:true});fs.writeFileSync(path.join(outDir,'group-stage-outcomes.json'),JSON.stringify({counts,outcomes},null,2)+'\n');
console.log('GROUP_SUMMARY '+JSON.stringify(counts));
if(outcomes.some(r=>r.scoped&&!r.official||!r.scoped&&r.status==='classified'))process.exitCode=1;
