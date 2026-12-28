import fs from 'node:fs';
import path from 'node:path';
import { reviewedRule } from '../site/reviewed.js';
import { pathToFileURL } from 'node:url';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const [oldDir,newDir,out]=process.argv.slice(2);
const { reviewedRule: originalReviewed } = await import(pathToFileURL(path.resolve(oldDir,'../reviewed.js')));
function data(dir){
 const index=read(path.join(dir,'index.json')), result={};
 for(const code of index.passports){
   const f=path.join(dir,'passports',code+'.json');
   result[code]={...index.sources[code],homeCountry:index.homeCountries.includes(code)?code:undefined,...(fs.existsSync(f)?read(f):{})};
 }
 return {index,result};
}
const a=data(oldDir),b=data(newDir), changed=[];
let protectedPairs=0, newlyOfficial=0, audited=0;
const relevant=r=>JSON.stringify({options:r?.options?.slice().sort(),reason:r?.reason,official:r?.official,stay:r?.stay,fee:r?.fee,condition:r?.condition,controls:r?.controls,viaDocument:r?.viaDocument});
for(const pc of a.index.passports)for(const dest of a.index.destinations){
 const p={passport:pc,documents:[],facts:{}};
 const old=a.result[pc]?.rules?.[dest], neu=b.result[pc]?.rules?.[dest];
 const x=originalReviewed(p,dest,old,a.result), y=reviewedRule(p,dest,neu,b.result);
 audited++;
 if(x?.official){
  protectedPairs++;
  if(relevant(x)!==relevant(y))changed.push({passport:pc,destination:dest,old:JSON.parse(relevant(x)),new:JSON.parse(relevant(y))});
 }else if(y?.official)newlyOfficial++;
}
const result={audited_pairs:audited,previous_official_pairs:protectedPairs,changed_official_outputs:changed.length,newly_official:newlyOfficial,ordinary_passport_no_documents_only:true,changes:changed};
fs.writeFileSync(path.join(out,'reviewed-output-diff.json'),JSON.stringify(result,null,2)+'\n');
console.log('REVIEWED_SUMMARY '+JSON.stringify({...result,changes:undefined}));

const approvedNewHainan=read(new URL('./fixtures/s19-raw-new-39.json',import.meta.url)).filter(r=>r.approvedPendingToFree===true);
const approvedChina=read(new URL('./fixtures/s19-raw-china-73.json',import.meta.url)).find(r=>r.passport==='RU' && r.approvedPendingToFree===true);
const approvedUpgrade=x=>(x.destination==='CN' && x.passport==='RU' && JSON.stringify(x.old.options)===JSON.stringify(['pending']) && JSON.stringify(x.new.options)===JSON.stringify(['free']) && x.new.official===approvedChina?.result.official && x.new.stay===approvedChina?.result.stay) || (x.destination==='X-HAINAN' && ['BH','GD','KW'].includes(x.passport) &&
  JSON.stringify(x.old.options)===JSON.stringify(['pending']) && JSON.stringify(x.new.options)===JSON.stringify(['free']) &&
  approvedNewHainan.some(r=>r.passport===x.passport && r.destination===x.destination && r.result.official===x.new.official && r.result.stay===x.new.stay));
if (changed.some(x=>!x.new.official || (JSON.stringify(x.old.options)!==JSON.stringify(x.new.options) && !approvedUpgrade(x)))) { console.error('Previously reviewed status or backing regressed'); process.exitCode=1; }
