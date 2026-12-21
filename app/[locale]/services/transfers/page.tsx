import ServiceDetailPage, { generateServiceMetadata } from '@/components/ServiceDetailPage';

export async function generateMetadata() {
  return generateServiceMetadata('transfers');
}

export default function Page() {
  return <ServiceDetailPage slug="transfers" />;
}
