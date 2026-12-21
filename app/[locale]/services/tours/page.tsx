import ServiceDetailPage, { generateServiceMetadata } from '@/components/ServiceDetailPage';

export async function generateMetadata() {
  return generateServiceMetadata('tours');
}

export default function Page() {
  return <ServiceDetailPage slug="tours" />;
}
