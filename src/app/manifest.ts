import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Bharat Volt Electronics',
    short_name: 'Bharat Volt',
    description: 'Premium electronics and home appliances — kitchen chimneys, water purifiers, smart gadgets & LED lighting.',
    start_url: '/',
    display: 'standalone',
    background_color: '#040C1A',
    theme_color: 'var(--primary)',
    orientation: 'portrait-primary',
    categories: ['shopping', 'electronics'],
    lang: 'en-IN',
    icons: [
      {
        src: '/icons/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/icons/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
    screenshots: [
      {
        src: '/screenshots/home.jpg',
        sizes: '1280x720',
        type: 'image/jpeg',
        label: 'Home page',
      },
    ],
  }
}
