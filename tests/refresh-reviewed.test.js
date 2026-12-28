import test from 'node:test';
import assert from 'node:assert/strict';
import { reviewedRule } from '../site/reviewed.js';
const passenger = passport => ({ passport, documents: [], facts: {} });
const unknown = (sourceText, notes = []) => ({
  sourceText, notes, reason: `Wikipedia lists “${sourceText}”. The tourist entry status needs review.`
});
const check = (p,d,base) => reviewedRule(passenger(p),d,base,{});
test('Reviewed Canadian routes survive conservative ETA importer without widening nationality scope', () => {
  const baseline = unknown('eTA / Visa not required');
  for (const p of 'AD AT BB BE BG BN CH CL CY CZ DE DK EE ES FI FR GR HU IE IS IT LI LT LU LV MC MT NL NO NZ PL SE SI SK WS'.split(' ')) {
    const rule = check(p,'CA',baseline);
    assert.deepEqual(rule.options,['free'],p);
    assert.match(rule.official,/canada\.ca/);
    assert.match(rule.condition,/land or sea/);
  }
  assert.deepEqual(check('GB','CA',unknown('Electronic Travel Authorization')).options,['free']);
  assert.deepEqual(check('RO','CA',baseline).options,['pending']);
  assert.match(check('RO','CA',baseline).reason,/electronic passport/);
  assert.equal(check('AF','CA',baseline).reason,baseline.reason);
  const conflict = {...baseline, reason:'Conflicting entry rules'};
  assert.equal(check('AD','CA',conflict).reason,conflict.reason);
  assert.equal(check('AD','CA',unknown('eTA / Visa not required',['Visa required.'])).options,undefined);
  assert.deepEqual(check('AD','CA',{options:['advance'],sourceText:'Visa required'}).options,['advance']);
});
test('Israel and NZ restored only for reviewed routes, no generic ETA promotion', () => {
  for (const p of ['US','JP']) {
    const result = check(p,'IL',unknown('Electronic Travel Authorization'));
    assert.deepEqual(result.options,['free']);
    assert.equal(result.reason,undefined);
    assert.match(result.flags.join(' '),/ETA-IL/);
  }
  assert.equal(check('AF','IL',unknown('Electronic Travel Authorization')).options,undefined);
  const nz = check('US','NZ',unknown('Electronic Travel Authority'));
  assert.deepEqual(nz.options,['free']);
  assert.match(nz.flags.join(' '),/NZeTA/);
  assert.equal(check('US','NZ',{options:['advance'],sourceText:'Visa required'}).options[0],'advance');
  assert.equal(check('US','IL',{reason:'Conflicting rule',sourceText:'Electronic Travel Authorization'}).reason,'Conflicting rule');
});
test('Lithuanian Uganda online route retains official approval guidance; unrelated rules unchanged', () => {
  const ug = check('LT','UG',{options:['evisa']});
  assert.deepEqual(ug.options,['evisa']);
  assert.match(ug.official,/immigration\.go\.ug/);
  assert.match(ug.condition,/prior approval/);
  assert.equal(check('LT','UG',{options:['advance']}).official,undefined);
});
