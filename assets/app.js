
const STORAGE_KEYS = ['groundwork-okc-v2', 'groundwork-okc-v1'];
const ACTIVE_STORAGE_KEY = 'groundwork-okc-v2';
const DEFAULT_RELAYS = ['https://relay.groundworkokc.org'];
const LEGACY_RELAYS = new Set(['wss://relay.example.org', 'http://3.148.240.58']);
const DM_CRYPTO = {
  schema: 'groundwork.dm.encrypted.v1',
  alg: 'ECDH-P-256+A256GCM',
};
const EVENT_SIG = {
  schema: 'groundwork.event.sig.v1',
  alg: 'ECDSA-P-256-SHA256',
};
const GROUP_CRYPTO = {
  schema: 'groundwork.group.encrypted.v1',
  alg: 'A256GCM',
};

const RELAY_KIND_TO_LOCAL = {
  resource_pin: 'resource.pin.add',
  resource_pin_confirmed: 'resource.pin.confirmed',
  resource_pin_rated: 'resource.pin.rated',
  resource_pin_noted: 'resource.pin.noted',
  resource_pin_photo_added: 'resource.pin.photo.added',
  resource_pin_updated: 'resource.pin.updated',
  resource_pin_removed: 'resource.pin.removed',
  event_pin: 'event.pin.add',
  event_status: 'event.status.updated',
  job_posted: 'job.posted',
  planting_request: 'planner.requested',
  profile_card: 'profile.card.upsert',
  dm: 'dm.sent',
};

const LOCAL_KIND_TO_RELAY = {
  'resource.pin.add': 'resource_pin',
  'resource.pin.confirmed': 'resource_pin_confirmed',
  'resource.pin.rated': 'resource_pin_rated',
  'resource.pin.noted': 'resource_pin_noted',
  'resource.pin.photo.added': 'resource_pin_photo_added',
  'resource.pin.updated': 'resource_pin_updated',
  'resource.pin.removed': 'resource_pin_removed',
  'event.pin.add': 'event_pin',
  'event.status.updated': 'event_status',
  'job.posted': 'job_posted',
  'planner.requested': 'planting_request',
  'profile.card.upsert': 'profile_card',
  'dm.sent': 'dm',
};

const TRUST_A = ['oak', 'cedar', 'elm', 'maple', 'sycamore', 'willow', 'juniper', 'birch'];
const TRUST_B = ['wren', 'heron', 'lark', 'fox', 'otter', 'bee', 'moth', 'hawk'];
const TRUST_C = ['12', '19', '27', '31', '41', '54', '67', '83'];

const SECTOR_COORDS = {
  'Paseo': [35.5224, -97.5261],
  'Plaza': [35.5135, -97.5485],
  'Midtown': [35.4731, -97.5178],
  'Downtown': [35.4676, -97.5164],
  'Innovation District': [35.4829, -97.5039],
  'Capitol Hill': [35.4331, -97.5207],
  'NE 23rd': [35.4932, -97.4701],
  'Southside': [35.4206, -97.5178],
};

const NEIGHBORHOOD_BOUNDS = {
  'Paseo': { latDelta: 0.008, lngDelta: 0.012 },
  'Plaza': { latDelta: 0.008, lngDelta: 0.012 },
  'Midtown': { latDelta: 0.010, lngDelta: 0.014 },
  'Downtown': { latDelta: 0.012, lngDelta: 0.016 },
  'Innovation District': { latDelta: 0.010, lngDelta: 0.012 },
  'Capitol Hill': { latDelta: 0.010, lngDelta: 0.014 },
  'NE 23rd': { latDelta: 0.010, lngDelta: 0.018 },
  'Southside': { latDelta: 0.014, lngDelta: 0.018 },
};

const CELL_PALETTE = [
  { stroke: '#75c47b', fill: '#75c47b', accent: '#f4d35e' },
  { stroke: '#64a8dc', fill: '#64a8dc', accent: '#75c47b' },
  { stroke: '#f28f3b', fill: '#f28f3b', accent: '#64a8dc' },
  { stroke: '#d779c6', fill: '#d779c6', accent: '#f4d35e' },
  { stroke: '#e37b7b', fill: '#e37b7b', accent: '#75c47b' },
  { stroke: '#8bd3dd', fill: '#8bd3dd', accent: '#f28f3b' },
  { stroke: '#d5b14a', fill: '#d5b14a', accent: '#64a8dc' },
  { stroke: '#9ccf62', fill: '#9ccf62', accent: '#d779c6' },
];

const RESOURCE_ICONS = {
  water: '💧',
  restroom: '🚻',
  outlet: '🔌',
  shade: '🌳',
  tree: '🍎',
  garden: '🪴',
  fishing: '🎣',
  bike_rack: '🚲',
  trash_can: '🗑️',
  business: '$',
};

const RESOURCE_LABELS = {
  water: 'water',
  restroom: 'restroom',
  outlet: 'outlet',
  shade: 'shade',
  tree: 'fruit / tree',
  garden: 'garden',
  fishing: 'fishing spot',
  bike_rack: 'bike rack',
  trash_can: 'trash can',
  business: 'place',
};

const CITY_DATA_AUTHOR = 'groundwork-okc-city-data';
const RESOURCE_LIST_LIMIT = 80;
const MAP_RESOURCE_LIMIT = 900;
const ROUTE_RESOURCE_RADIUS_MILES = 0.25;
const ROUTE_CORRIDOR_RADIUS_MILES = 0.18;
const DEFAULT_EVENT_GEOFENCE_RADIUS_METERS = 250;
const COST_DEFAULTS = {
  rideWhPerMile: 68.4,
  electricityPricePerKwh: 0.13,
  rideRoadwayBurdenPerMile: 0.005,
};
const POI_RESOURCE_TYPES = new Set(['business', 'garden', 'fishing', 'shade', 'water', 'restroom', 'bike_rack', 'outlet', 'trash_can']);
const NATURE_RESOURCE_TYPES = new Set(['shade', 'garden', 'fishing', 'water']);
const QUEST_RESOURCE_FILTERS = new Set(['all', 'poi', 'business']);
const OVERPASS_ENDPOINTS = [
  'https://overpass-api.de/api/interpreter',
  'https://overpass.osm.ch/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
];
const OSM_QUEST_QUERY_LIMIT = 75;


const NEIGHBORHOOD_MEDIA = {
  'Downtown': {
    image: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,h_800,q_65,w_639/v1/clients/oklahoma/DJI_0038_Enhanced_NR_9828fabc-3956-4192-b353-a1bbf8313248.jpg',
    vibe: 'Streetcar loops, skyline energy, and easy downtown plans.'
  },
  'Midtown': {
    image: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_800,q_65,w_639,x_3680,y_2456/v1/clients/oklahoma/DSC_1270_e95c8055-096e-4d2b-bcd3-2a897f306cd1.jpg',
    vibe: 'Patios, books, coffee, and walkable stops.'
  },
  'Paseo': {
    image: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_800,q_65,w_639,x_1638,y_1967/v1/clients/oklahoma/18_OKC_035_Gen_Paseo_15_31b587ed-3b29-470c-89ce-419daaa51ae4.jpg',
    vibe: 'Color, galleries, and slow wandering.'
  },
  'Plaza': {
    image: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,h_800,q_65,w_639/v1/clients/oklahoma/IMG_1680_d0adf718-11e0-48ae-9564-ac90d566f789.jpg',
    vibe: 'Festival fun, murals, and a little grit.'
  },
  'Capitol Hill': {
    image: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_800,q_65,w_639,x_3232,y_1676/v1/clients/oklahoma/221001_Fiesta_de_las_Americas_2022_Josh_Vaughn_9218_f04cb92d-0168-457f-b62a-12c4b20f7177.jpg',
    vibe: 'Culture, murals, and Calle Dos Cinco energy.'
  },
  'NE 23rd': {
    image: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,h_800,q_65,w_639/v1/clients/oklahoma/Juneteenth_2023_Credit_Tyler_Stark_6_32bad4f4-119e-4350-abbe-efd0b37eb880.jpg',
    vibe: 'East End culture, books, coffee, and community events.'
  },
  'Southside': {
    image: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_800,q_65,w_639,x_3232,y_1676/v1/clients/oklahoma/221001_Fiesta_de_las_Americas_2022_Josh_Vaughn_9218_f04cb92d-0168-457f-b62a-12c4b20f7177.jpg',
    vibe: 'Neighborhood rhythm, practical stops, and community care.'
  },
  'Innovation District': {
    image: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_800,q_65,w_639,x_3680,y_2456/v1/clients/oklahoma/DSC_1270_e95c8055-096e-4d2b-bcd3-2a897f306cd1.jpg',
    vibe: 'Campus energy, new builds, and easy daytime hangs.'
  },
  'all': {
    image: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,h_800,q_65,w_639/v1/clients/oklahoma/DJI_0038_Enhanced_NR_9828fabc-3956-4192-b353-a1bbf8313248.jpg',
    vibe: 'Be the change, do the Groundwork; make the city dignify humans again.'
  }
};

const INTENT_OPTIONS = [
  {
    id: 'all',
    title: 'Everything',
    copy: 'Show the full neighborhood mix.',
    image: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,h_800,q_65,w_639/v1/clients/oklahoma/DJI_0038_Enhanced_NR_9828fabc-3956-4192-b353-a1bbf8313248.jpg'
  },
  {
    id: 'nature',
    title: 'Nature',
    copy: 'Parks, shade, gardens, water, and outside time.',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=420&q=70'
  },
  {
    id: 'entertainment',
    title: 'Entertainment',
    copy: 'Fun hangs, outings, and scenic stops.',
    image: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_800,q_65,w_639,x_1638,y_1967/v1/clients/oklahoma/18_OKC_035_Gen_Paseo_15_31b587ed-3b29-470c-89ce-419daaa51ae4.jpg'
  },
  {
    id: 'interaction',
    title: 'Interaction',
    copy: 'Groups, events, and places people gather.',
    image: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,h_800,q_65,w_639/v1/clients/oklahoma/Juneteenth_2023_Credit_Tyler_Stark_6_32bad4f4-119e-4350-abbe-efd0b37eb880.jpg'
  },
  {
    id: 'purpose',
    title: 'Purpose',
    copy: 'Mutual aid, stewardship, and useful next moves.',
    image: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_800,q_65,w_639,x_3232,y_1676/v1/clients/oklahoma/221001_Fiesta_de_las_Americas_2022_Josh_Vaughn_9218_f04cb92d-0168-457f-b62a-12c4b20f7177.jpg'
  },
];

const TRAVEL_OPTIONS = [
  { id: 'scooter', title: 'Bike / e-bike', copy: 'Default mode. Plan around your comfort radius.' },
  { id: 'foot', title: 'Stroll', copy: 'Strolling through the neighborhood.' },
  { id: 'car', title: 'Car', copy: 'Wider radius and destination density.' },
];

const ADMISSION_STATUS = {
  ready: { label: 'Ready', tone: 'ready', action: 'Can admit now' },
  consent: { label: 'Needs consent', tone: 'wait', action: 'Ask user to approve' },
  refresh: { label: 'Refresh needed', tone: 'wait', action: 'Ask user to refresh' },
  wrongSpace: { label: 'Wrong space', tone: 'stop', action: 'Reject or ask for new invite' },
  used: { label: 'Already used', tone: 'stop', action: 'Ask user to refresh' },
  check: { label: 'Secure check', tone: 'wait', action: 'Pause and verify user is okay' },
  invalid: { label: 'Invalid', tone: 'stop', action: 'Reject' },
  admitted: { label: 'Admitted', tone: 'ready', action: 'Done' },
  rejected: { label: 'Rejected', tone: 'stop', action: 'Done' },
};

const APPROVED_ORGANIZERS = [
  { name: 'Groundwork', approval: 'manual', eventTypes: ['resource check', 'cleanup', 'mutual aid', 'community'] },
  { name: 'BeHeard Movement', approval: 'partner', eventTypes: ['mutual aid', 'outreach', 'community'] },
  { name: 'Curbside Chronicle', approval: 'partner', eventTypes: ['resource check', 'community', 'mutual aid'] },
];

const ATTENDANCE_BUCKETS = [
  { max: 0, unknown: 'Host is coordinating', known: 'No check-ins yet' },
  { max: 5, unknown: 'Small group expected', known: 'A few people checked in' },
  { max: 15, unknown: 'Community turnout likely', known: 'Some people checked in' },
  { max: 40, unknown: 'Host is coordinating', known: 'Many people checked in' },
  { max: Infinity, unknown: 'Capacity limited', known: 'Near capacity' },
];

const state = loadState();
const dmPlaintextCache = new Map();

let map = null;
let markersLayer = null;
let eventMarkersLayer = null;
let osmBusinessLayer = null;
let neighborhoodPolygonsLayer = null;
let questRouteLayer = null;
let cityPublicLayerGroup = null;
let pendingLocation = null;
let pendingMarker = null;
let currentThread = null;
let activeIntent = 'all';
let activeTravelMode = 'scooter';
let currentBrowseLocation = null;
let mapPreviewOpen = false;
let editingResourceId = null;
let activeQuestRoute = null;
let questArrivalWatchId = null;
let homeBaseReminderWatchId = null;
let osmBusinessQuests = [];
let osmBusinessLoading = false;
let osmBusinessCacheKey = '';
let citySeedResources = [];
let cityPublicLayers = null;
let cityPublicLayersRendered = false;

const routes = ['map', 'jobs', 'events', 'planner', 'groups', 'secure', 'inbox', 'relays', 'privacy', 'about'];
const tabEls = Array.from(document.querySelectorAll('.tab'));
const viewEls = routes.reduce((acc, route) => {
  acc[route] = document.getElementById(`view-${route}`);
  return acc;
}, {});

const resourceForm = document.getElementById('resourceForm');
const jobForm = document.getElementById('jobForm');
const plannerForm = document.getElementById('plannerForm');
const eventForm = document.getElementById('eventForm');
const contactForm = document.getElementById('contactForm');
const messageForm = document.getElementById('messageForm');
const relayForm = document.getElementById('relayForm');
const importInput = document.getElementById('importInput');
const toast = document.getElementById('toast');

const resourceList = document.getElementById('resourceList');
const jobList = document.getElementById('jobList');
const plannerList = document.getElementById('plannerList');
const eventList = document.getElementById('eventList');
const contactList = document.getElementById('contactList');
const threadList = document.getElementById('threadList');
const relayList = document.getElementById('relayList');
const identityCard = document.getElementById('identityCard');
const resourceSummary = document.getElementById('resourceSummary');
const jobSummary = document.getElementById('jobSummary');
const eventSummary = document.getElementById('eventSummary');
const neighborhoodCarousel = document.getElementById('neighborhoodCarousel');
const neighborhoodExploreView = document.getElementById('neighborhoodExploreView');
const cityStageCard = document.getElementById('cityStageCard');
const cityStagePhoto = document.getElementById('cityStagePhoto');
const cityHeroTitle = document.getElementById('cityHeroTitle');
const cityHeroCopy = document.getElementById('cityHeroCopy');
const intentRows = document.getElementById('intentRows');
const topPlansStrip = document.getElementById('topPlansStrip');
const travelModeRows = document.getElementById('travelModeRows');
const homeBasePanel = document.getElementById('homeBasePanel');
const homeBaseCopy = document.getElementById('homeBaseCopy');
const homeBaseStatus = document.getElementById('homeBaseStatus');
const useBrowserLocationButton = document.getElementById('useBrowserLocationButton');
const setHomeBaseButton = document.getElementById('setHomeBaseButton');
const clearHomeBaseButton = document.getElementById('clearHomeBaseButton');
const comfortRadiusInput = document.getElementById('comfortRadiusInput');
const comfortRadiusValue = document.getElementById('comfortRadiusValue');
const travelCostStrip = document.getElementById('travelCostStrip');
const lifetimeCostCard = document.getElementById('lifetimeCostCard');
const featuredEventsPreview = document.getElementById('featuredEventsPreview');
const civicBasicsStrip = document.getElementById('civicBasicsStrip');
const mapPreviewToggle = document.getElementById('mapPreviewToggle');
const mapPreviewSection = document.getElementById('mapPreviewSection');
const questMissionPanel = document.getElementById('questMissionPanel');
const inboxSummary = document.getElementById('inboxSummary');
const eventShape = document.getElementById('eventShape');
const contactAliases = document.getElementById('contactAliases');

const resourcePreview = document.getElementById('resourcePreview');
const jobPreview = document.getElementById('jobPreview');
const resourceFilter = document.getElementById('resourceFilter');
const sectorFilter = document.getElementById('sectorFilter');
const scopeFilter = document.getElementById('scopeFilter');
const resourceScopeSelect = document.getElementById('resourceScopeSelect');
const seedDemoButton = document.getElementById('seedDemoButton');
const loadOsmBusinessesButton = document.getElementById('loadOsmBusinessesButton');
const osmQuestList = document.getElementById('osmQuestList');
const osmQuestStatus = document.getElementById('osmQuestStatus');
const focusUserButton = document.getElementById('focusUserButton');
const pickMapLocationButton = document.getElementById('pickMapLocationButton');
const useLocationButton = document.getElementById('useLocationButton');
const clearLocationButton = document.getElementById('clearLocationButton');
const locationQueryInput = document.getElementById('locationQueryInput');
const lookupLocationButton = document.getElementById('lookupLocationButton');
const useTypedLocationLabelButton = document.getElementById('useTypedLocationLabelButton');
const selectedLocationCard = document.getElementById('selectedLocationCard');
const usePhotoLocationButton = document.getElementById('usePhotoLocationButton');
const photoLocationTip = document.getElementById('photoLocationTip');
const regenIdentityButton = document.getElementById('regenIdentityButton');
const copyTrustPhraseButton = document.getElementById('copyTrustPhraseButton');
const saveDevicePassButton = document.getElementById('saveDevicePassButton');
const restoreDevicePassInput = document.getElementById('restoreDevicePassInput');
const exportButton = document.getElementById('exportButton');
const loadBeHeardEventsButton = document.getElementById('loadBeHeardEventsButton');
const createGroupForm = document.getElementById('createGroupForm');
const joinGroupForm = document.getElementById('joinGroupForm');
const groupList = document.getElementById('groupList');
const nearbyGroupList = document.getElementById('nearbyGroupList');
const admissionSummary = document.getElementById('admissionSummary');
const admissionBoard = document.getElementById('admissionBoard');
const seedAdmissionButton = document.getElementById('seedAdmissionButton');
const admitReadyButton = document.getElementById('admitReadyButton');

wireRouting();
wireForms();
initMap();
render();
decryptStoredMessages();
loadCitySeedData();
syncWithRelays();
setInterval(syncWithRelays, 60_000);

function loadState() {
  for (const key of STORAGE_KEYS) {
    const raw = localStorage.getItem(key);
    if (!raw) continue;
    try {
      return normalizeState(JSON.parse(raw));
    } catch (error) {
      console.error(error);
    }
  }
  return normalizeState({});
}

function normalizeState(parsed) {
  const identity = normalizeIdentity(parsed.identity);
  return {
    version: 3,
    identity,
    contacts: normalizeContacts(parsed.contacts),
    groups: normalizeGroups(parsed.groups),
    admissions: normalizeAdmissions(parsed.admissions),
    relays: normalizeRelays(parsed.relays),
    events: Array.isArray(parsed.events) ? parsed.events : [],
    preferences: normalizePreferences(parsed.preferences),
  };
}

function normalizeIdentity(identity) {
  const source = identity && typeof identity === 'object' ? identity : createIdentity();
  const deviceId = String(source.deviceId || '').trim() || createIdentity().deviceId;
  const createdAt = source.createdAt || new Date().toISOString();
  const trustPhrase = Array.isArray(source.trustPhrase) && source.trustPhrase.length
    ? source.trustPhrase.map(part => String(part)).slice(0, 3)
    : buildTrustPhraseFromText(deviceId);

  return {
    alias: String(source.alias || 'Local user').slice(0, 40),
    deviceId,
    inboxId: String(source.inboxId || `gw-${deviceId}`).slice(0, 128),
    trustPhrase,
    encryption: normalizeEncryptionKeys(source.encryption),
    signing: normalizeSigningKeys(source.signing),
    createdAt,
    profileUpdatedAt: source.profileUpdatedAt || createdAt,
  };
}

function normalizeEncryptionKeys(encryption) {
  const source = encryption && typeof encryption === 'object' ? encryption : {};
  const publicKeyJwk = source.publicKeyJwk && typeof source.publicKeyJwk === 'object' ? source.publicKeyJwk : null;
  const privateKeyJwk = source.privateKeyJwk && typeof source.privateKeyJwk === 'object' ? source.privateKeyJwk : null;
  return {
    version: 1,
    alg: DM_CRYPTO.alg,
    publicKeyJwk,
    privateKeyJwk,
    createdAt: source.createdAt || '',
  };
}

function normalizeSigningKeys(signing) {
  const source = signing && typeof signing === 'object' ? signing : {};
  const publicKeyJwk = source.publicKeyJwk && typeof source.publicKeyJwk === 'object' ? source.publicKeyJwk : null;
  const privateKeyJwk = source.privateKeyJwk && typeof source.privateKeyJwk === 'object' ? source.privateKeyJwk : null;
  return {
    version: 1,
    alg: EVENT_SIG.alg,
    publicKeyJwk,
    privateKeyJwk,
    keyId: String(source.keyId || '').slice(0, 96),
    createdAt: source.createdAt || '',
  };
}

function normalizeContacts(contacts) {
  return (Array.isArray(contacts) ? contacts : [])
    .filter(contact => contact && typeof contact === 'object')
    .map(contact => ({
      alias: String(contact.alias || '').slice(0, 40),
      phrase: String(contact.phrase || '').slice(0, 80),
      inboxId: String(contact.inboxId || contact.contactCode || '').slice(0, 128),
      encryptionPublicKey: contact.encryptionPublicKey && typeof contact.encryptionPublicKey === 'object'
        ? contact.encryptionPublicKey
        : null,
      createdAt: contact.createdAt || new Date().toISOString(),
    }))
    .filter(contact => contact.alias);
}

function normalizeGroups(groups) {
  return (Array.isArray(groups) ? groups : [])
    .filter(group => group && typeof group === 'object')
    .map(group => ({
      id: String(group.id || '').trim(),
      name: String(group.name || 'Joined group').slice(0, 80),
      role: String(group.role || 'member').slice(0, 24),
      secret: String(group.secret || group.groupSecret || '').trim(),
      createdAt: group.createdAt || new Date().toISOString(),
    }))
    .filter(group => group.id);
}

function normalizeAdmissions(admissions) {
  const source = Array.isArray(admissions) ? admissions : [];
  return source
    .filter(item => item && typeof item === 'object')
    .map(item => ({
      id: String(item.id || crypto.randomUUID()),
      alias: String(item.alias || 'Unknown user').slice(0, 40),
      request: String(item.request || 'crew join').slice(0, 48),
      relay: String(item.relay || 'Crew space').slice(0, 48),
      event: String(item.event || 'Current task').slice(0, 48),
      tokenAction: item.tokenAction !== false,
      tokenRelay: item.tokenRelay !== false,
      tokenEvent: item.tokenEvent !== false,
      fresh: item.fresh !== false,
      unused: item.unused !== false,
      consent: item.consent === true,
      calm: item.calm !== false,
      status: String(item.status || 'pending'),
      notice: String(item.notice || '').slice(0, 160),
      createdAt: item.createdAt || new Date().toISOString(),
    }));
}


function normalizePreferences(preferences) {
  const source = preferences && typeof preferences === 'object' ? preferences : {};
  const sourceLifetime = source.lifetimeStats && typeof source.lifetimeStats === 'object' ? source.lifetimeStats : {};
  const sourceCost = source.costProfile && typeof source.costProfile === 'object' ? source.costProfile : {};
  const sourceRideWh = Number(sourceCost.rideWhPerMile);
  const sourceElectricityPrice = Number(sourceCost.electricityPricePerKwh);
  return {
    comfortRadiusMiles: Number.isFinite(Number(source.comfortRadiusMiles)) ? Number(source.comfortRadiusMiles) : 3,
    homeBase: source.homeBase && Number.isFinite(Number(source.homeBase.lat)) && Number.isFinite(Number(source.homeBase.lng))
      ? {
          lat: Number(source.homeBase.lat),
          lng: Number(source.homeBase.lng),
          label: String(source.homeBase.label || 'Home base'),
          address: String(source.homeBase.address || ''),
        }
      : null,
    costProfile: {
      gasPricePerGallon: Number.isFinite(Number(sourceCost.gasPricePerGallon)) ? Number(sourceCost.gasPricePerGallon) : 3.25,
      carMpg: Number.isFinite(Number(sourceCost.carMpg)) ? Number(sourceCost.carMpg) : 25,
      carMaintenancePerMile: Number.isFinite(Number(sourceCost.carMaintenancePerMile)) ? Number(sourceCost.carMaintenancePerMile) : 0.12,
      carRoadwayBurdenPerMile: Number.isFinite(Number(sourceCost.carRoadwayBurdenPerMile)) ? Number(sourceCost.carRoadwayBurdenPerMile) : 0.08,
      rideWhPerMile: Number.isFinite(sourceRideWh) && sourceRideWh >= 45 ? sourceRideWh : COST_DEFAULTS.rideWhPerMile,
      electricityPricePerKwh: Number.isFinite(sourceElectricityPrice) && sourceElectricityPrice > 0 && sourceElectricityPrice !== 0.158
        ? sourceElectricityPrice
        : COST_DEFAULTS.electricityPricePerKwh,
      rideMaintenancePerMile: Number.isFinite(Number(sourceCost.rideMaintenancePerMile)) ? Number(sourceCost.rideMaintenancePerMile) : 0,
      rideRoadwayBurdenPerMile: Number.isFinite(Number(sourceCost.rideRoadwayBurdenPerMile)) ? Number(sourceCost.rideRoadwayBurdenPerMile) : COST_DEFAULTS.rideRoadwayBurdenPerMile,
    },
    lifetimeStats: {
      tripsLogged: Number.isFinite(Number(sourceLifetime.tripsLogged)) ? Number(sourceLifetime.tripsLogged) : 0,
      totalDistanceMiles: Number.isFinite(Number(sourceLifetime.totalDistanceMiles)) ? Number(sourceLifetime.totalDistanceMiles) : 0,
      userCost: Number.isFinite(Number(sourceLifetime.userCost)) ? Number(sourceLifetime.userCost) : 0,
      roadwayBurden: Number.isFinite(Number(sourceLifetime.roadwayBurden)) ? Number(sourceLifetime.roadwayBurden) : 0,
      totalImpact: Number.isFinite(Number(sourceLifetime.totalImpact)) ? Number(sourceLifetime.totalImpact) : 0,
      savedVsCar: Number.isFinite(Number(sourceLifetime.savedVsCar)) ? Number(sourceLifetime.savedVsCar) : 0,
      byMode: {
        foot: normalizeModeStats(sourceLifetime.byMode?.foot),
        scooter: normalizeModeStats(sourceLifetime.byMode?.scooter),
        car: normalizeModeStats(sourceLifetime.byMode?.car),
      },
    },
  };
}

function normalizeModeStats(stats) {
  const source = stats && typeof stats === 'object' ? stats : {};
  return {
    trips: Number.isFinite(Number(source.trips)) ? Number(source.trips) : 0,
    distanceMiles: Number.isFinite(Number(source.distanceMiles)) ? Number(source.distanceMiles) : 0,
    userCost: Number.isFinite(Number(source.userCost)) ? Number(source.userCost) : 0,
    roadwayBurden: Number.isFinite(Number(source.roadwayBurden)) ? Number(source.roadwayBurden) : 0,
    totalImpact: Number.isFinite(Number(source.totalImpact)) ? Number(source.totalImpact) : 0,
  };
}

function normalizeRelays(relays) {
  const source = Array.isArray(relays) && relays.length ? relays : DEFAULT_RELAYS;
  const normalized = source
    .map(url => String(url || '').trim())
    .filter(Boolean)
    .map(url => LEGACY_RELAYS.has(url) ? DEFAULT_RELAYS[0] : url);

  return Array.from(new Set(normalized));
}

function persist() {
  localStorage.setItem(ACTIVE_STORAGE_KEY, JSON.stringify(state));
}

function buildPlainDevicePass() {
  return {
    schema: 'groundwork.device-pass.v1',
    exportedAt: new Date().toISOString(),
    identity: {
      alias: state.identity.alias,
      deviceId: state.identity.deviceId,
      inboxId: state.identity.inboxId,
      trustPhrase: state.identity.trustPhrase,
      encryption: state.identity.encryption,
      signing: state.identity.signing,
      createdAt: state.identity.createdAt,
      profileUpdatedAt: state.identity.profileUpdatedAt,
    },
    relays: state.relays,
    contacts: state.contacts,
    groups: state.groups,
  };
}

async function buildDevicePass(passphrase) {
  return encryptJsonWithPassphrase(buildPlainDevicePass(), passphrase, 'groundwork.device-pass.encrypted.v1');
}

function normalizeDevicePass(payload) {
  const source = payload && typeof payload === 'object' && !Array.isArray(payload) ? payload : {};
  const passIdentity = source.schema === 'groundwork.device-pass.v1' ? source.identity : source.identity || source;
  if (!passIdentity || typeof passIdentity !== 'object' || !passIdentity.deviceId || !passIdentity.inboxId) {
    throw new Error('device pass is missing its contact card');
  }
  const identity = normalizeIdentity(passIdentity);

  if (!identity.deviceId || !identity.inboxId || !identity.alias) {
    throw new Error('device pass is missing its contact card');
  }

  return {
    identity: {
      ...identity,
      profileUpdatedAt: new Date().toISOString(),
    },
    relays: normalizeRelays(source.relays),
    contacts: normalizeContacts(source.contacts),
    groups: normalizeGroups(source.groups),
  };
}

async function decryptDevicePass(payload, passphrase) {
  const decrypted = await decryptJsonWithPassphrase(payload, passphrase, 'groundwork.device-pass.encrypted.v1');
  return normalizeDevicePass(decrypted);
}

