"""Verify expected coverage delta; never accept unrelated changes."""
import csv,json,pathlib,collections
root=pathlib.Path(__file__).resolve().parents[1]
evidence=root/'evidence'
tp=root/'travel-prep/research'
def read(path):return list(csv.DictReader(path.open()))
old=read(evidence/'f16-coverage-before.csv');new=read(tp/'s10-coverage.csv')
candidates=sum([json.loads((root/f'research/s19-{batch}-candidates.json').read_text()) for batch in ('f01', 'f02', 'f03', 'f04', 'f05', 'f06', 'f07', 'f08', 'f09', 'f10', 'f11', 'f12', 'f13', 'f14', 'f15', 'f16')],[])
adds=collections.Counter(x['code'] for x in candidates)
assert [x['destination'] for x in old]==[x['destination'] for x in new]
for a,b in zip(old,new):
 code=a['destination']
 if code not in adds:assert a==b,(code,a,b)
 else:
  assert int(b['sources'])==int(a['sources'])+adds[code],(code,a,b)
  # Existing conflict and undated diagnostics cannot disappear.
  for key in ('conflicts','undated','review_records'):
   assert int(b[key])>=int(a[key]),(code,key,a,b)
  assert set(a['review_topics'].split())<=set(b['review_topics'].split()),(code,a,b)
assert sum(int(x['sources']) for x in new)-sum(int(x['sources']) for x in old)==len(candidates)
before=read(evidence/'f16-review-before.csv')
after=read(tp/'s10-review.csv')
key=lambda x:tuple(x.items())
prior=collections.Counter(map(key,before));current=collections.Counter(map(key,after))
assert not prior-current,prior-current
ids={x['record']['id'] for x in candidates}
assert all(dict(k)['id'] in ids for k in current-prior),current-prior
print(f'Coverage verified: {len(candidates)} cumulative new evidence records, untouched noncandidate rows and preserved old review evidence.')
