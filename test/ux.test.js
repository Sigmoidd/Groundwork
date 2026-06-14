const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');

const html = fs.readFileSync('index.html', 'utf8');
const app = fs.readFileSync('assets/app.js', 'utf8');

function getRoutesFromApp() {
  const match = app.match(/const routes = \[([^\]]+)\];/);
  assert.ok(match, 'app route registry should exist');
  return Array.from(match[1].matchAll(/'([^']+)'/g), item => item[1]);
}

function getRenderBody() {
  const start = app.indexOf('function render() {');
  assert.notEqual(start, -1, 'render function should exist');
  const bodyStart = app.indexOf('{', start) + 1;
  let depth = 1;
  for (let index = bodyStart; index < app.length; index += 1) {
    if (app[index] === '{') depth += 1;
    if (app[index] === '}') depth -= 1;
    if (depth === 0) return app.slice(bodyStart, index);
  }
  assert.fail('render function should close');
}

test('primary navigation routes match app route registry and views', () => {
  const routes = getRoutesFromApp();
  const navRoutes = Array.from(html.matchAll(/data-route="([^"]+)"/g), item => item[1]);

  assert.deepEqual(navRoutes, routes);

  for (const route of routes) {
    assert.match(html, new RegExp(`<a[^>]+data-route="${route}"[^>]+href="#${route}"`));
    assert.match(html, new RegExp(`id="view-${route}"`));
  }
});

