"""Audit a nonproduction visa-data refresh. Never mutates either snapshot."""
from pathlib import Path
import argparse, csv, collections, json, hashlib

def read(p):return json.loads(p.read_text())
def digest(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def status(r):
    return tuple(sorted(r.get('options',[]))) if r else ()
def category(old,new):
    if old is None:return 'new_row'
    if new is None:return 'lost_row'
    if status(old)!=status(new):
        return 'known_to_pending' if status(old) and not status(new) else 'pending_to_known' if not status(old) and status(new) else 'classification_changed'
    return 'details_changed'

def report(old,new,out):
    out.mkdir(parents=True,exist_ok=True)
    a,b=read(old/'index.json'),read(new/'index.json')
    assert set(a['sources'])==set(b['sources']), 'source mapping changed'
    assert set(a['passports'])==set(b['passports']), 'passport catalog changed'
    assert set(a['destinations'])<=set(b['destinations']), 'destination catalog lost rows'
    assert a['homeCountries']==b['homeCountries']
    rows=[]; changes=[]; summary=collections.Counter(); errors=[]; integrity=[]
    for code,v in sorted(a['sources'].items()):
        n=b['sources'][code]; x=old/'passports'/f'{code}.json';y=new/'passports'/f'{code}.json'
        oldrules=read(x)['rules'] if x.exists() else {};newrules=read(y)['rules'] if y.exists() else {}
        attempted=bool(n.get('lastAttempt') and n.get('lastAttempt')!=v.get('lastAttempt'))
        fresh=bool(n.get('lastSuccess') and n.get('lastSuccess')!=v.get('lastSuccess') and not n.get('error'))
        retained=not fresh and x.exists() and y.exists() and digest(x)==digest(y)
        if not attempted:integrity.append(f'{code}: no new attempt')
        if not fresh and x.exists() and not retained:integrity.append(f'{code}: failed source altered prior shard')
        if not fresh and not x.exists() and y.exists():integrity.append(f'{code}: failed source created shard')
        if fresh: assert y.exists() and read(y)['lastSuccess']==n['lastSuccess']==n['lastAttempt']
        outcome='refreshed' if fresh else 'failed_retained' if retained else 'failed_unavailable'
        counts=collections.Counter()
        for place in sorted(set(oldrules)|set(newrules)):
            r,s=oldrules.get(place),newrules.get(place)
            if r==s:continue
            k=category(r,s);counts[k]+=1
            changes.append(dict(passport=code,destination=place,category=k,old=r,new=s))
            if not fresh:integrity.append(f'{code}/{place}: failed source changed rule')
        summary.update(counts)
        if n.get('error'):errors.append(dict(passport=code,error=n['error']))
        rows.append(dict(passport=code,outcome=outcome,old_last_success=v.get('lastSuccess',''),new_last_success=n.get('lastSuccess',''),attempt=n.get('lastAttempt',''),error=n.get('error',''),source=n['url'],old_rules=len(oldrules),new_rules=len(newrules),**{k:counts[k] for k in ['new_row','lost_row','known_to_pending','pending_to_known','classification_changed','details_changed']}))
    with (out/'source-outcomes.csv').open('w',newline='') as h:
        w=csv.DictWriter(h,fieldnames=list(rows[0]));w.writeheader();w.writerows(rows)
    with (out/'changed-pairs.jsonl').open('w') as h:
        for x in changes:h.write(json.dumps(x,ensure_ascii=False)+'\n')
    outcome=collections.Counter(r['outcome'] for r in rows)
    info=dict(status='integrity_failure' if integrity else 'no_successful_refresh' if not outcome['refreshed'] else 'review_required',baseline_generated=a['generated'],candidate_generated=b['generated'],sources=len(rows),outcomes=dict(outcome),changed_pairs=dict(summary),total_changed_pairs=len(changes),baseline_rule_rows=sum(r['old_rules'] for r in rows),candidate_rule_rows=sum(r['new_rules'] for r in rows),baseline_coverage_issues=len(read(old/'coverage-issues.json')),candidate_coverage_issues=len(read(new/'coverage-issues.json')),new_destinations=sorted(set(b['destinations'])-set(a['destinations'])),integrity_violations=integrity,failed_source_details=errors,refreshed_source_codes=[r['passport'] for r in rows if r['outcome']=='refreshed'],baseline_index_sha256=digest(old/'index.json'),candidate_index_sha256=digest(new/'index.json'),candidate_offline_manifest_sha256=digest(new/'offline-manifest.json'))
    (out/'refresh-summary.json').write_text(json.dumps(info,indent=2)+'\n')
    print('REFRESH_SUMMARY '+json.dumps(info))
    assert not integrity, 'Refresh integrity violations'

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('old',type=Path);p.add_argument('new',type=Path);p.add_argument('out',type=Path);a=p.parse_args();report(a.old,a.new,a.out)
