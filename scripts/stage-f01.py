"""Apply additive review candidates to pinned checkout(s), never publish."""
import json, pathlib, collections, hashlib
root=pathlib.Path(__file__).resolve().parents[1]
review=json.loads((root/'research/s19-f01-review.json').read_text())
candidates=json.loads((root/'research/s19-f01-candidates.json').read_text())
assert [r['rank'] for r in review]==list(range(1,51))
assert len(candidates)==16 and {x['rank'] for x in candidates}=={x['rank'] for x in review if x['decision']=='candidate'}
assert len({x['record']['id'] for x in candidates})==len(candidates)
report={}
for app,prefix,marker,collection in [
 ('TP',root/'travel-prep','})();','globalThis.travelRestrictions'),
 ('VB',root/'site','export { travelRestrictions };','travelRestrictions')]:
 base=(prefix/'travel-restrictions.js').read_text()
 update_path=prefix/'travel-restrictions-update.js'
 before=update_path.read_text()
 assert before.count(marker)==1 and 'const f01Additions' not in before
 base_json=json.loads(base[base.index('{'):base.rindex('}')+1])
 start=before.index('const additions = {')+len('const additions = ')
 existing=json.JSONDecoder().raw_decode(before[start:])[0]
 all_records=[(code,r) for d in (base_json,existing) for code,rr in d.items() for r in rr]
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
  new[code].append(r)
  ids.add(r['id'])
 insertion='const f01Additions = '+json.dumps(new,ensure_ascii=False,indent=2)+';\nfor (const [code, notes] of Object.entries(f01Additions)) {\n  ('+collection+'[code] ??= []).push(...notes);\n}\n\n'
 after=before.replace(marker,insertion+marker)
 assert after.replace(insertion,'',1)==before
 update_path.write_text(after)
 assert (prefix/'travel-restrictions.js').read_text()==base
 report[app]={'preserved_original_records':len(all_records),'added':sum(map(len,new.values())),'prior_update_sha256':hashlib.sha256(before.encode()).hexdigest(),'candidate_update_sha256':hashlib.sha256(after.encode()).hexdigest()}
 assert report[app]['added']==(16 if app=='TP' else 11)
out=root/'evidence'
out.mkdir(exist_ok=True)
(out/'f01-stage-counts.json').write_text(json.dumps(report,indent=2)+'\n')
print(report)
