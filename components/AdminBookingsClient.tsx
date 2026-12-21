'use client';

import React, { useState } from 'react';

type Booking = {
  reference: string;
  serviceType: string;
  pickupLocation?: string;
  dropoffLocation?: string;
  dateTime?: string;
  passengers?: string;
  name?: string;
  email?: string;
  phone?: string;
  notes?: string;
  submittedAt: string;
};

type ViewMode = 'list' | 'calendar';

export default function AdminBookingsClient() {
  const [password, setPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [view, setView] = useState<ViewMode>('list');
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/bookings', {
        headers: { Authorization: `Basic ${password}` },
      });
      const result = await res.json();
      if (!res.ok || !result.success) {
        setError(result.message || 'Invalid password.');
        return;
      }
      setBookings(result.bookings || []);
      setAuthenticated(true);
    } finally {
      setLoading(false);
    }
  };

  const refresh = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/bookings', {
        headers: { Authorization: `Basic ${password}` },
      });
      const result = await res.json();
      if (result.success) {
        setBookings(result.bookings || []);
      }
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
          Admin: Bookings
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
        {error && <p className="text-red-400 text-sm mt-4">{error}</p>}
      </form>
    );
  }

  const filteredBookings = selectedDate
    ? bookings.filter((b) => getBookingDateKey(b) === selectedDate)
    : bookings;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl font-serif font-bold text-brand-gold">
          Admin: Bookings
        </h1>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setView('list')}
            className={`px-4 py-2 rounded-full text-sm font-bold transition-colors ${
              view === 'list'
                ? 'bg-brand-gold text-slate-900'
                : 'bg-slate-800 text-gray-300 hover:text-white'
            }`}
          >
            List
          </button>
          <button
            type="button"
            onClick={() => setView('calendar')}
            className={`px-4 py-2 rounded-full text-sm font-bold transition-colors ${
              view === 'calendar'
                ? 'bg-brand-gold text-slate-900'
                : 'bg-slate-800 text-gray-300 hover:text-white'
            }`}
          >
            Calendar
          </button>
          <button
            type="button"
            onClick={refresh}
            disabled={loading}
            className="px-4 py-2 rounded-full text-sm font-bold bg-slate-800 text-gray-300 hover:text-white transition-colors disabled:opacity-50"
          >
            Refresh
          </button>
        </div>
      </div>

      {selectedDate && (
        <div className="flex items-center gap-3 text-sm text-gray-300">
          <span>
            Showing bookings for <strong>{selectedDate}</strong>
          </span>
          <button
            type="button"
            onClick={() => setSelectedDate(null)}
            className="text-brand-gold hover:text-white font-bold"
          >
            Clear
          </button>
        </div>
      )}

      {view === 'calendar' && (
        <CalendarView
          month={currentMonth}
          setMonth={setCurrentMonth}
          bookings={bookings}
          selectedDate={selectedDate}
          onSelectDate={(date) => {
            setSelectedDate(date);
            setView('list');
          }}
        />
      )}

      <div className="grid grid-cols-1 gap-4">
        {filteredBookings.map((booking) => (
          <BookingCard key={booking.reference} booking={booking} />
        ))}
        {filteredBookings.length === 0 && (
          <p className="text-gray-400">No bookings found.</p>
        )}
      </div>
    </div>
  );
}