async function loadCitySeedData() {
  try {
    const cacheKey = encodeURIComponent(getBuildCacheKey());
    const [seedResponse, layerResponse] = await Promise.all([
      fetch(`assets/okc-public-seeds.json?v=${cacheKey}`),
      fetch(`assets/okc-public-layers.json?v=${cacheKey}`),
    ]);

    if (!seedResponse.ok) throw new Error(`Seed data failed: ${seedResponse.status}`);
    if (!layerResponse.ok) throw new Error(`City layers failed: ${layerResponse.status}`);

    const seedData = await seedResponse.json();
    const layerData = await layerResponse.json();
    citySeedResources = Array.isArray(seedData.records) ? seedData.records : [];
    cityPublicLayers = Array.isArray(layerData.features) ? layerData : null;
    cityPublicLayersRendered = false;
    render();
  } catch (error) {
    console.warn('Could not load OKC public seed data.', error);
  }
}

function getBuildCacheKey() {
  return '2026-05-14-okc-city-data';
}

function wireRouting() {
  window.addEventListener('hashchange', syncRouteFromHash);
  syncRouteFromHash();
}

function syncRouteFromHash() {
  const route = (window.location.hash || '#map').replace('#', '');
  const safeRoute = routes.includes(route) ? route : 'map';

  tabEls.forEach(tab => tab.classList.toggle('is-active', tab.dataset.route === safeRoute));
  Object.entries(viewEls).forEach(([name, el]) => el.classList.toggle('is-active', name === safeRoute));

  if (safeRoute === 'map' && map) {
    setTimeout(() => map.invalidateSize(), 50);
  }
}

function wireForms() {
  resourceForm?.addEventListener('submit', handleResourceSubmit);
  jobForm?.addEventListener('submit', handleJobSubmit);
  plannerForm?.addEventListener('submit', handlePlannerSubmit);
  eventForm?.addEventListener('submit', handleEventSubmit);
  contactForm?.addEventListener('submit', handleContactSubmit);
  messageForm?.addEventListener('submit', handleMessageSubmit);
  relayForm?.addEventListener('submit', handleRelaySubmit);
  createGroupForm?.addEventListener('submit', handleCreateGroup);
  joinGroupForm?.addEventListener('submit', handleJoinGroup);
  seedAdmissionButton?.addEventListener('click', seedAdmissionDesk);
  admitReadyButton?.addEventListener('click', admitReadyRequests);
  importInput?.addEventListener('change', handleImport);
  restoreDevicePassInput?.addEventListener('change', handleDevicePassImport);

  resourceFilter?.addEventListener('change', () => {
    renderResources();
    renderOsmBusinessQuests();
    renderMap();
  });

  sectorFilter?.addEventListener('change', () => {
    osmBusinessQuests = [];
    osmBusinessCacheKey = '';
    renderOsmBusinessQuests();
    renderResources();
    renderMap();
  });

  scopeFilter?.addEventListener('change', () => {
    renderResources();
    renderMap();
  });

  const resourcePhotoInput = resourceForm?.querySelector('input[name="photo"]');
  resourcePhotoInput?.addEventListener('change', async event => {
    const file = event.target.files?.[0];
    const dataUrl = file ? await readFileAsDataUrl(file) : '';
    resourcePreview.innerHTML = dataUrl ? `<img src="${escapeAttribute(dataUrl)}" alt="Resource preview">` : '';
    resourcePreview.classList.toggle('hidden', !dataUrl);
    resourcePreview.dataset.photo = dataUrl;
    photoLocationTip?.classList.toggle('needs-location', Boolean(file && !pendingLocation));

    if (file) {
      const attached = await populateLocationFromPhotoExif(file);
      if (attached) {
        photoLocationTip?.classList.remove('needs-location');
        toastMessage('Location attached from photo EXIF.');
      } else if (!pendingLocation && !String(locationQueryInput?.value || '').trim()) {
        photoLocationTip?.classList.add('needs-location');
        toastMessage('No GPS found in the photo. Use current location or search a place.');
      }
    }
  });

  const jobPhotoInput = jobForm?.querySelector('input[name="photo"]');
  jobPhotoInput?.addEventListener('change', async event => {
    const file = event.target.files?.[0];
    const dataUrl = file ? await readFileAsDataUrl(file) : '';
    jobPreview.innerHTML = dataUrl ? `<img src="${escapeAttribute(dataUrl)}" alt="Job preview">` : '';
    jobPreview.classList.toggle('hidden', !dataUrl);
    jobPreview.dataset.photo = dataUrl;
  });

  [groupList, nearbyGroupList].forEach(list => list?.addEventListener('click', event => {
    const startBtn = event.target.closest('[data-focus-create-group]');
    if (startBtn) {
      event.preventDefault();
      createGroupForm?.querySelector('input[name="groupName"]')?.focus();
      toastMessage('Give the group a simple name when you are ready.');
      return;
    }

    const copyBtn = event.target.closest('[data-copy-group]');
    if (copyBtn) {
      navigator.clipboard.writeText(copyBtn.dataset.copyGroup).then(
        () => toastMessage('Encrypted group invite copied.'),
        () => toastMessage('Clipboard unavailable.')
      );
      return;
    }

    const leaveBtn = event.target.closest('[data-leave-group]');
    if (leaveBtn) {
      state.groups = state.groups.filter(group => group.id !== leaveBtn.dataset.leaveGroup);
      persist();
      populateScopeDropdowns();
      render();
      toastMessage('Left group.');
    }
  }));

  regenIdentityButton?.addEventListener('click', async () => {
    state.identity = createIdentity();
    persist();
    await ensureIdentityProfileEvent();
    renderIdentity();
    toastMessage('New contact card started.');
  });

  copyTrustPhraseButton?.addEventListener('click', async () => {
    const phrase = state.identity.trustPhrase.join(' / ');
    try {
      await navigator.clipboard.writeText(phrase);
      toastMessage('Trust phrase copied.');
    } catch (error) {
      toastMessage('Clipboard unavailable.');
    }
  });

  exportButton?.addEventListener('click', handleExport);
  saveDevicePassButton?.addEventListener('click', handleDevicePassExport);
  seedDemoButton?.addEventListener('click', seedDemoData);
  loadOsmBusinessesButton?.addEventListener('click', loadOsmBusinessQuests);
  loadBeHeardEventsButton?.addEventListener('click', seedBeHeardEvents);
  focusUserButton?.addEventListener('click', focusUserLocation);
  useLocationButton?.addEventListener('click', applyCurrentLocationToForm);
  usePhotoLocationButton?.addEventListener('click', applyCurrentLocationToForm);
  lookupLocationButton?.addEventListener('click', handleLookupLocation);
  useTypedLocationLabelButton?.addEventListener('click', applyTypedLocationLabel);
  locationQueryInput?.addEventListener('keydown', event => {
    if (event.key !== 'Enter') return;
    event.preventDefault();
    handleLookupLocation();
  });
  pickMapLocationButton?.addEventListener('click', () => {
    window.location.hash = '#map';
    toastMessage('Tap the map to set the resource location.');
  });
  clearLocationButton?.addEventListener('click', clearPendingLocation);

  relayList?.addEventListener('click', event => {
    const button = event.target.closest('[data-remove-relay]');
    if (!button) return;
    state.relays = state.relays.filter(url => url !== button.dataset.removeRelay);
    persist();
    renderRelays();
    toastMessage('Relay removed.');
  });

  eventList?.addEventListener('click', handleEventListClick);

  threadList?.addEventListener('click', event => {
    const focusButton = event.target.closest('[data-open-thread]');
    if (focusButton) {
      currentThread = focusButton.dataset.openThread;
      renderThreads();
      return;
    }

    const prefillButton = event.target.closest('[data-prefill-contact]');
    if (prefillButton) {
      messageForm.toAlias.value = prefillButton.dataset.prefillContact;
      window.location.hash = '#inbox';
      toastMessage('Contact copied into message form.');
    }
  });

  resourceList?.addEventListener('click', handleResourceCardClick);
  resourceList?.addEventListener('change', handleResourceCardChange);
  osmQuestList?.addEventListener('click', handleOsmQuestClick);
  questMissionPanel?.addEventListener('click', handleQuestMissionClick);

  neighborhoodCarousel?.addEventListener('click', event => {
    const button = event.target.closest('[data-sector-focus]');
    if (!button || !sectorFilter) return;

    const sector = button.dataset.sectorFocus || 'all';
    sectorFilter.value = sector;
    mapPreviewOpen = true;
    renderCityStage();
    renderNeighborhoodCarousel();
    renderIntentRows();
    renderTravelModeRows();
    renderTravelCostStrip();
    renderHomeBasePanel();
    renderTopPlans();
    renderFeaturedEventsPreview();
    renderCivicBasicsStrip();
    renderMapPreview();
    renderNeighborhoodExploreView();
    renderResources();
    renderMap();
    renderEvents();
  });

  neighborhoodExploreView?.addEventListener('click', event => {
    const card = event.target.closest('[data-sector-focus]');
    if (!card || !sectorFilter) return;

    const sector = card.dataset.sectorFocus || 'all';
    sectorFilter.value = sector;
    mapPreviewOpen = true;
    renderCityStage();
    renderNeighborhoodCarousel();
    renderIntentRows();
    renderTravelModeRows();
    renderTravelCostStrip();
    renderHomeBasePanel();
    renderTopPlans();
    renderFeaturedEventsPreview();
    renderCivicBasicsStrip();
    renderMapPreview();
    renderNeighborhoodExploreView();
    renderResources();
    renderMap();
    renderEvents();
  });

  intentRows?.addEventListener('click', event => {
    const button = event.target.closest('[data-intent]');
    if (!button) return;
    activeIntent = button.dataset.intent || 'all';
    renderCityStage();
    renderIntentRows();
    renderOsmBusinessQuests();
    renderTravelModeRows();
    renderTravelCostStrip();
    renderHomeBasePanel();
    renderTopPlans();
    renderFeaturedEventsPreview();
    renderCivicBasicsStrip();
    renderNeighborhoodExploreView();
    renderMap();
  });

  travelModeRows?.addEventListener('click', event => {
    const button = event.target.closest('[data-travel-mode]');
    if (!button) return;
    activeTravelMode = button.dataset.travelMode || 'foot';
    if (activeQuestRoute) {
      activeQuestRoute.route = buildGroundworkQuestRoute(activeQuestRoute.origin, activeQuestRoute.destination);
    }
    renderCityStage();
    renderTravelModeRows();
    renderTravelCostStrip();
    renderHomeBasePanel();
    renderTopPlans();
    renderFeaturedEventsPreview();
    renderCivicBasicsStrip();
    renderNeighborhoodExploreView();
    renderResources();
    renderMap();
    renderEvents();
  });

  admissionBoard?.addEventListener('click', event => {
    const button = event.target.closest('[data-admission-action]');
    if (!button) return;
    handleAdmissionAction(button.dataset.admissionAction, button.dataset.admissionId);
  });

  travelCostStrip?.addEventListener('click', event => {
    const logButton = event.target.closest('[data-log-trip]');
    if (logButton) {
      logCurrentTripEstimate();
      return;
    }

    const switchButton = event.target.closest('[data-switch-mode]');
    if (!switchButton) return;
    activeTravelMode = switchButton.dataset.switchMode || 'car';
    renderCityStage();
    renderTravelModeRows();
    renderTravelCostStrip();
    renderHomeBasePanel();
    renderTopPlans();
    renderFeaturedEventsPreview();
    renderCivicBasicsStrip();
    renderNeighborhoodExploreView();
    renderResources();
    renderMap();
    renderEvents();
    renderQuestMissionPanel();
  });

  useBrowserLocationButton?.addEventListener('click', handleUseBrowserLocation);
  setHomeBaseButton?.addEventListener('click', handleSetHomeBase);
  clearHomeBaseButton?.addEventListener('click', () => {
    currentBrowseLocation = null;
    state.preferences.homeBase = null;
    persist();
    render();
    toastMessage('Local home base cleared.');
  });
  comfortRadiusInput?.addEventListener('input', event => {
    const value = Number(event.target.value || 3);
    state.preferences.comfortRadiusMiles = value;
    persist();
    renderHomeBasePanel();
    renderTravelCostStrip();
    renderTopPlans();
    renderFeaturedEventsPreview();
    renderCivicBasicsStrip();
    renderNeighborhoodExploreView();
    renderResources();
    renderMap();
    renderEvents();
  });

  mapPreviewToggle?.addEventListener('click', () => {
    mapPreviewOpen = !mapPreviewOpen;
    renderMapPreview();
  });

  topPlansStrip?.addEventListener('click', event => {
    const card = event.target.closest('[data-sector-focus], [data-plan-intent]');
    if (!card) return;

    if (card.dataset.sectorFocus && sectorFilter) {
      sectorFilter.value = card.dataset.sectorFocus || 'all';
    }
    mapPreviewOpen = true;
    if (card.dataset.planIntent) {
      activeIntent = card.dataset.planIntent || 'all';
    }

    renderCityStage();
    renderNeighborhoodCarousel();
    renderIntentRows();
    renderTravelModeRows();
    renderTravelCostStrip();
    renderHomeBasePanel();
    renderTopPlans();
    renderFeaturedEventsPreview();
    renderCivicBasicsStrip();
    renderMapPreview();
    renderNeighborhoodExploreView();
    renderResources();
    renderMap();
    renderEvents();
  });
}

function initMap() {
  if (!window.L) return;

  map = L.map('mapCanvas', { scrollWheelZoom: true }).setView([35.4676, -97.5164], 12);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors',
  }).addTo(map);

  markersLayer = L.layerGroup().addTo(map);
  eventMarkersLayer = L.layerGroup().addTo(map);
  osmBusinessLayer = L.layerGroup().addTo(map);
  neighborhoodPolygonsLayer = L.layerGroup().addTo(map);
  questRouteLayer = L.layerGroup().addTo(map);
  cityPublicLayerGroup = L.layerGroup().addTo(map);

  map.on('click', async event => {
    pendingLocation = {
      lat: roundCoord(event.latlng.lat),
      lng: roundCoord(event.latlng.lng),
    };
    updatePendingLocationFields();
    renderPendingMarker();
    await populateLocationDetailsFromCoords('Dropped pin');
    toastMessage('Location attached from map.');
  });
}

function focusUserLocation() {
  if (!navigator.geolocation || !map) {
    toastMessage('Geolocation unavailable.');
    return;
  }

  navigator.geolocation.getCurrentPosition(position => {
    const lat = roundCoord(position.coords.latitude);
    const lng = roundCoord(position.coords.longitude);
    map.setView([lat, lng], 15);
    toastMessage('Map centered on your location.');
  }, () => toastMessage('Could not get your location.'), {
    enableHighAccuracy: true,
    timeout: 7000,
  });
}

function applyCurrentLocationToForm() {
  if (!navigator.geolocation) {
    toastMessage('Geolocation unavailable.');
    return;
  }

  navigator.geolocation.getCurrentPosition(async position => {
    pendingLocation = {
      lat: roundCoord(position.coords.latitude),
      lng: roundCoord(position.coords.longitude),
    };
    updatePendingLocationFields();
    renderPendingMarker();
    if (map) map.setView([pendingLocation.lat, pendingLocation.lng], 15);
    await populateLocationDetailsFromCoords('Current location');
    photoLocationTip?.classList.remove('needs-location');
    toastMessage('Current location attached.');
  }, () => toastMessage('Could not get your location.'), {
    enableHighAccuracy: true,
    timeout: 7000,
  });
}

function clearPendingLocation() {
  pendingLocation = null;

  if (resourceForm) {
    resourceForm.lat.value = '';
    resourceForm.lng.value = '';
    resourceForm.placeName.value = '';
    resourceForm.address.value = '';
  }

  if (locationQueryInput) {
    locationQueryInput.value = '';
  }

  if (selectedLocationCard) {
    selectedLocationCard.innerHTML = '';
    selectedLocationCard.classList.add('hidden');
  }

  photoLocationTip?.classList.toggle('needs-location', Boolean(resourceForm?.photo?.files?.[0]));

  if (pendingMarker && map) {
    map.removeLayer(pendingMarker);
    pendingMarker = null;
  }
}

function renderPendingMarker() {
  if (!map || !pendingLocation) return;
  if (pendingMarker) map.removeLayer(pendingMarker);
  pendingMarker = L.marker([pendingLocation.lat, pendingLocation.lng], { opacity: 0.85 }).addTo(map);
}

function updatePendingLocationFields() {
  if (!resourceForm) return;
  resourceForm.lat.value = pendingLocation ? pendingLocation.lat : '';
  resourceForm.lng.value = pendingLocation ? pendingLocation.lng : '';
}

async function handleLookupLocation() {
  const rawQuery = String(locationQueryInput?.value || '').trim();
  if (!rawQuery) {
    toastMessage('Type a place name or street address first.');
    return;
  }

  if (lookupLocationButton) lookupLocationButton.disabled = true;

  try {
    const sector = resourceForm?.sector?.value || 'Downtown';
    const match = await geocodePlaceQuery(rawQuery, sector);
    if (!match) {
      toastMessage('Could not find that place.');
      return;
    }

    pendingLocation = { lat: roundCoord(match.lat), lng: roundCoord(match.lng) };
    updatePendingLocationFields();
    renderPendingMarker();

    if (resourceForm) {
      resourceForm.placeName.value = match.placeName;
      resourceForm.address.value = match.address;
    }

    if (locationQueryInput) {
      locationQueryInput.value = match.placeName || match.address;
    }

    renderSelectedLocationCard(match.placeName, match.address, 'Attached from search');
    if (map) map.setView([pendingLocation.lat, pendingLocation.lng], 15);
    toastMessage('Place attached.');
  } catch (error) {
    console.warn(error);
    toastMessage('Lookup failed. Try a fuller address.');
  } finally {
    if (lookupLocationButton) lookupLocationButton.disabled = false;
  }
}

async function populateLocationDetailsFromCoords(fallbackLabel) {
  if (!pendingLocation) return;

  try {
    const match = await reverseGeocodePoint(pendingLocation.lat, pendingLocation.lng);
    if (resourceForm) {
      resourceForm.placeName.value = match.placeName || fallbackLabel;
      resourceForm.address.value = match.address || '';
    }
    if (locationQueryInput && !locationQueryInput.value.trim()) {
      locationQueryInput.value = match.placeName || match.address || fallbackLabel;
    }
    renderSelectedLocationCard(match.placeName || fallbackLabel, match.address, 'Attached from map');
  } catch (error) {
    console.warn(error);
    if (resourceForm) {
      resourceForm.placeName.value = fallbackLabel;
      resourceForm.address.value = '';
    }
    renderSelectedLocationCard(fallbackLabel, '', 'Attached from map');
  }
}

function renderSelectedLocationCard(placeName, address, subtitle) {
  if (!selectedLocationCard) return;

  const lines = [
    placeName ? `<strong>${escapeHtml(placeName)}</strong>` : '',
    address ? `<p>${escapeHtml(address)}</p>` : '',
    subtitle ? `<p class="card-subtitle">${escapeHtml(subtitle)}</p>` : '',
  ].filter(Boolean).join('');

  selectedLocationCard.innerHTML = lines;
  selectedLocationCard.classList.remove('hidden');
  photoLocationTip?.classList.remove('needs-location');
}

function applyTypedLocationLabel() {
  const typedLabel = String(locationQueryInput?.value || '').trim();
  if (!typedLabel) {
    toastMessage('Type the correct place name first.');
    return false;
  }

  if (!pendingLocation && (!resourceForm?.lat?.value || !resourceForm?.lng?.value)) {
    toastMessage('Attach your location first, then correct the place name.');
    return false;
  }

  const currentAddress = String(resourceForm?.address?.value || '').trim();
  if (resourceForm) {
    resourceForm.placeName.value = typedLabel;
  }
  renderSelectedLocationCard(typedLabel, currentAddress, 'Place name corrected');
  toastMessage('Place name corrected.');
  return true;
}

async function geocodePlaceQuery(query, sector) {
  const biasedQuery = buildBiasedLocationQuery(query, sector);
  const url = new URL('https://nominatim.openstreetmap.org/search');
  url.searchParams.set('format', 'jsonv2');
  url.searchParams.set('limit', '1');
  url.searchParams.set('addressdetails', '1');
  url.searchParams.set('countrycodes', 'us');
  url.searchParams.set('q', biasedQuery);

  const response = await fetch(url.toString(), {
    headers: { 'Accept-Language': 'en-US,en;q=0.9' },
  });
  if (!response.ok) throw new Error(`Geocode failed: ${response.status}`);

  const results = await response.json();
  if (!Array.isArray(results) || !results.length) return null;

  const item = results[0];
  return {
    lat: Number(item.lat),
    lng: Number(item.lon),
    placeName: extractPlaceName(item, query),
    address: item.display_name || '',
  };
}

async function reverseGeocodePoint(lat, lng) {
  const url = new URL('https://nominatim.openstreetmap.org/reverse');
  url.searchParams.set('format', 'jsonv2');
  url.searchParams.set('lat', String(lat));
  url.searchParams.set('lon', String(lng));

  const response = await fetch(url.toString(), {
    headers: { 'Accept-Language': 'en-US,en;q=0.9' },
  });
  if (!response.ok) throw new Error(`Reverse geocode failed: ${response.status}`);

  const item = await response.json();
  return {
    placeName: extractPlaceName(item, ''),
    address: item.display_name || '',
  };
}

function buildBiasedLocationQuery(query, sector) {
  const text = String(query || '').trim();
  if (!text) return '';

  if (/\b(oklahoma|ok|tulsa|norman|edmond)\b/i.test(text)) return text;

  const sectorBits = sector && sector !== 'all' ? `${sector}, ` : '';
  return `${text}, ${sectorBits}Oklahoma City, OK`;
}

function extractPlaceName(item, fallback) {
  if (!item) return fallback || '';
  if (item.name) return String(item.name);
  if (item.display_name) return String(item.display_name).split(',')[0].trim();
  return fallback || '';
}

async function populateLocationFromPhotoExif(file) {
  if (!window.exifr || !file) return false;

  try {
    const gps = await window.exifr.gps(file);
    const lat = Number(gps?.latitude ?? gps?.lat);
    const lng = Number(gps?.longitude ?? gps?.lon);

    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return false;

    pendingLocation = { lat: roundCoord(lat), lng: roundCoord(lng) };
    updatePendingLocationFields();
    renderPendingMarker();
    if (map) map.setView([pendingLocation.lat, pendingLocation.lng], 15);
    await populateLocationDetailsFromCoords('Photo location');
    return true;
  } catch (error) {
    console.warn(error);
    return false;
  }
}

function createIdentity() {
  const seed = crypto.getRandomValues(new Uint8Array(8));
  const alias = `${capitalize(TRUST_A[seed[0] % TRUST_A.length])}${capitalize(TRUST_B[seed[1] % TRUST_B.length])}`;

  return {
    alias,
    deviceId: Array.from(seed).map(n => n.toString(16).padStart(2, '0')).join('').slice(0, 12),
    inboxId: `gw-${Array.from(seed).map(n => n.toString(16).padStart(2, '0')).join('').slice(0, 16)}`,
    trustPhrase: buildTrustPhrase(seed),
    createdAt: new Date().toISOString(),
    profileUpdatedAt: new Date().toISOString(),
  };
}

function buildTrustPhrase(seed) {
  return [
    TRUST_A[seed[2] % TRUST_A.length],
    TRUST_B[seed[3] % TRUST_B.length],
    TRUST_C[seed[4] % TRUST_C.length],
  ];
}

function appendEvent(kind, payload) {
  const prev = state.events.length ? state.events[state.events.length - 1].id : null;
  const event = {
    id: crypto.randomUUID(),
    author: state.identity.deviceId,
    prev,
    kind,
    createdAt: new Date().toISOString(),
    payload,
  };

  state.events.push(event);
  persist();
  pushEventToRelays(event);
  return event;
}

async function syncWithRelays() {
  if (!state.relays.length) return;
  await ensureIdentityEncryptionKey();
  await ensureIdentitySigningKey();
  await ensureIdentityProfileEvent();
  await pushEventsToRelays(state.events);
  const changed = await pullEventsFromRelays();
  const attendanceChanged = await pullAttendanceCreditsFromRelays();
  if (changed || attendanceChanged) {
    persist();
    render();
    decryptStoredMessages();
  }
}

async function pushEventsToRelays(events) {
  const relayEvents = (await Promise.all(events.map(toRelayEvent))).filter(Boolean);
  if (!relayEvents.length) return;

  for (const relayUrl of state.relays) {
    for (let index = 0; index < relayEvents.length; index += 100) {
      await postRelayBatch(relayUrl, relayEvents.slice(index, index + 100));
    }
  }
}

async function pushEventToRelays(event) {
  const relayEvent = await toRelayEvent(event);
  if (!relayEvent) return;

  for (const relayUrl of state.relays) {
    postRelayBatch(relayUrl, [relayEvent]);
  }
}

async function postRelayBatch(relayUrl, batch) {
  if (!batch.length) return;

  try {
    const response = await fetch(`${cleanRelayUrl(relayUrl)}/v1/events`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(batch.length === 1 ? batch[0] : batch),
    });

    if (!response.ok) throw new Error(`Relay write failed: ${response.status}`);
  } catch (error) {
    console.warn(error);
  }
}

async function pullEventsFromRelays() {
  let changed = false;

  for (const relayUrl of state.relays) {
    const privateInboxes = Array.from(new Set([
      ...state.groups.map(group => group.id),
      state.identity.inboxId,
      state.identity.alias,
    ].filter(Boolean)));
    const queries = [
      `${cleanRelayUrl(relayUrl)}/v1/events?limit=500`,
      ...privateInboxes.map(inbox => `${cleanRelayUrl(relayUrl)}/v1/inbox/${encodeURIComponent(inbox)}?limit=500`),
    ];

    for (const url of queries) {
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`Relay read failed: ${response.status}`);

        const data = await response.json();
        if (!Array.isArray(data.events)) continue;

        for (const relayEvent of data.events) {
          const localEvent = await fromRelayEvent(relayEvent);
          if (!localEvent || state.events.some(event => event.id === localEvent.id)) continue;
          state.events.push(localEvent);
          changed = true;
        }
      } catch (error) {
        console.warn(error);
      }
    }
  }

  if (changed) {
    state.events.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  }

  return changed;
}

async function pullAttendanceCreditsFromRelays() {
  let changed = false;
  if (!state.identity.inboxId) return false;

  for (const relayUrl of state.relays) {
    try {
      const response = await fetch(`${cleanRelayUrl(relayUrl)}/v1/attendance/credits/${encodeURIComponent(state.identity.inboxId)}?limit=500`);
      if (!response.ok) continue;
      const data = await response.json();
      if (!Array.isArray(data.credits)) continue;

      data.credits.forEach(credit => {
        const localId = `attendance-${credit.id}`;
        if (state.events.some(event => event.id === localId)) return;
        state.events.push({
          id: localId,
          author: state.identity.deviceId,
          prev: null,
          kind: 'attendance.credit.issued',
          createdAt: new Date(credit.issuedAt || Date.now()).toISOString(),
          payload: {
            eventId: credit.eventId,
            eventCommitment: credit.eventCommitment,
            organizer: credit.organizer,
            eventType: credit.eventType,
            contactCode: state.identity.inboxId,
            proofSuite: credit.proofSuite,
            assurance: credit.assurance,
            status: credit.status,
            issuedAt: new Date(credit.issuedAt || Date.now()).toISOString(),
            note: credit.publicRule || 'Relay attendance credit; no attendee list is published.',
          },
        });
        changed = true;
      });
    } catch (error) {
      console.warn(error);
    }
  }

  return changed;
}

async function toRelayEvent(event) {
  const kind = LOCAL_KIND_TO_RELAY[event.kind];
  if (!kind) return null;

  let body = { ...event.payload, localKind: event.kind };
  if (event.kind === 'dm.sent') {
    if (!event.payload?.encryptedBody) return null;
    body = {
      schema: 'groundwork.dm.relay.v1',
      localKind: event.kind,
      toAlias: event.payload.toAlias || '',
      toInbox: event.payload.toInbox || '',
      fromAlias: event.payload.fromAlias || '',
      fromInbox: event.payload.fromInbox || '',
      topic: event.payload.topic || 'general',
      encryptedBody: event.payload.encryptedBody,
    };
  }

  const relayEvent = {
    id: event.id,
    kind,
    author: event.author,
    createdAt: Date.parse(event.createdAt) || Date.now(),
    scope: 'public',
    tile: event.payload?.sector ? `okc:sector:${event.payload.sector}` : '',
    body,
  };

  const resourceScope = getResourceScopeForEvent(event);

  if (resourceScope?.groupId) {
    relayEvent.scope = 'private';
    relayEvent.recipient = resourceScope.groupId;
  }

  if (event.kind === 'resource.pin.add' && event.payload.groupId) {
    relayEvent.scope = 'private';
    relayEvent.recipient = event.payload.groupId;
  }

  if (event.kind === 'resource.pin.updated' || event.kind === 'resource.pin.removed') {
    relayEvent.tile = event.payload?.resourceId ? `okc:resource:${event.payload.resourceId}` : relayEvent.tile;
    if (event.payload?.groupId) {
      relayEvent.scope = 'private';
      relayEvent.recipient = event.payload.groupId;
    }
  }

  if (event.kind === 'dm.sent') {
    relayEvent.scope = 'private';
    relayEvent.recipient = event.payload.toInbox || event.payload.toAlias;
  }

  if (relayEvent.scope === 'private' && event.kind !== 'dm.sent') {
    const group = state.groups.find(item => item.id === relayEvent.recipient);
    if (group?.secret) {
      relayEvent.body = await encryptGroupRelayPayload(relayEvent.body, group);
    }
  }

  relayEvent.sig = await signRelayEvent(relayEvent);
  return relayEvent;
}

