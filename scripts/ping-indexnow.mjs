/**
 * IndexNow Instant Indexing Ping Script
 * Submits all URLs from https://sumyatechstudios.in/sitemap.xml to Bing, ChatGPT Search, Yandex, Naver & Seznam.
 * Usage: npm run seo:ping
 */

const HOST = 'sumyatechstudios.in';
const KEY = 'a7f3c9e14b2d8065e1f9a3c4d7b2e801';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_URL = `https://${HOST}/sitemap.xml`;

async function main() {
  console.log(`Fetching sitemap: ${SITEMAP_URL}`);
  const sitemapRes = await fetch(SITEMAP_URL);
  if (!sitemapRes.ok) {
    throw new Error(`Failed to fetch sitemap (${sitemapRes.status})`);
  }

  const xml = await sitemapRes.text();
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());

  if (urls.length === 0) {
    throw new Error('No <loc> URLs found in sitemap.xml');
  }

  console.log(`Submitting ${urls.length} URLs to IndexNow...`);

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList: urls,
    }),
  });

  const body = await res.text();
  console.log(`IndexNow response: HTTP ${res.status} ${res.statusText}`);
  if (body) console.log(body);

  if (res.status !== 200 && res.status !== 202) {
    process.exitCode = 1;
  } else {
    console.log('Success! Bing, ChatGPT Search, Yandex, Naver & Seznam have been notified.');
  }
}

main().catch((err) => {
  console.error('IndexNow ping failed:', err.message);
  process.exit(1);
});
