import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import Section from '@/components/Section';

export const metadata: Metadata = {
  title: 'Privacy Policy | No Food for Lazy Man',
  description: 'Read our privacy policy to understand how we handle your data.',
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy Policy" description="How we handle your personal information." />
      <Section>
        <div className="max-w-3xl mx-auto space-y-6 text-brand-navy/80">
          <p>
            No Food for Lazy Man respects your privacy. This policy explains what information we
            collect, how we use it, and how we keep it safe.
          </p>
          <h3 className="font-serif text-xl font-bold text-brand-navy">Information We Collect</h3>
          <p>
            When you make a booking or contact us, we may collect your name, phone number, email
            address, pickup and drop-off locations, travel dates, and any special requests.
          </p>
          <h3 className="font-serif text-xl font-bold text-brand-navy">How We Use Your Information</h3>
          <p>
            We use your information solely to provide and improve our transport services. We do not
            sell or share your data with third parties for marketing purposes.
          </p>
          <h3 className="font-serif text-xl font-bold text-brand-navy">Data Security</h3>
          <p>
            We take reasonable measures to protect your personal data from unauthorized access or
            disclosure.
          </p>
          <p>
            If you have any questions about this privacy policy, please contact us at
            info@nofodlzy.co.mz.
          </p>
        </div>
      </Section>
    </>
  );
}
