'use client';

import React, { useState } from 'react';
import type {
  CharterRate,
  FixedRoute,
  Locale,
  ShuttleRoute,
  Tour,
} from '@/lib/services';

export type AdminServicesData = {
  fixedRoutes: FixedRoute[];
  tours: Tour[];
  shuttleRoutes: ShuttleRoute[];
  charterRate: CharterRate;
};

/* ------------------------------------------------------------------ */
/* Shared UI primitives                                                */
/* ------------------------------------------------------------------ */

const inputClass =
  'w-full bg-slate-800 border border-slate-600 text-white py-2 px-3 rounded';
const headerCellClass =
  'text-xs font-bold text-brand-gold uppercase tracking-wide';
const rowClass =
  'grid grid-cols-1 md:grid-cols-5 gap-3 mb-4 pb-4 border-b border-slate-700 last:border-0';
const submitButtonClass =
  'bg-brand-red text-white font-bold py-2 px-6 rounded-full hover:bg-red-800 transition-colors disabled:opacity-50';

type LabeledFieldProps = {
  label: string;
  mobileLabel?: string;
  children: React.ReactNode;
};

function LabeledField({ label, mobileLabel, children }: LabeledFieldProps) {
  return (
    <div>
      {mobileLabel !== undefined ? (
        <div className="md:hidden text-xs font-bold text-brand-gold uppercase mb-1">
          {mobileLabel}
        </div>
      ) : (
        <div className={headerCellClass + ' mb-1'}>{label}</div>
      )}
      {children}
    </div>
  );
}

