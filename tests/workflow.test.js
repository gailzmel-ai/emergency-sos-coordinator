const assert = require('node:assert/strict');
const W = require('../workflow.js');
const a = W.createAlert('a', 1, 1000);
assert.equal(a.status, 'New');
assert.equal(a.facilityId, 'clinic-a');
assert.ok(W.validAlert(a));
assert.throws(() => W.createAlert('missing', 1, 1000), RangeError);
assert.throws(() => W.advanceAlert(a, 999), RangeError);
const acknowledged = W.advanceAlert(a, 2500);
assert.equal(acknowledged.status, 'Acknowledged');
assert.equal(a.status, 'New');
const closed = W.advanceAlert(acknowledged, 3000);
assert.equal(closed.status, 'Closed');
assert.ok(W.validAlert(closed));
assert.throws(() => W.advanceAlert(closed, 4000), RangeError);
assert.equal(W.validAlert({ ...closed, closedAt: 100 }), false);
assert.deepEqual(W.summarize([a, closed]), {
  total: 2, newCount: 1, closed: 1, meanAcknowledgementMs: 1500
});
assert.equal(W.summarize([]).meanAcknowledgementMs, null);
assert.equal(W.toCsv([closed]).split('
').length, 2);
assert.ok(W.toCsv([closed]).includes('1970-01-01T00:00:02.500Z'));
console.log('Workflow tests passed.');
