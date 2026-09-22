import { readFileSync, writeFileSync, existsSync } from 'fs'
import { join } from 'path'

const ROOT = 'e:/xampp/htdocs/New quicktoolify/app/tools'

const tools = [
  { slug: 'xml-to-json', cat: 'Developer Tools', catSlug: 'developer-tools', iconBg: '#dbeafe', iconColor: '#2563eb', title: 'XML to JSON Converter', desc: 'Convert XML files to JSON instantly. Handles attributes and nested elements. Download the converted JSON file ready for any application.' },
  { slug: 'color-shades-generator', cat: 'Color Tools', catSlug: 'color-tools', iconBg: '#fef3c7', iconColor: '#f59e0b', title: 'Color Shades Generator', desc: 'Generate a full range of tints (lighter) and shades (darker) for any color. Get 10 variations with HEX and RGB values for design systems.' },
  { slug: 'color-space-converter', cat: 'Color Tools', catSlug: 'color-tools', iconBg: '#fef3c7', iconColor: '#f59e0b', title: 'Color Space Converter', desc: 'Convert colors between HEX, RGB, HSL, HSV, CMYK and LAB instantly. Essential for designers working across web, print and digital media.' },
  { slug: 'color-palette-extractor', cat: 'Color Tools', catSlug: 'color-tools', iconBg: '#fef3c7', iconColor: '#f59e0b', title: 'Color Palette Extractor', desc: 'Upload any image and extract its dominant color palette. Get HEX and RGB values for the most prominent colors — perfect for design matching.' },
  { slug: 'file-size-converter', cat: 'File Tools', catSlug: 'file-tools', iconBg: '#ede9fe', iconColor: '#7c3aed', title: 'File Size Converter', desc: 'Convert file sizes between bytes, KB, MB, GB and TB instantly. Also converts between decimal (SI) and binary (IEC) units.' },
  { slug: 'image-info-extractor', cat: 'Image Tools', catSlug: 'image-tools', iconBg: '#dcfce7', iconColor: '#16a34a', title: 'Image Info Extractor', desc: 'Extract complete EXIF metadata from photos — camera model, lens, exposure, ISO, GPS and more. Works with JPG, PNG, RAW and HEIC files.' },
  { slug: 'image-straightener', cat: 'Image Tools', catSlug: 'image-tools', iconBg: '#dcfce7', iconColor: '#16a34a', title: 'Image Straightener', desc: 'Fix crooked, tilted or skewed photos automatically or manually. Rotate to any angle and crop to remove black borders after straightening.' },
  { slug: 'json-path-extractor', cat: 'Developer Tools', catSlug: 'developer-tools', iconBg: '#dbeafe', iconColor: '#2563eb', title: 'JSON Path Extractor', desc: 'Extract specific data from complex nested JSON using JSONPath expressions. Test and explore JSON structures without writing code.' },
  { slug: 'link-extractor', cat: 'SEO Tools', catSlug: 'seo-tools', iconBg: '#fce7f3', iconColor: '#db2777', title: 'Link Extractor', desc: 'Extract all hyperlinks from any webpage URL or HTML. Get internal links, external links and image URLs in one click. Export as CSV.' },
  { slug: 'markdown-to-html', cat: 'Developer Tools', catSlug: 'developer-tools', iconBg: '#dbeafe', iconColor: '#2563eb', title: 'Markdown to HTML Converter', desc: 'Convert Markdown to clean HTML instantly. Preview rendered output side-by-side. Supports headings, lists, code blocks and tables.' },
  { slug: 'markdown-to-json', cat: 'Developer Tools', catSlug: 'developer-tools', iconBg: '#dbeafe', iconColor: '#2563eb', title: 'Markdown to JSON Converter', desc: 'Parse Markdown documents to structured JSON. Converts headings and content into a JSON object tree for programmatic processing.' },
  { slug: 'meta-tags-extractor', cat: 'SEO Tools', catSlug: 'seo-tools', iconBg: '#fce7f3', iconColor: '#db2777', title: 'Meta Tags Extractor', desc: 'Extract all meta tags from any webpage — title, description, Open Graph, Twitter Card, robots, canonical and custom tags in one click.' },
  { slug: 'page-title-extractor', cat: 'SEO Tools', catSlug: 'seo-tools', iconBg: '#fce7f3', iconColor: '#db2777', title: 'Page Title Extractor', desc: 'Extract page titles from any URL or batch of URLs. Check title length and see if titles are within the SEO-optimal 50-60 character range.' },
  { slug: 'pdf-metadata-editor', cat: 'PDF Tools', catSlug: 'pdf-tools', iconBg: '#ede9fe', iconColor: '#7c3aed', title: 'PDF Metadata Editor', desc: 'View and edit PDF metadata — title, author, subject, keywords and creation date. Update document properties for proper attribution.' },
  { slug: 'qr-code-reader', cat: 'File Tools', catSlug: 'file-tools', iconBg: '#ede9fe', iconColor: '#7c3aed', title: 'QR Code Reader', desc: 'Upload any image containing a QR code and decode it instantly. Works with screenshots, photos and PDFs. Reveals URLs, text, WiFi credentials.' },
  { slug: 'random-date-generator', cat: 'Random Tools', catSlug: 'random-tools', iconBg: '#fce7f3', iconColor: '#db2777', title: 'Random Date Generator', desc: 'Generate random dates within any date range in any format. Useful for test data, sample datasets, fictional scenarios and statistical sampling.' },
  { slug: 'reading-time-estimator', cat: 'Text Tools', catSlug: 'text-tools', iconBg: '#ffedd5', iconColor: '#ea580c', title: 'Reading Time Estimator', desc: 'Estimate how long it takes to read any article. Based on average reading speed with adjustable WPM. Shows word count and reading time.' },
  { slug: 'text-analytics-tool', cat: 'Text Tools', catSlug: 'text-tools', iconBg: '#ffedd5', iconColor: '#ea580c', title: 'Text Analytics Tool', desc: 'Analyze text for word frequency, readability score, sentence complexity, keyword density and sentiment. Get insights to improve your writing.' },
  { slug: 'text-diff-checker', cat: 'Text Tools', catSlug: 'text-tools', iconBg: '#ffedd5', iconColor: '#ea580c', title: 'Text Diff Checker', desc: 'Compare two pieces of text side-by-side and highlight every difference. Shows added, removed and changed lines with word-level precision.' },
  { slug: 'url-metadata-extractor', cat: 'SEO Tools', catSlug: 'seo-tools', iconBg: '#fce7f3', iconColor: '#db2777', title: 'URL Metadata Extractor', desc: 'Extract complete metadata from any URL — title, description, Open Graph tags, Twitter Card data, canonical URL and HTTP response code.' },
  { slug: 'video-aspect-ratio-converter', cat: 'Video Tools', catSlug: 'video-tools', iconBg: '#fce7f3', iconColor: '#db2777', title: 'Video Aspect Ratio Converter', desc: 'Convert video aspect ratios for different platforms — 16:9 for YouTube, 9:16 for TikTok/Reels, 1:1 for Instagram, 4:3 for presentations.' },
  { slug: 'video-metadata-extractor', cat: 'Video Tools', catSlug: 'video-tools', iconBg: '#fce7f3', iconColor: '#db2777', title: 'Video Metadata Extractor', desc: 'Extract technical metadata from video files — resolution, FPS, codec, bitrate, duration, file size, audio channels and creation date.' },
]

