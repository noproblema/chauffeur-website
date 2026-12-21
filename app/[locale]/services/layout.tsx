import type { Metadata } from 'next';
import { businessName } from '@/lib/content';

export const metadata: Metadata = {
  title: `Services | ${businessName}`,
  description: 'Reliable chauffeur services in Mozambique.',
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
