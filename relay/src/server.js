const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { URL } = require('url');
const EventEmitter = require('events');
const {
  ATTENDANCE_TOKEN_FIELDS,
  CAPABILITY_MIN_THRESHOLD,
  CAPABILITY_TOKEN_FIELDS,
  castShade,
  fitsBranch,
  fitsLantern,
  fitsStrictAttendanceAsk,
  fitsStrictCapabilityAsk,
  makeLantern,
  makeLeaf,
  openCanopy,
  readBundle,
  readLantern,
  readLeaf,
  thresholdRank,
  verifyBlindToken,
  stoneKey
} = require('./canopy');
const {
  mirrorPolicyWithKey,
  publishNostrEvents,
  readNostrConfig,
  signRelayEvents
} = require('./nostr');

const PORT = Number(process.env.PORT || 8787);
const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'events.ndjson');
const CANOPY_FILE = path.join(DATA_DIR, 'canopy.ndjson');
const LANTERN_FILE = path.join(DATA_DIR, 'lantern.ndjson');
const STONES_FILE = path.join(DATA_DIR, 'stones.ndjson');
const SAFETY_FILE = path.join(DATA_DIR, 'safety-signals.ndjson');
const ATTENDANCE_FILE = path.join(DATA_DIR, 'attendance.ndjson');
const MAX_BODY_BYTES = Number(process.env.MAX_BODY_BYTES || 262144);
const MAX_EVENT_BODY_BYTES = Number(process.env.MAX_EVENT_BODY_BYTES || 131072);
const SPENT_NULLIFIER_RETENTION_MS = Number(process.env.SPENT_NULLIFIER_RETENTION_MS || 30 * 24 * 60 * 60 * 1000);
const ENABLE_LEGACY_TOKENS = process.env.CANOPY_ENABLE_LEGACY_TOKENS === '1';
const MAX_ISSUABLE_THRESHOLD = process.env.CANOPY_MAX_ISSUABLE_THRESHOLD || 'public';
const ALLOW_ATTENDANCE_CREDIT = process.env.CANOPY_ALLOW_ATTENDANCE_CREDIT === '1';
const ALLOW_ATTENDANCE_OCCURRENCE = process.env.CANOPY_ALLOW_ATTENDANCE_OCCURRENCE === '1';
const REQUIRE_EVENT_SIGNATURES = process.env.RELAY_REQUIRE_EVENT_SIGNATURES !== '0';
const CORS_ORIGIN = process.env.CORS_ORIGIN || '*';
const RELAY_NAME = process.env.RELAY_NAME || 'Groundwork Relay';
const NOSTR_CONFIG = readNostrConfig(process.env);
const PUBLIC_KINDS = new Set([
  'resource_pin',
  'resource_pin_confirmed',
  'resource_pin_rated',
  'resource_pin_noted',
  'resource_pin_photo_added',
  'resource_pin_updated',
  'resource_pin_removed',
  'event_pin',
  'event_status',
  'job_posted',
  'planting_request',
  'resource.pin.add',
  'resource.pin.confirmed',
  'resource.pin.rated',
  'resource.pin.noted',
  'resource.pin.photo.added',
  'resource.pin.seeded',
  'event.pin.add',
  'event.status.updated',
  'event.pin.expired'
]);
const IDENTITY_KINDS = new Set(['profile_card']);
const ALLOWED_KINDS = new Set([...PUBLIC_KINDS, ...IDENTITY_KINDS, 'dm']);
const POST_LANES = {
  public: {
    name: 'public',
    writeEndpoint: 'POST /v1/events',
    readEndpoint: 'GET /v1/events',
    streamEndpoint: 'GET /v1/stream',
    exportEndpoint: 'GET /v1/export.ndjson',
    nostr: 'eligible for public Nostr-compatible mirroring',
    rule: 'Public civic posts are visible to everyone and must contain no private organizing detail.'
  },
  private: {
    name: 'private',
    writeEndpoint: 'POST /v1/events',
    readEndpoint: 'GET /v1/inbox/:recipient',
    streamEndpoint: '',
    exportEndpoint: '',
    nostr: 'never mirrored to Nostr',
    rule: 'Private posts require a recipient and are only returned from that recipient inbox.'
  },
  identity: {
    name: 'identity',
    writeEndpoint: 'POST /v1/events',
    readEndpoint: 'GET /v1/users',
    streamEndpoint: '',
    exportEndpoint: '',
    nostr: 'never mirrored to Nostr by this relay',
    rule: 'Contact cards are public enough for session restore and discovery, but must not contain recovery words, secrets, precise location, or private organizing detail.'
  },
  proof: {
    name: 'proof',
    writeEndpoint: 'POST /v1/canopy/* and POST /v1/lantern/*',
    readEndpoint: 'GET /v1/canopy/seed',
    streamEndpoint: '',
    exportEndpoint: '',
    nostr: 'never mirrored to Nostr',
    rule: 'GRTAP proofs are not posts; relays store only minimal replay and safety records.'
  }
};
const subscribers = new Set();
const bus = new EventEmitter();
const events = [];
const byId = new Map();
const writeCounts = new Map();
const stones = new Map();
const attendanceClaims = [];
const attendanceByNullifier = new Map();
let garden = null;

fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, '');
}
for (const file of [CANOPY_FILE, LANTERN_FILE, STONES_FILE, SAFETY_FILE, ATTENDANCE_FILE]) {
  if (!fs.existsSync(file)) {
    fs.writeFileSync(file, '');
  }
}

function stableStringify(value) {
  if (value === null || typeof value !== 'object') {
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) {
    return `[${value.map(stableStringify).join(',')}]`;
  }
  const keys = Object.keys(value).sort();
  return `{${keys.map((key) => `${JSON.stringify(key)}:${stableStringify(value[key])}`).join(',')}}`;
}

function sha256Hex(input) {
  return crypto.createHash('sha256').update(input).digest('hex');
}

function canonicalForHash(event) {
  const copy = {
    kind: event.kind,
    author: event.author,
    createdAt: event.createdAt,
    scope: event.scope,
    tile: event.tile || '',
    recipient: event.recipient || '',
    expiresAt: event.expiresAt || null,
    body: event.body
  };
  return stableStringify(copy);
}

function canonicalForSignature(event) {
  return stableStringify({
    id: event.id || '',
    kind: event.kind,
    author: event.author,
    createdAt: event.createdAt,
    scope: event.scope,
    tile: event.tile || '',
    recipient: event.recipient || '',
    expiresAt: event.expiresAt || null,
    body: event.body
  });
}

function loadEvents() {
  const lines = fs.readFileSync(DATA_FILE, 'utf8').split('\n').filter(Boolean);
  for (const line of lines) {
    try {
      const event = JSON.parse(line);
      byId.set(event.id, event);
      events.push(event);
    } catch (err) {
      console.error('Skipping bad line in events.ndjson:', err.message);
    }
  }
  events.sort((a, b) => a.createdAt - b.createdAt || a.receivedAt - b.receivedAt);
}

