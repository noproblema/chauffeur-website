'use client';

import React, { useState } from 'react';
import { CharterRate, FixedRoute, Tour, ShuttleRoute } from '@/lib/services';

export type AdminServicesData = {
  fixedRoutes: FixedRoute[];
  tours: Tour[];
  shuttleRoutes: ShuttleRoute[];
  charterRate: CharterRate;
};

const emptyFixedRoute = (): FixedRoute => ({
  id: crypto.randomUUID(),
  pickup: { en: '', pt: '' },
  dropoff: { en: '', pt: '' },
  price: 0,
  currency: 'USD',
});

const emptyTour = (): Tour => ({
  id: crypto.randomUUID(),
  name: { en: '', pt: '' },
  duration: { en: '', pt: '' },
  price: 0,
  currency: 'USD',
});

const emptyShuttle = (): ShuttleRoute => ({
  id: crypto.randomUUID(),
  name: { en: '', pt: '' },
  schedule: { en: '', pt: '' },
  price: 0,
  currency: 'USD',
});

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

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/services', {
        headers: { Authorization: `Basic ${password}` },
      });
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
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Basic ${password}`,
        },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (result.success) {
        setStatus('Saved. A redeploy has been triggered.');
      } else {
        setStatus(result.message || 'Save failed.');
      }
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
          className="bg-brand-red text-white font-bold py-2 px-6 rounded-full hover:bg-red-800 transition-colors disabled:opacity-50"
        >
          {loading ? 'Loading...' : 'Login'}
        </button>
        {status && <p className="text-red-400 text-sm mt-4">{status}</p>}
      </form>
    );
  }

  return (
    <form onSubmit={save} className="space-y-10">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-serif font-bold text-brand-gold">
          Admin: Services
        </h1>
        <button
          type="submit"
          disabled={loading}
          className="bg-brand-red text-white font-bold py-2 px-6 rounded-full hover:bg-red-800 transition-colors disabled:opacity-50"
        >
          {loading ? 'Saving...' : 'Save & Rebuild'}
        </button>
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

      <section className="bg-slate-900 border border-slate-700 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-serif font-bold text-white">Fixed Routes</h2>
          <button
            type="button"
            onClick={() =>
              setData((prev) => ({
                ...prev,
                fixedRoutes: [...prev.fixedRoutes, emptyFixedRoute()],
              }))
            }
            className="text-brand-gold hover:text-white text-sm font-bold"
          >
            + Add Route
          </button>
        </div>
        {data.fixedRoutes.map((route, index) => (
          <div
            key={route.id}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 mb-4 pb-4 border-b border-slate-700 last:border-0"
          >
            <input
              placeholder="Pickup EN"
              value={route.pickup.en}
              onChange={(e) =>
                updateRoute(index, 'pickup', 'en', e.target.value)
              }
              className="bg-slate-800 border border-slate-600 text-white py-2 px-3 rounded"
            />
            <input
              placeholder="Pickup PT"
              value={route.pickup.pt}
              onChange={(e) =>
                updateRoute(index, 'pickup', 'pt', e.target.value)
              }
              className="bg-slate-800 border border-slate-600 text-white py-2 px-3 rounded"
            />
            <input
              placeholder="Dropoff EN"
              value={route.dropoff.en}
              onChange={(e) =>
                updateRoute(index, 'dropoff', 'en', e.target.value)
              }
              className="bg-slate-800 border border-slate-600 text-white py-2 px-3 rounded"
            />
            <input
              placeholder="Dropoff PT"
              value={route.dropoff.pt}
              onChange={(e) =>
                updateRoute(index, 'dropoff', 'pt', e.target.value)
              }
              className="bg-slate-800 border border-slate-600 text-white py-2 px-3 rounded"
            />
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Price"
                value={route.price}
                onChange={(e) =>
                  updateRoute(index, 'price', undefined, Number(e.target.value))
                }
                className="bg-slate-800 border border-slate-600 text-white py-2 px-3 rounded w-1/2"
              />
              <input
                placeholder="USD"
                value={route.currency}
                onChange={(e) =>
                  updateRoute(index, 'currency', undefined, e.target.value)
                }
                className="bg-slate-800 border border-slate-600 text-white py-2 px-3 rounded w-1/2"
              />
            </div>
            <button
              type="button"
              onClick={() => removeRoute(index)}
              className="md:col-span-2 lg:col-span-5 text-red-400 text-left text-sm"
            >
              Remove
            </button>
          </div>
        ))}
      </section>

      <section className="bg-slate-900 border border-slate-700 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-serif font-bold text-white">Tours</h2>
          <button
            type="button"
            onClick={() =>
              setData((prev) => ({
                ...prev,
                tours: [...prev.tours, emptyTour()],
              }))
            }
            className="text-brand-gold hover:text-white text-sm font-bold"
          >
            + Add Tour
          </button>
        </div>
        {data.tours.map((tour, index) => (
          <div
            key={tour.id}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 mb-4 pb-4 border-b border-slate-700 last:border-0"
          >
            <input
              placeholder="Name EN"
              value={tour.name.en}
              onChange={(e) =>
                updateTour(index, 'name', 'en', e.target.value)
              }
              className="bg-slate-800 border border-slate-600 text-white py-2 px-3 rounded"
            />
            <input
              placeholder="Name PT"
              value={tour.name.pt}
              onChange={(e) =>
                updateTour(index, 'name', 'pt', e.target.value)
              }
              className="bg-slate-800 border border-slate-600 text-white py-2 px-3 rounded"
            />
            <input
              placeholder="Duration EN"
              value={tour.duration.en}
              onChange={(e) =>
                updateTour(index, 'duration', 'en', e.target.value)
              }
              className="bg-slate-800 border border-slate-600 text-white py-2 px-3 rounded"
            />
            <input
              placeholder="Duration PT"
              value={tour.duration.pt}
              onChange={(e) =>
                updateTour(index, 'duration', 'pt', e.target.value)
              }
              className="bg-slate-800 border border-slate-600 text-white py-2 px-3 rounded"
            />
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Price"
                value={tour.price}
                onChange={(e) =>
                  updateTour(index, 'price', undefined, Number(e.target.value))
                }
                className="bg-slate-800 border border-slate-600 text-white py-2 px-3 rounded w-1/2"
              />
              <input
                placeholder="USD"
                value={tour.currency}
                onChange={(e) =>
                  updateTour(index, 'currency', undefined, e.target.value)
                }
                className="bg-slate-800 border border-slate-600 text-white py-2 px-3 rounded w-1/2"
              />
            </div>
            <button
              type="button"
              onClick={() => removeTour(index)}
              className="md:col-span-2 lg:col-span-5 text-red-400 text-left text-sm"
            >
              Remove
            </button>
          </div>
        ))}
      </section>

      <section className="bg-slate-900 border border-slate-700 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-serif font-bold text-white">Shuttle Routes</h2>
          <button
            type="button"
            onClick={() =>
              setData((prev) => ({
                ...prev,
                shuttleRoutes: [...prev.shuttleRoutes, emptyShuttle()],
              }))
            }
            className="text-brand-gold hover:text-white text-sm font-bold"
          >
            + Add Shuttle
          </button>
        </div>
        {data.shuttleRoutes.map((route, index) => (
          <div
            key={route.id}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 mb-4 pb-4 border-b border-slate-700 last:border-0"
          >
            <input
              placeholder="Name EN"
              value={route.name.en}
              onChange={(e) =>
                updateShuttle(index, 'name', 'en', e.target.value)
              }
              className="bg-slate-800 border border-slate-600 text-white py-2 px-3 rounded"
            />
            <input
              placeholder="Name PT"
              value={route.name.pt}
              onChange={(e) =>
                updateShuttle(index, 'name', 'pt', e.target.value)
              }
              className="bg-slate-800 border border-slate-600 text-white py-2 px-3 rounded"
            />
            <input
              placeholder="Schedule EN"
              value={route.schedule.en}
              onChange={(e) =>
                updateShuttle(index, 'schedule', 'en', e.target.value)
              }
              className="bg-slate-800 border border-slate-600 text-white py-2 px-3 rounded"
            />
            <input
              placeholder="Schedule PT"
              value={route.schedule.pt}
              onChange={(e) =>
                updateShuttle(index, 'schedule', 'pt', e.target.value)
              }
              className="bg-slate-800 border border-slate-600 text-white py-2 px-3 rounded"
            />
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Price"
                value={route.price}
                onChange={(e) =>
                  updateShuttle(index, 'price', undefined, Number(e.target.value))
                }
                className="bg-slate-800 border border-slate-600 text-white py-2 px-3 rounded w-1/2"
              />
              <input
                placeholder="USD"
                value={route.currency}
                onChange={(e) =>
                  updateShuttle(index, 'currency', undefined, e.target.value)
                }
                className="bg-slate-800 border border-slate-600 text-white py-2 px-3 rounded w-1/2"
              />
            </div>
            <button
              type="button"
              onClick={() => removeShuttle(index)}
              className="md:col-span-2 lg:col-span-5 text-red-400 text-left text-sm"
            >
              Remove
            </button>
          </div>
        ))}
      </section>

      <section className="bg-slate-900 border border-slate-700 rounded-lg p-6">
        <h2 className="text-xl font-serif font-bold text-white mb-4">Charter Rate</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input
            type="number"
            placeholder="Hourly rate"
            value={data.charterRate.hourly}
            onChange={(e) =>
              setData((prev) => ({
                ...prev,
                charterRate: {
                  ...prev.charterRate,
                  hourly: Number(e.target.value),
                },
              }))
            }
            className="bg-slate-800 border border-slate-600 text-white py-2 px-3 rounded"
          />
          <input
            placeholder="Currency"
            value={data.charterRate.currency}
            onChange={(e) =>
              setData((prev) => ({
                ...prev,
                charterRate: { ...prev.charterRate, currency: e.target.value },
              }))
            }
            className="bg-slate-800 border border-slate-600 text-white py-2 px-3 rounded"
          />
          <input
            type="number"
            placeholder="Minimum hours"
            value={data.charterRate.minimumHours}
            onChange={(e) =>
              setData((prev) => ({
                ...prev,
                charterRate: {
                  ...prev.charterRate,
                  minimumHours: Number(e.target.value),
                },
              }))
            }
            className="bg-slate-800 border border-slate-600 text-white py-2 px-3 rounded"
          />
        </div>
      </section>

      <button
        type="submit"
        disabled={loading}
        className="bg-brand-red text-white font-bold py-3 px-8 rounded-full hover:bg-red-800 transition-colors disabled:opacity-50"
      >
        {loading ? 'Saving...' : 'Save & Rebuild'}
      </button>
    </form>
  );

  function updateRoute(
    index: number,
    field: 'pickup' | 'dropoff' | 'price' | 'currency',
    subfield: 'en' | 'pt' | undefined,
    value: string | number
  ) {
    setData((prev) => {
      const updated = [...prev.fixedRoutes];
      if (field === 'price') {
        updated[index] = { ...updated[index], price: Number(value) };
      } else if (field === 'currency') {
        updated[index] = { ...updated[index], currency: String(value) };
      } else if (subfield) {
        updated[index] = {
          ...updated[index],
          [field]: { ...updated[index][field], [subfield]: value },
        };
      }
      return { ...prev, fixedRoutes: updated };
    });
  }

  function removeRoute(index: number) {
    setData((prev) => ({
      ...prev,
      fixedRoutes: prev.fixedRoutes.filter((_, i) => i !== index),
    }));
  }

  function updateTour(
    index: number,
    field: 'name' | 'duration' | 'price' | 'currency',
    subfield: 'en' | 'pt' | undefined,
    value: string | number
  ) {
    setData((prev) => {
      const updated = [...prev.tours];
      if (field === 'price') {
        updated[index] = { ...updated[index], price: Number(value) };
      } else if (field === 'currency') {
        updated[index] = { ...updated[index], currency: String(value) };
      } else if (subfield) {
        updated[index] = {
          ...updated[index],
          [field]: { ...updated[index][field], [subfield]: value },
        };
      }
      return { ...prev, tours: updated };
    });
  }

  function removeTour(index: number) {
    setData((prev) => ({
      ...prev,
      tours: prev.tours.filter((_, i) => i !== index),
    }));
  }

  function updateShuttle(
    index: number,
    field: 'name' | 'schedule' | 'price' | 'currency',
    subfield: 'en' | 'pt' | undefined,
    value: string | number
  ) {
    setData((prev) => {
      const updated = [...prev.shuttleRoutes];
      if (field === 'price') {
        updated[index] = { ...updated[index], price: Number(value) };
      } else if (field === 'currency') {
        updated[index] = { ...updated[index], currency: String(value) };
      } else if (subfield) {
        updated[index] = {
          ...updated[index],
          [field]: { ...updated[index][field], [subfield]: value },
        };
      }
      return { ...prev, shuttleRoutes: updated };
    });
  }

  function removeShuttle(index: number) {
    setData((prev) => ({
      ...prev,
      shuttleRoutes: prev.shuttleRoutes.filter((_, i) => i !== index),
    }));
  }
}
