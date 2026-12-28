const test = require('node:test');
const assert = require('node:assert/strict');
const { databaseService: db } = require('../out/db/databaseService');
const { findOfflineMatch } = require('../out/services/offlineDatabase');
test('explicit suffix takes precedence over active editor', () => {
  assert.equal(findOfflineMatch('histogram,r', 'python').language, 'r');
  assert.equal(findOfflineMatch('bar plot,py', 'r').language, 'python');
});
test('query boundaries and catalog filters', () => {
  assert.deepEqual(db.search('???'), []);
  assert.deepEqual(db.search('binary search', {limit:0}), []);
  const first = db.search('binary search', {language:'c'})[0];
  assert.ok(first.code.trim());
  assert.deepEqual(db.search(first.title, {difficulty:'invalid'}), []);
});