function loadAttendanceClaims() {
  const lines = fs.readFileSync(ATTENDANCE_FILE, 'utf8').split('\n').filter(Boolean);
  for (const line of lines) {
    try {
      const claim = JSON.parse(line);
      if (!claim || !claim.id || !claim.nullifierHash) continue;
      attendanceClaims.push(claim);
      attendanceByNullifier.set(claim.nullifierHash, claim);
    } catch (err) {
      console.error('Skipping bad line in attendance.ndjson:', err.message);
    }
  }
  attendanceClaims.sort((a, b) => a.issuedAt - b.issuedAt || a.receivedAt - b.receivedAt);
}

function json(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Access-Control-Allow-Origin': CORS_ORIGIN,
    'Access-Control-Allow-Headers': 'content-type',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS'
  });
  res.end(body);
}

function text(res, statusCode, body) {
  res.writeHead(statusCode, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Access-Control-Allow-Origin': CORS_ORIGIN,
    'Access-Control-Allow-Headers': 'content-type',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS'
  });
  res.end(body);
}

function badRequest(res, message) {
  return json(res, 400, { ok: false, error: message });
}

function tooLarge(res) {
  return json(res, 413, { ok: false, error: 'payload too large' });
}

function getIp(req) {
  const xfwd = req.headers['x-forwarded-for'];
  if (typeof xfwd === 'string' && xfwd.trim()) {
    return xfwd.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

function rateLimit(req, limit = 60, windowMs = 60_000) {
  const now = Date.now();
  const ip = getIp(req);
  const bucket = writeCounts.get(ip) || [];
  const fresh = bucket.filter((ts) => now - ts < windowMs);
  if (fresh.length >= limit) {
    writeCounts.set(ip, fresh);
    return false;
  }
  fresh.push(now);
  writeCounts.set(ip, fresh);
  return true;
}

function pickScope(kind, requested) {
  if (kind === 'dm') return 'private';
  return requested === 'private' ? 'private' : 'public';
}

function describePostLane(event) {
  if (IDENTITY_KINDS.has(event.kind)) {
    return {
      lane: 'identity',
      read: '/v1/users',
      recipient: '',
      nostr: false
    };
  }
  if (event.scope === 'private') {
    return {
      lane: 'private',
      read: '/v1/inbox/:recipient',
      recipient: event.recipient,
      nostr: false
    };
  }
  return {
    lane: 'public',
    read: '/v1/events',
    recipient: '',
    nostr: true
  };
}

async function validateEvent(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { ok: false, error: 'event must be an object' };
  }
  const kind = String(input.kind || '').trim();
  if (!ALLOWED_KINDS.has(kind)) {
    return { ok: false, error: `unsupported kind: ${kind}` };
  }
  const author = String(input.author || '').trim();
  if (!author || author.length > 128) {
    return { ok: false, error: 'author is required and must be <= 128 chars' };
  }
  const tile = input.tile == null ? '' : String(input.tile).trim();
  if (tile.length > 96) {
    return { ok: false, error: 'tile must be <= 96 chars' };
  }
  const recipient = input.recipient == null ? '' : String(input.recipient).trim();
  if (kind === 'dm' && !recipient) {
    return { ok: false, error: 'dm events require recipient' };
  }
  if (recipient.length > 128) {
    return { ok: false, error: 'recipient must be <= 128 chars' };
  }
  const scope = pickScope(kind, input.scope);
  if (scope === 'private' && kind !== 'dm' && !recipient) {
    return { ok: false, error: 'private events require recipient' };
  }
  const body = input.body;
  if (body == null) {
    return { ok: false, error: 'body is required' };
  }
  const checkedBody = validateEventBody(kind, body);
  if (!checkedBody.ok) {
    return checkedBody;
  }
  const bodyBytes = Buffer.byteLength(stableStringify(body));
  if (bodyBytes > MAX_EVENT_BODY_BYTES) {
    return { ok: false, error: `body exceeds ${MAX_EVENT_BODY_BYTES} bytes` };
  }
  const createdAt = Number(input.createdAt || Date.now());
  if (!Number.isFinite(createdAt) || createdAt <= 0) {
    return { ok: false, error: 'createdAt must be a valid epoch milliseconds number' };
  }
  const expiresAt = input.expiresAt == null ? null : Number(input.expiresAt);
  if (expiresAt != null && (!Number.isFinite(expiresAt) || expiresAt <= createdAt)) {
    return { ok: false, error: 'expiresAt must be after createdAt' };
  }
  const sig = normalizeEventSignature(input.sig);
  if (stableStringify(sig || '').length > 8192) {
    return { ok: false, error: 'sig too large' };
  }

  const normalized = {
    kind,
    author,
    createdAt,
    scope,
    tile,
    recipient,
    body,
    sig,
    expiresAt
  };
  const id = input.id ? String(input.id) : sha256Hex(canonicalForHash(normalized));
  normalized.id = id;
  const signatureCheck = await validateEventSignature(normalized);
  if (!signatureCheck.ok) {
    return signatureCheck;
  }
  return { ok: true, event: normalized };
}

function normalizeEventSignature(sig) {
  if (!sig) return null;
  if (typeof sig === 'string') {
    try {
      return JSON.parse(sig);
    } catch {
      return null;
    }
  }
  return sig && typeof sig === 'object' && !Array.isArray(sig) ? sig : null;
}

async function validateEventSignature(event) {
  if (!event.sig) {
    return REQUIRE_EVENT_SIGNATURES
      ? { ok: false, error: 'event signature is required' }
      : { ok: true };
  }
  const sig = event.sig;
  if (sig.schema !== 'groundwork.event.sig.v1' || sig.alg !== 'ECDSA-P-256-SHA256') {
    return { ok: false, error: 'event signature schema is unsupported' };
  }
  if (!sig.publicKeyJwk || typeof sig.publicKeyJwk !== 'object') {
    return { ok: false, error: 'event signature public key is required' };
  }
  const signature = base64UrlToBuffer(sig.signature);
  if (!signature || signature.length < 64 || signature.length > 96) {
    return { ok: false, error: 'event signature is invalid' };
  }
  const expectedKeyId = sha256Hex(stableStringify(sig.publicKeyJwk));
  if (sig.keyId && sig.keyId !== expectedKeyId) {
    return { ok: false, error: 'event signature key id mismatch' };
  }
  if (event.kind === 'profile_card') {
    const bodyKey = event.body?.signingPublicKey;
    if (!bodyKey || stableStringify(bodyKey) !== stableStringify(sig.publicKeyJwk)) {
      return { ok: false, error: 'profile_card signing key must match event signature key' };
    }
  } else {
    const knownKey = latestSigningKeyForAuthor(event.author);
    if (knownKey && stableStringify(knownKey) !== stableStringify(sig.publicKeyJwk)) {
      return { ok: false, error: 'event signature key does not match latest contact card' };
    }
  }

  let keyObject = null;
  try {
    keyObject = crypto.createPublicKey({ key: sig.publicKeyJwk, format: 'jwk' });
  } catch {
    return { ok: false, error: 'event signature public key is invalid' };
  }
  const ok = crypto.verify(
    'sha256',
    Buffer.from(canonicalForSignature(event)),
    { key: keyObject, dsaEncoding: 'ieee-p1363' },
    signature
  );
  return ok ? { ok: true } : { ok: false, error: 'event signature verification failed' };
}

function base64UrlToBuffer(value) {
  const text = String(value || '').trim();
  if (!/^[A-Za-z0-9_-]+$/.test(text)) return null;
  return Buffer.from(text, 'base64url');
}

function latestSigningKeyForAuthor(author) {
  const profile = events
    .filter((event) => event.kind === 'profile_card' && event.author === author)
    .sort((a, b) => b.createdAt - a.createdAt || b.receivedAt - a.receivedAt)[0];
  return profile?.body?.signingPublicKey || null;
}

function validateEventBody(kind, body) {
  if (kind !== 'profile_card') {
    return { ok: true };
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { ok: false, error: 'profile_card body must be an object' };
  }
  const forbidden = [
    'secret',
    'privateKey',
    'private_key',
    'recovery',
    'recoveryWords',
    'mnemonic',
    'passphrase',
    'password'
  ];
  const foundForbidden = findForbiddenProfileKey(body, forbidden);
  if (foundForbidden) {
    return { ok: false, error: `profile_card must not include ${foundForbidden}` };
  }
  const alias = String(body.alias || body.handle || '').trim();
  if (!alias || alias.length > 48) {
    return { ok: false, error: 'profile_card alias is required and must be <= 48 chars' };
  }
  const inboxId = String(body.inboxId || '').trim();
  if (inboxId && inboxId.length > 128) {
    return { ok: false, error: 'profile_card inboxId must be <= 128 chars' };
  }
  return { ok: true };
}

function findForbiddenProfileKey(value, forbidden) {
  if (!value || typeof value !== 'object') return '';
  for (const [key, child] of Object.entries(value)) {
    if (forbidden.includes(key)) return key;
    const nested = findForbiddenProfileKey(child, forbidden);
    if (nested) return nested;
  }
  return '';
}

function appendEvent(event) {
  if (byId.has(event.id)) {
    return { stored: false, event: byId.get(event.id), duplicate: true };
  }
  const stored = { ...event, receivedAt: Date.now() };
  fs.appendFileSync(DATA_FILE, JSON.stringify(stored) + '\n');
  byId.set(stored.id, stored);
  events.push(stored);
  bus.emit('event', stored);
  return { stored: true, event: stored, duplicate: false };
}

function appendLine(file, value) {
  fs.appendFileSync(file, JSON.stringify({ ...value, receivedAt: Date.now() }) + '\n');
}

function appendAttendanceClaim(claim) {
  const stored = { ...claim, receivedAt: Date.now() };
  fs.appendFileSync(ATTENDANCE_FILE, JSON.stringify(stored) + '\n');
  attendanceClaims.push(stored);
  attendanceByNullifier.set(stored.nullifierHash, stored);
  return stored;
}

function publicThreshold(value) {
  const rank = thresholdRank(value);
  return rank >= 0 ? rank : 0;
}

function canIssueCapability(token) {
  const minimum = CAPABILITY_MIN_THRESHOLD[token.capability] || 'keeper';
  if (publicThreshold(token.thresholdClass) < publicThreshold(minimum)) {
    return { ok: false, error: `${token.capability} requires ${minimum} threshold` };
  }
  if (publicThreshold(token.thresholdClass) > publicThreshold(MAX_ISSUABLE_THRESHOLD)) {
    return { ok: false, error: 'capability unavailable' };
  }
  return { ok: true };
}

function canIssueAttendance(token) {
  if (token.attendanceClass === 'count') {
    return { ok: true };
  }
  if (token.attendanceClass === 'credit' && ALLOW_ATTENDANCE_CREDIT) {
    return { ok: true };
  }
  if (token.attendanceClass === 'occurrence' && ALLOW_ATTENDANCE_OCCURRENCE) {
    return { ok: true };
  }
  return { ok: false, error: 'attendance class unavailable' };
}

function canIssueBlindToken(token) {
  return token.kind === 'capability'
    ? canIssueCapability(token)
    : canIssueAttendance(token);
}

function loadStones() {
  const now = Date.now();
  const kept = [];
  const lines = fs.readFileSync(STONES_FILE, 'utf8').split('\n').filter(Boolean);
  for (const line of lines) {
    try {
      const item = JSON.parse(line);
      const expiresAt = Number(item?.expiresAt || item?.meta?.expiresAt || 0);
      const receivedAt = Number(item?.receivedAt || 0);
      const keepUntil = expiresAt
        ? expiresAt + SPENT_NULLIFIER_RETENTION_MS
        : receivedAt + SPENT_NULLIFIER_RETENTION_MS;
      if (item && item.key && (!Number.isFinite(keepUntil) || keepUntil > now)) {
        stones.set(item.key, keepUntil || 0);
        kept.push(item);
      }
    } catch (err) {
      console.error('Skipping bad line in stones.ndjson:', err.message);
    }
  }
  if (kept.length !== lines.length) {
    fs.writeFileSync(STONES_FILE, kept.map((item) => JSON.stringify(item)).join('\n') + (kept.length ? '\n' : ''));
  }
}

function layStone(kind, nullifier, meta = {}) {
  const key = stoneKey(kind, nullifier);
  const now = Date.now();
  const existingUntil = Number(stones.get(key) || 0);
  if (stones.has(key) && (!existingUntil || existingUntil > now)) {
    return { ok: false, error: 'already used' };
  }
  const expiresAt = Number(meta.expiresAt || 0);
  const keepUntil = expiresAt ? expiresAt + SPENT_NULLIFIER_RETENTION_MS : now + SPENT_NULLIFIER_RETENTION_MS;
  stones.set(key, keepUntil);
  appendLine(STONES_FILE, { key, kind, expiresAt: expiresAt || null, meta });
  return { ok: true, key };
}

function safeSignal(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return { ok: false, error: 'signal must be an object' };
  }
  const allowedKeys = new Set([
    'schema',
    'tokenKind',
    'nullifierHash',
    'signalClass',
    'observedAtBucket',
    'reportNonce'
  ]);
  for (const key of Object.keys(payload)) {
    if (!allowedKeys.has(key)) {
      return { ok: false, error: 'signal contains disallowed detail' };
    }
  }
  if (payload.schema !== 'grtap.safety.signal.v1') {
    return { ok: false, error: 'unsupported signal schema' };
  }
  if (!['capability', 'attendance'].includes(payload.tokenKind)) {
    return { ok: false, error: 'unsupported tokenKind' };
  }
  const nullifierHash = String(payload.nullifierHash || '').trim().toLowerCase();
  if (!/^[a-f0-9]{64}$/.test(nullifierHash)) {
    return { ok: false, error: 'nullifierHash must be sha256 hex' };
  }
  const signalClass = String(payload.signalClass || '').trim();
  if (!['serious_safety_concern', 'coercion_concern', 'spam_or_abuse'].includes(signalClass)) {
    return { ok: false, error: 'unsupported signalClass' };
  }
  const observedAtBucket = String(payload.observedAtBucket || '').trim();
  if (!/^\d{4}-\d{2}-\d{2}(T\d{2})?$/.test(observedAtBucket)) {
    return { ok: false, error: 'observedAtBucket must be date or hour bucket' };
  }
  const reportNonce = String(payload.reportNonce || '').trim();
  if (!/^[A-Za-z0-9_-]{16,160}$/.test(reportNonce)) {
    return { ok: false, error: 'reportNonce must be base64url' };
  }
  return {
    ok: true,
    signal: {
      schema: payload.schema,
      tokenKind: payload.tokenKind,
      nullifierHash,
      signalClass,
      observedAtBucket,
      reportNonce
    }
  };
}

