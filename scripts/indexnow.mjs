// Tells Bing, Yandex and other IndexNow engines that every URL in the live sitemap changed.
// Run after a deploy: INDEXNOW_KEY=… NEXT_PUBLIC_SITE_URL=https://… npm run indexnow
// The same INDEXNOW_KEY must be set on the host, so /indexnow-key.txt serves it.
const key = process.env.INDEXNOW_KEY
const site = (process.env.NEXT_PUBLIC_SITE_URL ?? '').replace(/\/$/, '')
if (!/^[a-zA-Z0-9-]{8,128}$/.test(key ?? '') || !site) {
  console.error('Set INDEXNOW_KEY (8–128 letters, digits or dashes) and NEXT_PUBLIC_SITE_URL')
  process.exit(1)
}

const sitemapUrls = xml => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].trim())

const xml = await (await fetch(`${site}/sitemap.xml`)).text()
const urlList = sitemapUrls(xml)
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/indexnow-key.txt`, urlList }),
})
console.log(`IndexNow: ${res.status} for ${urlList.length} URLs`)
if (!res.ok) process.exit(1)
