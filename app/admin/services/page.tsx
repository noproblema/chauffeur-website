import AdminServicesClient from '@/components/AdminServicesClient';
import { getServices } from '@/lib/services.server';
import { businessName } from '@/lib/content';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: `Admin: Services | ${businessName}`,
};

export default async function AdminServicesPage() {
  const services = await getServices();

  return (
    <main className="min-h-screen bg-brand-navy py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <AdminServicesClient initialData={services} />
      </div>
    </main>
  );
}