function attendanceProofPolicy() {
  return {
    schema: 'groundwork.attendance.policy.v1',
    rule: 'Attendance credits are participation signals, not identity or safety guarantees.',
    supportedSuites: [
      {
        suite: 'browser-geofence-v0',
        assurance: 'low',
        status: 'accepted',
        verifies: ['event window', 'single-use nullifier', 'client geofence claim envelope'],
        doesNotVerify: ['device integrity', 'real GPS source', 'unspoofed location']
      },
      {
        suite: 'native-attested-geofence-v1',
        assurance: 'medium',
        status: 'reserved',
        verifies: ['future native device attestation', 'event window', 'single-use nullifier']
      },
      {
        suite: 'zk-geofence-v1',
        assurance: 'high',
        status: 'reserved',
        verifies: ['future private inside-geofence proof', 'event window', 'single-use nullifier']
      }
    ],
    publicDataRule: 'No public attendee lists, exact coordinates, or personal attendance histories.'
  };
}

function findEventForAttendance(eventId) {
  const id = String(eventId || '').trim();
  if (!id) return null;
  return events.find((event) => {
    return event.id === id
      && event.scope !== 'private'
      && ['event_pin', 'event.pin.add'].includes(event.kind);
  }) || null;
}

function eventAttendanceWindow(event) {
  const body = event?.body || {};
  const date = String(body.date || '').trim();
  const startTime = String(body.startTime || '00:00').trim() || '00:00';
  const endTime = String(body.endTime || startTime || '23:59').trim() || '23:59';
  if (!date) {
    return { ok: true, start: event.createdAt - 30 * 60_000, end: event.createdAt + 24 * 60 * 60_000 };
  }
  const start = Date.parse(`${date}T${startTime}`);
  const end = Date.parse(`${date}T${endTime}`);
  if (!Number.isFinite(start) || !Number.isFinite(end)) {
    return { ok: false, error: 'event attendance window is invalid' };
  }
  const normalizedEnd = end >= start ? end : start;
  return {
    ok: true,
    start: start - 30 * 60_000,
    end: normalizedEnd + 12 * 60 * 60_000
  };
}

