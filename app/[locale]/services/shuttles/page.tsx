import ServiceDetailPage, { generateServiceMetadata } from '@/components/ServiceDetailPage';

export async function generateMetadata() {
  return generateServiceMetadata('shuttles');
}

export default function Page() {
  return <ServiceDetailPage slug="shuttles" />;
}
