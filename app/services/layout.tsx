import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Services | No Food for Lazy Man',
  description: 'Reliable chauffeur services in Mozambique.',
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
