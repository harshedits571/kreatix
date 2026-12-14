import '@/app/globals.css';
import CustomCursor from '@/components/CustomCursor';
import SmoothScroll from '@/components/SmoothScroll';
import Script from 'next/script';
import { SITE_URL, SITE_NAME, DEFAULT_TITLE, DEFAULT_DESCRIPTION } from '@/lib/seo';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    'Aryan',
    'Aryan thumbnails',
    'Kreatixx',
    'kreatixx.in',
    'Kreatix',
    'YouTube thumbnail designer',
    'high-CTR thumbnails',
    'YouTube packaging strategist',
    'YouTube CTR optimization',
    'custom YouTube thumbnails',
    '1-on-1 thumbnail mentorship',
  ],
  authors: [{ name: 'Aryan', url: SITE_URL }],
  creator: 'Aryan — Kreatix',
  publisher: SITE_NAME,
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: '/logo.png',
        width: 512,
        height: 512,
        alt: 'Kreatix — High-CTR YouTube Thumbnail Design & Strategy',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: ['/logo.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.png', sizes: '32x32', type: 'image/png' },
      { url: '/logo.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/favicon.png',
    apple: '/logo.png',
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'Aryan — Kreatixx',
      alternateName: ['Kreatixx', 'Kreatix', 'kreatixx.in', 'Aryan Thumbnails'],
      description: DEFAULT_DESCRIPTION,
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#organization`,
      name: 'Kreatixx by Aryan',
      alternateName: ['Kreatixx', 'Kreatix', 'kreatixx.in'],
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      image: `${SITE_URL}/logo.png`,
      description: DEFAULT_DESCRIPTION,
      founder: { '@id': `${SITE_URL}/#person` },
      sameAs: [
        'https://x.com/aryanthumbnails',
        'https://www.instagram.com/aryan_thumbnails/',
        'https://www.linkedin.com/in/aryan-thumbnails-9b7681321/',
      ],
      areaServed: 'Worldwide',
      knowsAbout: [
        'YouTube Thumbnail Design',
        'YouTube Packaging Strategy',
        'YouTube CTR Optimization',
        'A/B Thumbnail Testing',
        'Visual Storytelling',
      ],
      serviceType: [
        'YouTube Thumbnail Design',
        'YouTube Packaging Strategy',
        '1-on-1 Thumbnail Mentorship',
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Kreatix Strategy & Mentorship Calls',
        itemListElement: [
          {
            '@type': 'Offer',
            name: 'Designer Mentorship Call',
            price: '699',
            priceCurrency: 'INR',
            url: `${SITE_URL}/call`,
          },
          {
            '@type': 'Offer',
            name: 'YouTube Packaging Consultation',
            price: '999',
            priceCurrency: 'INR',
            url: `${SITE_URL}/call`,
          },
        ],
      },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: 'Aryan',
      alternateName: ['Aryan Thumbnails', 'aryan_thumbnails', 'aryanthumbnails'],
      jobTitle: 'YouTube Thumbnail Strategist & Founder of Kreatixx',
      disambiguatingDescription:
        'Aryan is a YouTube Thumbnail Strategist and Founder of Kreatixx (kreatixx.in), known for high-CTR YouTube thumbnails generating 500M+ views.',
      worksFor: { '@id': `${SITE_URL}/#organization` },
      url: `${SITE_URL}/about`,
      image: `${SITE_URL}/aryan-hero-up.png`,
      sameAs: [
        'https://x.com/aryanthumbnails',
        'https://www.instagram.com/aryan_thumbnails/',
        'https://www.linkedin.com/in/aryan-thumbnails-9b7681321/',
      ],
      knowsAbout: ['YouTube Thumbnails', 'CTR Strategy', 'Creative Direction'],
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/logo.png" />
        <link rel="alternate" type="text/plain" title="LLMs.txt" href="/llms.txt" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@700;800;900&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body suppressHydrationWarning>
        {/* Premium Physics Cursor */}
        <CustomCursor />

        {/* Mesh Gradient Animated Background */}
        <div className="gradient-bg">
          <div className="glow-orb orb-1"></div>
          <div className="glow-orb orb-2"></div>
          <div className="glow-orb orb-3"></div>
          <div className="grid-overlay"></div>
        </div>

        {/* Lenis Smooth Scroll Wrapper */}
        <SmoothScroll>
          {children}
        </SmoothScroll>

        {/* Lazy load Razorpay script */}
        <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