const ucMap = {
  'xml-to-json': [['💻','API Migration','Convert XML API responses to JSON as you migrate from SOAP to REST.'],['📦','Data Integration','Transform XML feeds from suppliers into JSON for modern web apps.'],['🔧','Config Files','Convert XML config files to JSON for Node.js and modern applications.'],['📊','Data Processing','Transform XML database exports to JSON for easier analysis.'],['🌐','Web Services','Convert WSDL/SOAP responses to JSON for frontend consumption.'],['🔄','Legacy Systems','Migrate legacy XML data formats to JSON for modern compatibility.']],
  'color-shades-generator': [['🎨','Design Systems','Generate a color scale (100-900) like Tailwind CSS for your design system.'],['🌐','Web Design','Create hover states and backgrounds using lighter and darker shades.'],['📱','App UI','Build button states — default, hover, active — from the same base color.'],['🖨️','Print Design','Adjust color saturation for print materials needing lighter or darker variants.'],['🏢','Brand Guidelines','Extend a primary brand color into a full palette with official shade values.'],['♿','Accessibility','Find a shade of your brand color with sufficient contrast ratio for text.']],
  'color-space-converter': [['🖨️','Print Design','Convert RGB to CMYK for accurate print reproduction in design software.'],['🌐','Web CSS','Convert HSL values to HEX for CSS stylesheets and design tokens.'],['🎨','Design Tools','Match colors between apps that use different default color spaces.'],['📐','Color Accuracy','Convert to LAB color space for perceptual color difference calculations.'],['🖥️','Digital Media','Ensure consistent color across screens with different color profiles.'],['🔬','Color Science','Study color relationships across different mathematical color models.']],
  'color-palette-extractor': [['🎨','Brand Matching','Extract exact colors from a brand logo for consistent usage.'],['🖼️','Photo Themes','Identify the mood palette of a photo to match text and design elements.'],['🌐','Web Design','Extract colors from a reference site to match its color scheme.'],['🏠','Interior Design','Match room colors from photos to find paint and furniture.'],['👗','Fashion','Match outfit colors by extracting palette from clothing photos.'],['📊','Infographics','Extract harmonious colors from thematic images for data visualizations.']],
  'file-size-converter': [['💾','Storage Planning','Convert GB to TB when calculating storage requirements for servers.'],['📱','Mobile Data','Convert MB to GB to understand data usage on mobile plans.'],['☁️','Cloud Storage','Compare file sizes across different cloud storage plan limits.'],['📧','Email Limits','Check if file size fits within email attachment limits (25MB).'],['🎬','Video Files','Understand large video file sizes — convert GB to MB for context.'],['💰','Pricing','Convert storage units when comparing cloud pricing per GB or TB.']],
  'image-info-extractor': [['📷','Photography','Review camera settings to learn from aperture, ISO and shutter speed.'],['🗺️','GPS Data','Extract GPS coordinates from travel photos to remember locations.'],['🔐','Privacy Check','Remove GPS and personal data from photos before sharing online.'],['⚖️','Copyright','Verify original creation date for copyright dispute evidence.'],['🎨','Post-Processing','Check original exposure data to guide retouching decisions.'],['📋','Photo Archiving','Extract metadata for cataloging and organizing large photo libraries.']],
  'image-straightener': [['📷','Photography Fix','Straighten horizon lines in landscape and architectural photography.'],['🏢','Property Photos','Fix tilted real estate photos before listing on portals.'],['📱','Phone Photos','Correct the slight tilt from quick phone photography.'],['🖼️','Scanning','Fix tilted document and photo scans for clean digital copies.'],['💼','Professional Use','Ensure images are perfectly level for presentations and reports.'],['🌊','Horizon Lines','Fix horizon lines in seascape and lake photography.']],
  'json-path-extractor': [['💻','API Dev','Extract specific fields from complex API JSON responses without code.'],['🔍','Data Exploration','Navigate and explore deeply nested JSON structures from any source.'],['🧪','API Testing','Test JSONPath expressions before using them in Postman or code.'],['📊','Data Extraction','Pull specific values from large JSON datasets for analysis.'],['🔧','Debugging','Inspect and extract values from complex API responses.'],['🌐','Web Scraping','Extract structured data from JSON responses returned by websites.']],
  'link-extractor': [['🔍','SEO Audit','Extract all links from a page to analyze internal linking and anchor text.'],['🔗','Backlink Research','Find external links on competitor pages to identify opportunities.'],['🧪','QA Testing','Extract all links to test for broken links in QA processes.'],['📊','Competitor Analysis','Analyze what external sources a competitor links to for research.'],['🕷️','Web Scraping','Extract product URLs and article links for data collection.'],['📋','Content Audit','Map all internal links on a website for content restructuring.']],
  'markdown-to-html': [['📝','Blog Publishing','Convert Markdown drafts to HTML for WordPress, Ghost or custom CMS.'],['💻','Documentation','Transform README.md files to HTML for web-hosted docs.'],['📧','Email HTML','Convert Markdown to HTML for rich email campaigns.'],['🌐','Static Sites','Generate HTML from Markdown for Jekyll, Hugo or static sites.'],['📚','Knowledge Base','Convert Markdown notes to HTML for internal wikis.'],['🔄','CMS Migration','Convert Markdown to HTML when migrating between content platforms.']],
  'markdown-to-json': [['💻','CMS Development','Parse Markdown to JSON for headless CMS and API-driven websites.'],['🔧','Content Pipeline','Transform Markdown docs into JSON for search indexing systems.'],['📱','Mobile Apps','Convert Markdown blog content to JSON for mobile apps.'],['🤖','AI Processing','Feed structured JSON from Markdown to LLMs for content analysis.'],['📊','Analytics','Extract and analyze content structure from Markdown repos.'],['🔄','Data Migration','Convert Markdown content to JSON for database-driven systems.']],
  'meta-tags-extractor': [['🔍','SEO Audit','Check all meta tags on any page to identify missing or poorly optimized tags.'],['📱','Social Preview','Extract Open Graph tags to see how a page appears when shared.'],['🏆','Competitor Research','Analyze meta tags used by top-ranking pages for your optimization.'],['🔗','Canonical Check','Verify canonical tags to detect duplicate content issues.'],['🤖','Robots Check','Confirm robots meta tags to ensure pages are set to index correctly.'],['📋','Technical SEO','Export all meta tags for comprehensive SEO documentation.']],
  'page-title-extractor': [['🔍','SEO Audit','Check page titles across your site to find missing or truncated titles.'],['📋','Content Inventory','Extract titles from all pages for a comprehensive inventory.'],['🏆','Competitor Research','Extract titles from competitor pages to analyze keyword targeting.'],['📊','Bulk Analysis','Process multiple URLs to audit titles across an entire section.'],['✏️','Title Optimization','Identify titles that are too short, too long or missing keywords.'],['🔄','Site Migration','Extract all page titles before migrating to verify correct transfer.']],
  'pdf-metadata-editor': [['📄','Document Management','Add title, author and subject metadata to PDFs for organization.'],['🔒','Privacy','Remove personal author information from PDFs before sharing.'],['⚖️','Legal Documents','Add required metadata fields to legal PDFs for compliance.'],['🏢','Corporate Branding','Update company name and author fields when rebranding.'],['📚','Publishing','Set proper title and keyword metadata for academic and e-book PDFs.'],['🔍','Search','Add searchable keywords to PDF metadata for internal document search.']],
  'qr-code-reader': [['🔗','URL Recovery','Decode QR codes from flyers and posters to recover the full URL.'],['📱','Offline Scanning','Decode QR codes from saved screenshots without a phone scanner.'],['🧪','QR Testing','Verify that a generated QR code decodes to the correct value.'],['📋','Data Extraction','Extract WiFi credentials, vCard contacts or text from QR images.'],['🔍','Debugging','Decode QR codes in bulk during QA testing of printed materials.'],['🎫','Event Check-in','Decode QR codes from event ticket screenshots during check-in.']],
  'random-date-generator': [['🧪','Test Data','Generate realistic random dates for test databases and samples.'],['📊','Statistics','Create random date samples for statistical analysis.'],['🎮','Game Dev','Generate random timestamps for game events and character histories.'],['🔒','Privacy','Replace real dates with random ones when anonymizing data.'],['📋','Demo Data','Create realistic-looking sample data for application demos.'],['🗺️','Simulation','Generate random event dates for Monte Carlo simulations.']],
  'reading-time-estimator': [['📝','Blog Writing','Add estimated reading time to posts to set reader expectations.'],['📧','Email Marketing','Estimate email read time to optimize length for engagement.'],['📚','Content Planning','Understand content length before publishing to match attention spans.'],['📱','Social Media','Ensure article previews show accurate reading time on social platforms.'],['🎓','Academic Writing','Estimate reading time for papers to guide presentation timing.'],['💼','Reports','Calculate reading time for business reports to help executives plan.']],
  'text-analytics-tool': [['📝','Content Writing','Improve content quality by analyzing readability and sentence complexity.'],['🔍','SEO Writing','Check keyword density to ensure optimal usage without over-optimization.'],['📚','Academic Writing','Assess readability of academic papers to match journal requirements.'],['💼','Business Writing','Simplify business reports by identifying complex vocabulary.'],['🎓','Student Writing','Get feedback on essay readability before submission.'],['📊','Competitive Analysis','Analyze competitor content to understand writing style and keyword focus.']],
  'text-diff-checker': [['💻','Code Review','Compare code snippets to spot changes before merging in reviews.'],['📝','Content Editing','Find exactly what changed between two article or document versions.'],['⚖️','Contract Review','Compare contract versions to identify added or modified clauses.'],['🔍','SEO Audit','Compare page content before and after optimization to verify changes.'],['📋','Academic Work','Compare essay drafts to track revisions and improvements.'],['🔄','Data Verification','Compare exported data files to find discrepancies between versions.']],
  'url-metadata-extractor': [['🔍','SEO Research','Extract and compare meta data from top-ranking competitor pages.'],['📱','Social Preview','Check Open Graph tags to see how a URL appears when shared.'],['🔗','Link Building','Extract page metadata before reaching out for link partnerships.'],['📋','Content Audit','Batch extract metadata from multiple URLs for site audits.'],['🤖','Data Collection','Collect page metadata for research and competitive intelligence.'],['🌐','Web Monitoring','Monitor metadata changes on important pages after SEO updates.']],
  'video-aspect-ratio-converter': [['📱','Social Media','Convert YouTube 16:9 videos to vertical 9:16 for TikTok and Reels.'],['🎬','YouTube Upload','Convert vertical phone videos to 16:9 widescreen for YouTube.'],['📺','Presentations','Convert horizontal videos to 4:3 ratio for presentation displays.'],['🖥️','Multi-Platform','Prepare one video in multiple aspect ratios for different platforms.'],['🎥','Film & TV','Convert between cinema, TV and square aspect ratios.'],['📸','Instagram Feed','Convert videos to 1:1 square or 4:5 portrait ratio for Instagram.']],
  'video-metadata-extractor': [['🎬','Video Production','Check video specs before editing to ensure software compatibility.'],['📱','Social Upload','Verify video resolution and format before uploading to YouTube.'],['🔍','Quality Control','Check bitrate and codec to assess quality before distribution.'],['💾','Storage Planning','Extract file size and duration to calculate storage requirements.'],['🧪','Compatibility Check','Verify video codec support before embedding in websites.'],['📊','Content Reports','Extract metadata from large video libraries for cataloging.']]
}

