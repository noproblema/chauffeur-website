import React from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { businessName, contact } from '@/lib/content';
import { Mail, MapPin, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  const t = useTranslations('footer');
  const currentYear = new Date().getFullYear();

  const linkList = (links: Array<[ReturnType<typeof t>, string]>) =>
    links.map(([name, href]) => (
      <li key={name}>
        <Link
          href={href}
          className="text-gray-300 hover:text-brand-green transition-colors"
        >
          {name}
        </Link>
      </li>
    ));

  return (
    <footer className="bg-brand-navy text-white py-16 border-t-4 border-brand-red">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div>
            <h4 className="font-serif text-2xl text-brand-gold mb-6">
              {businessName.toUpperCase()}
            </h4>
            <p className="text-gray-300 text-sm leading-relaxed">
              {t('description')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="font-bold text-brand-gold mb-6 uppercase tracking-wider text-sm">
              {t('links')}
            </h5>
            <ul className="space-y-3">
              {linkList([
                [t('linkHome'), '/'],
                [t('linkFleet'), '/fleet'],
                [t('linkAbout'), '/about'],
              ])}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h5 className="font-bold text-brand-gold mb-6 uppercase tracking-wider text-sm">
              {t('services')}
            </h5>
            <ul className="space-y-3">
              {linkList([
                [t('linkAirportTransfers'), '/services/transfers'],
                [t('linkTouristTours'), '/services/tours'],
                [t('linkHourlyCharter'), '/services/hourly'],
              ])}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-brand-gold mb-6 uppercase tracking-wider text-sm">
              {t('contact')}
            </h4>
            <ul className="space-y-3 text-gray-300 text-sm">
              <li className="flex items-center">
                <Phone size={16} className="mr-3 text-brand-green shrink-0" />
                {contact.phone}
              </li>
              <li className="flex items-center">
                <Mail size={16} className="mr-3 text-brand-green shrink-0" />
                {contact.email}
              </li>
              <li className="flex items-start">
                <MapPin size={16} className="mr-3 mt-0.5 text-brand-green shrink-0" />
                <span>{contact.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>
            &copy; {currentYear} {businessName}. {t('rights')}
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            {(
              [
                [t('linkBookRide'), '/book'],
                [t('linkCorporate'), '/corporate'],
                [t('linkFAQs'), '/faq'],
                [t('linkPrivacy'), '/privacy'],
                [t('linkTerms'), '/terms'],
              ] as Array<[string, string]>
            ).map(([name, href]) => (
              <Link
                key={name}
                href={href}
                className="hover:text-brand-green transition-colors"
              >
                {name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
