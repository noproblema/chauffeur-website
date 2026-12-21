import ServiceDetailPage, { generateServiceMetadata } from '@/components/ServiceDetailPage';

export async function generateMetadata() {
  return generateServiceMetadata('hourly');
}

export default function Page() {
  return <ServiceDetailPage slug="hourly" />;
}
