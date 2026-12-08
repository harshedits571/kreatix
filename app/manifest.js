export default function manifest() {
  return {
    name: 'Kreatix — YouTube Thumbnail Design & Strategy',
    short_name: 'Kreatix',
    description: 'High-CTR YouTube thumbnails and video packaging strategy by Aryan & Team Kreatix.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FFFFFF',
    theme_color: '#50B1FE',
    icons: [
      {
        src: '/favicon.png',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        src: '/logo.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