function validateAttendanceClaim(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return { ok: false, error: 'attendance claim must be an object' };
  }
  const event = findEventForAttendance(payload.eventId);
  if (!event) {
    return { ok: false, status: 404, error: 'event not found for attendance claim' };
  }
  const proofSuite = String(payload.proofSuite || '').trim();
  if (proofSuite !== 'browser-geofence-v0') {
    return { ok: false, error: 'attendance proof suite is not accepted by this relay yet' };
  }
  const contactCode = String(payload.contactCode || '').trim();
  if (!contactCode || contactCode.length > 128) {
    return { ok: false, error: 'contactCode is required and must be <= 128 chars' };
  }
  const proof = payload.proof && typeof payload.proof === 'object' && !Array.isArray(payload.proof)
    ? payload.proof
    : null;
  if (!proof) {
    return { ok: false, error: 'proof envelope is required' };
  }
  if (proof.inside !== true) {
    return { ok: false, error: 'geofence proof must claim inside=true' };
  }
  const distanceBucket = String(proof.distanceBucket || '').trim();
  if (!['inside', 'edge'].includes(distanceBucket)) {
    return { ok: false, error: 'distanceBucket must be inside or edge' };
  }
  const window = eventAttendanceWindow(event);
  if (!window.ok) {
    return window;
  }
  const now = Date.now();
  if (now < window.start || now > window.end) {
    return { ok: false, status: 409, error: 'attendance claim is outside the event window' };
  }
  const eventCommitment = sha256Hex(stableStringify({
    eventId: event.id,
    organizer: event.body?.organizer || '',
    eventType: event.body?.eventType || '',
    date: event.body?.date || '',
    geofence: {
      lat: event.body?.lat || null,
      lng: event.body?.lng || null,
      radiusMeters: event.body?.geofenceRadiusMeters || 250
    }
  }));
  const nullifierHash = sha256Hex(`${event.id}:${contactCode}`);
  if (attendanceByNullifier.has(nullifierHash)) {
    return { ok: false, status: 409, error: 'attendance credit already exists for this event' };
  }
  return {
    ok: true,
    event,
    claim: {
      id: sha256Hex(`${event.id}:${contactCode}:${proofSuite}`),
      schema: 'groundwork.attendance.credit.v1',
      eventId: event.id,
      eventCommitment,
      organizer: String(event.body?.organizer || 'Groundwork').slice(0, 80),
      eventType: String(event.body?.eventType || 'community').slice(0, 48),
      contactHash: sha256Hex(contactCode),
      nullifierHash,
      proofSuite,
      assurance: 'low',
      status: 'credited',
      distanceBucket,
      accuracyBucket: String(proof.accuracyBucket || 'unknown').slice(0, 32),
      timeBucket: new Date(now).toISOString().slice(0, 13),
      issuedAt: now,
      expiresAt: now + 180 * 24 * 60 * 60_000,
      publicRule: 'No attendee list or exact location is stored.'
    }
  };
}

function attendanceCreditsForContact(contactCode) {
  const contactHash = sha256Hex(String(contactCode || '').trim());
  return attendanceClaims
    .filter((claim) => claim.contactHash === contactHash)
    .sort((a, b) => b.issuedAt - a.issuedAt || b.receivedAt - a.receivedAt)
    .slice(0, 500);
}

