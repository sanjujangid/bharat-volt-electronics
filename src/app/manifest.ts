import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Bharat Volt',
    short_name: 'Bharat Volt',
    description: 'RO purifiers and service, and Aerixa kitchen appliances, fitted at home in Jaipur and Vasai-Virar',
    start_url: '/',
    display: 'standalone',
    // hex: dark --background. An installed app cannot follow the system per launch; dark matches the brand.
    background_color: '#071115',
    theme_color: '#071115',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
    ],
  }
}
