import { test } from 'node:test';
import assert from 'node:assert/strict';
import { optionsMinutes, MINUTES_PROPOSEES } from '../js/champ-heure.js';

test('minutes proposées : 00 en premier, puis 15, 30, 45', () => {
  assert.deepEqual(MINUTES_PROPOSEES, ['00', '15', '30', '45']);
  assert.deepEqual(optionsMinutes('09:30'), ['00', '15', '30', '45']);
});

test('une minute hors quart d\'heure est gardée (jamais changée en silence)', () => {
  assert.deepEqual(optionsMinutes('09:20'), ['00', '15', '20', '30', '45']);
});
