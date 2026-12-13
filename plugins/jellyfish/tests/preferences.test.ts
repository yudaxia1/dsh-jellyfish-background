import assert from 'node:assert/strict'
import test from 'node:test'
import { DEFAULT_PREFERENCES, normalizeCount, normalizeIntensity, normalizePreferences, parsePreferences } from '../src/client/preferences.ts'

test('settings from older versions keep six jellyfish and their previous swimming rate', () => {
  assert.deepEqual(parsePreferences('{"enabled":true,"intensity":30}'), {
    ...DEFAULT_PREFERENCES, model: '1.0', enabled: true, intensity: 64, brightness: 52, count: 6,
  })
  assert.equal(parsePreferences('{"enabled":true,"intensity":65}').intensity, 92)
  assert.equal(parsePreferences('{"enabled":true,"intensity":100}').intensity, 120)
  assert.equal(parsePreferences('{"enabled":true,"intensity":1}').intensity, 41)
})

test('zero jellyfish is a saved choice, not a request for the default', () => {
  assert.deepEqual(parsePreferences('{"enabled":true,"intensity":0,"count":0}'), {
    ...DEFAULT_PREFERENCES, model: '1.0', enabled: true, intensity: 0, brightness: 29, count: 0,
  })
})

test('numeric preferences stay within their supported ranges as whole numbers', () => {
  assert.equal(normalizeCount(-3), 0)
  assert.equal(normalizeCount(99), 12)
  assert.equal(normalizeCount(4.7), 5)
  assert.equal(normalizeIntensity(-10), 0)
  assert.equal(normalizeIntensity(250), 200)
  assert.equal(normalizeIntensity(63.4), 63)
  assert.deepEqual(normalizePreferences({ brightness: -10, size: 200, stars: 110, transparency: -5 }), {
    ...DEFAULT_PREFERENCES, brightness: 0, size: 150, stars: 100, transparency: 0,
  })
  assert.equal(normalizePreferences({ size: 0 }).size, 50)
})

test('non-numeric and non-finite preferences fall back to usable defaults', () => {
  for (const value of [undefined, null, '0', {}, NaN, Infinity, -Infinity]) {
    assert.equal(normalizeCount(value), 6)
    assert.equal(normalizeIntensity(value), 100)
    assert.deepEqual(normalizePreferences({ brightness: value, size: value, stars: value, transparency: value }), DEFAULT_PREFERENCES)
  }
  assert.deepEqual(parsePreferences('{"enabled":true,"intensity":"100","count":"12"}'), {
    ...DEFAULT_PREFERENCES, model: '1.0', enabled: true, intensity: 92, count: 6,
  })
})

test('damaged or non-object saved settings disable the effect with safe defaults', () => {
  for (const raw of ['{broken', 'null', 'false', '42', '"enabled"', '[]']) {
    assert.deepEqual(parsePreferences(raw), { ...DEFAULT_PREFERENCES, enabled: false })
  }
  assert.deepEqual(parsePreferences(null), DEFAULT_PREFERENCES)
})

test('a disabled background stays disabled when its count is restored', () => {
  assert.deepEqual(parsePreferences('{"enabled":false,"intensity":80,"count":9}'), {
    ...DEFAULT_PREFERENCES, model: '1.0', enabled: false, intensity: 104, brightness: 92, count: 9,
  })
  assert.equal(parsePreferences('{"enabled":"true","count":9}').enabled, false)
})

test('versioned speed is not converted again when preferences are saved and restored', () => {
  const settings = { ...DEFAULT_PREFERENCES, enabled: false, intensity: 65, count: 0, brightness: 0, stars: 0, transparency: 0, size: 50 }
  const raw = JSON.stringify({ version: 2, ...settings })
  assert.deepEqual(parsePreferences(raw), settings)
  assert.equal(parsePreferences('{"version":2,"enabled":true,"intensity":30}').intensity, 30)
})

test('new control fields identify current settings even without a version marker', () => {
  assert.deepEqual(parsePreferences('{"enabled":true,"intensity":40,"brightness":20,"count":3}'), {
    ...DEFAULT_PREFERENCES, intensity: 40, brightness: 20, count: 3,
  })
})

test('normalizing current partial controls uses current defaults rather than legacy defaults', () => {
  assert.deepEqual(normalizePreferences({}), DEFAULT_PREFERENCES)
  assert.equal(normalizePreferences({ intensity: 170 }).intensity, 170)
  assert.equal(normalizePreferences({ enabled: false }).enabled, false)
  assert.equal(normalizePreferences({ enabled: 'true' }).enabled, false)
})

test('new installs use luminous jellyfish while v0.1 settings retain the classic model and glow', () => {
  assert.equal(parsePreferences(null).model, '2.0')
  const migrated = parsePreferences('{"enabled":true,"intensity":65,"count":4}')
  assert.equal(migrated.model, '1.0')
  assert.equal(migrated.brightness, 80)
  assert.equal(parsePreferences('{"enabled":false,"intensity":0}').brightness, 29)
  assert.equal(parsePreferences('{"enabled":true,"intensity":100}').brightness, 100)
})

test('both model selections survive a versioned save without legacy conversion', () => {
  for (const model of ['1.0', '2.0'] as const) {
    const settings = { ...DEFAULT_PREFERENCES, enabled: false, model, intensity: 67, brightness: 35, count: 0 }
    assert.deepEqual(parsePreferences(JSON.stringify({ version: 2, ...settings })), settings)
    assert.equal(normalizePreferences({ model }).model, model)
  }
  assert.equal(normalizePreferences({ model: 'other' }).model, '2.0')
  assert.equal(parsePreferences('{"model":"1.0","intensity":67}').intensity, 67)
  assert.equal(parsePreferences('{"version":2,"enabled":true,"intensity":67}').model, '2.0')
})