async function fromRelayEvent(relayEvent) {
  const kind = RELAY_KIND_TO_LOCAL[relayEvent.kind];
  if (!kind || !relayEvent.body) return null;

  const relayBody = await decryptGroupRelayPayloadIfNeeded(relayEvent.body, relayEvent.recipient);
  if (!relayBody) return null;
  const payload = { ...relayBody };
  delete payload.localKind;

  if (kind === 'dm.sent') {
    const decryptedPayload = await decryptRelayMessagePayload(payload, relayEvent.author);
    const plainBody = decryptedPayload.body || '';
    delete decryptedPayload.body;
    if (plainBody) dmPlaintextCache.set(relayEvent.id, plainBody);
    return {
      id: relayEvent.id,
      author: relayEvent.author,
      prev: null,
      kind,
      createdAt: new Date(relayEvent.createdAt).toISOString(),
      payload: decryptedPayload,
    };
  }

  if (kind === 'resource.pin.add' && relayEvent.scope === 'private' && relayEvent.recipient && !payload.groupId) {
    payload.groupId = relayEvent.recipient;
  }

  return {
    id: relayEvent.id,
    author: relayEvent.author,
    prev: null,
    kind,
    createdAt: new Date(relayEvent.createdAt).toISOString(),
    payload,
  };
}

function getResourceScopeForEvent(event) {
  const resourceId = event.payload?.resourceId;
  if (!resourceId) return null;

  const resource = deriveResources().find(item => item.id === resourceId);
  if (!resource) return null;

  return { groupId: resource.groupId || null };
}

function cleanRelayUrl(url) {
  return String(url || '').replace(/\/+$/, '');
}

