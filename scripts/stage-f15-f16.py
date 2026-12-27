"""Cumulative F15–F16 staging, preserving all preceding candidates and original data."""
import json,pathlib,collections,hashlib,sys
batch=sys.argv[1]; num=int(batch[1:]); assert 15<=num<=16
predecessors=[f"f{i:02}" for i in range(1,num)]
root=pathlib.Path(__file__).resolve().parents[1]
review=json.loads((root/f'research/s19-{batch}-review.json').read_text())
candidates=json.loads((root/f'research/s19-{batch}-candidates.json').read_text())
prior=sum([json.loads((root/f'research/s19-{b}-candidates.json').read_text()) for b in predecessors],[])
assert [r['rank'] for r in review]==list(range((num-1)*50+1,min(num*50,787)+1))
assert {x['rank'] for x in candidates}=={x['rank'] for x in review if x['decision']=='candidate'}
assert len({x['record']['id'] for x in prior+candidates})==len(prior+candidates)
report={}
for app,prefix,marker,collection in [
 ('TP',root/'travel-prep','})();','globalThis.travelRestrictions'),
 ('VB',root/'site','export { travelRestrictions };','travelRestrictions')]:
 base=(prefix/'travel-restrictions.js').read_text()
 update_path=prefix/'travel-restrictions-update.js';before=update_path.read_text()
 assert before.count(marker)==1 and 'const '+batch+'Additions' not in before
 base_json=json.loads(base[base.index('{'):base.rindex('}')+1])
 def additions(var):
  start=before.index('const '+var+' = {')+len('const '+var+' = ')
  return json.JSONDecoder().raw_decode(before[start:])[0]
 existing=additions('additions'); previous=[additions(b+'Additions') if 'const '+b+'Additions' in before else {} for b in predecessors]
 for i,actual in enumerate(previous,1):
  expected=collections.defaultdict(list)
  for x in prior:
   if (x['rank']-1)//50+1==i and (app=='TP' or x['apps']=='TP+VB'):expected[x['code']].append(x['record'])
  assert actual==expected
 all_records=[(code,r) for d in [base_json,existing]+previous for code,rr in d.items() for r in rr]
 ids={r['id'] for _,r in all_records}
 new=collections.defaultdict(list)
 for x in candidates:
  if app=='VB' and x['apps']!='TP+VB':continue
  code,r=x['code'],x['record']
  assert r['id'] not in ids
  assert all(isinstance(v,str) and v for v in r.values())
  assert r['url'].startswith('https://')
  assert set(r)=={'id','phase','title','text','scope','type','authority','url','checked'}
  assert not any(c==code and old['text'].strip()==r['text'].strip() for c,old in all_records)
  new[code].append(r);ids.add(r['id']);all_records.append((code,r))
 for x in review:
  if x['decision']=='retain_existing' and app=='TP':
   assert all(i in ids for i in x['existing_ids']),x['rank']
 insertion='const '+batch+'Additions = '+json.dumps(new,ensure_ascii=False,indent=2)+';\nfor (const [code, notes] of Object.entries('+batch+'Additions)) {\n  ('+collection+'[code] ??= []).push(...notes);\n}\n\n'
 after=before.replace(marker,insertion+marker) if new else before
 assert after.replace(insertion,'',1)==before
 if new: update_path.write_text(after)
 else: assert update_path.read_text()==before
 assert (prefix/'travel-restrictions.js').read_text()==base
 report[app]={'preserved_original_and_prior_records':len(all_records)-sum(map(len,new.values())),**{'added_'+b:sum(map(len,d.values())) for b,d in zip(predecessors,previous)},'added_'+batch:sum(map(len,new.values())),'prior_update_sha256':hashlib.sha256(before.encode()).hexdigest(),'candidate_update_sha256':hashlib.sha256(after.encode()).hexdigest()}
 assert report[app]['added_'+batch]==sum(app=='TP' or x['apps']=='TP+VB' for x in candidates)
out=root/'evidence';out.mkdir(exist_ok=True)
(out/f'{batch}-stage-counts.json').write_text(json.dumps(report,indent=2)+'\n')
print(report)