function eventVisibleForQuery(event, query) {
  if (query.kind && event.kind !== query.kind) return false;
  if (query.tile && event.tile !== query.tile) return false;
  if (query.author && event.author !== query.author) return false;
  if (query.recipient && event.recipient !== query.recipient) return false;
  if (query.scope && event.scope !== query.scope) return false;
  if (query.since && event.createdAt < query.since) return false;
  if (query.until && event.createdAt > query.until) return false;
  if (!query.includeExpired && event.expiresAt && event.expiresAt < Date.now()) return false;
  return true;
}

function queryEvents(query) {
  let result = events.filter((event) => eventVisibleForQuery(event, query));
  if (!query.includePrivate) {
    result = result.filter((event) => event.scope !== 'private');
  }
  result = result.sort((a, b) => b.createdAt - a.createdAt || b.receivedAt - a.receivedAt);
  return result.slice(0, query.limit);
}

function sanitizeProfileBody(body) {
  const source = body && typeof body === 'object' && !Array.isArray(body) ? body : {};
  return {
    schema: String(source.schema || 'groundwork.profile.v1').slice(0, 64),
    alias: String(source.alias || source.handle || 'Unknown').slice(0, 48),
    handle: String(source.handle || source.alias || 'Unknown').slice(0, 48),
    displayName: String(source.displayName || source.alias || source.handle || '').slice(0, 80),
    inboxId: String(source.inboxId || '').slice(0, 128),
    contactCode: String(source.contactCode || source.inboxId || '').slice(0, 128),
    trustPhraseHash: String(source.trustPhraseHash || '').slice(0, 128),
    homeSector: String(source.homeSector || '').slice(0, 64),
    updatedAt: String(source.updatedAt || '').slice(0, 40)
  };
}

function deriveUsers(query = {}) {
  const profiles = events
    .filter((event) => event.kind === 'profile_card')
    .filter((event) => event.scope !== 'private')
    .filter((event) => !query.author || event.author === query.author)
    .filter((event) => !query.since || event.createdAt >= query.since)
    .filter((event) => !query.until || event.createdAt <= query.until)
    .sort((a, b) => a.createdAt - b.createdAt || a.receivedAt - b.receivedAt);
  const byAuthor = new Map();

  for (const event of profiles) {
    const profile = sanitizeProfileBody(event.body);
    const previous = byAuthor.get(event.author);
    const firstSeenAt = previous?.firstSeenAt || event.createdAt;
    byAuthor.set(event.author, {
      id: event.author,
      author: event.author,
      alias: profile.alias,
      handle: profile.handle,
      displayName: profile.displayName,
      inboxId: profile.inboxId,
      contactCode: profile.contactCode,
      trustPhraseHash: profile.trustPhraseHash,
      homeSector: profile.homeSector,
      firstSeenAt,
      lastSeenAt: event.createdAt,
      updatedAt: profile.updatedAt || new Date(event.createdAt).toISOString(),
      profileEventId: event.id
    });
  }

  let users = Array.from(byAuthor.values());
  if (query.q) {
    const needle = query.q.toLowerCase();
    users = users.filter((user) => {
      return user.alias.toLowerCase().includes(needle)
        || user.handle.toLowerCase().includes(needle)
        || user.displayName.toLowerCase().includes(needle)
        || user.contactCode.toLowerCase().includes(needle);
    });
  }
  users.sort((a, b) => b.lastSeenAt - a.lastSeenAt);
  return users.slice(0, query.limit || 100);
}

function parseQuery(urlObj) {
  const qs = urlObj.searchParams;
  return {
    kind: qs.get('kind') || '',
    tile: qs.get('tile') || '',
    author: qs.get('author') || '',
    recipient: qs.get('recipient') || '',
    scope: qs.get('scope') || '',
    since: qs.get('since') ? Number(qs.get('since')) : 0,
    until: qs.get('until') ? Number(qs.get('until')) : 0,
    limit: Math.min(Number(qs.get('limit') || 100), 500),
    includePrivate: false,
    includeExpired: qs.get('includeExpired') === 'true'
  };
}

function parseUsersQuery(urlObj) {
  const qs = urlObj.searchParams;
  return {
    q: qs.get('q') || '',
    author: qs.get('author') || '',
    since: qs.get('since') ? Number(qs.get('since')) : 0,
    until: qs.get('until') ? Number(qs.get('until')) : 0,
    limit: Math.min(Number(qs.get('limit') || 100), 500)
  };
}

function parseMirrorPayload(payload = {}) {
  const source = payload && typeof payload === 'object' && !Array.isArray(payload) ? payload : {};
  const limit = Number(source.limit || 100);
  return {
    kind: source.kind ? String(source.kind) : '',
    tile: source.tile ? String(source.tile) : '',
    author: source.author ? String(source.author) : '',
    recipient: '',
    scope: 'public',
    since: source.since ? Number(source.since) : 0,
    until: source.until ? Number(source.until) : 0,
    limit: Number.isFinite(limit) && limit > 0 ? Math.min(limit, 100) : 100,
    includePrivate: false,
    includeExpired: source.includeExpired === true
  };
}

async function buildNostrMirrorPayload(query) {
  if (!NOSTR_CONFIG.secretKey) {
    return { ok: false, status: 503, error: 'Nostr mirror signing key is not configured' };
  }
  const publicQuery = { ...query, recipient: '', scope: 'public', includePrivate: false };
  const limit = Number(publicQuery.limit || 100);
  publicQuery.limit = Number.isFinite(limit) && limit > 0 ? Math.min(limit, 100) : 100;
  const relayEvents = queryEvents(publicQuery);
  const mirrored = await signRelayEvents(relayEvents, NOSTR_CONFIG, PUBLIC_KINDS);
  return {
    ok: true,
    source: '/v1/events',
    relayEvents: relayEvents.length,
    events: mirrored.signed,
    skipped: mirrored.skipped
  };
}

function handleStream(req, res, query) {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream; charset=utf-8',
    'Cache-Control': 'no-cache, no-transform',
    Connection: 'keep-alive',
    'Access-Control-Allow-Origin': CORS_ORIGIN
  });

  res.write(`event: hello\ndata: ${JSON.stringify({ ok: true, relay: RELAY_NAME, now: Date.now() })}\n\n`);

  const backlog = queryEvents(query).reverse();
  for (const event of backlog) {
    res.write(`event: event\ndata: ${JSON.stringify(event)}\n\n`);
  }

  const heartbeat = setInterval(() => {
    res.write(`event: heartbeat\ndata: ${Date.now()}\n\n`);
  }, 20_000);

  const handler = (event) => {
    const visible = eventVisibleForQuery(event, query);
    const privateAllowed = event.scope !== 'private';
    if (visible && privateAllowed) {
      res.write(`event: event\ndata: ${JSON.stringify(event)}\n\n`);
    }
  };

  bus.on('event', handler);
  subscribers.add(res);

  req.on('close', () => {
    clearInterval(heartbeat);
    bus.off('event', handler);
    subscribers.delete(res);
  });
}