function deriveResources() {
  const seededResources = citySeedResources.map(resource => normalizeResourceRecord({
    ...resource,
    id: resource.id,
    author: CITY_DATA_AUTHOR,
    createdAt: resource.createdAt || '2026-05-14T00:00:00.000Z',
  }));

  const localResources = state.events
    .filter(event => event.kind === 'resource.pin.add')
    .map(event => normalizeResourceRecord({
      ...event.payload,
      id: event.id,
      author: event.author,
      createdAt: event.createdAt,
    }))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const resources = [...seededResources, ...localResources];
  const byId = new Map(resources.map(resource => [resource.id, resource]));

  state.events.forEach(event => {
    const payload = event.payload || {};
    const resourceId = payload.resourceId;
    if (!resourceId) return;

    const resource = byId.get(resourceId);
    if (!resource) return;

    switch (event.kind) {
      case 'resource.pin.confirmed':
        resource.confirmations.push({
          alias: payload.alias || 'Local user',
          at: event.createdAt,
        });
        resource.lastVerifiedAt = maxIsoTimestamp(resource.lastVerifiedAt, event.createdAt);
        break;

      case 'resource.pin.rated': {
        const score = Number(payload.score);
        if (!Number.isFinite(score)) break;
        resource.ratings.push({
          alias: payload.alias || 'Local user',
          score,
          at: event.createdAt,
        });
        break;
      }

      case 'resource.pin.noted': {
        const body = String(payload.body || '').trim();
        if (!body) break;
        resource.comments.push({
          alias: payload.alias || 'Local user',
          body,
          at: event.createdAt,
        });
        break;
      }

      case 'resource.pin.photo.added': {
        const photo = String(payload.photo || '').trim();
        if (!photo) break;
        resource.photos.push({
          alias: payload.alias || 'Local user',
          src: photo,
          at: event.createdAt,
        });
        resource.lastVerifiedAt = maxIsoTimestamp(resource.lastVerifiedAt, event.createdAt);
        break;
      }

      case 'resource.pin.updated': {
        const updates = payload.updates || {};
        Object.assign(resource, normalizeResourceRecord({
          ...resource,
          ...updates,
          id: resource.id,
          createdAt: resource.createdAt,
          updatedAt: event.createdAt,
        }));
        break;
      }

      case 'resource.pin.removed':
        resource.removedAt = event.createdAt;
        break;

      default:
        break;
    }
  });

  return Array.from(byId.values())
    .filter(resource => !resource.removedAt)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function deriveEvents(options = {}) {
  const { includeExpired = false } = options;
  const events = state.events
    .filter(event => event.kind === 'event.pin.add')
    .map(event => normalizeEventRecord({ ...event.payload, id: event.id, author: event.author, createdAt: event.createdAt }))
    .sort((a, b) => new Date(resolveEventStart(a)) - new Date(resolveEventStart(b)));

  const byId = new Map(events.map(item => [item.id, item]));
  state.events.forEach(event => {
    if (event.kind !== 'event.status.updated') return;
    const payload = event.payload || {};
    const hostedEvent = byId.get(payload.eventId);
    if (!hostedEvent) return;
    hostedEvent.statusUpdates.push({
      status: String(payload.status || '').slice(0, 48),
      note: String(payload.note || '').slice(0, 160),
      alias: String(payload.alias || 'Groundwork').slice(0, 40),
      at: event.createdAt,
    });
  });

  return includeExpired ? events : events.filter(item => !isEventExpired(item));
}

function deriveOrganizerSubmissions() {
  return state.events
    .filter(event => event.kind === 'organizer.submission.requested')
    .map(event => ({ ...event.payload, id: event.id, createdAt: event.createdAt }))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function deriveAttendanceCredits() {
  return state.events
    .filter(event => event.kind === 'attendance.credit.issued')
    .map(event => ({ ...event.payload, id: event.id, createdAt: event.createdAt, author: event.author }))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function deriveJobs() {
  return state.events
    .filter(event => event.kind === 'job.posted')
    .map(event => ({ ...event.payload, id: event.id, createdAt: event.createdAt }))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function derivePlans() {
  return state.events
    .filter(event => event.kind === 'planner.requested')
    .map(event => ({ ...event.payload, id: event.id, createdAt: event.createdAt }))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function deriveMessages() {
  return state.events
    .filter(event => event.kind === 'dm.sent')
    .map(event => ({
      ...event.payload,
      body: dmPlaintextCache.get(event.id) || event.payload.body || (event.payload.encryptedBody ? '[Encrypted message - locked here]' : ''),
      id: event.id,
      createdAt: event.createdAt,
      author: event.author,
    }))
    .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
}

function findProfileCardForContact(contact = {}) {
  const alias = String(contact.alias || '').trim().toLowerCase();
  const inboxId = String(contact.inboxId || contact.contactCode || '').trim().toLowerCase();
  return state.events
    .filter(event => event.kind === 'profile.card.upsert')
    .map(event => ({ ...event.payload, author: event.author, createdAt: event.createdAt }))
    .filter(profile => {
      const names = [profile.alias, profile.handle, profile.displayName].map(value => String(value || '').toLowerCase());
      const codes = [profile.inboxId, profile.contactCode].map(value => String(value || '').toLowerCase());
      return (inboxId && codes.includes(inboxId)) || (alias && names.includes(alias));
    })
    .sort((a, b) => new Date(b.createdAt || b.updatedAt) - new Date(a.createdAt || a.updatedAt))[0] || null;
}

function getContactEncryptionPublicKey(contact = {}) {
  if (contact.encryptionPublicKey) return contact.encryptionPublicKey;
  const profile = findProfileCardForContact(contact);
  return profile?.encryptionPublicKey || null;
}

function render() {
  populateScopeDropdowns();
  renderCityStage();
  renderNeighborhoodCarousel();
  renderIntentRows();
  renderTravelModeRows();
  renderTravelCostStrip();
  renderHomeBasePanel();
  renderTopPlans();
  renderFeaturedEventsPreview();
  renderCivicBasicsStrip();
  renderMapPreview();
  renderNeighborhoodExploreView();
  renderOsmBusinessQuests();
  renderResources();
  renderMap();
  renderJobs();
  renderEvents();
  renderPlans();
  renderIdentity();
  renderContacts();
  renderThreads();
  renderRelays();
  renderGroups();
  renderAdmissionDesk();
  renderEventShape();
}

function populateScopeDropdowns() {
  const groupOptions = state.groups
    .slice()
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(group => `<option value="${escapeAttribute(group.id)}">${escapeHtml(group.name)}</option>`)
    .join('');

  if (resourceScopeSelect) {
    resourceScopeSelect.innerHTML = `<option value="public">Public map</option>${groupOptions}`;
  }

  if (scopeFilter) {
    const current = scopeFilter.value || 'public';
    scopeFilter.innerHTML = `<option value="public">Public map</option>${groupOptions}`;
    scopeFilter.value = Array.from(scopeFilter.options).some(option => option.value === current) ? current : 'public';
  }
}

function getFilteredResources() {
  const resources = deriveResources();
  const typeValue = resourceFilter?.value || 'all';
  const sectorValue = sectorFilter?.value || 'all';
  const scopeValue = scopeFilter?.value || 'public';

  return resources
    .filter(item => {
      const itemScope = item.groupId ? item.groupId : 'public';
      const scopeOk = scopeValue === 'public' ? itemScope === 'public' : itemScope === scopeValue;
      const typeOk = resourceMatchesFilter(item, typeValue);
      const sectorOk = sectorValue === 'all' || item.sector === sectorValue;
      return scopeOk && typeOk && sectorOk;
    })
    .filter(passesTravelFilter)
    .sort((a, b) => getResourcePriorityScore(b) - getResourcePriorityScore(a));
}

function resourceMatchesFilter(item, typeValue) {
  if (typeValue === 'all') return true;
  if (typeValue === 'poi') return POI_RESOURCE_TYPES.has(item.resource);
  return item.resource === typeValue;
}

function getResourcePriorityScore(item) {
  const scoreMap = {
    water: 9, restroom: 9, shade: 8, outlet: 8, bike_rack: 7, trash_can: 7, garden: 6, fishing: 5, tree: 5, business: 4,
  };
  let score = scoreMap[item.resource] || 4;
  if (item.confirmations?.length) score += 2;
  if (item.photo || item.photos?.length) score += 1;
  if (activeIntent === 'entertainment' && ['garden','fishing','shade','tree'].includes(item.resource)) score += 3;
  if (activeIntent === 'interaction' && ['restroom','water','shade'].includes(item.resource)) score += 2;
  if (activeIntent === 'entertainment' && item.resource === 'business') score += 2;
  if (activeIntent === 'nature' && ['shade','garden','tree','water','fishing'].includes(item.resource)) score += 4;
  if (activeIntent === 'purpose' && ['garden','trash_can','water','restroom','bike_rack'].includes(item.resource)) score += 3;
  if (activeTravelMode === 'foot' && ['water','restroom','shade'].includes(item.resource)) score += 2;
  if (activeTravelMode === 'scooter' && ['bike_rack','outlet','water','shade'].includes(item.resource)) score += 3;
  if (activeTravelMode === 'car' && ['restroom','trash_can','outlet'].includes(item.resource)) score += 1;
  const distance = getDistanceFromReference(item);
  if (distance != null) score += Math.max(0, 4 - distance);
  return score;
}

function renderResources() {
  const resources = getFilteredResources();
  const visibleResources = resources.slice(0, RESOURCE_LIST_LIMIT);
  const totals = countBy(resources, item => item.resource);
  const verifiedCount = resources.filter(item => item.confirmations.length > 0).length;

  resourceSummary.innerHTML = [
    `<span class="stat"><strong>${resources.length}</strong> pins in view</span>`,
    `<span class="stat"><strong>${totals.water || 0}</strong> water</span>`,
    `<span class="stat"><strong>${totals.restroom || 0}</strong> restrooms</span>`,
    `<span class="stat"><strong>${totals.bike_rack || 0}</strong> bike racks</span>`,
    `<span class="stat"><strong>${totals.trash_can || 0}</strong> trash cans</span>`,
    `<span class="stat"><strong>${verifiedCount}</strong> verified</span>`,
  ].join('');

  if (!resources.length) {
    resourceList.innerHTML = '<div class="empty">No pins yet for this filter. Add the first one.</div>';
    return;
  }

  resourceList.innerHTML = [
    ...visibleResources.map(item => renderResourceCard(item)),
    resources.length > visibleResources.length
      ? `<div class="empty">Showing ${visibleResources.length} of ${resources.length} pins. Use a neighborhood or resource filter to narrow the map.</div>`
      : '',
  ].join('');
  decorateResourceCards(visibleResources);
}

function getVisibleOsmBusinessQuests(options = {}) {
  const respectIntent = options.respectIntent !== false;
  const allowFallback = options.allowFallback !== false;
  const sectorValue = sectorFilter?.value || 'all';
  const typeValue = resourceFilter?.value || 'all';
  const osmQuests = osmBusinessQuests
    .filter(item => sectorValue === 'all' || item.sector === sectorValue)
    .filter(item => typeValue === 'all' || typeValue === 'poi' || typeValue === 'business')
    .filter(item => !respectIntent || questMatchesActiveIntent(item))
    .filter(item => !isOsmQuestCleared(item))
    .map(item => ({ ...item, questSource: item.questSource || 'openstreetmap' }));

  const cityQuests = getCityNatureQuests()
    .filter(item => sectorValue === 'all' || item.sector === sectorValue)
    .filter(item => typeValue === 'all' || typeValue === 'poi' || resourceMatchesFilter(item, typeValue))
    .filter(item => !respectIntent || questMatchesActiveIntent(item))
    .filter(item => !isOsmQuestCleared(item));

  const quests = [...cityQuests, ...osmQuests].slice(0, 60);
  if (!quests.length && respectIntent && allowFallback && activeIntent !== 'all') {
    return getVisibleOsmBusinessQuests({ respectIntent: false });
  }
  return quests;
}

function questMatchesActiveIntent(item) {
  if (activeIntent === 'all') return true;
  return getQuestIntentIds(item).includes(activeIntent);
}

function getQuestIntentIds(item) {
  if (item?.questSource === 'okc_city_nature') return ['nature'];
  const kind = normalizePlaceName(item?.kind);
  const category = normalizePlaceName(item?.category);
  const tags = `${kind} ${category}`;
  const intents = new Set();

  if (/\b(park|garden|nature reserve|viewpoint|attraction|outdoor|trail)\b/.test(tags)) intents.add('nature');
  if (/\b(museum|gallery|arts centre|theatre|cinema|bar|pub|restaurant|cafe|attraction|hotel)\b/.test(tags)) intents.add('entertainment');
  if (/\b(library|community centre|cafe|restaurant|bar|pub|marketplace|place of worship|social facility|arts centre|museum|gallery)\b/.test(tags)) intents.add('interaction');
  if (/\b(clinic|pharmacy|bank|office|craft|marketplace|library|community centre|social facility)\b/.test(tags)) intents.add('purpose');

  if (!intents.size) intents.add('purpose');
  return Array.from(intents);
}

function getActiveIntentTitle() {
  return INTENT_OPTIONS.find(option => option.id === activeIntent)?.title || 'Everything';
}

function getCityNatureQuests() {
  if (!citySeedResources.length) return [];
  return citySeedResources
    .filter(resource => NATURE_RESOURCE_TYPES.has(resource.resource))
    .filter(resource => Number.isFinite(Number(resource.lat)) && Number.isFinite(Number(resource.lng)))
    .map(resource => ({
      id: `city-nature:${resource.id}`,
      resourceId: resource.id,
      questSource: 'okc_city_nature',
      source: 'okc_public_data',
      name: resource.placeName || resource.note || 'OKC nature stop',
      kind: resource.resource,
      category: 'city_nature',
      kindLabel: RESOURCE_LABELS[resource.resource] || titleCase(resource.resource),
      resource: resource.resource,
      note: resource.note,
      lat: Number(resource.lat),
      lng: Number(resource.lng),
      sector: resource.sector || nearestSector(resource.lat, resource.lng),
      sourceLayer: resource.sourceLayer,
      sourceObjectId: resource.sourceObjectId,
    }))
    .sort((a, b) => getNatureQuestPriority(b) - getNatureQuestPriority(a));
}

function getNatureQuestPriority(quest) {
  const base = { water: 8, shade: 7, garden: 6, fishing: 5 }[quest.resource] || 3;
  const reference = getReferencePoint();
  const distanceBoost = reference
    ? Math.max(0, 4 - distanceMiles(reference, quest))
    : 0;
  return base + distanceBoost;
}

function renderOsmBusinessQuests() {
  if (!osmQuestList || !osmQuestStatus) return;
  const quests = getVisibleOsmBusinessQuests();
  const exactQuests = getVisibleOsmBusinessQuests({ respectIntent: true, allowFallback: false });
  const focused = getFocusedSector();

  if (osmBusinessLoading) {
    osmQuestStatus.textContent = `Searching for ${getActiveIntentTitle().toLowerCase()} quests nearby...`;
    osmQuestList.innerHTML = '<div class="empty">Looking for nearby quests...</div>';
    return;
  }

  if (!osmBusinessQuests.length && !getCityNatureQuests().length) {
    osmQuestStatus.textContent = focused
      ? `No quests loaded for ${focused} yet.`
      : 'City nature quests load automatically. Use Find quests for extra OpenStreetMap places.';
    osmQuestList.innerHTML = '';
    return;
  }

  osmQuestStatus.textContent = quests.length
    ? exactQuests.length
      ? `${quests.length} ${getActiveIntentTitle().toLowerCase()} quest${quests.length === 1 ? '' : 's'} ready to scout.`
      : `No exact ${getActiveIntentTitle().toLowerCase()} quests here, so showing nearby quests you can still scout.`
    : `No ${getActiveIntentTitle().toLowerCase()} quests in this view. Try another type, neighborhood, or Points of interest.`;
  osmQuestList.innerHTML = quests.map(renderOsmQuestCard).join('');
}

function renderOsmQuestCard(item) {
  const eyebrow = item.questSource === 'okc_city_nature' ? 'CITY NATURE QUEST' : 'FOGGY QUEST';
  const buttonLabel = 'Start route';
  return `
    <article class="quest-card" data-osm-quest-id="${escapeAttribute(item.id)}">
      <div>
        <p class="eyebrow">${escapeHtml(eyebrow)}</p>
        <h3>${escapeHtml(item.name)}</h3>
        <p>${escapeHtml(item.kindLabel)} in ${escapeHtml(item.sector)} · ${escapeHtml(getQuestIntentIds(item).map(titleCase).join(' / '))}</p>
      </div>
      <button class="button small" type="button" data-osm-quest-action="scout" data-osm-quest-id="${escapeAttribute(item.id)}">${escapeHtml(buttonLabel)}</button>
    </article>
  `;
}

async function loadOsmBusinessQuests() {
  if (osmBusinessLoading) return;
  ensureQuestDiscoveryMode();
  const bounds = getOsmBusinessBounds();
  const cacheKey = bounds.map(value => value.toFixed(4)).join(',');
  if (cacheKey === osmBusinessCacheKey && osmBusinessQuests.length) {
    renderOsmBusinessQuests();
    toastMessage('OSM quests already loaded for this area.');
    return;
  }

  osmBusinessLoading = true;
  renderOsmBusinessQuests();

  try {
    const elements = await fetchOsmBusinesses(bounds);
    const nextQuests = dedupeBy(elements
      .map(normalizeOsmBusinessElement)
      .filter(Boolean)
      .filter(item => !isOsmQuestCleared(item)), item => item.id)
      .slice(0, 90);
    osmBusinessQuests = nextQuests.length ? nextQuests : osmBusinessQuests;
    osmBusinessCacheKey = cacheKey;
    renderOsmBusinessQuests();
    renderMap();
    const visibleQuests = getVisibleOsmBusinessQuests();
    toastMessage(nextQuests.length
      ? `Found ${nextQuests.length} foggy OSM quests.`
      : visibleQuests.length
        ? 'No new OSM places returned; keeping nearby scoutable quests visible.'
        : 'No OSM places returned for this view.');
  } catch (error) {
    console.warn(error);
    renderOsmBusinessQuests();
    osmQuestStatus.textContent = getVisibleOsmBusinessQuests().length
      ? 'OpenStreetMap is slow right now, so showing loaded city quests.'
      : 'Could not reach OpenStreetMap right now. Try again in a minute.';
    toastMessage('OSM quest lookup failed; city quests are still available.');
  } finally {
    osmBusinessLoading = false;
    renderOsmBusinessQuests();
  }
}

async function ensureIdentityProfileEvent() {
  await ensureIdentityEncryptionKey();
  await ensureIdentitySigningKey();
  const identityStamp = state.identity.profileUpdatedAt || state.identity.createdAt;
  const alreadyQueued = state.events.some(event => {
    return event.kind === 'profile.card.upsert'
      && event.author === state.identity.deviceId
      && event.payload?.identityStamp === identityStamp;
  });
  if (alreadyQueued) return;

  appendEvent('profile.card.upsert', await buildProfileCardPayload(identityStamp));
}

async function buildProfileCardPayload(identityStamp = new Date().toISOString()) {
  return {
    schema: 'groundwork.profile.v1',
    alias: state.identity.alias,
    handle: state.identity.alias,
    displayName: state.identity.alias,
    inboxId: state.identity.inboxId,
    contactCode: state.identity.inboxId,
    trustPhraseHash: await digestText(state.identity.trustPhrase.join('/')),
    encryptionPublicKey: state.identity.encryption?.publicKeyJwk || null,
    encryptionAlg: DM_CRYPTO.alg,
    signingPublicKey: state.identity.signing?.publicKeyJwk || null,
    signingAlg: EVENT_SIG.alg,
    signingKeyId: state.identity.signing?.keyId || '',
    updatedAt: identityStamp,
    identityStamp,
  };
}

function ensureQuestDiscoveryMode() {
  if (!resourceFilter || QUEST_RESOURCE_FILTERS.has(resourceFilter.value || 'all')) return;
  resourceFilter.value = 'poi';
  renderResources();
  renderMap();
}

function getOsmBusinessBounds() {
  const focused = getFocusedSector();
  if (focused && SECTOR_COORDS[focused]) {
    const [lat, lng] = SECTOR_COORDS[focused];
    const size = NEIGHBORHOOD_BOUNDS[focused] || { latDelta: 0.012, lngDelta: 0.016 };
    return [lat - size.latDelta, lng - size.lngDelta, lat + size.latDelta, lng + size.lngDelta];
  }

  if (map) {
    const bounds = map.getBounds();
    const south = bounds.getSouth();
    const west = bounds.getWest();
    const north = bounds.getNorth();
    const east = bounds.getEast();
    if ((north - south) <= 0.12 && (east - west) <= 0.16) {
      return [south, west, north, east];
    }
  }

  const [lat, lng] = SECTOR_COORDS.Downtown;
  return [lat - 0.014, lng - 0.018, lat + 0.014, lng + 0.018];
}

async function fetchOsmBusinesses(bounds) {
  const [south, west, north, east] = bounds.map(Number);
  const bbox = `${south},${west},${north},${east}`;
  const queries = buildOsmQuestQueries(bbox);
  const results = [];
  const errors = [];

  for (const query of queries) {
    try {
      results.push(...await fetchOverpassElements(query));
    } catch (error) {
      errors.push(error);
    }
  }

  if (!results.length && errors.length === queries.length) {
    throw errors[0] || new Error('Overpass returned no quest data.');
  }

  return results;
}

function buildOsmQuestQueries(bbox) {
  return [
    '["shop"]',
    '["amenity"~"restaurant|cafe|bar|pub|fast_food|pharmacy|bank|clinic|library|theatre|cinema|marketplace|community_centre|arts_centre|social_facility|place_of_worship"]',
    '["tourism"~"museum|gallery|hotel|attraction"]',
    '["leisure"~"park|garden|nature_reserve"]',
    '["craft"]',
    '["office"]',
  ].map(selector => `[out:json][timeout:20];nwr["name"]${selector}(${bbox});out center ${OSM_QUEST_QUERY_LIMIT};`);
}

async function fetchOverpassElements(query) {
  let lastError = null;
  for (const endpoint of OVERPASS_ENDPOINTS) {
    try {
      const url = new URL(endpoint);
      url.searchParams.set('data', query);
      const response = await fetch(url.toString(), {
        method: 'GET',
        headers: { accept: 'application/json' },
      });
      if (!response.ok) {
        lastError = new Error(`Overpass failed: ${response.status}`);
        continue;
      }
      const data = await response.json();
      return Array.isArray(data.elements) ? data.elements : [];
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError || new Error('Overpass lookup failed.');
}

function normalizeOsmBusinessElement(element) {
  const tags = element.tags || {};
  const lat = Number(element.lat ?? element.center?.lat);
  const lng = Number(element.lon ?? element.center?.lon);
  const name = String(tags.name || '').trim();
  if (!name || !Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  const category = tags.shop ? 'shop'
    : tags.amenity ? 'amenity'
      : tags.tourism ? 'tourism'
        : tags.leisure ? 'leisure'
          : tags.craft ? 'craft'
            : tags.office ? 'office'
              : 'business';
  const kind = tags.shop || tags.amenity || tags.tourism || tags.leisure || tags.craft || tags.office || 'business';
  return {
    id: `${element.type}/${element.id}`,
    osmType: element.type,
    osmId: String(element.id),
    name,
    kind,
    category,
    kindLabel: titleCase(kind.replace(/_/g, ' ')),
    lat: roundCoord(lat),
    lng: roundCoord(lng),
    sector: nearestSector(lat, lng),
    source: 'openstreetmap',
  };
}

function isOsmQuestCleared(quest) {
  const resources = deriveResources();
  const questName = normalizePlaceName(quest.name);
  const userVerified = resources.filter(resource => resource.author !== CITY_DATA_AUTHOR);

  if (quest.questSource === 'okc_city_nature') {
    return userVerified.some(resource => {
      if (resource.cityQuestId && resource.cityQuestId === quest.resourceId) return true;
      const resourceName = normalizePlaceName(resource.placeName || resource.note);
      const [lat, lng] = resolveCoords(resource);
      return (questName && resourceName && questName === resourceName)
        || distanceMiles({ lat: quest.lat, lng: quest.lng }, { lat, lng }) < 0.035;
    });
  }

  return userVerified.some(resource => {
    if (resource.osmId && resource.osmId === quest.osmId) return true;
    const resourceName = normalizePlaceName(resource.placeName || resource.note);
    if (questName && resourceName && questName === resourceName) return true;
    const [lat, lng] = resolveCoords(resource);
    return distanceMiles({ lat: quest.lat, lng: quest.lng }, { lat, lng }) < 0.035;
  });
}

async function handleOsmQuestClick(event) {
  const button = event.target.closest('[data-osm-quest-action]');
  if (!button) return;
  const quest = getVisibleOsmBusinessQuests().find(item => item.id === button.dataset.osmQuestId)
    || osmBusinessQuests.find(item => item.id === button.dataset.osmQuestId);
  if (!quest) return;
  await startOsmBusinessQuest(quest);
}

async function startOsmBusinessQuest(quest, options = {}) {
  if (!resourceForm) return;
  window.location.hash = 'map';
  mapPreviewOpen = true;
  renderMapPreview();
  const isCityNatureQuest = quest.questSource === 'okc_city_nature';
  resourceForm.resource.value = isCityNatureQuest ? quest.resource : 'business';
  resourceForm.scope.value = 'public';
  resourceForm.sector.value = quest.sector;
  resourceForm.access.value = 'public';
  resourceForm.note.value = isCityNatureQuest ? `Verified ${quest.name}` : `Scout ${quest.name}`;
  resourceForm.locationQuery.value = quest.name;
  resourceForm.lat.value = quest.lat;
  resourceForm.lng.value = quest.lng;
  resourceForm.placeName.value = quest.name;
  resourceForm.address.value = '';
  pendingLocation = { lat: quest.lat, lng: quest.lng };
  renderPendingMarker();
  renderSelectedLocationCard(
    quest.name,
    isCityNatureQuest ? `${quest.kindLabel} from OKC city data` : `${quest.kindLabel} from OpenStreetMap`,
    isCityNatureQuest ? 'City nature quest selected' : 'Foggy quest selected'
  );
  resourceForm.dataset.osmId = quest.osmId || '';
  resourceForm.dataset.osmType = quest.osmType || '';
  resourceForm.dataset.osmSource = quest.source || '';
  resourceForm.dataset.cityQuestId = isCityNatureQuest ? quest.resourceId : '';
  resourceForm.dataset.cityQuestSource = isCityNatureQuest ? 'okc_public_data' : '';
  const hasRouteOrigin = await routeToQuest(quest);
  await startQuestNavigation();
  mapPreviewSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  toastMessage(hasRouteOrigin ? 'In-app route started. Observe the stop, then log what you find.' : 'Quest selected. Set browser location or home base for a full in-app route.');
}

async function routeToQuest(quest) {
  activeQuestRoute = {
    quest,
    destination: {
      lat: quest.lat,
      lng: quest.lng,
      label: quest.name,
    },
    origin: getReferencePoint(),
    route: null,
    arrived: false,
    routeStarted: false,
    startedAt: null,
    remindedToUpdate: false,
    homeReminderArmed: false,
    proof: null,
    updated: false,
  };

  if (!activeQuestRoute.origin && navigator.geolocation) {
    try {
      const position = await getBrowserPosition();
      const lat = roundCoord(position.coords.latitude);
      const lng = roundCoord(position.coords.longitude);
      activeQuestRoute.origin = { lat, lng, label: 'Current location' };
      currentBrowseLocation = activeQuestRoute.origin;
      renderHomeBasePanel();
      renderTravelCostStrip();
    } catch (error) {
      console.warn(error);
    }
  }

  activeQuestRoute.route = buildGroundworkQuestRoute(activeQuestRoute.origin, activeQuestRoute.destination);
  renderActiveQuestRoute(true);
  renderQuestMissionPanel();
  beginQuestArrivalWatch();
  return Boolean(activeQuestRoute.origin);
}

function buildGroundworkQuestRoute(origin, destination) {
  const routingState = buildRouteState(origin, destination);
  if (!origin || !Number.isFinite(origin.lat) || !Number.isFinite(origin.lng)) {
    return {
      label: 'Groundwork routing-standard route',
      points: [[destination.lat, destination.lng]],
      waypoints: [],
      resources: [],
      state: routingState,
      notes: ['Custom route will start once browser location or home base is available.'],
    };
  }

  const routeResources = getResourcesForRoute(origin, destination, {
    mode: activeTravelMode,
    radiusMiles: getRouteResourceRadiusMiles(),
    corridorMiles: getRouteCorridorRadiusMiles(),
  });

  const resources = routeResources
    .map(resource => ({
      ...resource,
      routeScore: scoreRouteWaypoint(resource, origin, destination),
    }))
    .filter(resource => resource.routeScore > 0)
    .sort((a, b) => b.routeScore - a.routeScore)
    .slice(0, activeTravelMode === 'car' ? 1 : 3);

  const waypoints = resources
    .sort((a, b) => distanceMiles(origin, a) - distanceMiles(origin, b));
  const points = [
    [origin.lat, origin.lng],
    ...waypoints.map(point => [point.lat, point.lng]),
    [destination.lat, destination.lng],
  ];

  const notes = [
    activeTravelMode === 'foot' ? 'Walk route follows the Groundwork standard: useful amenities, shade, and heat-aware stops.' : '',
    activeTravelMode === 'scooter' ? 'Bike / e-bike route follows the Groundwork standard: calmer facilities, useful amenities, and bike support.' : '',
    activeTravelMode === 'car' ? 'Car route keeps POIs near origin or destination, not comfort-radius planning.' : '',
    waypoints.length ? `Passes ${waypoints.map(item => RESOURCE_LABELS[item.resource] || item.resource).join(' and ')}.` : 'Direct route until custom router geometry is attached.',
  ].filter(Boolean);

  return {
    label: 'Groundwork routing-standard route',
    points,
    waypoints,
    resources: routeResources,
    state: routingState,
    notes,
  };
}

function buildRouteState(origin, destination) {
  return {
    mode: activeTravelMode === 'scooter' ? 'ebike' : activeTravelMode === 'foot' ? 'walking' : 'car',
    origin,
    destination,
    resource_radius_m: Math.round(getRouteResourceRadiusMiles() * 1609.344),
    corridor_radius_m: Math.round(getRouteCorridorRadiusMiles() * 1609.344),
    preferences: {
      heat_aware: true,
      public_visibility_only: true,
      amenities: ['shade', 'water', 'restroom', 'bike_rack', 'outlet', 'garden', 'fishing'],
      avoid_active_pedestrian_projects: true,
      prefer_bike_routes: activeTravelMode === 'scooter',
    },
  };
}

function getRouteResourceRadiusMiles() {
  if (activeTravelMode === 'car') return 0.75;
  if (activeTravelMode === 'foot') return 0.18;
  return ROUTE_RESOURCE_RADIUS_MILES;
}

function getRouteCorridorRadiusMiles() {
  if (activeTravelMode === 'car') return 0.12;
  if (activeTravelMode === 'foot') return 0.1;
  return ROUTE_CORRIDOR_RADIUS_MILES;
}

function getResourcesForRoute(origin, destination, options = {}) {
  const radiusMiles = Number(options.radiusMiles || ROUTE_RESOURCE_RADIUS_MILES);
  const corridorMiles = Number(options.corridorMiles || ROUTE_CORRIDOR_RADIUS_MILES);
  const usefulTypes = getRouteUsefulResourceTypes(options.mode || activeTravelMode);

  return queryResourcesByRouteRadius(origin, destination, {
    radiusMiles,
    corridorMiles,
    resources: deriveResources(),
    predicate: resource => usefulTypes.has(resource.resource),
  });
}

function getRouteUsefulResourceTypes(mode) {
  if (mode === 'car') return new Set(['restroom', 'water', 'trash_can', 'business', 'garden', 'fishing']);
  if (mode === 'foot') return new Set(['water', 'restroom', 'shade', 'garden', 'fishing']);
  return new Set(['water', 'restroom', 'shade', 'bike_rack', 'outlet', 'garden', 'fishing']);
}

function queryResourcesByRouteRadius(origin, destination, options = {}) {
  if (!origin || !destination) return [];
  const radiusMiles = Number(options.radiusMiles || ROUTE_RESOURCE_RADIUS_MILES);
  const corridorMiles = Number(options.corridorMiles || ROUTE_CORRIDOR_RADIUS_MILES);
  const resources = Array.isArray(options.resources) ? options.resources : deriveResources();
  const predicate = typeof options.predicate === 'function' ? options.predicate : () => true;

  return resources
    .map(resource => {
      const [lat, lng] = resolveCoords(resource);
      const point = { lat, lng };
      return {
        ...resource,
        lat,
        lng,
        distanceFromOrigin: distanceMiles(origin, point),
        distanceFromDestination: distanceMiles(destination, point),
        corridorDistance: distanceToSegmentMiles(point, origin, destination),
      };
    })
    .filter(resource => Number.isFinite(resource.lat) && Number.isFinite(resource.lng))
    .filter(predicate)
    .filter(resource =>
      resource.distanceFromOrigin <= radiusMiles
      || resource.distanceFromDestination <= radiusMiles
      || resource.corridorDistance <= corridorMiles
    )
    .sort((a, b) =>
      Math.min(a.distanceFromOrigin, a.distanceFromDestination, a.corridorDistance)
      - Math.min(b.distanceFromOrigin, b.distanceFromDestination, b.corridorDistance)
    );
}

function distanceToSegmentMiles(point, start, end) {
  const meanLat = ((point.lat + start.lat + end.lat) / 3) * Math.PI / 180;
  const milesPerLat = 69;
  const milesPerLng = Math.cos(meanLat) * 69;
  const px = point.lng * milesPerLng;
  const py = point.lat * milesPerLat;
  const sx = start.lng * milesPerLng;
  const sy = start.lat * milesPerLat;
  const ex = end.lng * milesPerLng;
  const ey = end.lat * milesPerLat;
  const dx = ex - sx;
  const dy = ey - sy;
  const lengthSq = (dx * dx) + (dy * dy);
  if (!lengthSq) return distanceMiles(point, start);
  const t = Math.max(0, Math.min(1, (((px - sx) * dx) + ((py - sy) * dy)) / lengthSq));
  const cx = sx + (t * dx);
  const cy = sy + (t * dy);
  return Math.sqrt(((px - cx) ** 2) + ((py - cy) ** 2));
}

function scoreRouteWaypoint(resource, origin, destination) {
  const total = distanceMiles(origin, destination);
  if (!Number.isFinite(total) || total <= 0) return 0;
  const originToStop = distanceMiles(origin, resource);
  const stopToDestination = distanceMiles(resource, destination);
  const detour = (originToStop + stopToDestination) - total;
  const maxDetour = activeTravelMode === 'foot' ? 0.25 : activeTravelMode === 'scooter' ? 0.6 : 1.2;
  if (detour < -0.05 || detour > maxDetour) return 0;
  const utility = { water: 6, shade: 5, restroom: 5, bike_rack: 5, outlet: 4, garden: 4, fishing: 3, trash_can: 2, business: 1 }[resource.resource] || 1;
  const destinationBoost = resource.distanceFromDestination != null ? Math.max(0, 1.5 - resource.distanceFromDestination) : 0;
  return utility + destinationBoost + Math.max(0, maxDetour - detour);
}

function renderActiveQuestRoute(fitRoute = false) {
  if (!map || !activeQuestRoute) return;
  questRouteLayer?.clearLayers();

  const destination = activeQuestRoute.destination;
  const origin = activeQuestRoute.origin;
  const route = activeQuestRoute.route || buildGroundworkQuestRoute(origin, destination);
  const points = route.points || [];

  if (origin && Number.isFinite(origin.lat) && Number.isFinite(origin.lng)) {
    L.circleMarker([origin.lat, origin.lng], {
      radius: 6,
      color: '#64a8dc',
      weight: 2,
      fillColor: '#64a8dc',
      fillOpacity: 0.24,
    }).addTo(questRouteLayer || markersLayer).bindPopup(`<strong>${escapeHtml(origin.label || 'Start')}</strong>`);
  }

  (route.waypoints || []).forEach(waypoint => {
    L.circleMarker([waypoint.lat, waypoint.lng], {
      radius: 5,
      color: '#75c47b',
      weight: 2,
      fillColor: '#75c47b',
      fillOpacity: 0.24,
    }).addTo(questRouteLayer || markersLayer).bindPopup(`<strong>${escapeHtml(waypoint.note || RESOURCE_LABELS[waypoint.resource] || 'Route stop')}</strong>`);
  });

  if (points.length > 1) {
    L.polyline(points, {
      color: '#d5b14a',
      weight: 4,
      opacity: 0.86,
      dashArray: activeTravelMode === 'foot' ? '6 8' : '',
    }).addTo(questRouteLayer || markersLayer);
  }

  L.circleMarker([destination.lat, destination.lng], {
    radius: 10,
    color: '#d5b14a',
    weight: 2,
    fillColor: '#d5b14a',
    fillOpacity: 0.28,
  }).addTo(questRouteLayer || markersLayer).bindPopup(`<strong>Quest: ${escapeHtml(destination.label || 'Selected quest')}</strong>`);

  if (!fitRoute) return;
  if (points.length > 1) {
    map.fitBounds(points, { padding: [44, 44], maxZoom: 15 });
  } else {
    map.setView([destination.lat, destination.lng], 16);
  }
}

function renderQuestMissionPanel() {
  if (!questMissionPanel) return;
  if (!activeQuestRoute) {
    questMissionPanel.classList.add('hidden');
    questMissionPanel.innerHTML = '';
    return;
  }

  const route = activeQuestRoute.route || buildGroundworkQuestRoute(activeQuestRoute.origin, activeQuestRoute.destination);
  const origin = activeQuestRoute.origin;
  const destination = activeQuestRoute.destination;
  const distance = origin ? distanceMiles(origin, destination) : null;
  const proofReady = Boolean(activeQuestRoute.proof);
  const arrived = Boolean(activeQuestRoute.arrived);
  const routeStarted = Boolean(activeQuestRoute.routeStarted);
  const routeResourceCount = route.resources?.length || 0;
  const routeRadius = route.state?.resource_radius_m ? Math.round(route.state.resource_radius_m / 16.09344) / 100 : null;
  const routeStep = getActiveQuestRouteStep(activeQuestRoute, route);
  const status = proofReady
    ? 'GRTAP attendance proof ready'
    : arrived
      ? 'Arrived. Log what you see before leaving.'
      : routeStarted
        ? 'In-app route is live. Follow the map, observe, then log it.'
        : 'Route preview ready. Start the in-app route when you are ready.';

  questMissionPanel.innerHTML = `
    <div class="quest-mission-head">
      <div>
        <p class="eyebrow">GROUNDWORK ROUTE</p>
        <h3>${escapeHtml(destination.label || 'Quest')}</h3>
        <p>${escapeHtml(status)}</p>
      </div>
      <span class="quest-route-chip">${escapeHtml(activeTravelMode === 'scooter' ? 'Bike / e-bike' : titleCase(activeTravelMode))}</span>
    </div>
    <div class="quest-route-meta">
      <span>${distance == null ? 'Origin needed' : `${distance.toFixed(1)} mi direct`}</span>
      <span>${escapeHtml(route.label)}</span>
      <span>${escapeHtml(routeStep.label)}</span>
      <span>${routeRadius == null ? 'Radius pending' : `${routeResourceCount} useful stops within ${routeRadius} mi`}</span>
      <span>${escapeHtml(activeQuestRoute.homeReminderArmed ? 'Home reminder armed' : 'Home reminder off')}</span>
    </div>
    <div class="quest-route-steps">
      ${renderQuestRouteSteps(activeQuestRoute, route)}
    </div>
    ${route.notes?.length ? `<div class="quest-route-notes">${route.notes.map(note => `<span>${escapeHtml(note)}</span>`).join('')}</div>` : ''}
    <div class="quest-mission-actions">
      <button class="button small primary" type="button" data-quest-mission-action="start-route">${routeStarted ? 'Recenter route' : 'Start in-app route'}</button>
      <button class="button small" type="button" data-quest-mission-action="check-arrival">Check arrival</button>
      <button class="button small" type="button" data-quest-mission-action="grtap-proof">${proofReady ? 'Proof ready' : 'Use GRTAP proof'}</button>
      <button class="button small" type="button" data-quest-mission-action="update-pin">Log observation</button>
      <button class="button small" type="button" data-quest-mission-action="home-reminder">Remind at home base</button>
    </div>
  `;
  questMissionPanel.classList.remove('hidden');
}

async function handleQuestMissionClick(event) {
  const button = event.target.closest('[data-quest-mission-action]');
  if (!button || !activeQuestRoute) return;
  const action = button.dataset.questMissionAction;
  if (action === 'start-route') {
    await startQuestNavigation();
  } else if (action === 'check-arrival') {
    await checkQuestArrivalNow();
  } else if (action === 'grtap-proof') {
    await generateQuestAttendanceProof();
  } else if (action === 'update-pin') {
    prepareQuestPinUpdate();
  } else if (action === 'home-reminder') {
    armHomeBaseReminder();
  }
}

async function startQuestNavigation() {
  if (!activeQuestRoute) return false;
  await ensureQuestRouteOrigin();
  activeQuestRoute.route = buildGroundworkQuestRoute(activeQuestRoute.origin, activeQuestRoute.destination);
  activeQuestRoute.routeStarted = true;
  activeQuestRoute.startedAt = activeQuestRoute.startedAt || new Date().toISOString();
  beginQuestArrivalWatch();
  renderActiveQuestRoute(true);
  renderQuestMissionPanel();
  toastMessage('In-app route is live. Keep Groundwork open to watch arrival and log the observation.');
  return true;
}

async function ensureQuestRouteOrigin() {
  if (!activeQuestRoute) return null;
  if (activeQuestRoute.origin && Number.isFinite(activeQuestRoute.origin.lat) && Number.isFinite(activeQuestRoute.origin.lng)) {
    return activeQuestRoute.origin;
  }

  const reference = getReferencePoint();
  if (reference) {
    activeQuestRoute.origin = reference;
    return reference;
  }

  if (!navigator.geolocation) return null;
  try {
    const position = await getBrowserPosition();
    const origin = {
      lat: roundCoord(position.coords.latitude),
      lng: roundCoord(position.coords.longitude),
      label: 'Current location',
    };
    activeQuestRoute.origin = origin;
    currentBrowseLocation = origin;
    renderHomeBasePanel();
    renderTravelCostStrip();
    return origin;
  } catch (error) {
    console.warn(error);
    return null;
  }
}

function getQuestRouteStops(routeState, route) {
  const waypoints = (route?.waypoints || []).map((point, index) => ({
    ...point,
    stopType: 'waypoint',
    stopIndex: index + 1,
    label: point.note || RESOURCE_LABELS[point.resource] || `Useful stop ${index + 1}`,
  }));
  return [
    ...waypoints,
    {
      ...routeState.destination,
      stopType: 'destination',
      stopIndex: waypoints.length + 1,
      label: routeState.destination.label || 'Quest stop',
    },
  ];
}

function buildTrustPhraseFromText(text) {
  const source = String(text || 'groundwork');
  const seed = new Uint8Array(8);
  for (let index = 0; index < seed.length; index += 1) {
    seed[index] = source.charCodeAt(index % source.length) || index;
  }
  return buildTrustPhrase(seed);
}

function getActiveQuestRouteStep(routeState, route) {
  const origin = currentBrowseLocation || routeState.origin;
  const stops = getQuestRouteStops(routeState, route);
  if (!origin || !Number.isFinite(origin.lat) || !Number.isFinite(origin.lng)) {
    return { label: 'Set location to begin', stop: stops[0] || null, distance: null };
  }

  const nextStop = stops.find(stop => distanceMiles(origin, stop) > 0.06) || stops[stops.length - 1];
  const distance = nextStop ? distanceMiles(origin, nextStop) : null;
  return {
    label: nextStop && distance != null
      ? `Next: ${nextStop.label} (${distance.toFixed(1)} mi)`
      : 'Route complete',
    stop: nextStop,
    distance,
  };
}

function renderQuestRouteSteps(routeState, route) {
  const stops = getQuestRouteStops(routeState, route);
  if (!stops.length) return '<div class="quest-route-step is-active">Set a route destination.</div>';
  const activeStep = getActiveQuestRouteStep(routeState, route).stop;
  return stops.map(stop => {
    const isActive = activeStep && stop.stopType === activeStep.stopType && stop.stopIndex === activeStep.stopIndex;
    const icon = stop.stopType === 'destination' ? 'Quest' : 'Stop';
    return `<div class="quest-route-step${isActive ? ' is-active' : ''}">
      <span>${escapeHtml(icon)} ${stop.stopIndex}</span>
      <strong>${escapeHtml(stop.label)}</strong>
    </div>`;
  }).join('');
}

function buildActiveQuestRouteLogPayload() {
  if (!activeQuestRoute?.routeStarted) return null;
  const route = activeQuestRoute.route || buildGroundworkQuestRoute(activeQuestRoute.origin, activeQuestRoute.destination);
  return {
    standard: 'groundwork-route-v0',
    startedAt: activeQuestRoute.startedAt,
    loggedAt: new Date().toISOString(),
    mode: route.state?.mode || buildRouteState(activeQuestRoute.origin, activeQuestRoute.destination).mode,
    destination: activeQuestRoute.destination,
    resourceRadiusM: route.state?.resource_radius_m || null,
    corridorRadiusM: route.state?.corridor_radius_m || null,
    waypointCount: route.waypoints?.length || 0,
    usefulStopCount: route.resources?.length || 0,
    usefulStops: (route.resources || []).slice(0, 12).map(resource => ({
      id: resource.id,
      resource: resource.resource,
      lat: resource.lat,
      lng: resource.lng,
      distanceFromDestination: resource.distanceFromDestination,
      corridorDistance: resource.corridorDistance,
    })),
  };
}

async function checkQuestArrivalNow() {
  if (!navigator.geolocation) {
    toastMessage('Browser location unavailable for arrival check.');
    return;
  }
  try {
    const position = await getBrowserPosition();
    handleQuestPosition(position);
  } catch (error) {
    console.warn(error);
    toastMessage('Could not check arrival right now.');
  }
}

function beginQuestArrivalWatch() {
  if (!navigator.geolocation || !activeQuestRoute) return;
  if (questArrivalWatchId != null) navigator.geolocation.clearWatch(questArrivalWatchId);
  questArrivalWatchId = navigator.geolocation.watchPosition(handleQuestPosition, error => console.warn(error), {
    enableHighAccuracy: true,
    timeout: 10000,
    maximumAge: 5000,
  });
}

function handleQuestPosition(position) {
  if (!activeQuestRoute) return;
  const current = {
    lat: roundCoord(position.coords.latitude),
    lng: roundCoord(position.coords.longitude),
    label: 'Current location',
  };
  currentBrowseLocation = current;
  activeQuestRoute.origin = current;
  activeQuestRoute.route = buildGroundworkQuestRoute(current, activeQuestRoute.destination);
  const distanceToQuest = distanceMiles(current, activeQuestRoute.destination);

  if (distanceToQuest <= 0.08 && !activeQuestRoute.arrived) {
    activeQuestRoute.arrived = true;
    notifyInBrowser('Arrived at quest', 'Use GRTAP proof, then update the pin before leaving.');
  }

  if (activeQuestRoute.arrived && !activeQuestRoute.updated && !activeQuestRoute.remindedToUpdate && distanceToQuest > 0.18) {
    activeQuestRoute.remindedToUpdate = true;
    notifyInBrowser('Update this pin', 'Before you leave the area, add the current conditions for the next person.');
  }

  const homeBase = state.preferences?.homeBase;
  if (activeQuestRoute.homeReminderArmed && homeBase) {
    const distanceToHome = distanceMiles(current, homeBase);
    if (distanceToHome <= 0.1) {
      activeQuestRoute.homeReminderArmed = false;
      if (homeBaseReminderWatchId != null) {
        navigator.geolocation.clearWatch(homeBaseReminderWatchId);
        homeBaseReminderWatchId = null;
      }
      notifyInBrowser('Back at home base', 'Finish the quest update while it is fresh.');
    }
  }

  renderActiveQuestRoute(false);
  renderQuestMissionPanel();
  renderHomeBasePanel();
  renderTravelCostStrip();
}

async function generateQuestAttendanceProof() {
  if (!activeQuestRoute) return;
  if (!activeQuestRoute.arrived) {
    await checkQuestArrivalNow();
    if (!activeQuestRoute.arrived) {
      toastMessage('Get closer to the quest before generating attendance proof.');
      return;
    }
  }

  const proof = await createLocalGrtapAttendanceProof(activeQuestRoute.quest || activeQuestRoute.destination);
  activeQuestRoute.proof = proof;
  if (resourceForm) {
    resourceForm.dataset.grtapAttendance = 'credit-presented';
    resourceForm.dataset.grtapProofLocalId = proof.localId;
  }
  renderQuestMissionPanel();
  toastMessage('GRTAP attendance proof ready for this pin update.');
}

async function createLocalGrtapAttendanceProof(quest) {
  const claimScope = `${quest.osmType || quest.questSource || 'quest'}:${quest.osmId || quest.resourceId || quest.label || quest.name}:${new Date().toISOString().slice(0, 10)}`;
  const nonce = crypto.randomUUID();
  const digest = await digestText(`${state.identity.deviceId}:${claimScope}:${nonce}`);
  return {
    protocol: 'GRTAP',
    attendanceClass: 'credit',
    localId: digest.slice(0, 16),
    nullifierPreview: digest.slice(16, 28),
    createdAt: new Date().toISOString(),
  };
}

async function digestText(value) {
  if (!crypto.subtle) return btoa(value).replace(/[^a-z0-9]/gi, '').slice(0, 64).toLowerCase();
  const encoded = new TextEncoder().encode(value);
  const hash = await crypto.subtle.digest('SHA-256', encoded);
  return Array.from(new Uint8Array(hash)).map(byte => byte.toString(16).padStart(2, '0')).join('');
}

async function ensureIdentityEncryptionKey() {
  if (!crypto.subtle) return false;
  if (state.identity.encryption?.publicKeyJwk && state.identity.encryption?.privateKeyJwk) return true;

  const keyPair = await crypto.subtle.generateKey(
    { name: 'ECDH', namedCurve: 'P-256' },
    true,
    ['deriveKey']
  );
  state.identity.encryption = {
    version: 1,
    alg: DM_CRYPTO.alg,
    publicKeyJwk: await crypto.subtle.exportKey('jwk', keyPair.publicKey),
    privateKeyJwk: await crypto.subtle.exportKey('jwk', keyPair.privateKey),
    createdAt: new Date().toISOString(),
  };
  state.identity.profileUpdatedAt = new Date().toISOString();
  persist();
  return true;
}

async function ensureIdentitySigningKey() {
  if (!crypto.subtle) return false;
  if (state.identity.signing?.publicKeyJwk && state.identity.signing?.privateKeyJwk) return true;

  const keyPair = await crypto.subtle.generateKey(
    { name: 'ECDSA', namedCurve: 'P-256' },
    true,
    ['sign', 'verify']
  );
  const publicKeyJwk = await crypto.subtle.exportKey('jwk', keyPair.publicKey);
  const privateKeyJwk = await crypto.subtle.exportKey('jwk', keyPair.privateKey);
  const keyId = await digestText(stableStringifyForCrypto(publicKeyJwk));
  state.identity.signing = {
    version: 1,
    alg: EVENT_SIG.alg,
    publicKeyJwk,
    privateKeyJwk,
    keyId,
    createdAt: new Date().toISOString(),
  };
  state.identity.profileUpdatedAt = new Date().toISOString();
  persist();
  return true;
}

async function signRelayEvent(relayEvent) {
  const ready = await ensureIdentitySigningKey();
  if (!ready) return null;
  const privateKey = await crypto.subtle.importKey(
    'jwk',
    state.identity.signing.privateKeyJwk,
    { name: 'ECDSA', namedCurve: 'P-256' },
    false,
    ['sign']
  );
  const canonical = canonicalRelayEventForSignature(relayEvent);
  const signature = await crypto.subtle.sign(
    { name: 'ECDSA', hash: 'SHA-256' },
    privateKey,
    new TextEncoder().encode(canonical)
  );
  return {
    schema: EVENT_SIG.schema,
    alg: EVENT_SIG.alg,
    keyId: state.identity.signing.keyId || await digestText(stableStringifyForCrypto(state.identity.signing.publicKeyJwk)),
    publicKeyJwk: state.identity.signing.publicKeyJwk,
    signature: bytesToBase64Url(new Uint8Array(signature)),
  };
}

function canonicalRelayEventForSignature(event) {
  return stableStringifyForCrypto({
    id: event.id || '',
    kind: event.kind,
    author: event.author,
    createdAt: event.createdAt,
    scope: event.scope,
    tile: event.tile || '',
    recipient: event.recipient || '',
    expiresAt: event.expiresAt || null,
    body: event.body,
  });
}

function stableStringifyForCrypto(value) {
  if (value === null || typeof value !== 'object') {
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) {
    return `[${value.map(stableStringifyForCrypto).join(',')}]`;
  }
  const keys = Object.keys(value).sort();
  return `{${keys.map(key => `${JSON.stringify(key)}:${stableStringifyForCrypto(value[key])}`).join(',')}}`;
}

async function encryptDirectMessagePayload({ toAlias, toInbox, fromAlias, fromInbox, topic, body }, contact) {
  const ready = await ensureIdentityEncryptionKey();
  if (!ready) {
    toastMessage('This browser cannot encrypt messages.');
    return null;
  }

  const recipientPublicKeyJwk = getContactEncryptionPublicKey(contact || { alias: toAlias, inboxId: toInbox });
  if (!recipientPublicKeyJwk) {
    toastMessage('Sync or save a contact card with an encryption key before sending.');
    return null;
  }

  const key = await deriveMessageKey(state.identity.encryption.privateKeyJwk, recipientPublicKeyJwk);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const plaintext = JSON.stringify({
    body,
    sentAt: new Date().toISOString(),
  });
  const ciphertext = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    new TextEncoder().encode(plaintext)
  );

  return {
    schema: DM_CRYPTO.schema,
    alg: DM_CRYPTO.alg,
    iv: bytesToBase64Url(iv),
    ciphertext: bytesToBase64Url(new Uint8Array(ciphertext)),
    senderPublicKeyJwk: state.identity.encryption.publicKeyJwk,
    recipientPublicKeyJwk,
    encryptedAt: new Date().toISOString(),
  };
}

async function decryptRelayMessagePayload(payload, author) {
  if (!payload?.encryptedBody) return payload;
  const fallback = {
    ...payload,
    body: '[Encrypted message - unavailable on this device]',
    encrypted: true,
    decryptFailed: true,
  };

  try {
    const ready = await ensureIdentityEncryptionKey();
    if (!ready) return fallback;

    const encrypted = payload.encryptedBody;
    const peerPublicKeyJwk = author === state.identity.deviceId
      ? encrypted.recipientPublicKeyJwk
      : encrypted.senderPublicKeyJwk;
    if (!peerPublicKeyJwk) return fallback;

    const key = await deriveMessageKey(state.identity.encryption.privateKeyJwk, peerPublicKeyJwk);
    const decrypted = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: base64UrlToBytes(encrypted.iv) },
      key,
      base64UrlToBytes(encrypted.ciphertext)
    );
    const decoded = JSON.parse(new TextDecoder().decode(decrypted));
    return {
      ...payload,
      body: String(decoded.body || ''),
      encrypted: true,
      decryptFailed: false,
    };
  } catch (error) {
    console.warn(error);
    return fallback;
  }
}

async function decryptStoredMessages() {
  let changed = false;
  for (const event of state.events) {
    if (event.kind !== 'dm.sent' || !event.payload?.encryptedBody || dmPlaintextCache.has(event.id)) continue;
    const decrypted = await decryptRelayMessagePayload(event.payload, event.author);
    if (decrypted.body) {
      dmPlaintextCache.set(event.id, decrypted.body);
      changed = true;
    }
  }
  if (changed) renderThreads();
}

async function deriveMessageKey(privateKeyJwk, publicKeyJwk) {
  const privateKey = await crypto.subtle.importKey(
    'jwk',
    privateKeyJwk,
    { name: 'ECDH', namedCurve: 'P-256' },
    false,
    ['deriveKey']
  );
  const publicKey = await crypto.subtle.importKey(
    'jwk',
    publicKeyJwk,
    { name: 'ECDH', namedCurve: 'P-256' },
    false,
    []
  );
  return crypto.subtle.deriveKey(
    { name: 'ECDH', public: publicKey },
    privateKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

function bytesToBase64Url(bytes) {
  const binary = Array.from(bytes).map(byte => String.fromCharCode(byte)).join('');
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64UrlToBytes(value) {
  const padded = String(value || '').replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(String(value || '').length / 4) * 4, '=');
  const binary = atob(padded);
  return Uint8Array.from(binary, char => char.charCodeAt(0));
}

async function encryptJsonWithPassphrase(payload, passphrase, schema) {
  if (!crypto.subtle) throw new Error('passphrase encryption unavailable');
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await derivePassphraseAesKey(passphrase, salt, ['encrypt']);
  const ciphertext = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    new TextEncoder().encode(JSON.stringify(payload))
  );
  return {
    schema,
    alg: 'PBKDF2-SHA256+A256GCM',
    kdf: 'PBKDF2',
    iterations: 310000,
    salt: bytesToBase64Url(salt),
    iv: bytesToBase64Url(iv),
    ciphertext: bytesToBase64Url(new Uint8Array(ciphertext)),
    exportedAt: new Date().toISOString(),
  };
}

async function decryptJsonWithPassphrase(payload, passphrase, expectedSchema) {
  if (!crypto.subtle) throw new Error('passphrase decryption unavailable');
  if (!payload || payload.schema !== expectedSchema) throw new Error('encrypted payload schema mismatch');
  const salt = base64UrlToBytes(payload.salt);
  const iv = base64UrlToBytes(payload.iv);
  const key = await derivePassphraseAesKey(passphrase, salt, ['decrypt']);
  const plaintext = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv },
    key,
    base64UrlToBytes(payload.ciphertext)
  );
  return JSON.parse(new TextDecoder().decode(plaintext));
}

async function encryptGroupRelayPayload(payload, group) {
  if (!crypto.subtle) throw new Error('group encryption unavailable');
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await importGroupAesKey(group.secret, ['encrypt']);
  const ciphertext = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    new TextEncoder().encode(JSON.stringify(payload))
  );
  return {
    schema: GROUP_CRYPTO.schema,
    alg: GROUP_CRYPTO.alg,
    groupId: group.id,
    iv: bytesToBase64Url(iv),
    ciphertext: bytesToBase64Url(new Uint8Array(ciphertext)),
  };
}

async function decryptGroupRelayPayloadIfNeeded(payload, recipient) {
  if (payload?.schema !== GROUP_CRYPTO.schema) return payload;
  const group = state.groups.find(item => item.id === (payload.groupId || recipient));
  if (!group?.secret || !crypto.subtle) return null;

  try {
    const key = await importGroupAesKey(group.secret, ['decrypt']);
    const plaintext = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: base64UrlToBytes(payload.iv) },
      key,
      base64UrlToBytes(payload.ciphertext)
    );
    return JSON.parse(new TextDecoder().decode(plaintext));
  } catch (error) {
    console.warn(error);
    return null;
  }
}

async function importGroupAesKey(secret, usages) {
  return crypto.subtle.importKey(
    'raw',
    base64UrlToBytes(secret),
    { name: 'AES-GCM', length: 256 },
    false,
    usages
  );
}

function createGroupSecret() {
  return bytesToBase64Url(crypto.getRandomValues(new Uint8Array(32)));
}

function buildGroupInvite(group) {
  return group.secret ? `${group.id}#${group.secret}` : group.id;
}

function parseGroupInvite(value) {
  const raw = String(value || '').trim();
  const [id, secret = ''] = raw.split('#');
  return {
    id: id.trim(),
    secret: secret.trim(),
  };
}

async function derivePassphraseAesKey(passphrase, salt, usages) {
  const baseKey = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(passphrase),
    'PBKDF2',
    false,
    ['deriveKey']
  );
  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      hash: 'SHA-256',
      salt,
      iterations: 310000,
    },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    usages
  );
}