test('render only calls functions that are defined', () => {
  const declaredFunctions = new Set(Array.from(app.matchAll(/^function\s+([A-Za-z0-9_]+)\s*\(/gm), item => item[1]));
  const renderCalls = Array.from(getRenderBody().matchAll(/\b([A-Za-z0-9_]+)\s*\(/g), item => item[1]);

  for (const functionName of renderCalls) {
    assert.ok(declaredFunctions.has(functionName), `${functionName} should be declared`);
  }
});

test('hero action links target existing UX routes', () => {
  const routes = new Set(getRoutesFromApp());
  const heroLinks = Array.from(html.matchAll(/<a class="button[^"]*" href="#([^"]+)"/g), item => item[1]);

  assert.ok(heroLinks.length > 0, 'hero should expose route shortcuts');
  for (const route of heroLinks) {
    assert.ok(routes.has(route), `${route} should be a registered route`);
    assert.match(html, new RegExp(`id="view-${route}"`));
  }
});

test('planner is general-purpose, not planting-only', () => {
  assert.match(html, /GROUNDWORK PLANNER/);
  assert.match(html, /Shape a practical neighborhood plan/);
  assert.match(html, /Resource check/);
  assert.match(html, /Small cleanup/);
  assert.match(html, /Mutual aid run/);
  assert.match(html, /Repair or maintenance/);
  assert.doesNotMatch(html, /GERMINATE \/ PLANTING PLANNER/);
  assert.doesNotMatch(html, /Generate a small permaculture-minded plan/);
  assert.doesNotMatch(html, /Need a planting plan/);
});

test('group and messaging forms keep their submit contracts', () => {
  assert.match(html, /id="nearbyGroupList"/);
  assert.match(html, /<form class="stack" id="createGroupForm"[^>]*>[\s\S]*name="groupName"[\s\S]*type="submit">Create group<\/button>/);
  assert.match(html, /<form class="stack" id="joinGroupForm"[^>]*>[\s\S]*name="groupId"[\s\S]*type="submit">Join group<\/button>/);
  assert.match(html, /<form class="stack" id="contactForm"[^>]*>[\s\S]*name="alias"[\s\S]*name="phrase"[\s\S]*name="inboxId"[\s\S]*type="submit">Save contact<\/button>/);
  assert.match(html, /<form class="stack" id="messageForm"[^>]*>[\s\S]*name="toAlias"[\s\S]*name="topic"[\s\S]*name="body"[\s\S]*type="submit">Queue message<\/button>/);

  assert.match(app, /createGroupForm\?\.addEventListener\('submit', handleCreateGroup\)/);
  assert.match(app, /joinGroupForm\?\.addEventListener\('submit', handleJoinGroup\)/);
  assert.match(app, /contactForm\?\.addEventListener\('submit', handleContactSubmit\)/);
  assert.match(app, /messageForm\?\.addEventListener\('submit', handleMessageSubmit\)/);
  assert.match(app, /function renderNearbyGroups\(\)/);
  assert.match(app, /function getNearbyActiveGroups\(\)/);
  assert.match(app, /data-focus-create-group="true"/);
  assert.match(app, /No active groups nearby yet/);
  assert.match(app, /start a small group and let it grow at human speed/);
});

test('device pass restores the same contact card across browsers', () => {
  assert.match(html, /id="saveDevicePassButton"[^>]*>Save device pass<\/button>/);
  assert.match(html, /for="restoreDevicePassInput">Restore device pass<\/label>/);
  assert.match(html, /A device pass lets another browser use this same contact card and inbox/);
  assert.match(app, /async function buildDevicePass\(passphrase\)/);
  assert.match(app, /schema: 'groundwork\.device-pass\.v1'/);
  assert.match(app, /groundwork\.device-pass\.encrypted\.v1/);
  assert.match(app, /encryptJsonWithPassphrase/);
  assert.match(app, /schema: 'groundwork\.device-pass\.v1'/);
  assert.match(app, /function normalizeDevicePass\(payload\)/);
  assert.match(app, /async function decryptDevicePass\(payload, passphrase\)/);
  assert.match(app, /state\.identity = restored\.identity;/);
  assert.match(app, /await ensureIdentityProfileEvent\(\);/);
});

test('hosted events use approved organizers and foggy attendance', () => {
  assert.match(html, /name="eventType"/);
  assert.match(html, /name="sensitivity"/);
  assert.match(html, /name="reconnectPolicy"[\s\S]*<option value="off">Off<\/option>/);
  assert.match(html, /name="attendanceVisibility"/);
  assert.match(html, /Events publish only for partner or manually approved organizers/);

  assert.match(app, /const APPROVED_ORGANIZERS = \[/);
  assert.match(app, /appendEvent\('organizer\.submission\.requested'/);
  assert.match(app, /function getAttendanceLabel\(event\)/);
  assert.match(app, /Host is coordinating/);
  assert.match(app, /kind: 'attendance\.credit\.issued'/);
  assert.match(app, /no attendee list is published/);
  assert.match(app, /submitAttendanceClaimToRelays\(event, proof\)/);
  assert.match(app, /proofSuite: 'browser-geofence-v0'/);
  assert.match(app, /\/v1\/attendance\/geofence\/claim/);
  assert.match(app, /pullAttendanceCreditsFromRelays/);
  assert.match(app, /appendEvent\('event\.status\.updated'/);
  assert.doesNotMatch(html, /attendee list/i);
});

test('direct messages render as private relay-ready threads', () => {
  assert.match(app, /appendEvent\('dm\.sent', \{[\s\S]*toAlias,[\s\S]*toInbox: contact\?\.inboxId \|\| '',[\s\S]*fromAlias: state\.identity\.alias,[\s\S]*fromInbox: state\.identity\.inboxId,[\s\S]*topic,[\s\S]*encryptedBody,[\s\S]*\}\)/);
  assert.match(app, /dmPlaintextCache\.set\(messageEvent\.id, body\)/);
  assert.match(app, /encryptedBody = await encryptDirectMessagePayload/);
  assert.match(app, /if \(event\.kind === 'dm\.sent'\) \{[\s\S]*if \(!event\.payload\?\.encryptedBody\) return null;[\s\S]*encryptedBody: event\.payload\.encryptedBody/);
  assert.match(app, /if \(event\.kind === 'dm\.sent'\) \{[\s\S]*relayEvent\.scope = 'private';[\s\S]*relayEvent\.recipient = event\.payload\.toInbox \|\| event\.payload\.toAlias;[\s\S]*\}/);
  assert.match(app, /async function decryptRelayMessagePayload/);
  assert.match(app, /const key = outgoing[\s\S]*message\.toAlias[\s\S]*message\.fromAlias/);
  assert.match(app, /message\.decryptFailed \? 'locked here' : 'encrypted'/);
});
