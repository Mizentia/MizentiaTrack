import test from 'node:test';
import assert from 'node:assert/strict';
import { parseFirebaseConfigSnippet } from '../src/core/database/firebaseConfigParser.js';
import { buildRtdbUrl, pushToRtdb, pullFromRtdb } from '../src/core/database/firebaseRtdbAdapter.js';
import { buildFirestoreUrl, pushToFirestore, pullFromFirestore } from '../src/core/database/firebaseFirestoreAdapter.js';
import { cloudSyncAdapter, CLOUD_PROVIDERS } from '../src/core/database/cloudSyncAdapter.js';
import { getSyncState, markPendingSync, markSynced, resetSyncMeta } from '../src/core/database/offlineSyncQueue.js';

test('parseFirebaseConfigSnippet extracts databaseURL, projectId, apiKey', () => {
  const raw = `const firebaseConfig = {
    apiKey: "AIzaSyDemo123",
    databaseURL: "https://demo-default-rtdb.firebaseio.com",
    projectId: "demo-proj"
  };`;
  const parsed = parseFirebaseConfigSnippet(raw);
  assert.equal(parsed.apiKey, 'AIzaSyDemo123');
  assert.equal(parsed.databaseURL, 'https://demo-default-rtdb.firebaseio.com');
  assert.equal(parsed.projectId, 'demo-proj');
  assert.equal(parsed.provider, 'FIREBASE_RTDB');
});

test('Firebase RTDB adapter builds URL and pushes/pulls snapshots', async () => {
  const cfg = { databaseURL: 'https://demo.firebaseio.com/', syncKey: 'user_1', authToken: 'tok' };
  assert.equal(buildRtdbUrl(cfg), 'https://demo.firebaseio.com/money_tracker/user_1.json?auth=tok');

  let stored = null;
  const mockFetch = async (_url, opts = {}) => {
    if (opts.method === 'PUT') {
      stored = JSON.parse(opts.body);
      return { ok: true, status: 200, json: async () => stored };
    }
    return { ok: true, status: 200, json: async () => stored };
  };

  const pushRes = await pushToRtdb(cfg, { app: 'Money_Tracker', data: { accounts: [] } }, mockFetch);
  assert.equal(pushRes.ok, true);
  const pullRes = await pullFromRtdb(cfg, mockFetch);
  assert.equal(pullRes.data.app, 'Money_Tracker');
});

test('Firebase Firestore adapter pushes and pulls JSON snapshot documents', async () => {
  const cfg = { projectId: 'demo-proj', apiKey: 'key1', syncKey: 'main' };
  assert.match(buildFirestoreUrl(cfg), /projects\/demo-proj\/databases\/\(default\)\/documents\/money_tracker\/main\?key=key1$/);

  let doc = null;
  const mockFetch = async (_url, opts = {}) => {
    if (opts.method === 'PATCH') {
      doc = JSON.parse(opts.body);
      return { ok: true, status: 200, json: async () => doc };
    }
    return { ok: true, status: 200, json: async () => doc };
  };

  await pushToFirestore(cfg, { app: 'Money_Tracker', exportedAt: '2026-12-25T00:00:00Z' }, mockFetch);
  const pulled = await pullFromFirestore(cfg, mockFetch);
  assert.equal(pulled.data.app, 'Money_Tracker');
});

test('Offline sync queue tracks pending changes and respects local-only privacy when disabled', async () => {
  resetSyncMeta();
  markPendingSync();
  assert.equal(getSyncState().pendingChanges, true);
  assert.equal(getSyncState().pendingCount, 1);

  cloudSyncAdapter.configure({ enabled: false, provider: CLOUD_PROVIDERS.FIREBASE_RTDB });
  const res = await cloudSyncAdapter.pushSnapshot({ app: 'Money_Tracker' });
  assert.equal(res.ok, false);
  assert.equal(res.reason, 'CLOUD_SYNC_DISABLED');

  markSynced('2026-12-25T08:00:00Z');
  assert.equal(getSyncState().pendingChanges, false);
});