function BookingCard({ booking }: { booking: Booking }) {
  const date = booking.dateTime ? new Date(booking.dateTime) : null;
  const submitted = new Date(booking.submittedAt);

  return (
    <div className="bg-slate-900 border border-slate-700 rounded-lg p-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
        <div className="text-brand-gold font-bold text-lg">{booking.reference}</div>
        <div className="text-gray-400 text-sm">{booking.serviceType.toUpperCase()}</div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
        <div>
          <span className="text-gray-500 block text-xs uppercase">Name</span>
          <span className="text-white">{booking.name || '-'}</span>
        </div>
        <div>
          <span className="text-gray-500 block text-xs uppercase">Email</span>
          <span className="text-white">{booking.email || '-'}</span>
        </div>
        <div>
          <span className="text-gray-500 block text-xs uppercase">Phone</span>
          <span className="text-white">{booking.phone || '-'}</span>
        </div>
        <div>
          <span className="text-gray-500 block text-xs uppercase">Pickup</span>
          <span className="text-white">{booking.pickupLocation || '-'}</span>
        </div>
        <div>
          <span className="text-gray-500 block text-xs uppercase">Dropoff</span>
          <span className="text-white">{booking.dropoffLocation || '-'}</span>
        </div>
        <div>
          <span className="text-gray-500 block text-xs uppercase">Passengers</span>
          <span className="text-white">{booking.passengers || '-'}</span>
        </div>
        <div>
          <span className="text-gray-500 block text-xs uppercase">Date &amp; Time</span>
          <span className="text-white">
            {date ? date.toLocaleString() : '-'}
          </span>
        </div>
        <div>
          <span className="text-gray-500 block text-xs uppercase">Submitted</span>
          <span className="text-white">{submitted.toLocaleString()}</span>
        </div>
        <div className="md:col-span-2 lg:col-span-3">
          <span className="text-gray-500 block text-xs uppercase">Notes</span>
          <span className="text-white">{booking.notes || '-'}</span>
        </div>
      </div>
    </div>
  );
}

function CalendarView({
  month,
  setMonth,
  bookings,
  selectedDate,
  onSelectDate,
}: {
  month: Date;
  setMonth: (date: Date) => void;
  bookings: Booking[];
  selectedDate: string | null;
  onSelectDate: (date: string) => void;
}) {
  const datesWithBookings = new Set<string>();
  bookings.forEach((b) => {
    const key = getBookingDateKey(b);
    if (key) datesWithBookings.add(key);
  });

  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const firstDay = new Date(year, monthIndex, 1);
  const lastDay = new Date(year, monthIndex + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startDayOfWeek = firstDay.getDay();
  const weeks: (number | null)[][] = [];

  let currentWeek: (number | null)[] = Array(startDayOfWeek).fill(null);
  for (let day = 1; day <= daysInMonth; day++) {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }
  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push(null);
    }
    weeks.push(currentWeek);
  }

  const monthName = month.toLocaleString('default', { month: 'long', year: 'numeric' });

  return (
    <div className="bg-slate-900 border border-slate-700 rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <button
          type="button"
          onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}
          className="text-brand-gold hover:text-white font-bold px-3 py-1 rounded bg-slate-800"
        >
          &lt;
        </button>
        <h2 className="text-xl font-serif font-bold text-white capitalize">{monthName}</h2>
        <button
          type="button"
          onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}
          className="text-brand-gold hover:text-white font-bold px-3 py-1 rounded bg-slate-800"
        >
          &gt;
        </button>
      </div>

      <div className="grid grid-cols-7 gap-2 mb-2 text-center">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
          <div key={d} className="text-xs font-bold text-brand-gold uppercase">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {weeks.flat().map((day, idx) => {
          if (day === null) {
            return <div key={idx} className="h-10" />;
          }
          const key = `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
          const hasBooking = datesWithBookings.has(key);
          const isSelected = selectedDate === key;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => onSelectDate(key)}
              className={`h-10 rounded flex flex-col items-center justify-center text-sm transition-colors ${
                isSelected
                  ? 'bg-brand-gold text-slate-900 font-bold'
                  : 'bg-slate-800 text-white hover:bg-slate-700'
              }`}
            >
              {day}
              {hasBooking && (
                <span
                  className={`block w-1.5 h-1.5 rounded-full mt-0.5 ${
                    isSelected ? 'bg-slate-900' : 'bg-brand-red'
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function getBookingDateKey(booking: Booking): string | null {
  const dateString = booking.dateTime || booking.submittedAt;
  if (!dateString) return null;
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return null;
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
