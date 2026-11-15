/**
 * Homepage FAQ data — isolated in its own file to prevent heavy imports
 * (categories.ts, sitemap-urls.ts) from being bundled into client components.
 *
 * Client components (Sections2.tsx) import from this file.
 * Server components (page.tsx, faq/page.tsx) may import from either this file
 * or homepage-content.ts (which re-exports these).
 */

export const HOMEPAGE_FAQS = [
  {
    question: 'What is QuickToolify?',
    answer: 'QuickToolify is a collection of browser-based tools for common tasks involving text, files, images, code and web pages.',
  },
  {
    question: 'Are the tools free to use?',
    answer: 'Many tools are available without charge. Availability, usage limits and any third-party requirements can vary by tool; check the individual tool page for details.',
  },
  {
    question: 'Do I need an account?',
    answer: 'Many tools can be opened without an account. Some tools may depend on a third-party service or have additional requirements, which are described on their pages.',
  },
  {
    question: 'How are uploaded files and data handled?',
    answer: 'Data handling depends on the tool. Some processing happens in your browser, while other tools may send input to a server or an external provider. Review the tool page and Privacy Policy before uploading sensitive data.',
  },
  {
    question: 'Can I use QuickToolify on a phone?',
    answer: 'The website is designed to work on mobile, tablet and desktop browsers. Supported inputs and features can vary by tool and device.',
  },
  {
    question: 'Can I use outputs commercially or without a watermark?',
    answer: 'Usage rights, output limits and watermark behavior depend on the specific tool and any third-party service it uses. Check the relevant tool and provider terms before using an output commercially.',
  },
]
