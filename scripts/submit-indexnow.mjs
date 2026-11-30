#!/usr/bin/env node
/**
 * Submit all URLs from the live sitemap.xml to IndexNow (Bing, ChatGPT Search, Yandex, Naver, Seznam).
 * Usage: node scripts/submit-indexnow.mjs
 */

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://jadeai.cturing.cn').replace(/\/$/, '');
const INDEXNOW_KEY = process.env.INDEXNOW_KEY || '8f3c9b2e4a714d609e5c1b8a2f4d7e31';

async function main() {
  const host = new URL(SITE_URL).host;
  const sitemapUrl = `${SITE_URL}/sitemap.xml`;
  console.log(`Fetching sitemap: ${sitemapUrl}`);

  const sitemapRes = await fetch(sitemapUrl);
  if (!sitemapRes.ok) {
    throw new Error(`Failed to fetch sitemap: HTTP ${sitemapRes.status}`);
  }
  const xml = await sitemapRes.text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  if (urls.length === 0) {
    throw new Error('No <loc> URLs found in sitemap.xml');
  }

  const keyLocation = `${SITE_URL}/${INDEXNOW_KEY}.txt`;
  const keyCheck = await fetch(keyLocation);
  if (!keyCheck.ok || (await keyCheck.text()).trim() !== INDEXNOW_KEY) {
    throw new Error(`IndexNow key verification failed at ${keyLocation} (HTTP ${keyCheck.status})`);
  }

  console.log(`Submitting ${urls.length} URLs to IndexNow for host ${host}...`);
  const payload = {
    host,
    key: INDEXNOW_KEY,
    keyLocation,
    urlList: urls,
  };

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  const body = await res.text();
  console.log(`IndexNow response: HTTP ${res.status} ${res.statusText}${body ? ` — ${body}` : ''}`);
  if (!res.ok) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
