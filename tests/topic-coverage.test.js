import {test} from 'node:test';
import assert from 'node:assert/strict';
import {topicCount} from '../site/topic-coverage.js';
import {firstScanEntryAlerts as scan} from '../site/first-scan-alerts.js';
import {travelRestrictions} from '../site/travel-restrictions-update.js';

test('Coverage uses unique topics from both local feeds and fails closed on unmapped labels', () => {
  let total = 0;
  for (const code of Object.keys(scan.destinations)) {
    const notes = scan.notes[code] ?? [];
    const rules = travelRestrictions[code] ?? [];
    const n = topicCount(notes,rules);
    assert(Number.isInteger(n) && n >= 0 && n <= 35,code);
    assert.equal(topicCount(notes.concat(notes),rules.concat(rules)),n);
    total += n;
  }
  assert(total > 0);
  assert.equal(topicCount([],[]),0);
  assert.equal(topicCount([{category:"unknown"}],[]),null);
});
