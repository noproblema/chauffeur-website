import React from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { contact } from '@/lib/content';

const Footer: React.FC = () => {
  const t = useTranslations('footer');
  const currentYear = '2026';

  const quickLinks = [
    { name: t('links'), href: '#' }, // Section header, not a link
    { name: t('linkHome'), href: '/' },
    { name: t('linkFleet'), href: '/fleet' },
    { name: t('linkAbout'), href: '/about' },
  ];

  const serviceLinks = [
    { name: t('services'), href: '#' }, // Section header, not a link
    { name: t('linkAirportTransfers'), href: '/services/transfers' },
    { name: t('linkTouristTours'), href: '/services/tours' },
    { name: t('linkHourlyCharter'), href: '/services/hourly' },
  ];

  const legalLinks = [
    { name: t('linkBookRide'), href: '/book' },
    { name: t('linkCorporate'), href: '/corporate' },
    { name: t('linkFAQs'), href: '/faq' },
    { name: t('linkPrivacy'), href: '/privacy' },
    { name: t('linkTerms'), href: '/terms' },
  ];

  return (
    <footer className="bg-brand-navy text-white py-16 border-t-4 border-brand-red">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-1">
            <h4 className="font-serif text-2xl text-brand-gold mb-6">NO FOOD FOR LAZY MAN</h4>
            <p className="text-gray-300 text-sm leading-relaxed">
              {t('description')}
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h5 className="font-bold text-brand-gold mb-6 uppercase tracking-wider text-sm">{t('links')}</h5>
            <ul className="space-y-3">
              {quickLinks.slice(1).map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-300 hover:text-brand-green transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="col-span-1">
            <h5 className="font-bold text-brand-gold mb-6 uppercase tracking-wider text-sm">{t('services')}</h5>
            <ul className="space-y-3">
              {serviceLinks.slice(1).map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-300 hover:text-brand-green transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-span-1">
            <h4 className="font-bold text-brand-gold mb-6 uppercase tracking-wider text-sm">{t('contact')}</h4>
            <ul className="space-y-3 text-gray-300 text-sm">
              <li className="flex items-center">
                <span className="mr-3 text-brand-green">📞</span> {contact.phone}
              </li>
              <li className="flex items-center">
                <span className="mr-3 text-brand-green">✉️</span> {contact.email}
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-brand-green">📍</span>
                <span>{contact.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>&copy; {currentYear} No Food for Lazy Man. {t('rights')}</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            {legalLinks.map((link) => (
              <Link key={link.name} href={link.href} className="hover:text-brand-green transition-colors">
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