function prepareQuestPinUpdate() {
  if (!activeQuestRoute || !resourceForm) return;
  activeQuestRoute.updated = true;
  if (activeQuestRoute.proof) {
    resourceForm.dataset.grtapAttendance = 'credit-presented';
  }
  resourceForm.note.value = resourceForm.note.value && !/^Scout\s/.test(resourceForm.note.value)
    ? resourceForm.note.value
    : `Observed ${activeQuestRoute.destination.label}: current conditions logged from the field.`;
  resourceForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
  renderQuestMissionPanel();
  toastMessage(activeQuestRoute.proof ? 'Observation log ready with proof attached.' : 'Observation log ready. Add a photo and current conditions before leaving.');
}

function armHomeBaseReminder() {
  if (!activeQuestRoute) return;
  if (!state.preferences?.homeBase) {
    toastMessage('Set a home base first, then arm the reminder.');
    return;
  }
  activeQuestRoute.homeReminderArmed = true;
  if (navigator.geolocation && homeBaseReminderWatchId == null) {
    homeBaseReminderWatchId = navigator.geolocation.watchPosition(handleQuestPosition, error => console.warn(error), {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 5000,
    });
  }
  renderQuestMissionPanel();
  toastMessage('Home base reminder armed in this browser.');
}

function notifyInBrowser(title, body) {
  toastMessage(`${title}: ${body}`);
  if (!('Notification' in window)) return;
  if (Notification.permission === 'granted') {
    new Notification(title, { body });
  } else if (Notification.permission !== 'denied') {
    Notification.requestPermission().then(permission => {
      if (permission === 'granted') new Notification(title, { body });
    });
  }
}

function getBrowserPosition() {
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: true,
      timeout: 7000,
    });
  });
}

function renderMap() {
  if (!map || !markersLayer || !eventMarkersLayer) return;

  markersLayer.clearLayers();
  eventMarkersLayer.clearLayers();
  osmBusinessLayer?.clearLayers();
  neighborhoodPolygonsLayer?.clearLayers();
  questRouteLayer?.clearLayers();

  const resources = getFilteredResources();
  const events = getRenderableEvents();
  const quests = getVisibleOsmBusinessQuests();
  const mapResources = resources.slice(0, MAP_RESOURCE_LIMIT);
  const bounds = [];

  renderNeighborhoodPolygons();
  renderCityPublicLayers();

  if (!mapResources.length && !events.length && !quests.length) {
    renderActiveQuestRoute(false);
    renderPendingMarker();
    return;
  }

  mapResources.forEach(item => {
    const [lat, lng] = resolveCoords(item);
    bounds.push([lat, lng]);

    const marker = L.marker([lat, lng]).addTo(markersLayer);
    marker.bindPopup(
      `<strong>${escapeHtml(RESOURCE_ICONS[item.resource] || '📍')} ${escapeHtml(item.note)}</strong><br>` +
      `<b>Type:</b> ${escapeHtml(RESOURCE_LABELS[item.resource] || titleCase(item.resource))}<br>` +
      `${item.placeName ? `${escapeHtml(item.placeName)}<br>` : ''}` +
      `${item.address ? `${escapeHtml(item.address)}<br>` : ''}` +
      `${escapeHtml(item.sector)} · ${escapeHtml(item.access)}<br>` +
      `<b>Accessibility:</b> ${escapeHtml(getAccessibilityLabel(item.accessibility.adaStatus))} / ` +
      `${escapeHtml(getAccessibilityLabel(item.accessibility.wheelchairAccess))} / ` +
      `${escapeHtml(getSurfaceLabel(item.accessibility.pathSurface))}<br>` +
      `<small>by ${escapeHtml(item.alias || 'Groundwork')}</small>`
    );
  });

  quests.forEach(item => {
    bounds.push([item.lat, item.lng]);
    const marker = L.circleMarker([item.lat, item.lng], {
      radius: 8,
      color: '#d5b14a',
      weight: 1,
      opacity: 0.45,
      fillColor: '#d5b14a',
      fillOpacity: 0.16,
      className: 'osm-quest-marker',
    }).addTo(osmBusinessLayer || markersLayer);
    marker.bindPopup(
      `<strong>Foggy quest: ${escapeHtml(item.name)}</strong><br>` +
      `${escapeHtml(item.kindLabel)}<br>` +
      `${escapeHtml(item.sector)}<br>` +
      `<small>Scout it to clear this spot.</small>`
    );
  });

  events.forEach(item => {
    const [lat, lng] = resolveCoords(item);
    bounds.push([lat, lng]);

    const marker = L.marker([lat, lng], {
      icon: L.divIcon({ className: 'event-map-marker', html: '📅' })
    }).addTo(eventMarkersLayer);

    marker.bindPopup(
      `<strong>📅 ${escapeHtml(item.title)}</strong><br>` +
      `${item.placeName ? `${escapeHtml(item.placeName)}<br>` : ''}` +
      `${item.address ? `${escapeHtml(item.address)}<br>` : ''}` +
      `${escapeHtml(formatEventSchedule(item))}<br>` +
      `<small>${escapeHtml(item.organizer || 'Groundwork')}</small>`
    );
  });

  if (bounds.length === 1) {
    map.setView(bounds[0], 14);
  } else {
    map.fitBounds(bounds, { padding: [30, 30] });
  }

  renderActiveQuestRoute(false);
  renderPendingMarker();
}

function renderCityPublicLayers() {
  if (!map || !cityPublicLayerGroup || !cityPublicLayers || cityPublicLayersRendered) return;

  cityPublicLayerGroup.clearLayers();
  L.geoJSON(cityPublicLayers, {
    style: getCityLayerStyle,
    onEachFeature: bindCityLayerFeature,
  }).addTo(cityPublicLayerGroup);

  cityPublicLayerGroup.eachLayer(layer => {
    if (typeof layer.bringToBack === 'function') layer.bringToBack();
    if (typeof layer.eachLayer === 'function') {
      layer.eachLayer(child => {
        if (typeof child.bringToBack === 'function') child.bringToBack();
      });
    }
  });
  cityPublicLayersRendered = true;
}

function getCityLayerStyle(feature) {
  const layer = feature?.properties?.layer || '';
  const zScore = Number(feature?.properties?.zScore);

  if (layer === 'hvi_2020') {
    const hot = Number.isFinite(zScore) && zScore > 0;
    const veryHot = Number.isFinite(zScore) && zScore >= 1;
    return {
      color: veryHot ? '#e37b7b' : hot ? '#f28f3b' : '#64a8dc',
      weight: 1,
      opacity: 0.42,
      fillColor: veryHot ? '#e37b7b' : hot ? '#f28f3b' : '#64a8dc',
      fillOpacity: veryHot ? 0.16 : 0.09,
    };
  }

  if (layer === 'parks' || layer === 'riparian_areas') {
    return { color: '#75c47b', weight: 1.2, opacity: 0.44, fillColor: '#75c47b', fillOpacity: 0.08 };
  }

  if (layer === 'lakes' || layer === 'streams') {
    return { color: '#64a8dc', weight: layer === 'streams' ? 1 : 1.2, opacity: 0.38, fillColor: '#64a8dc', fillOpacity: 0.08 };
  }

  if (layer === 'bike_routes' || layer === 'bike_projects') {
    return { color: '#f4d35e', weight: layer === 'bike_routes' ? 2.4 : 1.8, opacity: 0.72, dashArray: layer === 'bike_projects' ? '5 7' : null };
  }

  if (layer === 'active_pedestrian_projects' || layer === 'trails') {
    return { color: layer === 'trails' ? '#8bd3dd' : '#d779c6', weight: layer === 'trails' ? 2.6 : 1.8, opacity: 0.72, dashArray: layer === 'active_pedestrian_projects' ? '4 6' : null };
  }

  if (layer === 'city_boundaries') {
    return { color: '#f8efe0', weight: 1.8, opacity: 0.58, fillOpacity: 0 };
  }

  return { color: '#cfc6b8', weight: 1, opacity: 0.22, fillColor: '#cfc6b8', fillOpacity: 0.035 };
}

function bindCityLayerFeature(feature, layer) {
  const props = feature.properties || {};
  const details = [
    props.type,
    props.status,
    Number.isFinite(Number(props.zScore)) ? `HVI z-score ${Number(props.zScore).toFixed(2)}` : '',
  ].filter(Boolean).join(' - ');

  layer.bindPopup(
    `<strong>${escapeHtml(props.name || props.layerLabel || 'OKC public layer')}</strong><br>` +
    `${escapeHtml(props.layerLabel || 'OKC public data')}` +
    `${details ? `<br><small>${escapeHtml(details)}</small>` : ''}`
  );
}



function getNeighborhoodMedia(sector) {
  return NEIGHBORHOOD_MEDIA[sector] || NEIGHBORHOOD_MEDIA.all;
}

function renderCityStage() {
  const focusedSector = getFocusedSector();
  const media = getNeighborhoodMedia(focusedSector || 'all');

  if (cityHeroTitle) {
    cityHeroTitle.textContent = (focusedSector === 'Downtown' ? 'Bricktown' : focusedSector) || 'Oklahoma City';
  }

  if (cityHeroCopy) {
    cityHeroCopy.textContent = getIntentLeadCopy(focusedSector, activeIntent, media.vibe);
  }

  if (cityStagePhoto) {
    cityStagePhoto.style.backgroundImage = `url("${media.image}")`;
  }

  cityStageCard?.classList.toggle('is-neighborhood-focused', Boolean(focusedSector));
}

function renderIntentRows() {
  if (!intentRows) return;

  intentRows.innerHTML = INTENT_OPTIONS.map(option => `
    <button
      type="button"
      class="intent-chip ${option.id === activeIntent ? 'is-active' : ''}"
      data-intent="${escapeAttribute(option.id)}"
    >
      <img class="intent-chip-photo" src="${escapeAttribute(option.image)}" alt="" loading="lazy">
      <span class="intent-chip-copy">
        <strong>${escapeHtml(option.title)}</strong>
        <span>${escapeHtml(option.copy)}</span>
      </span>
    </button>
  `).join('');
}


function renderHomeBasePanel() {
  if (!homeBasePanel) return;

  const comfort = getComfortRadiusMiles();
  const reference = getReferencePoint();
  const isScooter = activeTravelMode === 'scooter';
  const isCar = activeTravelMode === 'car';

  homeBasePanel.classList.toggle('is-scooter-mode', isScooter);
  homeBasePanel.classList.toggle('is-car-mode', isCar);
  if (comfortRadiusInput) comfortRadiusInput.value = String(comfort);
  if (comfortRadiusValue) comfortRadiusValue.textContent = `${comfort.toFixed(1)} mi`;

  if (homeBaseCopy) {
    homeBaseCopy.textContent = isCar
      ? 'Car mode uses exact trip distance when there is a real nearby destination. Home base stays on this device.'
      : isScooter
        ? 'Defaulting to bike / e-bike. Use browser location now or save a home base that stays on this device.'
        : 'You can still keep a local home base for planning. It never goes to the relay.';
  }

  if (homeBaseStatus) {
    if (reference) {
      const modeLabel = currentBrowseLocation ? 'Using browser location now' : 'Saved home base';
      homeBaseStatus.innerHTML = `
        <strong>${escapeHtml(reference.label || modeLabel)}</strong>
        <span>${escapeHtml(reference.address || modeLabel)}</span>
      `;
    } else {
      homeBaseStatus.innerHTML = '<strong>No home set</strong><span>Set one for local-only ride planning.</span>';
    }
  }
}

function getComfortRadiusMiles() {
  return Number(state.preferences?.comfortRadiusMiles || 3);
}

function getReferencePoint() {
  return currentBrowseLocation || state.preferences?.homeBase || null;
}

async function handleUseBrowserLocation() {
  if (!navigator.geolocation) {
    toastMessage('Browser location unavailable.');
    return;
  }

  navigator.geolocation.getCurrentPosition(async position => {
    const lat = roundCoord(position.coords.latitude);
    const lng = roundCoord(position.coords.longitude);
    let label = 'Current location';
    let address = '';
    try {
      const reverse = await reverseGeocodePoint(lat, lng);
      label = reverse.placeName || label;
      address = reverse.address || '';
    } catch (error) {
      console.warn(error);
    }
    currentBrowseLocation = { lat, lng, label, address };
    render();
    toastMessage('Using browser location for Explore.');
  }, () => toastMessage('Could not get browser location.'), { enableHighAccuracy: true, timeout: 7000 });
}

async function handleSetHomeBase() {
  if (!navigator.geolocation) {
    toastMessage('Browser location unavailable.');
    return;
  }

  navigator.geolocation.getCurrentPosition(async position => {
    const lat = roundCoord(position.coords.latitude);
    const lng = roundCoord(position.coords.longitude);
    let label = 'Home base';
    let address = '';
    try {
      const reverse = await reverseGeocodePoint(lat, lng);
      label = reverse.placeName || label;
      address = reverse.address || '';
    } catch (error) {
      console.warn(error);
    }

    state.preferences.homeBase = { lat, lng, label, address };
    currentBrowseLocation = null;
    persist();
    render();
    toastMessage('Home base saved locally on this device.');
  }, () => toastMessage('Could not set home base.'), { enableHighAccuracy: true, timeout: 7000 });
}

