import AdminBookingsClient from '@/components/AdminBookingsClient';

export const metadata = {
  title: 'Admin: Bookings | No Food for Lazy Man',
};

export default function AdminBookingsPage() {
  return (
    <main className="min-h-screen bg-brand-navy py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <AdminBookingsClient />
      </div>
    </main>
  );
}
