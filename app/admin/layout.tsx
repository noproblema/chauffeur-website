import '../[locale]/globals.css';
import { Inter, Abril_Fatface } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const abril = Abril_Fatface({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-abril',
  display: 'swap',
});

export const metadata = {
  title: 'Admin | No Food for Lazy Man',
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${abril.variable}`}>
      <body className="bg-brand-light text-brand-dark antialiased">{children}</body>
    </html>
  );
}