function distanceMiles(pointA, pointB) {
  const toRad = value => (value * Math.PI) / 180;
  const earthRadiusMiles = 3958.8;
  const dLat = toRad(pointB.lat - pointA.lat);
  const dLng = toRad(pointB.lng - pointA.lng);
  const lat1 = toRad(pointA.lat);
  const lat2 = toRad(pointB.lat);

  const a = Math.sin(dLat / 2) ** 2 + Math.sin(dLng / 2) ** 2 * Math.cos(lat1) * Math.cos(lat2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return earthRadiusMiles * c;
}

function getTravelLimitMiles() {
  if (activeTravelMode === 'foot') return 1.2;
  if (activeTravelMode === 'scooter') return getComfortRadiusMiles();
  return Infinity;
}

function getDistanceFromReference(item) {
  const reference = getReferencePoint();
  if (!reference) return null;
  const [lat, lng] = resolveCoords(item);
  const distance = distanceMiles(reference, { lat, lng });
  return Number.isFinite(distance) ? distance : null;
}

function passesTravelFilter(item) {
  const distance = getDistanceFromReference(item);
  if (distance == null) return true;
  return distance <= getTravelLimitMiles();
}

function renderTravelModeRows() {
  if (!travelModeRows) return;

  travelModeRows.innerHTML = TRAVEL_OPTIONS.map(option => {
    const meta = option.id === 'scooter' ? `${getComfortRadiusMiles().toFixed(1)} mi comfort radius` : option.copy;
    return `
    <button
      type="button"
      class="travel-chip ${option.id === activeTravelMode ? 'is-active' : ''}"
      data-travel-mode="${escapeAttribute(option.id)}"
    >
      <strong>${escapeHtml(option.title)}</strong>
      <span>${escapeHtml(meta)}</span>
    </button>
  `}).join('');
}

function getCurrentTripCandidate() {
  const candidates = [];
  getFilteredEvents().forEach(item => {
    const distance = getDistanceFromReference(item);
    if (distance == null) return;
    candidates.push({ type: 'event', item, distance, priority: isEventLive(item) ? 4 : 3 });
  });
  getFilteredResources().forEach(item => {
    const distance = getDistanceFromReference(item);
    if (distance == null) return;
    candidates.push({ type: 'resource', item, distance, priority: 2 + getResourcePriorityScore(item) / 10 });
  });
  if (!candidates.length) return null;
  candidates.sort((a, b) => (b.priority - a.priority) || (a.distance - b.distance));
  const best = candidates[0];
  return {
    label: best.type === 'event' ? (best.item.title || best.item.placeName || 'Nearby event') : (best.item.placeName || best.item.note || 'Nearby stop'),
    distanceMiles: best.distance,
    kind: best.type,
  };
}

function estimateTripCosts(distanceMilesValue, mode) {
  const profile = state.preferences.costProfile;
  const oneWayDistance = Number(distanceMilesValue);
  if (!Number.isFinite(oneWayDistance)) return null;
  const distance = Math.max(0, oneWayDistance) * 2;
  if (mode === 'foot') {
    return { distanceMiles: distance, energyCost: 0, maintenanceCost: 0, personalCost: 0, roadwayBurden: 0, totalImpact: 0 };
  }
  if (mode === 'scooter') {
    const energyCostPerMile = (profile.rideWhPerMile / 1000) * profile.electricityPricePerKwh;
    const energyCost = distance * energyCostPerMile;
    const maintenanceCost = distance * profile.rideMaintenancePerMile;
    const personalCost = energyCost;
    const roadwayBurden = distance * profile.rideRoadwayBurdenPerMile;
    return { distanceMiles: distance, energyCost, maintenanceCost, personalCost, roadwayBurden, totalImpact: personalCost + maintenanceCost + roadwayBurden };
  }
  const fuelCostPerMile = profile.gasPricePerGallon / profile.carMpg;
  const energyCost = distance * fuelCostPerMile;
  const maintenanceCost = distance * profile.carMaintenancePerMile;
  const personalCost = energyCost + maintenanceCost;
  const roadwayBurden = distance * profile.carRoadwayBurdenPerMile;
  return { distanceMiles: distance, energyCost, maintenanceCost, personalCost, roadwayBurden, totalImpact: personalCost + roadwayBurden };
}

function getCurrentTripEstimate() {
  const candidate = getCurrentTripCandidate();
  if (!candidate || !Number.isFinite(Number(candidate.distanceMiles))) return null;
  const active = estimateTripCosts(candidate.distanceMiles, activeTravelMode);
  const car = estimateTripCosts(candidate.distanceMiles, 'car');
  if (!active || !car) return null;
  return {
    candidate,
    active,
    car,
    savingsVsCar: Math.max(0, car.totalImpact - active.totalImpact),
  };
}

function renderTravelCostStrip() {
  if (!travelCostStrip) return;
  const estimate = getCurrentTripEstimate();
  if (!estimate) {
    travelCostStrip.innerHTML = `
      <div class="travel-cost-head">
        <div>
          <h4>Price to travel</h4>
          <p>Use browser location or your local home base to compare travel costs and city burden.</p>
        </div>
      </div>
      <div class="travel-cost-footnote">No reference point yet. Groundwork keeps exact home on this device only.</div>
    `;
    return;
  }
  const activeLabel = activeTravelMode === 'scooter' ? 'Bike / e-bike' : activeTravelMode === 'car' ? 'Car' : 'Walk';
  const costFootnote = getTravelCostFootnote(estimate.active, activeTravelMode);
  travelCostStrip.innerHTML = `
    <div class="travel-cost-head">
      <div>
        <h4>Price to travel</h4>
        <p>${escapeHtml(activeLabel)} to ${escapeHtml(estimate.candidate.label)} · about ${formatMiles(estimate.active.distanceMiles)}</p>
      </div>
      <button class="button small" type="button" data-log-trip>Log this trip</button>
    </div>
    <div class="travel-cost-grid">
      <div class="travel-cost-metric"><strong>${formatMoney(estimate.active.personalCost)}</strong><span>Cost to you</span></div>
      <div class="travel-cost-metric"><strong>${formatMoney(estimate.active.roadwayBurden)}</strong><span>Cost to the city</span></div>
      <div class="travel-cost-metric"><strong>${formatMoney(estimate.active.totalImpact)}</strong><span>Total impact</span></div>
      <div class="travel-cost-metric"><strong>${formatMoney(estimate.savingsVsCar)}</strong><span>Save vs car</span></div>
    </div>
    <div class="travel-cost-actions">
      <div class="travel-cost-footnote">${escapeHtml(costFootnote)}</div>
      ${activeTravelMode !== 'car' ? '<button class="button small" type="button" data-switch-mode="car">Compare as car</button>' : ''}
    </div>
  `;
}

function getTravelCostFootnote(estimate, mode) {
  const profile = state.preferences.costProfile;
  if (mode === 'scooter') {
    return `Bike / e-bike cost to you is electricity only: ${profile.rideWhPerMile.toFixed(1)} Wh/mi at ${formatMoney(profile.electricityPricePerKwh)}/kWh = ${formatMoney(estimate.energyCost)} for this trip. Maintenance is counted only in total impact.`;
  }
  if (mode === 'car') {
    return `Car cost to you includes fuel and maintenance. Fuel uses ${formatMoney(profile.gasPricePerGallon)}/gal and ${profile.carMpg.toFixed(0)} mpg.`;
  }
  return 'Walking has no direct fuel cost. Roadway burden includes resurfacing wear for vehicle modes.';
}

function logCurrentTripEstimate() {
  const estimate = getCurrentTripEstimate();
  if (!estimate) {
    toastMessage('Set a location first so Groundwork can estimate the trip.');
    return;
  }
  const stats = state.preferences.lifetimeStats;
  const modeStats = stats.byMode[activeTravelMode] || normalizeModeStats();
  stats.tripsLogged += 1;
  stats.totalDistanceMiles += estimate.active.distanceMiles;
  stats.userCost += estimate.active.personalCost;
  stats.roadwayBurden += estimate.active.roadwayBurden;
  stats.totalImpact += estimate.active.totalImpact;
  stats.savedVsCar += estimate.savingsVsCar;
  modeStats.trips += 1;
  modeStats.distanceMiles += estimate.active.distanceMiles;
  modeStats.userCost += estimate.active.personalCost;
  modeStats.roadwayBurden += estimate.active.roadwayBurden;
  modeStats.totalImpact += estimate.active.totalImpact;
  stats.byMode[activeTravelMode] = modeStats;
  persist();
  renderTravelCostStrip();
  renderIdentity();
  toastMessage('Trip added to your lifetime stats.');
}

function renderLifetimeCostCard() {
  if (!lifetimeCostCard) return;
  const stats = state.preferences.lifetimeStats;
  lifetimeCostCard.innerHTML = `
    <div class="card-head">
      <div>
        <h3 class="card-title">Lifetime travel stats</h3>
        <p class="card-subtitle">Saved locally on this device from the trips you log in Explore.</p>
      </div>
      <span class="badge">${stats.tripsLogged} trips</span>
    </div>
    <div class="lifetime-grid">
      <div class="lifetime-metric"><strong>${formatMiles(stats.totalDistanceMiles)}</strong><span>Total distance</span></div>
      <div class="lifetime-metric"><strong>${formatMoney(stats.userCost)}</strong><span>Cost to you</span></div>
      <div class="lifetime-metric"><strong>${formatMoney(stats.roadwayBurden)}</strong><span>Cost to the city</span></div>
      <div class="lifetime-metric"><strong>${formatMoney(stats.savedVsCar)}</strong><span>Saved vs car</span></div>
    </div>
    <div class="mode-breakdown">
      ${['foot','scooter','car'].map(mode => {
        const row = stats.byMode[mode] || normalizeModeStats();
        const label = mode === 'scooter' ? 'Bike / e-bike' : mode === 'car' ? 'Car' : 'Walk';
        return `<div class="mode-row"><div><strong>${escapeHtml(label)}</strong><div class="mode-row-label">${row.trips} trips · ${formatMiles(row.distanceMiles)}</div></div><div><strong>${formatMoney(row.totalImpact)}</strong><div class="mode-row-label">total impact</div></div></div>`;
      }).join('')}
    </div>
  `;
}

function renderFeaturedEventsPreview() {
  if (!featuredEventsPreview) return;
  const events = getFilteredEvents().slice(0, 4);
  if (!events.length) {
    featuredEventsPreview.innerHTML = '<div class="empty">Nothing active or upcoming here yet. Try another neighborhood or load the BeHeard seed.</div>';
    return;
  }

  featuredEventsPreview.innerHTML = events.map(item => {
    const date = getEventDateParts(item);
    const priceClass = (item.priceTier || 'free').replace(/[^a-z0-9-]/gi, '-');
    const status = isEventLive(item) ? 'live' : 'today';
    return `
      <article class="featured-event-row">
        <div class="featured-event-date"><span>${escapeHtml(date.month)}</span><strong>${escapeHtml(date.day)}</strong></div>
        <div class="featured-event-copy">
          <h4>${escapeHtml(item.title)}</h4>
          <p>${escapeHtml(item.placeName || item.address || item.sector || 'Oklahoma City')}</p>
          <div class="featured-event-meta">
            <span class="status-chip ${status}">${isEventLive(item) ? 'Live now' : 'Upcoming'}</span>
            <span class="price-chip ${priceClass}">${escapeHtml(getPriceLabel(item.priceTier))}</span>
          </div>
        </div>
        <div class="card-meta"><span>${escapeHtml(formatEventSchedule(item))}</span></div>
      </article>
    `;
  }).join('');
}

function renderCivicBasicsStrip() {
  if (!civicBasicsStrip) return;
  const resources = getFilteredResources();
  const groups = [
    ['water', 'Water'],
    ['restroom', 'Restroom'],
    ['shade', 'Shade'],
    ['outlet', 'Outlet'],
    ['bike_rack', 'Bike rack'],
    ['trash_can', 'Trash can'],
  ];

  civicBasicsStrip.innerHTML = groups.map(([key, label]) => {
    const count = resources.filter(item => item.resource === key).length;
    return `<div class="basic-chip"><strong>${escapeHtml(label)}</strong><span>${count} nearby</span></div>`;
  }).join('');
}

function renderMapPreview() {
  if (!mapPreviewSection || !mapPreviewToggle) return;
  mapPreviewSection.classList.toggle('is-collapsed', !mapPreviewOpen);
  mapPreviewToggle.textContent = mapPreviewOpen ? 'Hide map' : 'Show map';
  if (mapPreviewOpen && map) setTimeout(() => map.invalidateSize(), 50);
}

function getEventDateParts(event) {
  const dateText = resolveEventStart(event);
  const parsed = new Date(dateText);
  if (Number.isNaN(parsed.getTime())) return { month: 'Soon', day: '•' };
  return {
    month: parsed.toLocaleDateString('en-US', { month: 'short' }).toUpperCase(),
    day: String(parsed.getDate()),
  };
}

function getPriceLabel(value) {
  const map = { free: 'Free', 'under-10': 'Under $10', paid: 'Paid' };
  return map[value] || 'Free';
}

function renderTopPlans() {
  if (!topPlansStrip) return;

  const focusedSector = getFocusedSector();
  const cards = buildTopPlanCards(focusedSector, activeIntent);

  topPlansStrip.innerHTML = cards.map(card => `
    <article class="top-plan-card" data-sector-focus="${escapeAttribute(card.sector)}" data-plan-intent="${escapeAttribute(card.intent)}" tabindex="0">
      <img class="top-plan-photo" src="${escapeAttribute(card.image)}" alt="${escapeAttribute(card.title)}">
      <div class="top-plan-overlay"></div>
      <div class="top-plan-body">
        <div class="top-plan-kicker">${escapeHtml(card.sector)} · ${escapeHtml(card.chip)}</div>
        <h3 class="top-plan-title">${escapeHtml(card.title)}</h3>
        <p class="top-plan-copy">${escapeHtml(card.copy)}</p>
        <div class="top-plan-meta">
          <span>${escapeHtml(card.length)}</span>
          <span>${escapeHtml(card.stops)}</span>
        </div>
      </div>
    </article>
  `).join('');
}

function getIntentLeadCopy(focusedSector, intent, fallbackVibe) {
  const place = focusedSector || 'Oklahoma City';
  const travelMap = { foot: 'on foot', scooter: 'by bike or e-bike', car: 'by car' };
  const travelText = travelMap[activeTravelMode] || 'nearby';
  const map = {
    all: `Be the change, do the Groundwork; make the city dignify humans again in ${place}, ${travelText}.`,
    nature: `Nature-first picks in ${place}: shade, gardens, water, and outside time ${travelText}.`,
    entertainment: `Entertainment-first picks in ${place}: easy hangs, scenic stops, and a light day out ${travelText}.`,
    interaction: `Groups, events, and social energy in ${place}, tuned for moving ${travelText}.`,
    purpose: `Useful moves in ${place}: volunteering, stewardship, small jobs, and places that help people ${travelText}.`,
  };
  return map[intent] || fallbackVibe || map.all;
}

function buildTopPlanCards(focusedSector, intent) {
  const sectors = focusedSector ? [focusedSector] : ['Midtown', 'Paseo', 'Plaza'];
  const resources = deriveResources();
  const events = deriveEvents({ includeExpired: false });

  return sectors.slice(0, 4).map((sector, index) => {
    const media = getNeighborhoodMedia(sector);
    const sectorResources = resources.filter(item => item.sector === sector);
    const sectorEvents = events.filter(item => item.sector === sector);

    const plansByIntent = {
      all: {
        title: index % 2 === 0 ? 'Start here' : 'Easy afternoon',
        chip: sectorEvents.length ? 'Free + nearby' : 'Neighborhood plan',
        copy: sectorEvents.length
          ? `Catch ${sectorEvents[0].title} and keep the day easy with civic basics nearby.`
          : `${media.vibe} Start with a simple neighborhood loop and follow what feels open.`,
        length: sectorEvents.length ? '90 min to 2 hrs' : '1 to 2 hrs',
        stops: sectorResources.length ? `${Math.min(sectorResources.length, 3)} easy stops` : 'Open-ended',
      },
      entertainment: {
        title: 'Things to do',
        chip: 'Entertainment',
        copy: sectorEvents.length
          ? `Lead with ${sectorEvents[0].title}, then keep going through a few scenic or fun stops.`
          : `Use ${sector} for a low-pressure entertainment loop with places worth lingering.`,
        length: '1 to 3 hrs',
        stops: sectorResources.filter(item => ['garden', 'fishing', 'shade'].includes(item.resource)).length
          ? 'Scenic stops'
          : 'Flexible loop',
      },
      nature: {
        title: 'Find shade and green',
        chip: 'Nature',
        copy: sectorResources.filter(item => ['shade', 'garden', 'tree', 'water', 'fishing'].includes(item.resource)).length
          ? `Use ${sector} for a calmer outside route with shade, water, and green stops nearby.`
          : `${media.vibe} Keep it slow and look for the easiest outside loop.`,
        length: '30 min to 2 hrs',
        stops: sectorResources.filter(item => ['shade', 'garden', 'tree', 'water', 'fishing'].includes(item.resource)).length
          ? 'Green stops'
          : 'Easy outside loop',
      },
      interaction: {
        title: 'Go where people are',
        chip: 'Interaction',
        copy: sectorEvents.length
          ? `Start with ${sectorEvents[0].title} and build the rest of the day around live gathering points.`
          : `No big event loaded yet, but ${sector} still works as a social starting point.`,
        length: 'Tonight / this week',
        stops: sectorEvents.length ? `${sectorEvents.length} event options` : 'Watch this neighborhood',
      },
      purpose: {
        title: 'Useful next move',
        chip: 'Purpose',
        copy: `Start in ${sector} with practical stops, care infrastructure, and places that can turn into action.`,
        length: 'Quick errand to half day',
        stops: sectorResources.filter(item => ['trash_can', 'garden', 'bike_rack', 'water', 'restroom'].includes(item.resource)).length
          ? 'Basics + civic stops'
          : 'Practical loop',
      },
    };

    const plan = plansByIntent[intent] || plansByIntent.all;
    const travelMeta = { foot: 'Best close by', scooter: 'Good by bike', car: 'Worth the drive' };
    return {
      sector,
      intent,
      image: media.image,
      ...plan,
      chip: `${plan.chip} · ${travelMeta[activeTravelMode] || 'Nearby'}`,
    };
  });
}


function renderNeighborhoodCarousel() {
  if (!neighborhoodCarousel) return;

  const activeSector = sectorFilter?.value || 'all';
  const sectors = ['all', ...Object.keys(SECTOR_COORDS)];
  const allResources = deriveResources();
  const allEvents = deriveEvents({ includeExpired: false });
  const hasFocus = activeSector !== 'all';

  neighborhoodCarousel.classList.toggle('has-focus', hasFocus);
  neighborhoodCarousel.innerHTML = sectors.map(sector => {
    const isActive = sector === activeSector;
    const label = sector === 'all' ? 'All neighborhoods' : (sector === 'Downtown' ? 'Bricktown' : sector);
    const resourceCount = sector === 'all'
      ? allResources.length
      : allResources.filter(item => item.sector === sector).length;
    const eventCount = sector === 'all'
      ? allEvents.length
      : allEvents.filter(item => item.sector === sector).length;

    return `
      <button
        type="button"
        class="neighborhood-pill ${isActive ? 'is-active' : ''} ${hasFocus && !isActive ? 'is-dimmed' : ''}"
        data-sector-focus="${escapeAttribute(sector)}"
      >
        ${escapeHtml(label)}
        <small>${resourceCount} pins · ${eventCount} events</small>
      </button>
    `;
  }).join('');
}


function renderNeighborhoodExploreView() {
  if (!neighborhoodExploreView) return;

  const activeSector = sectorFilter?.value || 'all';
  const sectors = Object.keys(SECTOR_COORDS);
  const resources = deriveResources();
  const events = deriveEvents({ includeExpired: false });
  const hasFocus = activeSector !== 'all';

  const ordered = (hasFocus
    ? [activeSector, ...sectors.filter(sector => sector !== activeSector)]
    : sectors).slice(0, hasFocus ? 3 : 4);

  neighborhoodExploreView.innerHTML = `
    <div class="neighborhood-explore-grid">
      ${ordered.map(sector => {
        const resourceCount = resources.filter(item => item.sector === sector).length;
        const eventCount = events.filter(item => item.sector === sector).length;
        const topResources = resources.filter(item => item.sector === sector).slice(0, 2);
        const topEvents = events.filter(item => item.sector === sector).slice(0, 1);
        const isActive = sector === activeSector;
        const media = getNeighborhoodMedia(sector);

        return `
          <article
            class="neighborhood-card ${isActive ? 'is-active' : ''} ${hasFocus && !isActive ? 'is-dimmed' : ''}"
            data-sector-focus="${escapeAttribute(sector)}"
            tabindex="0"
          >
            <img class="neighborhood-card-photo" src="${escapeAttribute(media.image)}" alt="${escapeAttribute(sector)} neighborhood">
            <div class="neighborhood-card-overlay"></div>
            <div class="neighborhood-card-body">
              <div>
                <h3 class="neighborhood-card-title">${escapeHtml(sector === 'Downtown' ? 'Bricktown' : sector)}</h3>
                <div class="neighborhood-card-meta">
                  <span>${resourceCount} pins</span>
                  <span>${eventCount} events</span>
                </div>
              </div>
              <p class="neighborhood-card-copy">${escapeHtml(buildNeighborhoodSummary(sector, topResources, topEvents))}</p>
              <div class="card-meta">
                <span>${escapeHtml(media.vibe)}</span>
              </div>
            </div>
          </article>
        `;
      }).join('')}
    </div>
  `;
}

function buildNeighborhoodSummary(sector, topResources, topEvents) {
  const resourceText = topResources.length
    ? `Pins include ${topResources.map(item => item.resource.replace('_', ' ')).join(', ')}.`
    : 'No pins yet.';
  const eventText = topEvents.length
    ? ` Next event: ${topEvents[0].title}.`
    : ' No upcoming events yet.';
  const sectorCenter = SECTOR_COORDS[sector] ? { lat: SECTOR_COORDS[sector][0], lng: SECTOR_COORDS[sector][1] } : null;
  const reference = getReferencePoint();
  const distanceText = reference && sectorCenter ? ` About ${distanceMiles(reference, sectorCenter).toFixed(1)} mi away.` : '';
  return `${sector} focus.${resourceText}${eventText}${distanceText}`;
}

function renderNeighborhoodPolygons() {
  if (!map || !neighborhoodPolygonsLayer) return;

  const activeSector = sectorFilter?.value || 'all';
  const hasFocus = activeSector !== 'all';
  const sectors = Object.keys(SECTOR_COORDS);
  const resources = deriveResources();
  const events = deriveEvents({ includeExpired: false });

  sectors.forEach((sector, index) => {
    const polygonPoints = buildNeighborhoodPolygon(sector, index);
    if (!polygonPoints.length) return;

    const isActive = sector === activeSector || !hasFocus;
    const palette = CELL_PALETTE[index % CELL_PALETTE.length];
    const resourceCount = resources.filter(item => item.sector === sector).length;
    const eventCount = events.filter(item => item.sector === sector).length;
    const serviceScore = resourceCount * 2 + eventCount * 3;
    const polygon = L.polygon(polygonPoints, {
      color: palette.stroke,
      fillColor: palette.fill,
      weight: isActive && hasFocus ? 4 : 2,
      opacity: isActive ? 0.86 : 0.26,
      fillOpacity: isActive ? (hasFocus ? 0.24 : 0.11) : 0.035,
      dashArray: isActive ? null : '4 9',
      className: `stewardship-cell stewardship-cell-${index % CELL_PALETTE.length}`,
    });

    polygon.bindTooltip(
      `<strong>${escapeHtml(sector === 'Downtown' ? 'Bricktown' : sector)}</strong><br>` +
      `${resourceCount} pins · ${eventCount} events · ${serviceScore || 1} care score`,
      {
        className: 'stewardship-cell-tooltip',
        direction: 'top',
        sticky: true,
      }
    );
    polygon.bindPopup(
      `<strong>${escapeHtml(sector === 'Downtown' ? 'Bricktown' : sector)} stewardship cell</strong><br>` +
      `${resourceCount} public pins<br>` +
      `${eventCount} active or upcoming events<br>` +
      `<small>Click a cell to focus the Explore view.</small>`
    );
    polygon.on('mouseover', () => {
      polygon.setStyle({
        weight: 5,
        opacity: 1,
        fillOpacity: hasFocus && sector !== activeSector ? 0.1 : 0.26,
      });
      polygon.bringToFront();
    });
    polygon.on('mouseout', () => {
      polygon.setStyle({
        weight: isActive && hasFocus ? 4 : 2,
        opacity: isActive ? 0.86 : 0.26,
        fillOpacity: isActive ? (hasFocus ? 0.24 : 0.11) : 0.035,
      });
    });
    polygon.on('click', () => {
      if (sectorFilter) sectorFilter.value = sector;
      render();
      toastMessage(`${sector === 'Downtown' ? 'Bricktown' : sector} cell focused.`);
    });
    polygon.addTo(neighborhoodPolygonsLayer);

    const [lat, lng] = SECTOR_COORDS[sector];
    const hub = L.marker([lat, lng], {
      icon: L.divIcon({
        className: 'cell-hub-marker',
        html: `<span style="--cell-color:${palette.stroke};--cell-accent:${palette.accent}">${escapeHtml(String(resourceCount + eventCount || 1))}</span>`,
      }),
      interactive: false,
    });
    hub.addTo(neighborhoodPolygonsLayer);
  });
}

function buildNeighborhoodPolygon(sector, paletteIndex = 0) {
  const center = SECTOR_COORDS[sector];
  const bounds = NEIGHBORHOOD_BOUNDS[sector];
  if (!center || !bounds) return [];

  const [lat, lng] = center;
  const { latDelta, lngDelta } = bounds;
  const sectors = Object.keys(SECTOR_COORDS).filter(name => name !== sector);
  const steps = 28;
  const points = [];
  const maxRadius = Math.max(latDelta, lngDelta);

  for (let step = 0; step < steps; step += 1) {
    const angle = (Math.PI * 2 * step) / steps;
    const unitLat = Math.sin(angle);
    const unitLng = Math.cos(angle);
    let radius = maxRadius;

    sectors.forEach(otherSector => {
      const [otherLat, otherLng] = SECTOR_COORDS[otherSector];
      const dLat = otherLat - lat;
      const dLng = otherLng - lng;
      const projection = dLat * unitLat + dLng * unitLng;
      if (projection <= 0) return;
      const neighborMidpoint = Math.max(0.004, projection * 0.52);
      radius = Math.min(radius, neighborMidpoint);
    });

    const wobbleA = Math.sin((step + 1) * 1.7 + paletteIndex * 0.9) * 0.12;
    const wobbleB = Math.cos((step + 3) * 0.8 + sector.length) * 0.08;
    const radiusLat = Math.min(latDelta * 1.25, radius * (1 + wobbleA));
    const radiusLng = Math.min(lngDelta * 1.25, radius * (1 + wobbleB));
    points.push([
      lat + unitLat * Math.max(0.0035, radiusLat),
      lng + unitLng * Math.max(0.0035, radiusLng),
    ]);
  }

  return points;
}

function resolveCoords(item) {
  if (Number.isFinite(Number(item.lat)) && Number.isFinite(Number(item.lng))) {
    return [Number(item.lat), Number(item.lng)];
  }

  return SECTOR_COORDS[item.sector] || [35.4676, -97.5164];
}

function renderEvents() {
  const events = getFilteredEvents();
  const submissions = deriveOrganizerSubmissions();
  const totals = countBy(events, item => item.priceTier || 'free');
  const liveCount = events.filter(isEventLive).length;
  const upcomingCount = events.filter(item => !isEventLive(item)).length;
  const focusedSector = getFocusedSector();

  if (eventSummary) {
    eventSummary.innerHTML = [
      `<span class="stat"><strong>${events.length}</strong> active + upcoming</span>`,
      `<span class="stat"><strong>${liveCount}</strong> live now</span>`,
      `<span class="stat"><strong>${upcomingCount}</strong> upcoming</span>`,
      `<span class="stat"><strong>${submissions.length}</strong> organizer reviews</span>`,
      `<span class="stat"><strong>${totals['free'] || 0}</strong> free</span>`,
      focusedSector ? `<span class="stat"><strong>${escapeHtml(focusedSector)}</strong> focus</span>` : ''
    ].filter(Boolean).join('');
  }

  if (!eventList) return;
  if (!events.length && !submissions.length) {
    eventList.innerHTML = focusedSector
      ? `<div class="empty">No active or upcoming events in ${escapeHtml(focusedSector)} yet.</div>`
      : '<div class="empty">No active or upcoming ephemeral events yet. Add one or load the BeHeard OKC seed.</div>';
    return;
  }

  eventList.innerHTML = [
    ...submissions.map(item => renderOrganizerSubmissionCard(item)),
    ...events.map(item => renderEventCard(item)),
  ].join('');
}

function renderJobs() {
  const jobs = deriveJobs();
  const totals = countBy(jobs, item => item.service);

  jobSummary.innerHTML = [
    `<span class="stat"><strong>${jobs.length}</strong> open jobs</span>`,
    `<span class="stat"><strong>${totals['watering'] || 0}</strong> watering</span>`,
    `<span class="stat"><strong>${totals['garden cleanup'] || 0}</strong> cleanup</span>`,
  ].join('');

  if (!jobs.length) {
    jobList.innerHTML = '<div class="empty">No jobs yet. Post one sentence, a price, and optionally a photo.</div>';
    return;
  }

  jobList.innerHTML = jobs.map(item => renderJobCard(item)).join('');
}

function renderPlans() {
  const plans = derivePlans();
  if (!plans.length) {
    plannerList.innerHTML = '<div class="empty">No plans yet. Generate one from the planner form.</div>';
    return;
  }

  plannerList.innerHTML = plans.map(item => renderPlanCard(item)).join('');
}

function renderIdentity() {
  const phrase = state.identity.trustPhrase.map(part => `<span class="trust-pill">${escapeHtml(part)}</span>`).join('');
  const encryptionReady = Boolean(state.identity.encryption?.publicKeyJwk && state.identity.encryption?.privateKeyJwk);
  identityCard.innerHTML = `
    <h3>${escapeHtml(state.identity.alias)}</h3>
    <p class="card-subtitle">Contact code ${escapeHtml(state.identity.inboxId)} - ${encryptionReady ? 'encrypted DM ready' : 'encryption key pending'}</p>
    <div class="trust-phrase">${phrase}</div>
    <p class="card-subtitle">Use this phrase to verify you are talking to the same person and device.</p>
    <div class="qr-grid">${buildQrCells(state.identity.deviceId)}</div>
  `;
  renderLifetimeCostCard();
}

function renderContacts() {
  contactAliases.innerHTML = state.contacts
    .map(contact => `<option value="${escapeAttribute(contact.alias)}"></option>`)
    .join('');

  if (!state.contacts.length) {
    contactList.innerHTML = '<div class="empty">No verified contacts yet.</div>';
    return;
  }

  contactList.innerHTML = state.contacts
    .slice()
    .reverse()
    .map(contact => `
      <article class="card">
        <div class="card-head">
          <div>
            <h3 class="card-title">${escapeHtml(contact.alias)}</h3>
            <p class="card-subtitle">Trust phrase recorded locally${contact.inboxId ? ` - ${escapeHtml(contact.inboxId)}` : ''}</p>
          </div>
          <span class="access-chip">verified</span>
        </div>
        <div class="card-meta"><span>${escapeHtml(contact.phrase)}</span></div>
      </article>
    `).join('');
}

function renderThreads() {
  const messages = deriveMessages();
  const grouped = new Map();

  messages.forEach(message => {
    const outgoing = message.author === state.identity.deviceId;
    const key = outgoing
      ? (message.toAlias || message.toInbox || 'Unknown')
      : (message.fromAlias || message.fromInbox || 'Unknown');
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key).push(message);
  });

  inboxSummary.innerHTML = [
    `<span class="stat"><strong>${messages.length}</strong> encrypted messages</span>`,
    `<span class="stat"><strong>${grouped.size}</strong> threads</span>`,
    `<span class="stat"><strong>${state.relays.length}</strong> relays configured</span>`,
  ].join('');

  if (!grouped.size) {
    threadList.innerHTML = '<div class="empty">No local messages yet. Queue one here, then sync later through a relay.</div>';
    return;
  }

  const entries = Array.from(grouped.entries()).sort((a, b) => {
    const aLatest = a[1][a[1].length - 1];
    const bLatest = b[1][b[1].length - 1];
    return new Date(bLatest.createdAt) - new Date(aLatest.createdAt);
  });

  if (!currentThread || !grouped.has(currentThread)) {
    currentThread = entries[0][0];
  }

  threadList.innerHTML = entries.map(([alias, msgs]) => {
    const latest = msgs[msgs.length - 1];
    const isOpen = currentThread === alias;

    return `
      <article class="card">
        <div class="card-head">
          <div>
            <h3 class="card-title">${escapeHtml(alias)}</h3>
            <p class="card-subtitle">${escapeHtml(latest.topic || 'general')} · ${formatDate(latest.createdAt)}</p>
          </div>
          <button class="button small" type="button" data-open-thread="${escapeAttribute(alias)}">${isOpen ? 'Open' : 'View'}</button>
        </div>
        ${isOpen ? renderThreadBody(msgs, alias) : `<p class="card-subtitle">${escapeHtml(latest.body || '')}</p>`}
      </article>
    `;
  }).join('');
}

function renderThreadBody(messages, alias) {
  return `
    <div class="message-stack">
      ${messages.map(message => {
        const outgoing = message.author === state.identity.deviceId;
        return `
          <div class="message-bubble ${outgoing ? 'outgoing' : 'incoming'}">
            <div class="message-meta">
              <span>${escapeHtml(message.topic || 'general')}</span>
              <span>${formatDate(message.createdAt)}</span>
            </div>
            <p>${escapeHtml(message.body || '')}</p>
            <div class="message-actions">
              <span class="badge">${message.decryptFailed ? 'locked here' : 'encrypted'}</span>
              <button class="button small" type="button" data-prefill-contact="${escapeAttribute(alias)}">Reply</button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderRelays() {
  if (!state.relays.length) {
    relayList.innerHTML = '<div class="empty">No relays configured yet.</div>';
    return;
  }

  relayList.innerHTML = state.relays.map(url => `
    <article class="card">
      <div class="card-head">
        <div>
          <h3 class="card-title">${escapeHtml(url)}</h3>
          <p class="card-subtitle">Stored locally for later sync</p>
        </div>
        <button class="button small" type="button" data-remove-relay="${escapeAttribute(url)}">Remove</button>
      </div>
    </article>
  `).join('');
}

function renderGroups() {
  renderNearbyGroups();

  if (!state.groups.length) {
    groupList.innerHTML = '<div class="empty">No saved group spaces yet. When you start or join one, it will stay here for quick access.</div>';
    return;
  }

  groupList.innerHTML = state.groups
    .slice()
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(group => `
      <article class="card">
        <div class="card-head">
          <div>
            <h3 class="card-title">${escapeHtml(group.name)}</h3>
            <p class="card-subtitle">Group ID ${escapeHtml(group.id)}</p>
          </div>
          <span class="resource-chip">${escapeHtml(group.role || 'member')}</span>
        </div>
        <div class="inline-actions wrap">
          <button class="button small" type="button" data-copy-group="${escapeAttribute(buildGroupInvite(group))}">Copy invite</button>
          <button class="button small" type="button" data-leave-group="${escapeAttribute(group.id)}">Leave</button>
        </div>
      </article>
    `).join('');
}

function renderNearbyGroups() {
  if (!nearbyGroupList) return;
  const nearbyGroups = getNearbyActiveGroups();

  if (!nearbyGroups.length) {
    nearbyGroupList.innerHTML = `
      <div class="nearby-empty">
        <div>
          <strong>No active groups nearby yet</strong>
          <p>That can be peaceful too. If you keep noticing the same need on a block, start a small group and let it grow at human speed.</p>
        </div>
        <a class="button small primary" href="#groups" data-focus-create-group="true">Start one</a>
      </div>
    `;
    return;
  }

  nearbyGroupList.innerHTML = nearbyGroups.map(group => `
    <article class="nearby-group-card">
      <div>
        <div class="nearby-group-kicker">${escapeHtml(group.distanceLabel)} · ${escapeHtml(group.activityLabel)}</div>
        <h3>${escapeHtml(group.name)}</h3>
        <p>${escapeHtml(group.summary)}</p>
      </div>
      <div class="nearby-group-actions">
        <span class="resource-chip">${escapeHtml(group.role || 'member')}</span>
        <button class="button small" type="button" data-copy-group="${escapeAttribute(buildGroupInvite(group))}">Copy invite</button>
      </div>
    </article>
  `).join('');
}

function getNearbyActiveGroups() {
  return state.groups
    .slice()
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4)
    .map((group, index) => ({
      ...group,
      distanceLabel: index === 0 ? 'near your current map' : `${(index + 1) * 0.4 + 0.3} mi away`,
      activityLabel: group.role === 'owner' ? 'ready to invite' : 'joined',
      summary: group.role === 'owner'
        ? 'You started this space. Share the ID when there is a real next move.'
        : 'You joined this space. Check group-scoped pins when you are coordinating nearby.',
    }));
}

function readAdmissionStatus(item) {
  if (item.status === 'admitted') return ADMISSION_STATUS.admitted;
  if (item.status === 'rejected') return ADMISSION_STATUS.rejected;
  if (!item.tokenAction || !item.tokenRelay) return ADMISSION_STATUS.invalid;
  if (!item.tokenEvent) return ADMISSION_STATUS.wrongSpace;
  if (!item.unused) return ADMISSION_STATUS.used;
  if (!item.fresh) return ADMISSION_STATUS.refresh;
  if (!item.calm) return ADMISSION_STATUS.check;
  if (!item.consent) return ADMISSION_STATUS.consent;
  return ADMISSION_STATUS.ready;
}

function renderAdmissionDesk() {
  if (!admissionBoard || !admissionSummary) return;
  const rows = state.admissions || [];
  const pending = rows.filter(item => !['admitted', 'rejected'].includes(item.status));
  const ready = pending.filter(item => readAdmissionStatus(item) === ADMISSION_STATUS.ready);
  const action = pending.filter(item => readAdmissionStatus(item) !== ADMISSION_STATUS.ready);
  const done = rows.filter(item => ['admitted', 'rejected'].includes(item.status));

  admissionSummary.innerHTML = [
    `<span class="stat"><strong>${ready.length}</strong> ready</span>`,
    `<span class="stat"><strong>${action.length}</strong> need action</span>`,
    `<span class="stat"><strong>${done.length}</strong> handled</span>`,
  ].join('');

  if (!rows.length) {
    admissionBoard.innerHTML = `
      <div class="empty">No join requests yet. Load the demo queue to see the flow.</div>
    `;
    return;
  }

  const sections = [
    ['Ready', ready],
    ['Needs Action', action],
    ['Handled', done],
  ].filter(([, items]) => items.length);

  admissionBoard.innerHTML = sections.map(([title, items]) => `
    <section class="admission-lane">
      <div class="admission-lane-head">
        <h3>${escapeHtml(title)}</h3>
        <span>${items.length}</span>
      </div>
      <div class="card-list">
        ${items.map(renderAdmissionCard).join('')}
      </div>
    </section>
  `).join('');
}

function renderAdmissionCard(item) {
  const status = readAdmissionStatus(item);
  const checks = [
    ['Action', item.tokenAction],
    ['Relay', item.tokenRelay],
    ['Event/task', item.tokenEvent],
    ['Fresh', item.fresh],
    ['Unused', item.unused],
    ['Consent', item.consent],
    ['Secure', item.calm],
  ];
  const notice = item.notice ? `<p class="card-subtitle">${escapeHtml(item.notice)}</p>` : '';
  const actions = renderAdmissionActions(item, status);

  return `
    <article class="card admission-card">
      <div class="card-head">
        <div>
          <h3 class="card-title">${escapeHtml(item.alias)}</h3>
          <p class="card-subtitle">${escapeHtml(item.request)} · ${escapeHtml(item.event)}</p>
        </div>
        <span class="admission-chip ${escapeAttribute(status.tone)}">${escapeHtml(status.label)}</span>
      </div>
      <div class="admission-checks">
        ${checks.map(([label, ok]) => `
          <span class="${ok ? 'is-ok' : 'is-missing'}">${ok ? 'Yes' : 'No'} · ${escapeHtml(label)}</span>
        `).join('')}
      </div>
      <div class="admission-next">
        <strong>${escapeHtml(status.action)}</strong>
        ${notice}
      </div>
      ${actions}
    </article>
  `;
}

function renderAdmissionActions(item, status) {
  if (item.status === 'admitted' || item.status === 'rejected') {
    return `
      <div class="inline-actions wrap">
        <button class="button small" type="button" data-admission-action="reset" data-admission-id="${escapeAttribute(item.id)}">Move back</button>
      </div>
    `;
  }

  const notifyLabel = status === ADMISSION_STATUS.consent
    ? 'Notify: consent needed'
    : status === ADMISSION_STATUS.refresh || status === ADMISSION_STATUS.used
      ? 'Notify: refresh token'
      : status === ADMISSION_STATUS.check
        ? 'Notify: check in'
        : 'Notify user';

  return `
    <div class="inline-actions wrap">
      ${status === ADMISSION_STATUS.ready ? `<button class="button primary small" type="button" data-admission-action="admit" data-admission-id="${escapeAttribute(item.id)}">Admit</button>` : ''}
      ${status !== ADMISSION_STATUS.ready ? `<button class="button small" type="button" data-admission-action="notify" data-admission-id="${escapeAttribute(item.id)}">${escapeHtml(notifyLabel)}</button>` : ''}
      ${status === ADMISSION_STATUS.consent ? `<button class="button small" type="button" data-admission-action="consent" data-admission-id="${escapeAttribute(item.id)}">Consent received</button>` : ''}
      ${status === ADMISSION_STATUS.refresh || status === ADMISSION_STATUS.used ? `<button class="button small" type="button" data-admission-action="refresh" data-admission-id="${escapeAttribute(item.id)}">Fresh token received</button>` : ''}
      ${status === ADMISSION_STATUS.check ? `<button class="button small" type="button" data-admission-action="calm" data-admission-id="${escapeAttribute(item.id)}">User is okay</button>` : ''}
      <button class="button danger small" type="button" data-admission-action="reject" data-admission-id="${escapeAttribute(item.id)}">Reject</button>
    </div>
  `;
}

function renderEventShape() {
  eventShape.textContent = JSON.stringify({
    id: 'uuid',
    author: 'device-id',
    prev: 'previous-event-id-or-null',
    kind: [
      'resource.pin.add',
      'resource.pin.confirmed',
      'resource.pin.rated',
      'resource.pin.noted',
      'resource.pin.photo.added',
      'event.pin.add',
      'event.status.updated',
      'job.posted',
      'planner.requested',
      'profile.card.upsert',
      'dm.sent',
    ].join(' | '),
    relayLane: {
      public: 'read from /v1/events; eligible for public mirror',
      private: 'read from /v1/inbox/:recipient only; never public mirrored',
      proof: 'GRTAP canopy/lantern endpoints; not an app post',
    },
    createdAt: 'ISO timestamp',
    payload: {
      resource: 'water | restroom | outlet | shade | tree | garden | fishing',
      title: 'BeHeard OKC donation drop-off',
      organizer: 'BeHeard Movement',
      organizerApproval: 'partner | manual',
      eventType: 'community | resource check | cleanup | mutual aid | outreach',
      sensitivity: 'community | sensitive | private',
      reconnectPolicy: 'off | mutual-opt-in | organizer-mediated',
      attendanceVisibility: 'foggy | hidden | organizer-only',
      priceTier: 'free | under-10 | paid',
      resourceId: 'present on scorecard events',
      inboxId: 'stable contact code for private replies',
      attendanceCode: 'organizer check-in code, never attendee list',
      score: 5,
      body: 'optional note',
      photo: 'optional data URL',
      sector: 'Paseo',
      placeName: 'Homeless Alliance WestTown',
      address: '1724 NW 4th St, Oklahoma City, OK 73106',
      lat: 35.4676,
      lng: -97.5164,
      note: 'one sentence',
      accessibility: {
        adaStatus: 'unknown | ada-confirmed | partial | not-accessible',
        wheelchairAccess: 'unknown | reachable | limited | not-reachable',
        pathSurface: 'unknown | paved | compacted | gravel | grass | mixed',
      },
    },
  }, null, 2);
}

