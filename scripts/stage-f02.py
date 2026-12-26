"""Cumulative F01 + F02 staging. Add F02 only after the tested F01 append."""
import json,pathlib,collections,hashlib
root=pathlib.Path(__file__).resolve().parents[1]
review=json.loads((root/'research/s19-f02-review.json').read_text())
candidates=json.loads((root/'research/s19-f02-candidates.json').read_text())
prior=json.loads((root/'research/s19-f01-candidates.json').read_text())
assert [r['rank'] for r in review]==list(range(51,101))
assert {x['rank'] for x in candidates}=={x['rank'] for x in review if x['decision']=='candidate'}
assert len({x['record']['id'] for x in prior+candidates})==len(prior+candidates)
report={}
for app,prefix,marker,collection in [
 ('TP',root/'travel-prep','})();','globalThis.travelRestrictions'),
 ('VB',root/'site','export { travelRestrictions };','travelRestrictions')]:
 base=(prefix/'travel-restrictions.js').read_text()
 update_path=prefix/'travel-restrictions-update.js';before=update_path.read_text()
 assert before.count(marker)==1 and 'const f02Additions' not in before and 'const f01Additions' in before
 base_json=json.loads(base[base.index('{'):base.rindex('}')+1])
 def additions(var):
  start=before.index('const '+var+' = {')+len('const '+var+' = ')
  return json.JSONDecoder().raw_decode(before[start:])[0]
 existing=additions('additions');f01=additions('f01Additions')
 expected=collections.defaultdict(list)
 for x in prior:
  if app=='TP' or x['apps']=='TP+VB':expected[x['code']].append(x['record'])
 assert f01==expected
 all_records=[(code,r) for d in (base_json,existing,f01) for code,rr in d.items() for r in rr]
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
  new[code].append(r);ids.add(r['id'])
 for x in review:
  if x['decision']=='retain_existing' and app=='TP':
   assert all(i in ids for i in x['existing_ids']),x['rank']
 insertion='const f02Additions = '+json.dumps(new,ensure_ascii=False,indent=2)+';\nfor (const [code, notes] of Object.entries(f02Additions)) {\n  ('+collection+'[code] ??= []).push(...notes);\n}\n\n'
 after=before.replace(marker,insertion+marker)
 assert after.replace(insertion,'',1)==before
 update_path.write_text(after)
 assert (prefix/'travel-restrictions.js').read_text()==base
 report[app]={'preserved_original_and_F01_records':len(all_records),'added_F01':sum(map(len,f01.values())),'added_F02':sum(map(len,new.values())),'prior_update_sha256':hashlib.sha256(before.encode()).hexdigest(),'candidate_update_sha256':hashlib.sha256(after.encode()).hexdigest()}
 assert report[app]['added_F02']==sum(app=='TP' or x['apps']=='TP+VB' for x in candidates)
out=root/'evidence';out.mkdir(exist_ok=True)
(out/'f02-stage-counts.json').write_text(json.dumps(report,indent=2)+'\n')
print(report)
