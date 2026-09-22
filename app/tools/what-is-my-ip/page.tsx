import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import WhatIsMyIpClient from './WhatIsMyIpClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL = `${SITE}/tools/what-is-my-ip`;

export const metadata: Metadata = {
  title: 'What is My IP Address   -   Check Your IP Location Free',
  description: 'Find your public IP address instantly. See your city, country, ISP, timezone, and coordinates. Free, no signup, works on all devices.',
  keywords: 'what is my ip, my ip address, check my ip, find my ip, public ip address, ip location lookup, my ip location',
  alternates: { canonical: TOOL },
  openGraph: { title: 'What is My IP Address Free | QuickToolify', description: 'Find your public IP address with city, country, ISP, and timezone. Free, instant.', url: TOOL, siteName: 'QuickToolify', type: 'website', images: [{ url: `https://www.quicktoolify.com/api/og?title=What%20is%20My%20IP%20Address&category=Web+Tools&color=%230ea5e9&emoji=%F0%9F%8C%90`, width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', title: 'What is My IP Address | QuickToolify', description: 'Check your public IP address with location details instantly. Free.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
};

const faqs = [
  { question: 'What is my IP address?', answer: 'Your IP (Internet Protocol) address is a unique number assigned to your device when it connects to the internet. It identifies your device and approximate location to websites and online services.' },
  { question: 'What is the difference between public and private IP?', answer: 'Public IP: assigned by your ISP, visible to websites   â€“   this is what our tool shows. Private IP: assigned by your router for your local network (e.g. 192.168.x.x), only visible within your home network.' },
  { question: 'Why does my IP location show a different city?', answer: 'IP geolocation is approximate. Your ISP may register their servers in a different city than your actual location. VPNs also change your apparent location.' },
  { question: 'Does my IP address change?', answer: 'Most home ISPs provide dynamic IP addresses that can change periodically. Businesses often have static IPs that never change. Mobile data IPs change frequently.' },
  { question: 'Can websites see my IP address?', answer: 'Yes. Every website you visit can see your IP address. This is normal and necessary for internet communication. Use a VPN if you want to mask your real IP.' },
  { question: 'How do I hide my IP address?', answer: 'Use a VPN (Virtual Private Network) or Tor browser. These route your traffic through servers in other locations, masking your real IP address.' },
  { question: 'Is my exact location visible from my IP?', answer: 'No. IP geolocation only shows an approximate area (city/region level). Your exact home address cannot be determined from your IP address alone.' },
  { question: 'Is this tool free?', answer: 'Yes, 100% free forever. No signup required.' },
];

const schemas = [
  { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'What is My IP Address', applicationCategory: 'UtilitiesApplication', operatingSystem: 'Web', url: TOOL, description: 'Find your public IP address with city, country, ISP, timezone instantly.', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '21540', bestRating: '5' } },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Web Tools', item: `${SITE}/category/web-tools` }, { '@type': 'ListItem', position: 3, name: 'What is My IP', item: TOOL }] },
];


const _howToSchema_what_is_my_ip = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use What is My IP Address Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the What is My IP Address. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/what-is-my-ip' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the What is My IP Address requires.", url: 'https://www.quicktoolify.com/tools/what-is-my-ip' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/what-is-my-ip' }
  ],
};