async function handleResourceSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const fd = new FormData(form);
  const note = String(fd.get('note') || '').trim();

  if (!note) {
    toastMessage('Add one sentence for the pin.');
    return;
  }

  const sector = String(fd.get('sector'));
  let lat = Number(fd.get('lat'));
  let lng = Number(fd.get('lng'));
  let placeName = String(fd.get('placeName') || '').trim();
  let address = String(fd.get('address') || '').trim();
  const rawLocationQuery = String(fd.get('locationQuery') || '').trim();
  const normalizedTypedLocation = normalizePlaceName(rawLocationQuery);
  const normalizedAttachedPlace = normalizePlaceName(placeName);

  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    if (rawLocationQuery) {
      try {
        const match = await geocodePlaceQuery(rawLocationQuery, sector);
        if (match) {
          lat = roundCoord(match.lat);
          lng = roundCoord(match.lng);
          placeName = placeName || match.placeName;
          address = address || match.address;
          pendingLocation = { lat, lng };
          updatePendingLocationFields();
          renderPendingMarker();
          if (resourceForm) {
            resourceForm.placeName.value = placeName;
            resourceForm.address.value = address;
          }
          renderSelectedLocationCard(placeName, address, 'Attached on submit');
        }
      } catch (error) {
        console.warn(error);
      }
    }
  }

  if ((!Number.isFinite(lat) || !Number.isFinite(lng)) && resourceForm?.photo?.files?.[0]) {
    const attached = await populateLocationFromPhotoExif(resourceForm.photo.files[0]);
    if (attached) {
      lat = Number(resourceForm.lat.value);
      lng = Number(resourceForm.lng.value);
      placeName = String(resourceForm.placeName.value || placeName).trim();
      address = String(resourceForm.address.value || address).trim();
    }
  }

  if (Number.isFinite(lat) && Number.isFinite(lng) && rawLocationQuery) {
    const typedLooksDifferent = normalizedTypedLocation && normalizedTypedLocation !== normalizedAttachedPlace;
    const queryIsNotJustAddress = normalizePlaceName(address) !== normalizedTypedLocation;
    if (!placeName || (typedLooksDifferent && queryIsNotJustAddress)) {
      placeName = rawLocationQuery;
      if (resourceForm) resourceForm.placeName.value = placeName;
      renderSelectedLocationCard(placeName, address, 'Place name corrected');
    }
  }

  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    toastMessage('Attach a place, let photo EXIF fill it, use current location, or tap the map before posting.');
    return;
  }

  if (!placeName && !address) {
    try {
      const match = await reverseGeocodePoint(lat, lng);
      placeName = match.placeName || placeName;
      address = match.address || address;
    } catch (error) {
      console.warn(error);
    }
  }

  const scopeValue = fd.get('scope') || 'public';
  const groupId = scopeValue === 'public' ? null : scopeValue;

  const resourcePayload = {
    resource: fd.get('resource'),
    sector,
    access: fd.get('access'),
    note,
    lat,
    lng,
    placeName,
    address,
    photo: resourcePreview.dataset.photo || '',
    alias: state.identity.alias,
    groupId,
    source: resourceForm?.dataset.osmSource || '',
    osmId: resourceForm?.dataset.osmId || '',
    osmType: resourceForm?.dataset.osmType || '',
    cityQuestId: resourceForm?.dataset.cityQuestId || '',
    cityQuestSource: resourceForm?.dataset.cityQuestSource || '',
    questStatus: resourceForm?.dataset.osmId || resourceForm?.dataset.cityQuestId ? 'scouted' : '',
    questRoute: buildActiveQuestRouteLogPayload(),
    attendanceProof: resourceForm?.dataset.grtapAttendance ? 'grtap-credit-presented' : '',
    accessibility: {
      adaStatus: String(fd.get('adaStatus') || 'unknown'),
      wheelchairAccess: String(fd.get('wheelchairAccess') || 'unknown'),
      pathSurface: String(fd.get('pathSurface') || 'unknown'),
    },
  };

  const wasEditing = Boolean(editingResourceId);

  if (wasEditing) {
    appendEvent('resource.pin.updated', {
      resourceId: editingResourceId,
      updates: resourcePayload,
      groupId,
      alias: state.identity.alias,
    });
  } else {
    appendEvent('resource.pin.add', resourcePayload);
  }

  if ((resourceForm?.dataset.osmId || resourceForm?.dataset.cityQuestId) && activeQuestRoute) {
    activeQuestRoute.updated = true;
    renderQuestMissionPanel();
  }

  form.reset();
  editingResourceId = null;
  clearPendingLocation();
  resourcePreview.dataset.photo = '';
  photoLocationTip?.classList.remove('needs-location');
  delete resourceForm.dataset.osmId;
  delete resourceForm.dataset.osmType;
  delete resourceForm.dataset.osmSource;
  delete resourceForm.dataset.cityQuestId;
  delete resourceForm.dataset.cityQuestSource;
  delete resourceForm.dataset.grtapAttendance;
  delete resourceForm.dataset.grtapProofLocalId;
  resourcePreview.innerHTML = '';
  resourcePreview.classList.add('hidden');
  const submitButton = resourceForm?.querySelector('button[type="submit"]');
  if (submitButton) submitButton.textContent = 'Post pin';
  renderOsmBusinessQuests();
  renderResources();
  renderMap();
  syncWithRelays();
  toastMessage(wasEditing ? 'Pin updated.' : 'Pin posted locally.');
}

async function handleEventSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const fd = new FormData(form);

  const title = String(fd.get('title') || '').trim();
  const organizer = String(fd.get('organizer') || '').trim() || 'Groundwork';
  const sector = String(fd.get('sector') || 'Downtown');
  const locationQuery = String(fd.get('locationQuery') || '').trim();
  const date = String(fd.get('date') || '').trim();
  const startTime = String(fd.get('startTime') || '').trim();
  const endTime = String(fd.get('endTime') || '').trim();
  const eventType = String(fd.get('eventType') || 'community');
  const sensitivity = String(fd.get('sensitivity') || 'community');
  const reconnectPolicy = sensitivity === 'community'
    ? String(fd.get('reconnectPolicy') || 'off')
    : 'off';
  const attendanceVisibility = sensitivity === 'community'
    ? String(fd.get('attendanceVisibility') || 'foggy')
    : 'hidden';

  if (!title || !locationQuery) {
    toastMessage('Add a title and a place or address for the event.');
    return;
  }

  if (!canPublishHostedEvent(organizer, eventType)) {
    appendEvent('organizer.submission.requested', {
      title,
      organizer,
      sector,
      eventType,
      sensitivity,
      requestedBy: state.identity.alias,
      contactCode: state.identity.inboxId,
      note: String(fd.get('note') || '').trim(),
      url: String(fd.get('url') || '').trim(),
      requestedAt: new Date().toISOString(),
    });
    form.reset();
    renderEvents();
    toastMessage('Organizer review request saved. Event not published yet.');
    return;
  }

  let match = null;
  try {
    match = await geocodePlaceQuery(locationQuery, sector);
  } catch (error) {
    console.warn(error);
  }

  if (!match) {
    toastMessage('Could not locate that event place.');
    return;
  }

  appendEvent('event.pin.add', {
    title,
    organizer,
    organizerApproval: resolveOrganizerApproval(organizer)?.approval || 'manual',
    eventType,
    sensitivity,
    reconnectPolicy,
    attendanceVisibility,
    attendanceCode: buildAttendanceCode(),
    geofenceRadiusMeters: DEFAULT_EVENT_GEOFENCE_RADIUS_METERS,
    sector,
    priceTier: String(fd.get('priceTier') || 'free'),
    note: String(fd.get('note') || '').trim(),
    url: String(fd.get('url') || '').trim(),
    placeName: match.placeName,
    address: match.address,
    lat: roundCoord(match.lat),
    lng: roundCoord(match.lng),
    date,
    startTime,
    endTime,
  });

  form.reset();
  renderEvents();
  renderMap();
  syncWithRelays();
  toastMessage('Hosted event posted.');
}

function handleResourceCardClick(event) {
  const button = event.target.closest('[data-pin-action]');
  if (!button) return;

  const resourceId = button.dataset.resourceId;
  const action = button.dataset.pinAction;
  if (!resourceId || !action) return;

  if (action === 'confirm') {
    appendEvent('resource.pin.confirmed', {
      resourceId,
      alias: state.identity.alias,
    });
    renderResources();
    renderMap();
    syncWithRelays();
    toastMessage('Pin confirmed.');
    return;
  }

  if (action === 'rate') {
    const value = window.prompt('Rate this pin from 1 to 5.');
    const score = Number(value);
    if (!Number.isInteger(score) || score < 1 || score > 5) return;

    appendEvent('resource.pin.rated', {
      resourceId,
      score,
      alias: state.identity.alias,
    });
    renderResources();
    renderMap();
    syncWithRelays();
    toastMessage('Rating saved.');
    return;
  }

  if (action === 'note') {
    const body = window.prompt('Add a short note or confirmation detail.');
    if (!body || !body.trim()) return;

    appendEvent('resource.pin.noted', {
      resourceId,
      body: body.trim().slice(0, 280),
      alias: state.identity.alias,
    });
    renderResources();
    renderMap();
    syncWithRelays();
    toastMessage('Note added.');
    return;
  }

  if (action === 'photo') {
    const card = button.closest('.card');
    const input = card?.querySelector('[data-resource-photo-input]');
    input?.click();
    return;
  }

  if (action === 'edit') {
    startResourceEdit(resourceId);
    return;
  }

  if (action === 'remove') {
    removeResource(resourceId);
  }
}

async function handleResourceCardChange(event) {
  const input = event.target.closest('[data-resource-photo-input]');
  if (!input || !input.files?.[0]) return;

  const file = input.files[0];
  const photo = await readFileAsDataUrl(file);

  appendEvent('resource.pin.photo.added', {
    resourceId: input.dataset.resourceId,
    photo,
    alias: state.identity.alias,
  });

  input.value = '';
  renderResources();
  renderMap();
  syncWithRelays();
  toastMessage('Photo added.');
}

function startResourceEdit(resourceId) {
  const resource = deriveResources().find(item => item.id === resourceId);
  if (!resource) return;

  if (resource.author !== state.identity.deviceId) {
    toastMessage('Only pins created on this device can be edited here.');
    return;
  }

  editingResourceId = resourceId;

  if (resourceForm) {
    resourceForm.resource.value = resource.resource || 'water';
    resourceForm.scope.value = resource.groupId || 'public';
    resourceForm.sector.value = resource.sector || 'Downtown';
    resourceForm.access.value = resource.access || 'public';
    resourceForm.adaStatus.value = resource.accessibility?.adaStatus || 'unknown';
    resourceForm.wheelchairAccess.value = resource.accessibility?.wheelchairAccess || 'unknown';
    resourceForm.pathSurface.value = resource.accessibility?.pathSurface || 'unknown';
    resourceForm.note.value = resource.note || '';
    resourceForm.locationQuery.value = resource.placeName || resource.address || '';
    resourceForm.lat.value = resource.lat || '';
    resourceForm.lng.value = resource.lng || '';
    resourceForm.placeName.value = resource.placeName || '';
    resourceForm.address.value = resource.address || '';
    resourceForm.dataset.osmId = resource.osmId || '';
    resourceForm.dataset.osmType = resource.osmType || '';
    resourceForm.dataset.osmSource = resource.source || '';
    resourceForm.dataset.cityQuestId = resource.cityQuestId || '';
    resourceForm.dataset.cityQuestSource = resource.cityQuestSource || '';

    const submitButton = resourceForm.querySelector('button[type="submit"]');
    if (submitButton) submitButton.textContent = 'Update pin';
  }

  pendingLocation = Number.isFinite(Number(resource.lat)) && Number.isFinite(Number(resource.lng))
    ? { lat: Number(resource.lat), lng: Number(resource.lng) }
    : null;
  renderPendingMarker();
  renderSelectedLocationCard(resource.placeName || 'Pinned location', resource.address || '', 'Editing this pin');

  resourcePreview.dataset.photo = resource.photo || '';
  resourcePreview.innerHTML = resource.photo ? `<img src="${escapeAttribute(resource.photo)}" alt="Resource preview">` : '';
  resourcePreview.classList.toggle('hidden', !resource.photo);

  window.location.hash = 'map';
  resourceForm?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  toastMessage('Editing pin. Update the photo, place, or details.');
}

function removeResource(resourceId) {
  const resource = deriveResources().find(item => item.id === resourceId);
  if (!resource) return;

  if (resource.author !== state.identity.deviceId) {
    toastMessage('Only pins created on this device can be removed here.');
    return;
  }

  if (!window.confirm('Remove this pin from the public map?')) return;

  appendEvent('resource.pin.removed', {
    resourceId,
    groupId: resource.groupId || null,
    alias: state.identity.alias,
  });

  if (editingResourceId === resourceId) {
    editingResourceId = null;
    resourceForm?.reset();
    clearPendingLocation();
  }

  renderResources();
  renderMap();
  syncWithRelays();
  toastMessage('Pin removed.');
}

function handleCreateGroup(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const fd = new FormData(form);
  const groupName = String(fd.get('groupName') || '').trim();

  if (!groupName) {
    toastMessage('Add a group name.');
    return;
  }

  const group = {
    id: `group-${crypto.randomUUID().slice(0, 8)}`,
    name: groupName,
    role: 'owner',
    secret: createGroupSecret(),
    createdAt: new Date().toISOString(),
  };

  state.groups.unshift(group);
  persist();
  form.reset();
  populateScopeDropdowns();
  renderGroups();
  toastMessage('Group created.');
}

function handleJoinGroup(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const fd = new FormData(form);
  const invite = parseGroupInvite(fd.get('groupId'));
  const groupId = invite.id;

  if (!groupId) {
    toastMessage('Paste a group invite.');
    return;
  }

  if (state.groups.some(group => group.id === groupId)) {
    toastMessage('You already joined that group.');
    return;
  }

  state.groups.unshift({
    id: groupId,
    name: `Joined group ${groupId.slice(-4)}`,
    role: 'member',
    secret: invite.secret || createGroupSecret(),
    createdAt: new Date().toISOString(),
  });

  persist();
  form.reset();
  populateScopeDropdowns();
  renderGroups();
  toastMessage('Group joined.');
}

function seedAdmissionDesk() {
  const now = new Date().toISOString();
  state.admissions = [
    {
      id: crypto.randomUUID(),
      alias: 'OakWren',
      request: 'Crew join',
      relay: 'Cleanup crew',
      event: 'Capitol Hill run',
      tokenAction: true,
      tokenRelay: true,
      tokenEvent: true,
      fresh: true,
      unused: true,
      consent: true,
      calm: true,
      status: 'pending',
      createdAt: now,
    },
    {
      id: crypto.randomUUID(),
      alias: 'CedarLark',
      request: 'Crew join',
      relay: 'Cleanup crew',
      event: 'Capitol Hill run',
      tokenAction: true,
      tokenRelay: true,
      tokenEvent: true,
      fresh: true,
      unused: true,
      consent: false,
      calm: true,
      status: 'pending',
      createdAt: now,
    },
    {
      id: crypto.randomUUID(),
      alias: 'ElmHawk',
      request: 'Crew join',
      relay: 'Cleanup crew',
      event: 'Capitol Hill run',
      tokenAction: true,
      tokenRelay: true,
      tokenEvent: true,
      fresh: false,
      unused: true,
      consent: true,
      calm: true,
      status: 'pending',
      createdAt: now,
    },
    {
      id: crypto.randomUUID(),
      alias: 'MapleFox',
      request: 'Crew join',
      relay: 'Cleanup crew',
      event: 'Wrong route',
      tokenAction: true,
      tokenRelay: true,
      tokenEvent: false,
      fresh: true,
      unused: true,
      consent: true,
      calm: true,
      status: 'pending',
      createdAt: now,
    },
    {
      id: crypto.randomUUID(),
      alias: 'WillowBee',
      request: 'Crew chat',
      relay: 'Cleanup crew',
      event: 'Capitol Hill run',
      tokenAction: true,
      tokenRelay: true,
      tokenEvent: true,
      fresh: true,
      unused: true,
      consent: true,
      calm: false,
      status: 'pending',
      createdAt: now,
    },
  ];
  persist();
  renderAdmissionDesk();
  toastMessage('Demo queue loaded.');
}

function handleAdmissionAction(action, id) {
  const item = state.admissions.find(row => row.id === id);
  if (!item) return;

  if (action === 'admit') {
    const status = readAdmissionStatus(item);
    if (status !== ADMISSION_STATUS.ready) {
      toastMessage(`${item.alias} is not ready yet.`);
      return;
    }
    item.status = 'admitted';
    item.notice = 'Admitted by organizer.';
  }

  if (action === 'reject') {
    item.status = 'rejected';
    item.notice = 'Rejected by organizer.';
  }

  if (action === 'reset') {
    item.status = 'pending';
    item.notice = '';
  }

  if (action === 'notify') {
    item.notice = buildAdmissionNotice(item);
    appendEvent('dm.sent', {
      toAlias: item.alias,
      fromAlias: state.identity.alias,
      topic: 'Join request',
      body: item.notice,
    });
    currentThread = item.alias;
    toastMessage(`${item.alias}: ${item.notice}`);
  }

  if (action === 'consent') {
    item.consent = true;
    item.notice = 'Consent received.';
  }

  if (action === 'refresh') {
    item.fresh = true;
    item.unused = true;
    item.notice = 'Fresh token received.';
  }

  if (action === 'calm') {
    item.calm = true;
    item.notice = 'User checked in and is okay.';
  }

  persist();
  renderAdmissionDesk();
  renderThreads();
}

function admitReadyRequests() {
  const ready = state.admissions.filter(item => readAdmissionStatus(item) === ADMISSION_STATUS.ready);
  if (!ready.length) {
    toastMessage('No ready requests to admit.');
    return;
  }
  ready.forEach(item => {
    item.status = 'admitted';
    item.notice = 'Admitted in batch.';
  });
  persist();
  renderAdmissionDesk();
  toastMessage(`${ready.length} ready request${ready.length === 1 ? '' : 's'} admitted.`);
}

function buildAdmissionNotice(item) {
  const status = readAdmissionStatus(item);
  if (status === ADMISSION_STATUS.consent) {
    return 'Please approve this join request on your device.';
  }
  if (status === ADMISSION_STATUS.refresh || status === ADMISSION_STATUS.used) {
    return 'Please refresh your pass and try again.';
  }
  if (status === ADMISSION_STATUS.wrongSpace) {
    return 'This pass is for another event. Please use the current invite.';
  }
  if (status === ADMISSION_STATUS.check) {
    return 'Please check in with an organizer before joining.';
  }
  if (status === ADMISSION_STATUS.invalid) {
    return 'This pass did not match the space. Please request a new invite.';
  }
  return 'You are ready to join.';
}

function handleJobSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const fd = new FormData(form);

  const sentence = String(fd.get('sentence') || '').trim();
  const price = Number(fd.get('price'));

  if (!sentence || !Number.isFinite(price)) {
    toastMessage('Add a sentence and price.');
    return;
  }

  appendEvent('job.posted', {
    service: String(fd.get('service') || ''),
    sector: String(fd.get('sector') || ''),
    sentence,
    price,
    photo: jobPreview.dataset.photo || '',
    alias: state.identity.alias,
  });

  form.reset();
  jobPreview.dataset.photo = '';
  jobPreview.innerHTML = '';
  jobPreview.classList.add('hidden');
  renderJobs();
  toastMessage('Job posted locally.');
}

function handlePlannerSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const fd = new FormData(form);

  const payload = {
    projectType: String(fd.get('projectType') || ''),
    species: String(fd.get('species') || '').trim(),
    sun: String(fd.get('sun') || ''),
    waterAccess: String(fd.get('waterAccess') || ''),
    soil: String(fd.get('soil') || ''),
    month: String(fd.get('month') || ''),
    goal: String(fd.get('goal') || '').trim(),
    request: String(fd.get('request') || '').trim(),
    alias: state.identity.alias,
    output: buildPlannerOutput({
      projectType: String(fd.get('projectType') || ''),
      species: String(fd.get('species') || '').trim(),
      sun: String(fd.get('sun') || ''),
      waterAccess: String(fd.get('waterAccess') || ''),
      soil: String(fd.get('soil') || ''),
      month: String(fd.get('month') || ''),
      goal: String(fd.get('goal') || '').trim(),
    }),
  };

  appendEvent('planner.requested', payload);
  form.reset();
  renderPlans();
  toastMessage('Plan generated.');
}

function handleContactSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const fd = new FormData(form);

  const alias = String(fd.get('alias') || '').trim();
  const phrase = String(fd.get('phrase') || '').trim();
  const inboxId = String(fd.get('inboxId') || '').trim();

  if (!alias || !phrase) {
    toastMessage('Add alias and trust phrase.');
    return;
  }

  const profile = findProfileCardForContact({ alias, inboxId });
  state.contacts = [
    {
      alias,
      phrase,
      inboxId,
      encryptionPublicKey: profile?.encryptionPublicKey || null,
      createdAt: new Date().toISOString(),
    },
    ...state.contacts.filter(contact => contact.alias !== alias),
  ];

  persist();
  form.reset();
  renderContacts();
  toastMessage('Contact saved.');
}

async function handleMessageSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const fd = new FormData(form);

  const toAlias = String(fd.get('toAlias') || '').trim();
  const topic = String(fd.get('topic') || '').trim();
  const body = String(fd.get('body') || '').trim();

  if (!toAlias || !body) {
    toastMessage('Add a contact and message.');
    return;
  }

  const contact = state.contacts.find(item => item.alias === toAlias);
  const encryptedBody = await encryptDirectMessagePayload({
    toAlias,
    toInbox: contact?.inboxId || '',
    fromAlias: state.identity.alias,
    fromInbox: state.identity.inboxId,
    topic,
    body,
  }, contact);
  if (!encryptedBody) return;

  const messageEvent = appendEvent('dm.sent', {
    toAlias,
    toInbox: contact?.inboxId || '',
    fromAlias: state.identity.alias,
    fromInbox: state.identity.inboxId,
    topic,
    encryptedBody,
  });
  dmPlaintextCache.set(messageEvent.id, body);

  form.reset();
  renderThreads();
  toastMessage('Encrypted message queued.');
}

function handleRelaySubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const fd = new FormData(form);
  const url = String(fd.get('url') || '').trim();

  if (!url) {
    toastMessage('Add a relay URL.');
    return;
  }

  if (!state.relays.includes(url)) {
    state.relays.unshift(url);
    state.relays = normalizeRelays(state.relays);
    persist();
  }

  form.reset();
  renderRelays();
  toastMessage('Relay added.');
}

function handleExport() {
  downloadJson(`groundwork-export-${new Date().toISOString().slice(0, 10)}.json`, state);
}

function downloadJson(filename, payload) {
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

async function handleDevicePassExport() {
  const passphrase = window.prompt('Choose a passphrase for this device pass. You will need it to restore.');
  if (!passphrase || passphrase.length < 8) {
    toastMessage('Use at least 8 characters for a device pass.');
    return;
  }
  const confirm = window.prompt('Type the device passphrase again.');
  if (confirm !== passphrase) {
    toastMessage('Device passphrase did not match.');
    return;
  }
  try {
    const encrypted = await buildDevicePass(passphrase);
    downloadJson(`groundwork-device-pass-${state.identity.alias}-${new Date().toISOString().slice(0, 10)}.json`, encrypted);
    toastMessage('Encrypted device pass saved. Keep the passphrase private.');
  } catch (error) {
    console.error(error);
    toastMessage('Device pass could not be encrypted.');
  }
}

async function handleDevicePassImport(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    const restored = parsed?.schema === 'groundwork.device-pass.encrypted.v1'
      ? await decryptDevicePass(parsed, window.prompt('Device passphrase') || '')
      : normalizeDevicePass(parsed);

    state.identity = restored.identity;
    state.relays = normalizeRelays([...state.relays, ...restored.relays]);
    state.contacts = dedupeBy([...state.contacts, ...restored.contacts], item => item.alias);
    state.groups = dedupeBy([...state.groups, ...restored.groups], item => item.id);

    persist();
    await ensureIdentityProfileEvent();
    render();
    syncWithRelays();
    toastMessage('Device pass restored.');
  } catch (error) {
    console.error(error);
    toastMessage('Device pass could not be restored.');
  } finally {
    event.target.value = '';
  }
}

async function handleImport(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  try {
    const text = await file.text();
    const imported = normalizeState(JSON.parse(text));

    const eventIds = new Set(state.events.map(item => item.id));
    imported.events.forEach(item => {
      if (!eventIds.has(item.id)) {
        state.events.push(item);
        eventIds.add(item.id);
      }
    });

    state.groups = dedupeBy([...state.groups, ...imported.groups], item => item.id);
    state.contacts = dedupeBy([...state.contacts, ...imported.contacts], item => item.alias);
    state.relays = normalizeRelays([...state.relays, ...imported.relays]);

    state.events.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    persist();
    render();
    decryptStoredMessages();
    toastMessage('Import complete.');
  } catch (error) {
    console.error(error);
    toastMessage('Import failed.');
  } finally {
    event.target.value = '';
  }
}

async function seedBeHeardEvents() {
  const existingTitles = new Set(deriveEvents({ includeExpired: true }).map(item => `${item.title}|${item.date}|${item.startTime}|${item.address}`));
  const seeds = [
    {
      title: 'BeHeard OKC outreach',
      organizer: 'BeHeard Movement',
      sector: 'Southside',
      priceTier: 'free',
      placeName: 'BeHeard OKC outreach stop',
      address: '1725 SE 59th St, Oklahoma City, OK',
      note: 'Bring what you can. Rain may cancel outreach. Check organizer updates before heading out.',
      url: 'https://bhmovement.org/OKC',
      date: '2026-05-09',
      startTime: '10:00',
      endTime: '14:00',
      scheduleText: 'Sat May 9 · 10:00 AM–2:00 PM',
    },
    {
      title: 'BeHeard OKC outreach',
      organizer: 'BeHeard Movement',
      sector: 'Plaza',
      priceTier: 'free',
      placeName: 'Second Chances Thrift',
      address: '2605 N MacArthur Blvd, Oklahoma City, OK',
      note: 'Recurring BeHeard OKC stop. Rain may cancel outreach. Check organizer updates before heading out.',
      url: 'https://bhmovement.org/OKC',
      date: '2026-05-12',
      startTime: '10:00',
      endTime: '15:00',
      scheduleText: 'Tue May 12 · 10:00 AM–3:00 PM',
    },
    {
      title: 'BeHeard OKC outreach',
      organizer: 'BeHeard Movement',
      sector: 'Midtown',
      priceTier: 'free',
      placeName: 'BeHeard OKC outreach stop',
      address: '1329 NW 23rd St, Oklahoma City, OK',
      note: 'Rain may cancel outreach. Check organizer updates before heading out.',
      url: 'https://bhmovement.org/OKC',
      date: '2026-05-14',
      startTime: '10:00',
      endTime: '15:00',
      scheduleText: 'Thu May 14 · 10:00 AM–3:00 PM',
    },
    {
      title: 'BeHeard OKC outreach',
      organizer: 'BeHeard Movement',
      sector: 'Southside',
      priceTier: 'free',
      placeName: 'BeHeard OKC outreach stop',
      address: '11513 S Western Ave, Oklahoma City, OK',
      note: 'Rain may cancel outreach. Check organizer updates before heading out.',
      url: 'https://bhmovement.org/OKC',
      date: '2026-05-16',
      startTime: '10:00',
      endTime: '14:00',
      scheduleText: 'Sat May 16 · 10:00 AM–2:00 PM',
    },
    {
      title: 'BeHeard OKC outreach',
      organizer: 'BeHeard Movement',
      sector: 'Plaza',
      priceTier: 'free',
      placeName: 'Second Chances Thrift',
      address: '2605 N MacArthur Blvd, Oklahoma City, OK',
      note: 'Recurring BeHeard OKC stop. Rain may cancel outreach. Check organizer updates before heading out.',
      url: 'https://bhmovement.org/OKC',
      date: '2026-05-19',
      startTime: '10:00',
      endTime: '15:00',
      scheduleText: 'Tue May 19 · 10:00 AM–3:00 PM',
    },
    {
      title: 'BeHeard OKC nighttime outreach',
      organizer: 'BeHeard Movement',
      sector: 'Midtown',
      priceTier: 'free',
      placeName: 'BeHeard OKC outreach stop',
      address: '1329 NW 23rd St, Oklahoma City, OK',
      note: 'Nighttime outreach. Rain may cancel outreach. Check organizer updates before heading out.',
      url: 'https://bhmovement.org/OKC',
      date: '2026-05-21',
      startTime: '15:00',
      endTime: '21:00',
      scheduleText: 'Thu May 21 · 3:00 PM–9:00 PM',
    },
  ];

  let added = 0;
  for (const seed of seeds) {
    const dedupeKey = `${seed.title}|${seed.date}|${seed.startTime}|${seed.address}`;
    if (existingTitles.has(dedupeKey)) continue;

    let coords = null;
    if (seed.address || seed.placeName) {
      try {
        const match = await geocodePlaceQuery(seed.address || seed.placeName, seed.sector);
        coords = match ? [roundCoord(match.lat), roundCoord(match.lng)] : null;
        if (match) {
          seed.placeName = match.placeName || seed.placeName;
          seed.address = match.address || seed.address;
        }
      } catch (error) {
        console.warn(error);
      }
    }

    appendEvent('event.pin.add', {
      ...seed,
      organizerApproval: resolveOrganizerApproval(seed.organizer)?.approval || 'partner',
      eventType: seed.eventType || 'mutual aid',
      sensitivity: seed.sensitivity || 'community',
      reconnectPolicy: 'off',
      attendanceVisibility: 'foggy',
      attendanceCode: buildAttendanceCode(),
      geofenceRadiusMeters: DEFAULT_EVENT_GEOFENCE_RADIUS_METERS,
      lat: coords ? coords[0] : null,
      lng: coords ? coords[1] : null,
    });
    added += 1;
  }

  renderEvents();
  renderMap();
  toastMessage(added ? `Loaded ${added} BeHeard OKC events.` : 'BeHeard OKC events already loaded.');
}

