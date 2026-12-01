import assert from 'node:assert/strict';
import test from 'node:test';
import { statusFor } from '../author.mjs';

test('status defaults to national or ended', () => {
  assert.equal(statusFor({ name: 'a', active: true }), 'national');
  assert.equal(statusFor({ name: 'a', active: false }), 'ended');
});

test('a row can set pilot, regional or scaled-down when active, approved when not', () => {
  assert.equal(statusFor({ name: 'a', active: true, status: 'pilot' }), 'pilot');
  assert.equal(statusFor({ name: 'a', active: false, status: 'approved' }), 'approved');
  assert.throws(() => statusFor({ name: 'a', active: true, status: 'approved' }));
  assert.throws(() => statusFor({ name: 'a', active: false, status: 'pilot' }));
});