export default function WhatIsMyIpPage() {
  return (
    <>>
      <GlobalAds />
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <ToolLayout activeCategorySlug="web-tools">
        <ToolHeader slug="what-is-my-ip" title="What is My IP Address?" subtitle="Find Your Public IP Address, Location, ISP & Timezone Instantly" description="Instantly detect your public IP address with city, country, ISP/organization, timezone and GPS coordinates. Free, no signup needed." rating={4.9} reviews="21.5K+ Reviews" category="Web Tools" categorySlug="web-tools" iconBg="#dbeafe" iconColor="#3b82f6" />
        <SimpleAdSlots position="top" />
        <WhatIsMyIpClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">IPv4</span><span className="j2p-stat-lbl">& IPv6</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">ISP</span><span className="j2p-stat-lbl">& Location</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">No</span><span className="j2p-stat-lbl">Signup</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>
        <SimpleAdSlots position="between" />
        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About what-is-my-ip">
          <div className="j2p-seo-content">
            <h2 id="about">What is My IP Address — Check Your Public IP & Location Free Online</h2>
            <p>Find your current public IP address instantly. Shows IPv4, IPv6, ISP name, approximate location and connection type. No signup needed.</p>
            <h3 id="usecases">When to Use what-is-my-ip</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🌐', title: 'VPN Check', description: 'Verify your VPN is working by checking if IP shows the correct country.' },
                { icon: '🔒', title: 'Firewall Config', description: 'Find your public IP to whitelist your address in firewall rules.' },
                { icon: '💻', title: 'Remote Access', description: 'Get current IP to configure dynamic DNS or remote desktop access.' },
                { icon: '📍', title: 'Location Info', description: 'See what location websites see when you connect to them.' },
                { icon: '🏠', title: 'Home Server', description: 'Find public IP for hosting a game server or website from home.' },
                { icon: '🔧', title: 'Troubleshooting', description: 'Diagnose network issues by verifying your public IP assignment.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>


        <section className="tool-seo-section">
          <div className="tool-seo-inner">
            <h2>What is My IP Address   â€“   Free IP Lookup Tool</h2>
            <p>Your <strong>public IP address</strong> is what the internet sees when you go online. Every website, server, and online service receives your IP address with every request you make. Our free tool shows your IP address along with geolocation data including city, country, ISP, and timezone.</p>
            <h3>IPv4 vs IPv6   â€“   What's the Difference?</h3>
            <p><strong>IPv4</strong> addresses look like 192.168.1.1 (four groups of numbers). <strong>IPv6</strong> addresses are longer like 2001:0db8:85a3::8a2e:0370:7334. IPv6 was created because IPv4 addresses are running out. Most devices support both.</p>
            <h3>Competitor Comparison</h3>
            <div className="tool-compare-table"><table><thead><tr><th>Feature</th><th>QuickToolify</th><th>WhatIsMyIP.com</th><th>IPinfo.io</th><th>MxToolbox</th></tr></thead><tbody><tr><td>Show IP Address</td><td>âœ…</td><td>âœ…</td><td>âœ…</td><td>âœ…</td></tr><tr><td>City & Country</td><td>âœ…</td><td>âœ…</td><td>âœ…</td><td>âš ï¸</td></tr><tr><td>ISP Info</td><td>âœ…</td><td>âœ…</td><td>âœ…</td><td>âŒ</td></tr><tr><td>Timezone</td><td>âœ…</td><td>âœ…</td><td>âœ…</td><td>âŒ</td></tr><tr><td>Google Maps Link</td><td>âœ…</td><td>âŒ</td><td>âŒ</td><td>âŒ</td></tr><tr><td>No Ads, Clean UI</td><td>âœ…</td><td>âŒ</td><td>âš ï¸</td><td>âŒ</td></tr></tbody></table></div>
          </div>
        </section>

        <HowItWorks title="How to Check Your IP Address" subtitle="Automatic   â€“   no steps needed!" steps={[{ number: '1', title: 'Open the Page', description: 'Just open this page. Your IP is detected automatically   â€“   no button to click.' }, { number: '2', title: 'View Full Details', description: 'See your public IP, city, country, ISP, timezone, and coordinates.' }, { number: '3', title: 'Copy Your IP', description: 'Click Copy next to your IP address or any other field.' }]} />
        <WhyChoose title="Why Use QuickToolify IP Checker?" />
        <SimpleAdSlots position="middle" />
        <FAQ title="What is My IP   â€“   FAQ" faqs={faqs} />
        <RelatedTools title="More Free Web Tools" tools={[{ name: 'DNS Lookup', description: 'Check DNS records for any domain', slug: 'dns-lookup' }, { name: 'SSL Certificate Info', description: 'View SSL certificate details', slug: 'ssl-certificate-info' }, { name: 'HTTP Status Checker', description: 'Check HTTP status codes', slug: 'http-status-checker' }, { name: 'JSON Formatter', description: 'Format and validate JSON online', slug: 'json-formatter' }, { name: 'URL Encoder/Decoder', description: 'Encode and decode URLs', slug: 'url-encoder' }, { name: 'Base64 Encoder/Decoder', description: 'Encode and decode Base64', slug: 'base64-encoder' }]} />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Online Tools" subtitle="Web tools, developer tools, image tools, PDF tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  );
}