async function seedDemoData() {
  const existingNotes = new Set(deriveResources().map(item => item.note));
  const seeds = [
    {
      resource: 'water',
      sector: 'Downtown',
      access: 'public',
      note: 'Water fountain inside Ronald J. Norick Downtown Library lobby',
      placeName: 'Ronald J. Norick Downtown Library',
      address: '300 Park Ave, Oklahoma City, OK 73102',
      alias: 'Groundwork Seed',
      accessibility: { adaStatus: 'ada-confirmed', wheelchairAccess: 'reachable', pathSurface: 'paved' },
    },
    {
      resource: 'restroom',
      sector: 'Downtown',
      access: 'public',
      note: 'Public restroom inside Ronald J. Norick Downtown Library',
      placeName: 'Ronald J. Norick Downtown Library',
      address: '300 Park Ave, Oklahoma City, OK 73102',
      alias: 'Groundwork Seed',
      accessibility: { adaStatus: 'ada-confirmed', wheelchairAccess: 'reachable', pathSurface: 'paved' },
    },
    {
      resource: 'water',
      sector: 'Downtown',
      access: 'public',
      note: 'Water access and day services at Homeless Alliance WestTown campus',
      placeName: 'Homeless Alliance WestTown Homeless Resource Campus',
      address: '1724 NW 4th St, Oklahoma City, OK 73106',
      alias: 'Groundwork Seed',
      accessibility: { adaStatus: 'ada-confirmed', wheelchairAccess: 'reachable', pathSurface: 'paved' },
    },
    {
      resource: 'restroom',
      sector: 'Downtown',
      access: 'public',
      note: 'Restroom and day shelter access at Homeless Alliance Day Shelter',
      placeName: 'Homeless Alliance Day Shelter',
      address: '1729 NW 3rd St, Oklahoma City, OK 73106',
      alias: 'Groundwork Seed',
      accessibility: { adaStatus: 'ada-confirmed', wheelchairAccess: 'reachable', pathSurface: 'paved' },
    },
    {
      resource: 'restroom',
      sector: 'Downtown',
      access: 'public',
      note: 'Winter shelter intake point at Homeless Alliance campus',
      placeName: 'Homeless Alliance Winter Shelter',
      address: '1601 NW 4th St, Oklahoma City, OK 73106',
      alias: 'Groundwork Seed',
      accessibility: { adaStatus: 'partial', wheelchairAccess: 'reachable', pathSurface: 'paved' },
    },
  ];

  let added = 0;
  for (const seed of seeds) {
    if (existingNotes.has(seed.note)) continue;

    let coords = null;
    try {
      const match = await geocodePlaceQuery(seed.address || seed.placeName, seed.sector);
      coords = match ? [roundCoord(match.lat), roundCoord(match.lng)] : null;
    } catch (error) {
      console.warn(error);
    }

    appendEvent('resource.pin.add', {
      ...seed,
      lat: coords ? coords[0] : (SECTOR_COORDS[seed.sector] || [35.4676, -97.5164])[0],
      lng: coords ? coords[1] : (SECTOR_COORDS[seed.sector] || [35.4676, -97.5164])[1],
    });
    added += 1;
  }

  renderResources();
  renderMap();
  toastMessage(added ? `Loaded ${added} seed pins.` : 'Seed pins already loaded.');
}

function renderEventCard(item) {
  const latestStatus = item.statusUpdates?.[item.statusUpdates.length - 1];
  const attendanceLabel = getAttendanceLabel(item);
  const hostPolicy = [
    item.organizerApproval === 'partner' ? 'partner host' : 'approved host',
    item.sensitivity === 'community' ? 'community' : item.sensitivity,
    item.reconnectPolicy === 'off' ? 'reconnects off' : item.reconnectPolicy,
  ].join(' - ');
  const priceLabel = item.priceTier === 'under-10' ? 'Under $10' : item.priceTier === 'paid' ? 'Paid' : 'Free';
  const locationLine = [item.placeName, item.address].filter(Boolean).join(' · ');

  return `
    <article class="card">
      <div class="card-head">
        <div>
          <h3 class="card-title">📅 ${escapeHtml(item.title)}</h3>
          <p class="card-subtitle">${escapeHtml(item.organizer || 'Groundwork')} · ${escapeHtml(item.sector)}</p>
        </div>
        <span class="event-chip">${escapeHtml(priceLabel)}</span>
      </div>
      <div class="card-meta">
        <span>${escapeHtml(formatEventSchedule(item))}</span>
        ${locationLine ? `<span>${escapeHtml(locationLine)}</span>` : ''}
        <span>${escapeHtml(attendanceLabel)}</span>
        <span>${escapeHtml(hostPolicy)}</span>
      </div>
      ${item.note ? `<p class="card-subtitle">${escapeHtml(item.note)}</p>` : ''}
      ${latestStatus ? `<p class="card-subtitle"><strong>${escapeHtml(latestStatus.status)}</strong>: ${escapeHtml(latestStatus.note || 'Updated by host')}</p>` : ''}
      ${item.url ? `<div class="card-meta"><a href="${escapeAttribute(item.url)}" target="_blank" rel="noreferrer">Open source</a></div>` : ''}
      <div class="inline-actions wrap">
        <button class="button small" type="button" data-event-action="check-in" data-event-id="${escapeAttribute(item.id)}">Check in</button>
        <button class="button small" type="button" data-event-action="status" data-event-id="${escapeAttribute(item.id)}">Post event status</button>
        ${item.author === state.identity.deviceId ? `<button class="button small" type="button" data-event-action="copy-code" data-event-id="${escapeAttribute(item.id)}">Copy check-in code</button>` : ''}
      </div>
    </article>
  `;
}

function renderOrganizerSubmissionCard(item) {
  return `
    <article class="card">
      <div class="card-head">
        <div>
          <h3 class="card-title">Organizer review: ${escapeHtml(item.title || item.organizer)}</h3>
          <p class="card-subtitle">${escapeHtml(item.organizer || 'Unknown organizer')} - ${escapeHtml(item.eventType || 'community')}</p>
        </div>
        <span class="event-chip">review</span>
      </div>
      <p class="card-subtitle">${escapeHtml(item.note || 'Saved for manual approval. This is not a public event pin yet.')}</p>
      <div class="card-meta">
        <span>${escapeHtml(item.contactCode || 'No contact code')}</span>
        <span>${escapeHtml(formatDate(item.createdAt))}</span>
      </div>
    </article>
  `;
}

function handleEventListClick(event) {
  const button = event.target.closest('[data-event-action]');
  if (!button) return;
  const eventId = button.dataset.eventId;
  const action = button.dataset.eventAction;
  const hostedEvent = deriveEvents({ includeExpired: true }).find(item => item.id === eventId);
  if (!hostedEvent) return;

  if (action === 'check-in') {
    recordAttendanceCredit(hostedEvent);
    return;
  }

  if (action === 'copy-code') {
    navigator.clipboard.writeText(hostedEvent.attendanceCode || '').then(
      () => toastMessage('Check-in code copied.'),
      () => toastMessage('Clipboard unavailable.')
    );
    return;
  }

  if (action === 'status') {
    postEventStatus(hostedEvent);
  }
}

async function recordAttendanceCredit(event) {
  const alreadyCheckedIn = deriveAttendanceCredits().some(credit => {
    return credit.eventId === event.id && credit.contactCode === state.identity.inboxId;
  });
  if (alreadyCheckedIn) {
    toastMessage('Attendance credit already saved.');
    return;
  }

  if (!Number.isFinite(Number(event.lat)) || !Number.isFinite(Number(event.lng))) {
    toastMessage('This event needs a geofence before attendance can be credited.');
    return;
  }

  let position = null;
  try {
    position = await getCurrentPosition();
  } catch (error) {
    toastMessage('Location permission is needed for a private geofence claim.');
    return;
  }

  const radiusMeters = Number(event.geofenceRadiusMeters || DEFAULT_EVENT_GEOFENCE_RADIUS_METERS);
  const distance = distanceMiles(
    { lat: Number(position.coords.latitude), lng: Number(position.coords.longitude) },
    { lat: Number(event.lat), lng: Number(event.lng) }
  ) * 1609.344;
  const inside = distance <= radiusMeters;
  if (!inside) {
    toastMessage('You are outside this event geofence.');
    return;
  }

  const proof = buildBrowserGeofenceProof(position, distance, radiusMeters);
  await pushEventsToRelays(state.events);
  const credit = await submitAttendanceClaimToRelays(event, proof);
  if (!credit) {
    toastMessage('Relay attendance claim was not accepted.');
    return;
  }

  appendLocalAttendanceCredit(credit);
  renderEvents();
  toastMessage('Relay attendance credit saved.');
}

function getCurrentPosition() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('geolocation unavailable'));
      return;
    }
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: true,
      timeout: 12_000,
      maximumAge: 15_000,
    });
  });
}

function buildBrowserGeofenceProof(position, distanceMeters, radiusMeters) {
  const accuracy = Number(position.coords.accuracy);
  return {
    suite: 'browser-geofence-v0',
    inside: true,
    distanceBucket: distanceMeters <= radiusMeters * 0.8 ? 'inside' : 'edge',
    accuracyBucket: !Number.isFinite(accuracy)
      ? 'unknown'
      : accuracy <= 50
        ? 'under-50m'
        : accuracy <= 150
          ? 'under-150m'
          : 'coarse',
    clientTimeBucket: new Date().toISOString().slice(0, 13),
  };
}

async function submitAttendanceClaimToRelays(event, proof) {
  const body = {
    schema: 'groundwork.attendance.geofence.claim.v1',
    eventId: event.id,
    contactCode: state.identity.inboxId,
    proofSuite: 'browser-geofence-v0',
    proof,
  };

  for (const relayUrl of state.relays) {
    try {
      const response = await fetch(`${cleanRelayUrl(relayUrl)}/v1/attendance/geofence/claim`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!response.ok) continue;
      const data = await response.json();
      if (data?.credit) return data.credit;
    } catch (error) {
      console.warn(error);
    }
  }
  return null;
}

function appendLocalAttendanceCredit(credit) {
  const localId = `attendance-${credit.id}`;
  if (state.events.some(event => event.id === localId)) return;
  state.events.push({
    id: localId,
    author: state.identity.deviceId,
    prev: null,
    kind: 'attendance.credit.issued',
    createdAt: new Date(credit.issuedAt || Date.now()).toISOString(),
    payload: {
      eventId: credit.eventId,
      eventCommitment: credit.eventCommitment,
      organizer: credit.organizer,
      eventType: credit.eventType,
      contactCode: state.identity.inboxId,
      proofSuite: credit.proofSuite,
      assurance: credit.assurance,
      status: credit.status,
      issuedAt: new Date(credit.issuedAt || Date.now()).toISOString(),
      note: credit.publicRule || 'Relay attendance credit; no attendee list is published.',
    },
  });
  persist();
}

function postEventStatus(event) {
  const status = window.prompt('Event status, like "moved inside" or "bring water".');
  if (!status || !status.trim()) return;
  appendEvent('event.status.updated', {
    eventId: event.id,
    status: status.trim().slice(0, 48),
    note: '',
    alias: state.identity.alias,
  });
  renderEvents();
  renderMap();
  syncWithRelays();
  toastMessage('Event status posted.');
}

function getFocusedSector() {
  const value = sectorFilter?.value || 'all';
  return value === 'all' ? null : value;
}

function getFilteredEvents(options = {}) {
  const focusedSector = getFocusedSector();
  const events = deriveEvents(options);
  return focusedSector ? events.filter(item => item.sector === focusedSector) : events;
}

function getRenderableEvents() {
  return getFilteredEvents().filter(item => Number.isFinite(Number(item.lat)) && Number.isFinite(Number(item.lng)));
}


function normalizeEventRecord(event) {
  const next = { ...event };
  next.title = String(next.title || '').trim();
  next.organizer = String(next.organizer || '').trim();
  next.organizerApproval = String(next.organizerApproval || resolveOrganizerApproval(next.organizer)?.approval || 'unapproved').trim();
  next.eventType = String(next.eventType || 'community').trim();
  next.sensitivity = String(next.sensitivity || 'community').trim();
  next.reconnectPolicy = String(next.reconnectPolicy || 'off').trim();
  next.attendanceVisibility = String(next.attendanceVisibility || 'foggy').trim();
  next.attendanceCode = String(next.attendanceCode || buildAttendanceCode(next.id)).trim();
  next.geofenceRadiusMeters = Number.isFinite(Number(next.geofenceRadiusMeters))
    ? Number(next.geofenceRadiusMeters)
    : DEFAULT_EVENT_GEOFENCE_RADIUS_METERS;
  next.statusUpdates = Array.isArray(next.statusUpdates) ? next.statusUpdates : [];
  next.priceTier = String(next.priceTier || 'free').trim();
  next.note = String(next.note || '').trim();
  next.url = String(next.url || '').trim();
  next.placeName = String(next.placeName || '').trim();
  next.address = String(next.address || '').trim();
  next.date = String(next.date || '').trim();
  next.startTime = String(next.startTime || '').trim();
  next.endTime = String(next.endTime || '').trim();
  next.scheduleText = String(next.scheduleText || '').trim();
  next.recurringDays = Array.isArray(next.recurringDays) ? next.recurringDays : [];
  return next;
}

function resolveOrganizerApproval(name) {
  const normalized = normalizePlaceName(name);
  return APPROVED_ORGANIZERS.find(item => normalizePlaceName(item.name) === normalized) || null;
}

function canPublishHostedEvent(organizer, eventType) {
  const approval = resolveOrganizerApproval(organizer);
  if (!approval) return false;
  return !eventType || approval.eventTypes.includes(eventType) || approval.eventTypes.includes('community');
}

function buildAttendanceCode(eventId) {
  return `gw-attend-${String(eventId || crypto.randomUUID()).slice(0, 8)}`;
}

function getEventAttendanceCount(eventId) {
  return deriveAttendanceCredits().filter(credit => credit.eventId === eventId).length;
}

function hasOrganizerContext(event) {
  const credits = deriveAttendanceCredits();
  return credits.some(credit => {
    return credit.organizer === event.organizer || credit.eventType === event.eventType;
  });
}

function getAttendanceLabel(event) {
  if (event.attendanceVisibility === 'hidden') return 'Attendance not shown';
  if (event.attendanceVisibility === 'organizer-only') return 'Host is coordinating';
  if (event.sensitivity === 'sensitive' || event.sensitivity === 'private') {
    return isEventExpired(event) && hasOrganizerContext(event) ? 'Attendance credited' : 'Host is coordinating';
  }

  const count = getEventAttendanceCount(event.id);
  const bucket = ATTENDANCE_BUCKETS.find(item => count <= item.max) || ATTENDANCE_BUCKETS[0];
  return hasOrganizerContext(event) ? bucket.known : bucket.unknown;
}

function resolveEventEnd(event) {
  if (event.date && event.endTime) return `${event.date}T${event.endTime}`;
  if (event.date && event.startTime) return `${event.date}T${event.startTime}`;
  if (event.date) return `${event.date}T23:59`;
  if (event.recurringDays.length) {
    const startIso = resolveEventStart(event);
    const startDate = new Date(startIso);
    const [endH, endM] = String(event.endTime || event.startTime || '00:00').split(':').map(Number);
    startDate.setHours(Number.isFinite(endH) ? endH : startDate.getHours(), Number.isFinite(endM) ? endM : startDate.getMinutes(), 0, 0);
    return startDate.toISOString();
  }
  return event.createdAt || new Date().toISOString();
}

function isEventExpired(event) {
  const endIso = resolveEventEnd(event);
  return new Date(endIso).getTime() < Date.now();
}

function isEventLive(event) {
  const startIso = resolveEventStart(event);
  const endIso = resolveEventEnd(event);
  const now = Date.now();
  return new Date(startIso).getTime() <= now && new Date(endIso).getTime() >= now;
}

function resolveEventStart(event) {
  if (event.date && event.startTime) return `${event.date}T${event.startTime}`;
  if (event.date) return `${event.date}T00:00`;
  if (event.recurringDays.length) {
    return buildNextRecurringDateTime(event.recurringDays, event.startTime || '00:00');
  }
  return event.createdAt || new Date().toISOString();
}

function buildNextRecurringDateTime(daysOfWeek, timeText) {
  const now = new Date();
  const [h, m] = String(timeText || '00:00').split(':').map(Number);
  for (let offset = 0; offset < 14; offset += 1) {
    const candidate = new Date(now);
    candidate.setDate(now.getDate() + offset);
    candidate.setHours(Number.isFinite(h) ? h : 0, Number.isFinite(m) ? m : 0, 0, 0);
    if (daysOfWeek.includes(candidate.getDay()) && candidate >= now) {
      return candidate.toISOString();
    }
  }
  return now.toISOString();
}

function formatEventSchedule(event) {
  if (event.scheduleText) return event.scheduleText;
  if (event.date && event.startTime && event.endTime) return `${formatDate(event.date)} · ${formatTimeText(event.startTime)}–${formatTimeText(event.endTime)}`;
  if (event.date && event.startTime) return `${formatDate(event.date)} · ${formatTimeText(event.startTime)}`;
  if (event.date) return formatDate(event.date);
  if (event.recurringDays.length) return `Recurring · ${event.recurringDays.join(', ')}`;
  return 'Schedule to be announced';
}

function formatTimeText(value) {
  const text = String(value || '').trim();
  if (!text) return '';
  const [hoursRaw, minutesRaw] = text.split(':').map(Number);
  if (!Number.isFinite(hoursRaw) || !Number.isFinite(minutesRaw)) return text;
  const period = hoursRaw >= 12 ? 'PM' : 'AM';
  const hours = hoursRaw % 12 || 12;
  return `${hours}:${String(minutesRaw).padStart(2, '0')} ${period}`;
}

function renderResourceCard(item) {
  const scopeLabel = item.groupId
    ? (state.groups.find(group => group.id === item.groupId)?.name || 'Group pin')
    : 'Public map';

  const locationLine = [item.placeName, item.address].filter(Boolean).join(' · ');

  return `
    <article class="card">
      <div class="card-head">
        <div>
          <h3 class="card-title">${escapeHtml(RESOURCE_ICONS[item.resource] || '📍')} ${escapeHtml(item.note)}</h3>
          <p class="card-subtitle">${escapeHtml(item.sector)} · ${escapeHtml(item.access)} · ${escapeHtml(scopeLabel)}</p>
        </div>
        <span class="resource-chip">${escapeHtml(item.resource)}</span>
      </div>
      <div class="card-meta">
        ${locationLine ? `<span>${escapeHtml(locationLine)}</span>` : ''}
        <span>by ${escapeHtml(item.alias || 'Groundwork')}</span>
        <span>${formatDate(item.createdAt)}</span>
      </div>
      ${item.photo ? `<img src="${escapeAttribute(item.photo)}" alt="Pin photo">` : ''}
    </article>
  `;
}

function decorateResourceCards(resources) {
  const cards = Array.from(resourceList.querySelectorAll('.card'));

  cards.forEach((card, index) => {
    const resource = resources[index];
    if (!resource) return;

    const existing = card.querySelector('.pin-scorecard');
    if (existing) existing.remove();

    card.insertAdjacentHTML('beforeend', renderResourceScorecard(resource));
  });
}

function renderResourceScorecard(resource) {
  const ratingCount = resource.ratings.length;
  const averageRating = ratingCount
    ? (resource.ratings.reduce((sum, entry) => sum + Number(entry.score || 0), 0) / ratingCount).toFixed(1)
    : '—';
  const canManage = resource.author === state.identity.deviceId;

  const photoItems = [
    ...(resource.photo
      ? [{ src: resource.photo, at: resource.createdAt, alias: resource.alias || 'Original pin' }]
      : []),
    ...resource.photos,
  ].slice(-4).reverse();

  const recentComments = resource.comments.slice(-3).reverse();

  return `
    <section class="pin-scorecard">
      <div class="scorecard-grid">
        <div class="scorecard-block">
          <span class="scorecard-label">Rating</span>
          <div class="scorecard-value">${escapeHtml(averageRating)}</div>
          <div class="scorecard-note">${ratingCount} rating${ratingCount === 1 ? '' : 's'}</div>
        </div>

        <div class="scorecard-block">
          <span class="scorecard-label">Confirmations</span>
          <div class="scorecard-value">${resource.confirmations.length}</div>
          <div class="scorecard-note">${
            resource.lastVerifiedAt
              ? `Last verified ${escapeHtml(formatRelative(resource.lastVerifiedAt))}`
              : 'No confirmations yet'
          }</div>
        </div>

        <div class="scorecard-block">
          <span class="scorecard-label">Photos</span>
          <div class="scorecard-value">${photoItems.length}</div>
          <div class="scorecard-note">${photoItems.length ? 'Original plus added proof' : 'No photos yet'}</div>
        </div>
      </div>

      <div class="scorecard-row">
        ${renderAccessibilityChip('ADA', resource.accessibility.adaStatus)}
        ${renderAccessibilityChip('Wheelchair', resource.accessibility.wheelchairAccess)}
        ${renderSurfaceChip(resource.accessibility.pathSurface)}
      </div>

      ${photoItems.length ? `
        <div class="pin-photo-grid">
          ${photoItems.map(photo => `
            <img
              src="${escapeAttribute(photo.src)}"
              alt="Pin photo added ${escapeAttribute(formatRelative(photo.at))}"
            >
          `).join('')}
        </div>
      ` : ''}

      ${recentComments.length ? `
        <div class="pin-comment-list">
          ${recentComments.map(comment => `
            <div class="pin-comment">
              <div class="pin-comment-meta">
                ${escapeHtml(comment.alias || 'Local user')} · ${escapeHtml(formatRelative(comment.at))}
              </div>
              <div class="pin-comment-body">${escapeHtml(comment.body || '')}</div>
            </div>
          `).join('')}
        </div>
      ` : '<div class="scorecard-note">No pin notes yet. Add one after you verify the resource.</div>'}

      <div class="scorecard-actions">
        <button class="button small" type="button" data-pin-action="confirm" data-resource-id="${escapeAttribute(resource.id)}">Confirm working</button>
        <button class="button small" type="button" data-pin-action="rate" data-resource-id="${escapeAttribute(resource.id)}">Rate pin</button>
        <button class="button small" type="button" data-pin-action="note" data-resource-id="${escapeAttribute(resource.id)}">Add note</button>
        <button class="button small" type="button" data-pin-action="photo" data-resource-id="${escapeAttribute(resource.id)}">Add photo</button>
        ${canManage ? `
          <button class="button small" type="button" data-pin-action="edit" data-resource-id="${escapeAttribute(resource.id)}">Edit</button>
          <button class="button small danger" type="button" data-pin-action="remove" data-resource-id="${escapeAttribute(resource.id)}">Remove</button>
        ` : ''}
        <input
          class="hidden"
          type="file"
          accept="image/*"
          data-resource-photo-input
          data-resource-id="${escapeAttribute(resource.id)}"
        >
      </div>
    </section>
  `;
}

function renderJobCard(item) {
  return `
    <article class="card">
      <div class="card-head">
        <div>
          <h3 class="card-title">${escapeHtml(item.sentence)}</h3>
          <p class="card-subtitle">${escapeHtml(item.sector)} · posted by ${escapeHtml(item.alias || 'Groundwork')}</p>
        </div>
        <span class="service-chip">${escapeHtml(item.service)}</span>
      </div>
      <div class="card-meta">
        <span>$${escapeHtml(String(item.price))}</span>
        <span>${formatDate(item.createdAt)}</span>
      </div>
      ${item.photo ? `<img src="${escapeAttribute(item.photo)}" alt="Job photo">` : ''}
    </article>
  `;
}

function renderPlanCard(item) {
  return `
    <article class="card">
      <div class="card-head">
        <div>
          <h3 class="card-title">${escapeHtml(item.projectType)}</h3>
          <p class="card-subtitle">${escapeHtml(item.species)} · ${escapeHtml(item.month)}</p>
        </div>
        <span class="resource-chip">plan</span>
      </div>
      <div class="card-meta">
        <span>${escapeHtml(item.sun)}</span>
        <span>${escapeHtml(item.waterAccess)}</span>
        <span>${escapeHtml(item.soil)}</span>
      </div>
      <p class="card-subtitle">${escapeHtml(item.goal)}</p>
      <ul class="mini-list">
        ${item.output.map(step => `<li>${escapeHtml(step)}</li>`).join('')}
      </ul>
    </article>
  `;
}

function buildPlannerOutput(input) {
  const mulchNote = input.waterAccess === 'haul by hand'
    ? 'Keep the first pass light: carry only what one person can move without strain.'
    : 'Stage supplies early so the first pass is calm and easy to repeat.';
  const soilNote = input.soil === 'compacted urban'
    ? 'Assume the site will be slower than it looks; leave time for access, cleanup, and a second visit.'
    : `Match the plan to the ${input.soil} setting and keep the edges clear for people passing through.`;

  return [
    `Start with a ${input.projectType} centered on ${input.species || 'the focus you named'}.`,
    `Plan around ${input.sun} and align the first pass with your goal: ${input.goal || 'care and resilience'}.`,
    mulchNote,
    soilNote,
    `In ${input.month}, choose one visible next step, one backup task, and one person to check in with afterward.`,
  ];
}

function normalizeResourceRecord(resource) {
  const next = { ...resource };

  next.placeName = String(next.placeName || '').trim();
  next.address = String(next.address || '').trim();
  next.accessibility = {
    adaStatus: String(next.accessibility?.adaStatus || 'unknown'),
    wheelchairAccess: String(next.accessibility?.wheelchairAccess || 'unknown'),
    pathSurface: String(next.accessibility?.pathSurface || 'unknown'),
  };

  next.confirmations = Array.isArray(next.confirmations) ? next.confirmations : [];
  next.ratings = Array.isArray(next.ratings) ? next.ratings : [];
  next.comments = Array.isArray(next.comments) ? next.comments : [];
  next.photos = Array.isArray(next.photos) ? next.photos : [];
  next.lastVerifiedAt = next.lastVerifiedAt || null;

  return next;
}

function renderAccessibilityChip(label, value) {
  const normalized = String(value || 'unknown');
  const tone =
    normalized === 'ada-confirmed' || normalized === 'reachable'
      ? 'good'
      : normalized === 'partial' || normalized === 'limited'
        ? 'warn'
        : normalized === 'not-accessible' || normalized === 'not-reachable'
          ? 'danger'
          : 'info';

  return `<span class="pin-chip ${tone}">${escapeHtml(label)}: ${escapeHtml(getAccessibilityLabel(normalized))}</span>`;
}

function renderSurfaceChip(value) {
  const normalized = String(value || 'unknown');
  const tone =
    normalized === 'paved'
      ? 'good'
      : normalized === 'compacted' || normalized === 'mixed'
        ? 'warn'
        : normalized === 'gravel' || normalized === 'grass'
          ? 'danger'
          : 'info';

  return `<span class="pin-chip ${tone}">${escapeHtml(getSurfaceLabel(normalized))}</span>`;
}

function getAccessibilityLabel(value) {
  const labels = {
    'unknown': 'Unknown',
    'ada-confirmed': 'ADA confirmed',
    'partial': 'Partial',
    'not-accessible': 'Not accessible',
    'reachable': 'Reachable',
    'limited': 'Limited',
    'not-reachable': 'Not reachable',
  };
  return labels[String(value || 'unknown')] || 'Unknown';
}

function getSurfaceLabel(value) {
  const labels = {
    'unknown': 'Unknown surface',
    'paved': 'Paved path',
    'compacted': 'Compacted path',
    'gravel': 'Gravel',
    'grass': 'Grass',
    'mixed': 'Mixed surface',
  };
  return labels[String(value || 'unknown')] || 'Unknown surface';
}

function buildQrCells(deviceId) {
  const chars = Array.from(deviceId || '');
  return Array.from({ length: 25 }, (_, index) => {
    const code = chars[index % Math.max(chars.length, 1)]?.charCodeAt(0) || 0;
    const on = ((code + index) % 3) !== 0;
    return `<span class="qr-cell ${on ? 'on' : ''}"></span>`;
  }).join('');
}

function countBy(items, selector) {
  return items.reduce((acc, item) => {
    const key = selector(item);
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});
}

function dedupeBy(items, keyFn) {
  const map = new Map();
  items.forEach(item => map.set(keyFn(item), item));
  return Array.from(map.values());
}

function maxIsoTimestamp(a, b) {
  if (!a) return b;
  if (!b) return a;
  return new Date(a) > new Date(b) ? a : b;
}

function formatRelative(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'recently';

  const seconds = Math.max(1, Math.round((Date.now() - date.getTime()) / 1000));
  if (seconds < 60) return `${seconds}s ago`;

  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;

  const hours = Math.round(minutes / 60);
  if (hours < 48) return `${hours}h ago`;

  const days = Math.round(hours / 24);
  return `${days}d ago`;
}

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Unknown time';
  return date.toLocaleString([], {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

function toastMessage(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove('hidden');
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => toast.classList.add('hidden'), 2400);
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function formatMoney(value) {
  const amount = Number(value) || 0;
  return `$${amount.toFixed(2)}`;
}

function formatMiles(value) {
  const miles = Number(value) || 0;
  return `${miles.toFixed(1)} mi`;
}

function visibleSectorName(value) {
  return value === 'Downtown' ? 'Bricktown' : value;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function escapeAttribute(value) {
  return escapeHtml(value);
}

function capitalize(value) {
  const text = String(value || '');
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function titleCase(value) {
  return String(value || '')
    .split(/\s+/)
    .filter(Boolean)
    .map(capitalize)
    .join(' ');
}

function normalizePlaceName(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function nearestSector(lat, lng) {
  let best = 'Downtown';
  let bestDistance = Infinity;
  Object.entries(SECTOR_COORDS).forEach(([sector, coords]) => {
    const distance = distanceMiles({ lat, lng }, { lat: coords[0], lng: coords[1] });
    if (distance < bestDistance) {
      best = sector;
      bestDistance = distance;
    }
  });
  return best;
}

function roundCoord(value) {
  return Math.round(Number(value) * 1_000_000) / 1_000_000;
}
