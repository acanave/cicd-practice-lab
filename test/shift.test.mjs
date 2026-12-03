import assert from 'node:assert/strict';
import test from 'node:test';
import { shiftMinutes } from '../src/shift.mjs';

test('daytime shift lasts 480 minutes', () => {
  assert.equal(shiftMinutes(9, 17), 480);
});

test('equal hours give a zero-duration shift', () => {
  assert.equal(shiftMinutes(9, 9), 0);
});

test('overnight shift lasts 480 minutes', () => {
  assert.equal(shiftMinutes(22, 6), 480);
});
