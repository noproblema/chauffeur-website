import AdminServicesClient from '@/components/AdminServicesClient';
import { getServices } from '@/lib/services.server';

export async function generateMetadata() {
  return {
    title: 'Admin: Services | No Food for Lazy Man',
  };
}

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
