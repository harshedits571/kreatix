export const metadata = {
  title: 'About Aryan — YouTube Thumbnail Strategist (500M+ Views)',
  description:
    'Meet Aryan, YouTube thumbnail strategist and founder of Kreatix. 3–4 years deep in the YouTube feed, helping top creators generate 500M+ views.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Aryan — YouTube Thumbnail Strategist | Kreatix',
    description:
      'Meet Aryan, YouTube thumbnail strategist behind Kreatix. 500M+ views generated for top YouTube creators.',
    url: '/about',
    type: 'profile',
    images: [
      {
        url: '/aryan-hero-up.png',
        alt: 'Aryan — Thumbnail Strategist at Kreatix',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Aryan — YouTube Thumbnail Strategist | Kreatix',
    description:
      'Meet Aryan, YouTube thumbnail strategist behind Kreatix. 500M+ views generated for top YouTube creators.',
    images: ['/aryan-hero-up.png'],
  },
};

export default function AboutLayout({ children }) {
  return children;
}
