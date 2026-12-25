import React from 'react';
import { TextInput } from '../../../shared/components/TextInput.jsx';
import { SelectDropdown } from '../../../shared/components/SelectDropdown.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { CLOUD_PROVIDERS } from '../../../core/database/cloudSyncAdapter.js';
import { parseFirebaseConfigSnippet } from '../../../core/database/firebaseConfigParser.js';

export function FirebaseConfigForm({ form, setForm, disabled }) {
  const { t } = useTranslation();
  const updateField = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  function handleSnippetPaste(raw) {
    const parsed = parseFirebaseConfigSnippet(raw);
    setForm((prev) => ({
      ...prev,
      databaseURL: parsed.databaseURL || prev.databaseURL,
      projectId: parsed.projectId || prev.projectId,
      apiKey: parsed.apiKey || prev.apiKey,
      syncKey: parsed.syncKey || prev.syncKey,
      authToken: parsed.authToken || prev.authToken,
      endpointUrl: parsed.endpointUrl || prev.endpointUrl,
      provider: parsed.provider || prev.provider
    }));
  }

  return (
    <div className="flex-col" style={{ gap: 10 }}>
      <p className="text-muted text-sm">{t('settings.byodbHint')}</p>
      <label className="field-group">
        <span className="field-label">{t('settings.pasteConfig')}</span>
        <textarea
          className="field-input"
          rows={2}
          disabled={disabled}
          placeholder='Paste Firebase firebaseConfig OR MT_SYNC_... code'
          onChange={(e) => handleSnippetPaste(e.target.value)}
        />
      </label>
      <SelectDropdown
        label={t('settings.provider')}
        value={form.provider}
        disabled={disabled}
        onChange={(v) => updateField('provider', v)}
        options={[
          { value: CLOUD_PROVIDERS.FIREBASE_RTDB, label: 'Firebase Realtime Database (RTDB)' },
          { value: CLOUD_PROVIDERS.FIREBASE_FIRESTORE, label: 'Firebase Cloud Firestore' },
          { value: CLOUD_PROVIDERS.CUSTOM, label: 'Custom JSON Endpoint' }
        ]}
      />
      {form.provider === CLOUD_PROVIDERS.FIREBASE_RTDB ? (
        <TextInput
          label={t('settings.databaseUrl')}
          value={form.databaseURL}
          onChange={(v) => updateField('databaseURL', v)}
          placeholder="https://your-project-default-rtdb.firebaseio.com"
          disabled={disabled}
        />
      ) : null}
      {form.provider === CLOUD_PROVIDERS.FIREBASE_FIRESTORE ? (
        <div className="grid-2">
          <TextInput label={t('settings.projectId')} value={form.projectId} onChange={(v) => updateField('projectId', v)} disabled={disabled} />
          <TextInput label={t('settings.apiKey')} value={form.apiKey} onChange={(v) => updateField('apiKey', v)} disabled={disabled} />
        </div>
      ) : null}
      {form.provider === CLOUD_PROVIDERS.CUSTOM ? (
        <TextInput label="Endpoint URL" value={form.endpointUrl} onChange={(v) => updateField('endpointUrl', v)} disabled={disabled} />
      ) : null}
      <div className="grid-2">
        <TextInput label={t('settings.syncKey')} value={form.syncKey} onChange={(v) => updateField('syncKey', v)} placeholder="my_private_vault" disabled={disabled} />
        <TextInput label={t('settings.authToken')} type="password" value={form.authToken} onChange={(v) => updateField('authToken', v)} disabled={disabled} />
      </div>
    </div>
  );
}