let updated = 0

for (const item of tools) {
  const filePath = `${ROOT}/${item.slug}/page.tsx`
  if (!existsSync(filePath)) { console.log(`NO FILE: ${item.slug}`); continue }

  let content = readFileSync(filePath, 'utf8')
  if (content.includes('j2p-stats-bar')) { console.log(`SKIP: ${item.slug}`); continue }

  // Get client component name from import
  const clientMatch = content.match(/import (\w+Client) from '\.\//)
  if (!clientMatch) { console.log(`NO CLIENT: ${item.slug}`); continue }
  const clientName = clientMatch[1]
  const clientPath = `./${item.slug}Client`
  const schemaVar = item.slug.replace(/-/g, '_')
  const uc = ucMap[item.slug] || []
  const ucJsx = uc.map(([icon, title, desc]) =>
    `                { icon: '${icon}', title: '${title}', description: '${desc}' },`
  ).join('\n')

  const newImports = `import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import ${clientName} from '${clientPath}';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds';`

  const newRender = `    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_${schemaVar}) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_${schemaVar}) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_${schemaVar}) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_${schemaVar}) }} />
      <ToolLayout activeCategorySlug="${item.catSlug}">
        <ToolHeader
          title="${item.title}"
          subtitle="Free Online Tool — Instant Results"
          description="${item.desc}"
          rating={4.8} reviews="8K+ Reviews"
          category="${item.cat}" categorySlug="${item.catSlug}" slug="${item.slug}"
          iconBg="${item.iconBg}" iconColor="${item.iconColor}"
        />
        <SimpleAdSlots position="top" />
        <${clientName} />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Results</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Free</span><span className="j2p-stat-lbl">Forever</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">No</span><span className="j2p-stat-lbl">Signup</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Private</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section" aria-label="About ${item.slug}">
          <div className="j2p-seo-content">
            <h2 id="about">${item.title} — Free Online Tool</h2>
            <p>${item.desc}</p>
            <h3 id="usecases">Common Use Cases for ${item.title}</h3>
            <div className="j2p-usecases-grid">
              {[
${ucJsx}
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <HowItWorks
          title="How to Use ${item.title} in 3 Steps"
          subtitle="Instant — free, no signup"
          steps={[
            { number: '1', title: 'Open the Tool', description: 'No installation needed. Works directly in your browser on any device.' },
            { number: '2', title: 'Input Your Data', description: 'Upload your file or paste your text, URL or data as required.' },
            { number: '3', title: 'Get Results', description: 'Results generated instantly. Copy or download your output free.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify ${item.title}?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free Tools"
          tools={[
            { name: 'Image Compressor', description: 'Compress images up to 90%', slug: 'image-compressor' },
            { name: 'PDF Compressor', description: 'Reduce PDF file size', slug: 'pdf-compressor' },
            { name: 'JSON Formatter', description: 'Format and validate JSON', slug: 'json-formatter' },
            { name: 'Word Counter', description: 'Count words and characters', slug: 'word-counter' },
            { name: 'Password Generator', description: 'Generate strong passwords', slug: 'password-generator' },
            { name: 'Age Calculator', description: 'Calculate exact age online', slug: 'age-calculator' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <CTABanner title="Explore 240+ Free Online Tools" subtitle="Image, PDF, SEO, developer tools and more — 100% free, no account required." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>`

  // Fix imports
  content = content.replace(
    /import ToolLayout from '@\/components\/ToolLayout';\nimport \w+Client from '\.\/[^']+';(\nimport \w+ from [^\n]+)*/,
    newImports
  )

  // Fix render function body - replace <>\n...\n</> 
  content = content.replace(/    <>\n[\s\S]+?\n    <\/>/s, newRender)

  writeFileSync(filePath, content, 'utf8')
  updated++
  console.log(`✅ Updated: ${item.slug}`)
}

console.log(`\nTotal updated: ${updated}`)
