import { Metadata } from 'next';
import IPWHOISLookupClient from './IPWHOISLookupClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'
 
export const metadata: Metadata = {
  title: 'IP WHOIS Lookup | Domain Ownership Checker',
  description: 'Look up WHOIS information for any domain or IP address. Find domain owner, registrar, creation date, and more. Free online WHOIS lookup tool.',
  keywords: 'WHOIS lookup, domain ownership, IP lookup, whois checker, domain information',
  openGraph: {
    title: 'IP WHOIS Lookup Tool',
    description: 'Check domain ownership and registrar information',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/ip-whois-lookup',
  },
};

const faqs = [
  {
    question: 'What is WHOIS?',
    answer: 'WHOIS is a database that stores information about domain registrations including owner details, registrar, creation date, expiration date, and nameservers. This public registry helps identify who owns a domain name.',
  },
  {
    question: 'Can I look up IP address WHOIS?',
    answer: 'Yes, you can look up WHOIS information for both domains and IP addresses. IP WHOIS shows the organization that owns or operates that IP address.',
  },
  {
    question: 'What information can I find?',
    answer: 'WHOIS lookup returns: Domain owner name, Registrar name, Domain creation date, Domain expiration date, Last updated date, Nameservers, Status codes, and Contact information (if public).',
  },
  {
    question: 'Is the information always publicly available?',
    answer: 'Most WHOIS information is public, but domain owners can use WHOIS privacy protection to hide their personal details. In such cases, you\'ll see the registrar or privacy service provider information instead.',
  },
  {
    question: 'Can I modify my WHOIS information?',
    answer: 'Yes, you can update your WHOIS information through your domain registrar. You can also enable WHOIS privacy protection to hide your personal details from public view.',
  },
];

export default function IPWHOISLookupPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'IP WHOIS Lookup',
    description: 'Look up domain ownership and IP address information',
    url: 'https://www.quicktoolify.com/tools/ip-whois-lookup',
    applicationCategory: 'Utility',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };

  return (
    <ToolLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ToolHeader
        title="IP WHOIS Lookup"
        subtitle="Domain & IP WHOIS information"
        description="Look up domain ownership, registrar information, and nameservers. Check WHOIS records for any domain or IP address instantly."
      />
        <SimpleAdSlots position="top" />
      <IPWHOISLookupClient />
      <section className="tool-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Domain and IP address lookups</li>
          <li>✓ Domain registrar information</li>
          <li>✓ Creation and expiration dates</li>
          <li>✓ Nameserver details</li>
          <li>✓ Owner and admin contact info</li>
          <li>✓ Domain status and history</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
    </ToolLayout>
  );
}
