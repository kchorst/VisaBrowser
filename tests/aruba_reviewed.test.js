import assert from 'node:assert/strict';
import { test } from 'node:test';
import { reviewedRule } from '../site/reviewed.js';
import { firstScanEntryAlerts } from '../site/first-scan-alerts.js';

test('BR–Aruba reviewed rule retains ordinary visa status and directs travelers to current arrival procedure', () => {
  const r = reviewedRule({passport:'BR', documents:[], facts:{}},'AW',{},{});
  assert.deepEqual(r.options,['free']);
  assert.equal(r.official,'https://www.aruba.com/br/planeje-sua-visita/requisitos-para-turistas-na-entrada-a-aruba');
  assert.deepEqual(r.notes,['Check proof of yellow fever vaccination and other arrival requirements before travel.']);
  assert.deepEqual(r.flags,['Check current Aruba pre-travel authorization before departure']);
  const notes=firstScanEntryAlerts.notes.AW;
  const a=notes.find(n=>n.id==='aruba-air-ed-card-fee-AW');
  assert.equal(notes.filter(n=>n.id===a.id).length,1);
  assert.equal(r.routes[0].url,a.url);
  assert.match(a.text,/January 7/);
  assert.match(a.text,/fee exemption does not necessarily exempt registration/);
});
