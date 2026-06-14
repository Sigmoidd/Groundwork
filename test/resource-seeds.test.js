const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');

const seedData = JSON.parse(fs.readFileSync('assets/okc-public-seeds.json', 'utf8'));
const app = fs.readFileSync('assets/app.js', 'utf8');

test('all public seeds carry a supported resource category and accessibility object', () => {
  const supported = new Set([
    'water',
    'restroom',
    'outlet',
    'shade',
    'tree',
    'garden',
    'fishing',
    'bike_rack',
    'trash_can',
    'business',
  ]);

  assert.equal(seedData.records.length, 2317);

  for (const record of seedData.records) {
    assert.ok(supported.has(record.resource), `${record.id} has unsupported resource ${record.resource}`);
    assert.equal(typeof record.accessibility, 'object', `${record.id} is missing accessibility`);
    assert.equal(typeof record.accessibility.adaStatus, 'string');
    assert.equal(typeof record.accessibility.wheelchairAccess, 'string');
    assert.equal(typeof record.accessibility.pathSurface, 'string');
  }
});

test('resource filters compare against the seed resource field', () => {
  assert.match(app, /return item\.resource === typeValue;/);
  assert.match(app, /citySeedResources\.map\(resource => normalizeResourceRecord/);
});

test('map pin popups show category and accessibility', () => {
  assert.match(app, /<b>Type:<\/b>.*RESOURCE_LABELS\[item\.resource\]/);
  assert.match(app, /<b>Accessibility:<\/b>.*getAccessibilityLabel\(item\.accessibility\.adaStatus\)/s);
  assert.match(app, /getAccessibilityLabel\(item\.accessibility\.wheelchairAccess\)/);
  assert.match(app, /getSurfaceLabel\(item\.accessibility\.pathSurface\)/);
});
