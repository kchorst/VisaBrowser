"""Execute each acceptance independently against the exact captured refresh candidate."""
from browser_acceptance import *
import traceback

def audit():
    results=[]
    with TemporaryDirectory() as folder, sync_playwright() as playwright:
        site=Path(folder)/'VisaBrowser'
        shutil.copytree(ROOT/'site',site)
        with ThreadingHTTPServer(('127.0.0.1',0),partial(QuietHandler,directory=folder)) as server:
            Thread(target=server.serve_forever,daemon=True).start()
            browser=playwright.chromium.launch(executable_path=os.environ.get('VISABROWSER_CHROMIUM'))
            try:
                base=f'http://127.0.0.1:{server.server_port}/VisaBrowser/'
                for check in (fixture,deep_link_first_visit,real_country_journeys,production,ghana_health_notice,tourist_document_notices,p2_findings_in_result_and_copy,app_update):
                    try:
                        check(browser,base,site) if check is app_update else check(browser,base)
                    except Exception as e:
                        results.append({'test':check.__name__,'status':'fail','error':str(e)[:3000]})
                        print('BROWSER_FAIL '+check.__name__+' '+str(e)[:3000],flush=True)
                    else:
                        results.append({'test':check.__name__,'status':'pass'})
                        print('BROWSER_PASS '+check.__name__,flush=True)
                    finally:
                        for ctx in browser.contexts:ctx.close()
            finally:
                browser.close();server.shutdown()
    p=Path('browser-audit-results.json');p.write_text(json.dumps(results,indent=2)+'\n')
    print('BROWSER_SUMMARY '+json.dumps([{'test':x['test'],'status':x['status']} for x in results]),flush=True)
    if any(x['status']=='fail' for x in results):raise SystemExit(1)
if __name__=='__main__':audit()
