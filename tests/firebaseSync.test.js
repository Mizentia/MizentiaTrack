import test from 'node:test';
import assert from 'node:assert/strict';
import {
  decodeDeviceSyncCode,
  encodeDeviceSyncCode,
  parseFirebaseConfigSnippet
} from '../src/core/database/firebaseConfigParser.js';
import { buildRtdbUrl, pushToRtdb, pullFromRtdb } from '../src/core/database/firebaseRtdbAdapter.js';
import { buildFirestoreUrl, pushToFirestore, pullFromFirestore } from '../src/core/database/firebaseFirestoreAdapter.js';
import { applyRemoteRealtimePayload } from '../src/core/database/firebaseRealtimeStream.js';
import { cloudSyncAdapter, DEFAULT_CLOUD_CFG } from '../src/core/database/cloudSyncAdapter.js';
import { getSyncState, markPendingSync, markSynced, resetSyncMeta } from '../src/core/database/offlineSyncQueue.js';

test('BYODB privacy: default cloud config is disabled with zero hardcoded URLs', () => {
  assert.equal(DEFAULT_CLOUD_CFG.enabled, false);
  assert.equal(DEFAULT_CLOUD_CFG.databaseURL, '');
  assert.equal(DEFAULT_CLOUD_CFG.projectId, '');
  assert.equal(DEFAULT_CLOUD_CFG.apiKey, '');
});

test('parseFirebaseConfigSnippet & MT_SYNC Device Sync Code round-trip cleanly', () => {
  const raw = `const firebaseConfig = {
    apiKey: "AIzaSyDemo123",
    databaseURL: "https://demo-default-rtdb.firebaseio.com",
    projectId: "demo-proj"
  };`;
  const parsed = parseFirebaseConfigSnippet(raw);
  assert.equal(parsed.databaseURL, 'https://demo-default-rtdb.firebaseio.com');
  assert.equal(parsed.provider, 'FIREBASE_RTDB');

  const code = encodeDeviceSyncCode({ ...parsed, syncKey: 'secret_vault_99' });
  assert.ok(code.startsWith('MT_SYNC_'));
  const decoded = decodeDeviceSyncCode(code);
  assert.equal(decoded.databaseURL, parsed.databaseURL);
  assert.equal(decoded.syncKey, 'secret_vault_99');
  assert.equal(parseFirebaseConfigSnippet(code).syncKey, 'secret_vault_99');
});

test('Firebase RTDB & Firestore adapters push and pull snapshots', async () => {
  const cfg = { databaseURL: 'https://demo.firebaseio.com/', syncKey: 'user_1', authToken: 'tok' };
  assert.equal(buildRtdbUrl(cfg), 'https://demo.firebaseio.com/money_tracker/user_1.json?auth=tok');
  let stored = null;
  const mockFetch = async (_url, opts = {}) => {
    if (opts.method === 'PUT' || opts.method === 'PATCH') stored = JSON.parse(opts.body);
    return { ok: true, status: 200, json: async () => stored };
  };
  await pushToRtdb(cfg, { app: 'Money_Tracker', data: { accounts: [] } }, mockFetch);
  assert.equal((await pullFromRtdb(cfg, mockFetch)).data.app, 'Money_Tracker');

  const fsCfg = { projectId: 'demo-proj', apiKey: 'key1', syncKey: 'main' };
  assert.match(buildFirestoreUrl(fsCfg), /documents\/money_tracker\/main\?key=key1$/);
  await pushToFirestore(fsCfg, { app: 'Money_Tracker', exportedAt: '2026-12-25T00:00:00Z' }, mockFetch);
  assert.equal((await pullFromFirestore(fsCfg, mockFetch)).data.app, 'Money_Tracker');
});

test('Real-time SSE stream ignores own clientId echo and applies remote updates', () => {
  let applied = null;
  assert.equal(
    applyRemoteRealtimePayload(
      { path: '/', data: { clientId: 'cli_1', data: { accounts: [] } } },
      { localClientId: 'cli_1', onRemoteData: (d) => { applied = d; } }
    ),
    false
  );
  assert.equal(
    applyRemoteRealtimePayload(
      { path: '/', data: { clientId: 'cli_2', data: { accounts: [{ id: 'a1' }] } } },
      { localClientId: 'cli_1', onRemoteData: (d) => { applied = d; } }
    ),
    true
  );
  assert.equal(applied.data.accounts[0].id, 'a1');
});

test('Offline sync queue tracks pending changes and blocks cloud calls when disabled', async () => {
  resetSyncMeta();
  markPendingSync();
  assert.equal(getSyncState().pendingChanges, true);

  cloudSyncAdapter.resetConfig();
  const res = await cloudSyncAdapter.pushSnapshot({ app: 'Money_Tracker' });
  assert.equal(res.ok, false);
  assert.equal(res.reason, 'CLOUD_SYNC_DISABLED');

  markSynced('2026-12-25T08:00:00Z');
  assert.equal(getSyncState().pendingChanges, false);
});