function LanguageTabs({
  lang,
  onChange,
}: {
  lang: Locale;
  onChange: (lang: Locale) => void;
}) {
  const tabs: Array<{ value: Locale; label: string }> = [
    { value: 'en', label: 'English' },
    { value: 'pt', label: 'Português' },
  ];

  return (
    <div className="inline-flex rounded-full bg-slate-800 p-1 border border-slate-600">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          type="button"
          onClick={() => onChange(tab.value)}
          className={`px-4 py-1 rounded-full text-sm font-bold transition-colors ${
            lang === tab.value
              ? 'bg-brand-gold text-slate-900'
              : 'text-gray-300 hover:text-white'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Generic editable list (fixed routes / tours / shuttles share it)    */
/* ------------------------------------------------------------------ */

/** A localized text field plus the shared price/currency fields. */
type LocalizedListEntry = {
  id: string;
  price: number;
  currency: string;
} & Record<string, unknown>;

type LocalizedFieldSpec = {
  /** Key of the `Record<Locale, string>` property being edited. */
  key: string;
  label: string;
};

function LocalizedListEditor<T extends LocalizedListEntry>({
  title,
  addLabel,
  items,
  localizedFields,
  lang,
  createEmpty,
  onChange,
}: {
  title: string;
  addLabel: string;
  items: T[];
  localizedFields: LocalizedFieldSpec[];
  lang: Locale;
  createEmpty: () => T;
  onChange: (items: T[]) => void;
}) {
  const updateItem = (index: number, patch: Partial<LocalizedListEntry>) => {
    onChange(items.map((item, i) => (i === index ? { ...item, ...patch } : item)));
  };

  const removeItem = (index: number) => {
    onChange(items.filter((_, i) => i !== index));
  };

  const updateLocalized = (
    index: number,
    fieldKey: string,
    value: string
  ) => {
    const current = items[index][fieldKey] as Record<Locale, string>;
    updateItem(index, {
      [fieldKey]: { ...current, [lang]: value },
    } as Partial<LocalizedListEntry>);
  };

  const headerLabels = [
    ...localizedFields.map((f) => `${f.label} (${lang.toUpperCase()})`),
    'Price',
    'Currency',
  ];

  return (
    <section className="bg-slate-900 border border-slate-700 rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-serif font-bold text-white">{title}</h2>
        <button
          type="button"
          onClick={() => onChange([...items, createEmpty()])}
          className="text-brand-gold hover:text-white text-sm font-bold"
        >
          {addLabel}
        </button>
      </div>

      <div className="hidden md:grid md:grid-cols-5 gap-3 mb-2 px-1">
        {headerLabels.map((label) => (
          <span key={label} className={headerCellClass}>
            {label}
          </span>
        ))}
        <span className="sr-only">Actions</span>
      </div>

      {items.map((item, index) => (
        <div key={item.id} className={rowClass}>
          {localizedFields.map((field) => (
            <LabeledField
              key={field.key}
              label={field.label}
              mobileLabel={`${field.label} (${lang.toUpperCase()})`}
            >
              <input
                value={(item[field.key] as Record<Locale, string>)[lang]}
                onChange={(e) => updateLocalized(index, field.key, e.target.value)}
                className={inputClass}
              />
            </LabeledField>
          ))}

          <LabeledField label="Price" mobileLabel="Price">
            <input
              type="number"
              value={item.price}
              onChange={(e) => updateItem(index, { price: Number(e.target.value) })}
              className={inputClass}
            />
          </LabeledField>

          <LabeledField label="Currency" mobileLabel="Currency">
            <input
              value={item.currency}
              onChange={(e) =>
                updateItem(index, { currency: e.target.value })
              }
              className={inputClass}
            />
          </LabeledField>

          <div className="flex items-end">
            <button
              type="button"
              onClick={() => removeItem(index)}
              className="text-red-400 text-sm"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Charter rate editor                                                 */
/* ------------------------------------------------------------------ */

function CharterRateEditor({
  value,
  onChange,
}: {
  value: CharterRate;
  onChange: (rate: CharterRate) => void;
}) {
  const fields: Array<{
    label: string;
    input: React.ReactNode;
  }> = [
    {
      label: 'Hourly Rate',
      input: (
        <input
          type="number"
          value={value.hourly}
          onChange={(e) => onChange({ ...value, hourly: Number(e.target.value) })}
          className={inputClass}
        />
      ),
    },
    {
      label: 'Currency',
      input: (
        <input
          value={value.currency}
          onChange={(e) => onChange({ ...value, currency: e.target.value })}
          className={inputClass}
        />
      ),
    },
    {
      label: 'Minimum Hours',
      input: (
        <input
          type="number"
          value={value.minimumHours}
          onChange={(e) =>
            onChange({ ...value, minimumHours: Number(e.target.value) })
          }
          className={inputClass}
        />
      ),
    },
  ];

  return (
    <section className="bg-slate-900 border border-slate-700 rounded-lg p-6">
      <h2 className="text-xl font-serif font-bold text-white mb-4">
        Charter Rate
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {fields.map((field) => (
          <LabeledField key={field.label} label={field.label}>
            {field.input}
          </LabeledField>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Empty-item factories                                                */
/* ------------------------------------------------------------------ */

const newId = () => crypto.randomUUID();
const blankLocalized = (): Record<Locale, string> => ({ en: '', pt: '' });

const emptyFixedRoute = (): FixedRoute => ({
  id: newId(),
  pickup: blankLocalized(),
  dropoff: blankLocalized(),
  price: 0,
  currency: 'USD',
});

const emptyTour = (): Tour => ({
  id: newId(),
  name: blankLocalized(),
  duration: blankLocalized(),
  price: 0,
  currency: 'USD',
});

const emptyShuttle = (): ShuttleRoute => ({
  id: newId(),
  name: blankLocalized(),
  schedule: blankLocalized(),
  price: 0,
  currency: 'USD',
});

/* ------------------------------------------------------------------ */
/* Main admin component                                                */
/* ------------------------------------------------------------------ */

export default function AdminServicesClient({
  initialData,
}: {
  initialData: AdminServicesData;
}) {
  const [password, setPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [data, setData] = useState<AdminServicesData>(initialData);
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [lang, setLang] = useState<Locale>('en');

  const authHeaders = { Authorization: `Basic ${password}` };

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/services', { headers: authHeaders });
      if (!res.ok) {
        setStatus('Invalid password.');
        return;
      }
      const fetched = await res.json();
      setData({
        fixedRoutes: fetched.fixedRoutes || initialData.fixedRoutes,
        tours: fetched.tours || initialData.tours,
        shuttleRoutes: fetched.shuttleRoutes || initialData.shuttleRoutes,
        charterRate: fetched.charterRate || initialData.charterRate,
      });
      setAuthenticated(true);
      setStatus(null);
    } finally {
      setLoading(false);
    }
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch('/api/services', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...authHeaders },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      setStatus(result.success ? 'Saved. A redeploy has been triggered.' : result.message || 'Save failed.');
    } catch {
      setStatus('Save failed.');
    } finally {
      setLoading(false);
    }
  };

  if (!authenticated) {
    return (
      <form
        onSubmit={login}
        className="max-w-md mx-auto bg-slate-900 border border-slate-700 rounded-lg p-6"
      >
        <h1 className="text-2xl font-serif font-bold text-brand-gold mb-4">
          Admin: Services
        </h1>
        <label className="block text-sm font-bold text-brand-gold uppercase tracking-wide mb-1">
          Password
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full bg-slate-800 border border-slate-600 text-white py-2 px-3 rounded mb-4"
        />
        <button
          type="submit"
          disabled={loading}
          className={submitButtonClass}
        >
          {loading ? 'Loading...' : 'Login'}
        </button>
        {status && <p className="text-red-400 text-sm mt-4">{status}</p>}
      </form>
    );
  }

  return (
    <form onSubmit={save} className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl font-serif font-bold text-brand-gold">
          Admin: Services
        </h1>
        <div className="flex items-center gap-4">
          <LanguageTabs lang={lang} onChange={setLang} />
          <button
            type="submit"
            disabled={loading}
            className={submitButtonClass}
          >
            {loading ? 'Saving...' : 'Save & Rebuild'}
          </button>
        </div>
      </div>

      {status && (
        <div
          className={`text-sm ${
            status.startsWith('Saved') ? 'text-green-400' : 'text-red-400'
          }`}
        >
          {status}
        </div>
      )}

      <LocalizedListEditor<FixedRoute>
        title="Fixed Routes"
        addLabel="+ Add Route"
        items={data.fixedRoutes}
        localizedFields={[
          { key: 'pickup', label: 'Pickup' },
          { key: 'dropoff', label: 'Dropoff' },
        ]}
        lang={lang}
        createEmpty={emptyFixedRoute}
        onChange={(fixedRoutes) => setData((prev) => ({ ...prev, fixedRoutes }))}
      />

      <LocalizedListEditor<Tour>
        title="Tours"
        addLabel="+ Add Tour"
        items={data.tours}
        localizedFields={[
          { key: 'name', label: 'Name' },
          { key: 'duration', label: 'Duration' },
        ]}
        lang={lang}
        createEmpty={emptyTour}
        onChange={(tours) => setData((prev) => ({ ...prev, tours }))}
      />

      <LocalizedListEditor<ShuttleRoute>
        title="Shuttle Routes"
        addLabel="+ Add Shuttle"
        items={data.shuttleRoutes}
        localizedFields={[
          { key: 'name', label: 'Name' },
          { key: 'schedule', label: 'Schedule' },
        ]}
        lang={lang}
        createEmpty={emptyShuttle}
        onChange={(shuttleRoutes) =>
          setData((prev) => ({ ...prev, shuttleRoutes }))
        }
      />

      <CharterRateEditor
        value={data.charterRate}
        onChange={(charterRate) => setData((prev) => ({ ...prev, charterRate }))}
      />

      <button
        type="submit"
        disabled={loading}
        className="bg-brand-red text-white font-bold py-3 px-8 rounded-full hover:bg-red-800 transition-colors disabled:opacity-50"
      >
        {loading ? 'Saving...' : 'Save & Rebuild'}
      </button>
    </form>
  );
}