function handleOptions(res) {
  res.writeHead(204, {
    'Access-Control-Allow-Origin': CORS_ORIGIN,
    'Access-Control-Allow-Headers': 'content-type',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS'
  });
  res.end();
}

function readJsonBody(req, res, callback) {
  let bytes = 0;
  let body = '';
  req.setEncoding('utf8');
  req.on('data', (chunk) => {
    bytes += Buffer.byteLength(chunk);
    if (bytes > MAX_BODY_BYTES) {
      tooLarge(res);
      req.destroy();
      return;
    }
    body += chunk;
  });
  req.on('end', () => {
    try {
      callback(JSON.parse(body || '{}'));
    } catch {
      badRequest(res, 'invalid JSON body');
    }
  });
}

loadEvents();
loadStones();
loadAttendanceClaims();
garden = openCanopy(DATA_DIR);

const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

  if (req.method === 'OPTIONS') {
    return handleOptions(res);
  }

  if (req.method === 'GET' && urlObj.pathname === '/health') {
    return json(res, 200, {
      ok: true,
      relay: RELAY_NAME,
      storedEvents: events.length,
      activeStreams: subscribers.size,
      supportedKinds: Array.from(ALLOWED_KINDS),
      postLanes: POST_LANES,
      attendanceCredits: attendanceClaims.length,
      attendancePolicy: attendanceProofPolicy(),
      signatures: {
        required: REQUIRE_EVENT_SIGNATURES,
        schema: 'groundwork.event.sig.v1',
        alg: 'ECDSA-P-256-SHA256'
      },
      nostr: await mirrorPolicyWithKey(NOSTR_CONFIG, PUBLIC_KINDS),
      canopy: {
        active: true,
        stones: stones.size,
        keyId: garden.keyId,
        suite: garden.suite
      }
    });
  }

  if (req.method === 'GET' && urlObj.pathname === '/v1/events') {
    const query = parseQuery(urlObj);
    query.includePrivate = false;
    return json(res, 200, { ok: true, events: queryEvents(query) });
  }

  if (req.method === 'GET' && urlObj.pathname === '/v1/users') {
    return json(res, 200, {
      ok: true,
      users: deriveUsers(parseUsersQuery(urlObj)),
      source: '/v1/events?kind=profile_card',
      rule: 'Derived from contact-card events. Recovery words, secrets, exact location, and private organizing details do not belong here.'
    });
  }

  if (req.method === 'GET' && urlObj.pathname === '/v1/attendance/policy') {
    return json(res, 200, { ok: true, policy: attendanceProofPolicy() });
  }

  if (req.method === 'GET' && urlObj.pathname.startsWith('/v1/attendance/credits/')) {
    const contactCode = decodeURIComponent(urlObj.pathname.replace('/v1/attendance/credits/', ''));
    if (!contactCode) return badRequest(res, 'contact code is required');
    return json(res, 200, {
      ok: true,
      credits: attendanceCreditsForContact(contactCode),
      rule: 'Returned only for the requested contact code. Public event feeds never expose attendee lists.'
    });
  }

  if (req.method === 'GET' && urlObj.pathname.startsWith('/v1/inbox/')) {
    const recipient = decodeURIComponent(urlObj.pathname.replace('/v1/inbox/', ''));
    const query = parseQuery(urlObj);
    query.recipient = recipient;
    query.scope = 'private';
    query.includePrivate = true;
    return json(res, 200, { ok: true, events: queryEvents(query) });
  }

  if (req.method === 'GET' && urlObj.pathname === '/v1/stream') {
    const query = parseQuery(urlObj);
    return handleStream(req, res, query);
  }

  if (req.method === 'GET' && urlObj.pathname === '/v1/export.ndjson') {
    const lines = queryEvents({
      kind: urlObj.searchParams.get('kind') || '',
      tile: urlObj.searchParams.get('tile') || '',
      author: urlObj.searchParams.get('author') || '',
      recipient: urlObj.searchParams.get('recipient') || '',
      scope: urlObj.searchParams.get('scope') || '',
      since: urlObj.searchParams.get('since') ? Number(urlObj.searchParams.get('since')) : 0,
      until: urlObj.searchParams.get('until') ? Number(urlObj.searchParams.get('until')) : 0,
      limit: Math.min(Number(urlObj.searchParams.get('limit') || events.length), events.length || 1),
      includePrivate: false,
      includeExpired: urlObj.searchParams.get('includeExpired') === 'true'
    }).reverse().map((event) => JSON.stringify(event)).join('\n') + '\n';

    res.writeHead(200, {
      'Content-Type': 'application/x-ndjson; charset=utf-8',
      'Access-Control-Allow-Origin': CORS_ORIGIN,
      'Content-Disposition': 'attachment; filename="events.ndjson"'
    });
    return res.end(lines);
  }

  if (req.method === 'GET' && urlObj.pathname === '/v1/canopy/seed') {
    return json(res, 200, {
      ok: true,
      seed: {
        schema: 'grtap.blind.seed.v1',
        keyId: garden.keyId,
        suite: garden.suite,
        modulusBytes: garden.modulusBytes,
        publicKeyPem: garden.publicKeyPem,
        publicJwk: garden.publicJwk,
        prepare: {
          name: 'PrepareBlindTokenMessage',
          messageEncoding: 'stable-json-sha384-domain-separated',
          capabilityTokenFields: CAPABILITY_TOKEN_FIELDS,
          attendanceTokenFields: ATTENDANCE_TOKEN_FIELDS,
          verifierRule: 'revealed token fields must match the visible ask envelope'
        }
      }
    });
  }

  if (req.method === 'POST' && urlObj.pathname === '/v1/canopy/shade') {
    if (!rateLimit(req, 30)) {
      return json(res, 429, { ok: false, error: 'rate limited' });
    }
    return readJsonBody(req, res, async (payload) => {
      const checked = readBundle(payload, garden);
      if (!checked.ok) {
        return badRequest(res, checked.error);
      }
      const allowed = canIssueBlindToken(checked.bundle.request);
      if (!allowed.ok) {
        return json(res, 403, { ok: false, error: allowed.error });
      }
      let shade = '';
      try {
        shade = castShade(garden, checked.bundle.blinded);
      } catch (err) {
        return badRequest(res, err.message);
      }
      appendLine(CANOPY_FILE, {
        event: 'shade.cast',
        schema: checked.bundle.schema,
        keyId: checked.bundle.keyId,
        suite: checked.bundle.suite,
        tokenKind: checked.bundle.request.kind,
        capability: checked.bundle.request.capability || '',
        thresholdClass: checked.bundle.request.thresholdClass || '',
        attendanceClass: checked.bundle.request.attendanceClass || '',
        expiresAt: checked.bundle.request.expiresAt
      });
      return json(res, 201, {
        ok: true,
        shade: {
          schema: 'grtap.blind.response.v1',
          keyId: checked.bundle.keyId,
          suite: checked.bundle.suite,
          blindSig: shade,
          issuedAt: Date.now(),
          requestEcho: checked.bundle.request
        }
      });
    });
  }

  if (req.method === 'POST' && urlObj.pathname === '/v1/canopy/leaf') {
    if (!ENABLE_LEGACY_TOKENS) {
      return json(res, 410, { ok: false, error: 'legacy capability tokens disabled; use blind token presentation' });
    }
    if (!rateLimit(req, 30)) {
      return json(res, 429, { ok: false, error: 'rate limited' });
    }
    return readJsonBody(req, res, (payload) => {
      const leaf = makeLeaf(payload);
      const allowed = canIssueCapability(leaf);
      if (!allowed.ok) {
        return json(res, 403, { ok: false, error: allowed.error });
      }
      appendLine(CANOPY_FILE, {
        event: 'leaf.minted',
        capability: leaf.capability,
        thresholdClass: leaf.thresholdClass,
        relayScope: leaf.relayScope,
        actionScope: leaf.actionScope,
        expiresAt: leaf.expiresAt
      });
      return json(res, 201, { ok: true, leaf });
    });
  }

  if (req.method === 'POST' && urlObj.pathname === '/v1/canopy/hold') {
    if (!rateLimit(req, 60)) {
      return json(res, 429, { ok: false, error: 'rate limited' });
    }
    return readJsonBody(req, res, (payload) => {
      if (payload.token && payload.blindSig) {
        const checked = verifyBlindToken(payload.token, payload.blindSig, garden);
        if (!checked.ok) {
          return badRequest(res, checked.error);
        }
        if (checked.token.kind !== 'capability') {
          return badRequest(res, 'capability token required');
        }
        const branch = fitsStrictCapabilityAsk(checked.token, payload.ask);
        if (!branch.ok) {
          return badRequest(res, branch.error);
        }
        const stone = layStone('capability', checked.token.nullifier, {
          capability: checked.token.capability,
          thresholdClass: checked.token.thresholdClass,
          expiresAt: checked.token.expiresAt
        });
        if (!stone.ok) {
          return json(res, 409, { ok: false, error: stone.error });
        }
        return json(res, 200, {
          ok: true,
          held: {
            schema: checked.token.schema,
            kind: checked.token.kind,
            capability: checked.token.capability,
            thresholdClass: checked.token.thresholdClass,
            relayScopeHash: checked.token.relayScopeHash,
            actionScopeHash: checked.token.actionScopeHash,
            expiresAt: checked.token.expiresAt
          }
        });
      }
      if (!ENABLE_LEGACY_TOKENS) {
        return json(res, 410, { ok: false, error: 'legacy capability tokens disabled; use blind token presentation' });
      }
      const checked = readLeaf(payload.leaf || payload);
      if (!checked.ok) {
        return badRequest(res, checked.error);
      }
      const branch = fitsBranch(checked.leaf, payload.ask || {});
      if (!branch.ok) {
        return badRequest(res, branch.error);
      }
      const stone = layStone('leaf', checked.leaf.nullifier, {
        capability: checked.leaf.capability,
        thresholdClass: checked.leaf.thresholdClass,
        relayScope: checked.leaf.relayScope,
        actionScope: checked.leaf.actionScope,
        expiresAt: checked.leaf.expiresAt
      });
      if (!stone.ok) {
        return json(res, 409, { ok: false, error: stone.error });
      }
      return json(res, 200, {
        ok: true,
        held: {
          capability: checked.leaf.capability,
          thresholdClass: checked.leaf.thresholdClass,
          relayScope: checked.leaf.relayScope,
          actionScope: checked.leaf.actionScope,
          expiresAt: checked.leaf.expiresAt
        }
      });
    });
  }

  if (req.method === 'POST' && urlObj.pathname === '/v1/lantern/glow') {
    if (!rateLimit(req, 30)) {
      return json(res, 429, { ok: false, error: 'rate limited' });
    }
    return readJsonBody(req, res, (payload) => {
      if (payload.blindedMsg) {
        const checked = readBundle(payload, garden);
        if (!checked.ok) {
          return badRequest(res, checked.error);
        }
        if (checked.bundle.request.kind !== 'attendance') {
          return badRequest(res, 'attendance token required');
        }
        const allowed = canIssueAttendance(checked.bundle.request);
        if (!allowed.ok) {
          return json(res, 403, { ok: false, error: allowed.error });
        }
        let blindSig = '';
        try {
          blindSig = castShade(garden, checked.bundle.blinded);
        } catch (err) {
          return badRequest(res, err.message);
        }
        appendLine(LANTERN_FILE, {
          event: 'lantern.blind.cast',
          attendanceClass: checked.bundle.request.attendanceClass,
          expiresAt: checked.bundle.request.expiresAt
        });
        return json(res, 201, {
          ok: true,
          glow: {
            schema: 'grtap.blind.response.v1',
            keyId: checked.bundle.keyId,
            suite: checked.bundle.suite,
            blindSig,
            issuedAt: Date.now(),
            requestEcho: checked.bundle.request
          }
        });
      }
      if (!ENABLE_LEGACY_TOKENS) {
        return json(res, 410, { ok: false, error: 'legacy attendance tokens disabled; use blind token presentation' });
      }
      const lantern = makeLantern(payload);
      const allowed = canIssueAttendance(lantern);
      if (!allowed.ok) {
        return json(res, 403, { ok: false, error: allowed.error });
      }
      appendLine(LANTERN_FILE, {
        event: 'lantern.minted',
        attendanceClass: lantern.attendanceClass,
        eventCommitment: lantern.eventCommitment,
        expiresAt: lantern.expiresAt
      });
      return json(res, 201, { ok: true, lantern });
    });
  }

  if (req.method === 'POST' && urlObj.pathname === '/v1/lantern/mark') {
    if (!rateLimit(req, 60)) {
      return json(res, 429, { ok: false, error: 'rate limited' });
    }
    return readJsonBody(req, res, (payload) => {
      if (payload.token && payload.blindSig) {
        const checked = verifyBlindToken(payload.token, payload.blindSig, garden);
        if (!checked.ok) {
          return badRequest(res, checked.error);
        }
        if (checked.token.kind !== 'attendance') {
          return badRequest(res, 'attendance token required');
        }
        const lantern = fitsStrictAttendanceAsk(checked.token, payload.ask);
        if (!lantern.ok) {
          return badRequest(res, lantern.error);
        }
        const stone = layStone('attendance', checked.token.nullifier, {
          attendanceClass: checked.token.attendanceClass,
          expiresAt: checked.token.expiresAt
        });
        if (!stone.ok) {
          return json(res, 409, { ok: false, error: stone.error });
        }
        return json(res, 200, {
          ok: true,
          marked: {
            schema: checked.token.schema,
            kind: checked.token.kind,
            attendanceClass: checked.token.attendanceClass,
            eventCommitment: checked.token.eventCommitment,
            expiresAt: checked.token.expiresAt
          }
        });
      }
      if (!ENABLE_LEGACY_TOKENS) {
        return json(res, 410, { ok: false, error: 'legacy attendance tokens disabled; use blind token presentation' });
      }
      const checked = readLantern(payload.lantern || payload);
      if (!checked.ok) {
        return badRequest(res, checked.error);
      }
      const lantern = fitsLantern(checked.lantern, payload.ask || {});
      if (!lantern.ok) {
        return badRequest(res, lantern.error);
      }
      const stone = layStone('lantern', checked.lantern.nullifier, {
        attendanceClass: checked.lantern.attendanceClass,
        eventCommitment: checked.lantern.eventCommitment,
        expiresAt: checked.lantern.expiresAt
      });
      if (!stone.ok) {
        return json(res, 409, { ok: false, error: stone.error });
      }
      return json(res, 200, {
        ok: true,
        marked: {
          attendanceClass: checked.lantern.attendanceClass,
          eventCommitment: checked.lantern.eventCommitment,
          expiresAt: checked.lantern.expiresAt
        }
      });
    });
  }

  if (req.method === 'POST' && urlObj.pathname === '/v1/canopy/signal') {
    if (!rateLimit(req, 20)) {
      return json(res, 429, { ok: false, error: 'rate limited' });
    }
    return readJsonBody(req, res, (payload) => {
      const checked = safeSignal(payload);
      if (!checked.ok) {
        return badRequest(res, checked.error);
      }
      appendLine(SAFETY_FILE, checked.signal);
      return json(res, 202, { ok: true, stored: true });
    });
  }

  if (req.method === 'GET' && urlObj.pathname === '/v1/transport/policy') {
    return json(res, 200, {
      ok: true,
      summary: 'Public posts go to the public relay log and may be mirrored with Nostr-compatible transport. Private posts go only to recipient inboxes. GRTAP proofs are not posts.',
      lanes: POST_LANES,
      signatures: {
        required: REQUIRE_EVENT_SIGNATURES,
        schema: 'groundwork.event.sig.v1',
        alg: 'ECDSA-P-256-SHA256',
        rule: 'Event signatures cover the final relay event id, lane, recipient, timestamps, and body.'
      },
      nostr: '/v1/nostr/policy',
      publicKinds: Array.from(PUBLIC_KINDS),
      identityKinds: Array.from(IDENTITY_KINDS),
      privateKinds: ['dm', 'any supported kind with scope=private and recipient set']
    });
  }

  if (req.method === 'GET' && urlObj.pathname === '/v1/nostr/policy') {
    return json(res, 200, {
      ok: true,
      mirror: await mirrorPolicyWithKey(NOSTR_CONFIG, PUBLIC_KINDS)
    });
  }

  if (req.method === 'GET' && urlObj.pathname === '/v1/nostr/events') {
    const query = parseQuery(urlObj);
    const mirrored = await buildNostrMirrorPayload(query);
    if (!mirrored.ok) {
      return json(res, mirrored.status, { ok: false, error: mirrored.error });
    }
    return json(res, 200, mirrored);
  }

  if (req.method === 'POST' && urlObj.pathname === '/v1/nostr/publish') {
    if (!NOSTR_CONFIG.enabled) {
      return json(res, 403, { ok: false, error: 'Nostr publishing disabled' });
    }
    if (!NOSTR_CONFIG.relays.length) {
      return json(res, 503, { ok: false, error: 'Nostr mirror relays are not configured' });
    }
    if (!rateLimit(req, 10)) {
      return json(res, 429, { ok: false, error: 'rate limited' });
    }
    return readJsonBody(req, res, async (payload) => {
      try {
        const mirrored = await buildNostrMirrorPayload(parseMirrorPayload(payload));
        if (!mirrored.ok) {
          return json(res, mirrored.status, { ok: false, error: mirrored.error });
        }
        const published = await publishNostrEvents(mirrored.events, NOSTR_CONFIG.relays);
        return json(res, 202, {
          ok: true,
          source: mirrored.source,
          relayEvents: mirrored.relayEvents,
          published,
          skipped: mirrored.skipped
        });
      } catch (err) {
        return badRequest(res, err.message);
      }
    });
  }

  if (req.method === 'POST' && urlObj.pathname === '/v1/events') {
    if (!rateLimit(req)) {
      return json(res, 429, { ok: false, error: 'rate limited' });
    }
    return readJsonBody(req, res, async (payload) => {
      const batch = Array.isArray(payload) ? payload : [payload];
      if (!batch.length) {
        return badRequest(res, 'empty batch');
      }
      if (batch.length > 100) {
        return badRequest(res, 'batch too large');
      }
      const stored = [];
      for (const item of batch) {
        const checked = await validateEvent(item);
        if (!checked.ok) {
          return badRequest(res, checked.error);
        }
        const result = appendEvent(checked.event);
        stored.push({
          id: result.event.id,
          duplicate: result.duplicate,
          stored: result.stored,
          lane: describePostLane(result.event),
          event: result.event
        });
      }
      return json(res, 202, { ok: true, stored });
    });
  }

  if (req.method === 'POST' && urlObj.pathname === '/v1/attendance/geofence/claim') {
    if (!rateLimit(req, 30)) {
      return json(res, 429, { ok: false, error: 'rate limited' });
    }
    return readJsonBody(req, res, (payload) => {
      const checked = validateAttendanceClaim(payload);
      if (!checked.ok) {
        return json(res, checked.status || 400, { ok: false, error: checked.error });
      }
      const credit = appendAttendanceClaim(checked.claim);
      return json(res, 201, {
        ok: true,
        credit,
        warning: 'browser-geofence-v0 is privacy-preserving but spoofable; future native suites can raise assurance.'
      });
    });
  }

  if (req.method === 'GET' && urlObj.pathname === '/') {
    return text(
      res,
      200,
      `${RELAY_NAME}\n\nEndpoints:\nGET  /health\nGET  /v1/transport/policy\nGET  /v1/attendance/policy\nGET  /v1/attendance/credits/:contactCode\nPOST /v1/attendance/geofence/claim\nGET  /v1/nostr/policy\nGET  /v1/nostr/events\nPOST /v1/nostr/publish\nGET  /v1/users\nGET  /v1/events\nPOST /v1/events\nGET  /v1/inbox/:recipient\nGET  /v1/stream\nGET  /v1/export.ndjson\nGET  /v1/canopy/seed\nPOST /v1/canopy/shade\nPOST /v1/canopy/hold\nPOST /v1/canopy/signal\nPOST /v1/lantern/glow\nPOST /v1/lantern/mark\n`
    );
  }

  return json(res, 404, { ok: false, error: 'not found' });
});

server.listen(PORT, () => {
  console.log(`${RELAY_NAME} listening on :${PORT}`);
  console.log(`Loaded ${events.length} events from ${DATA_FILE}`);
});
