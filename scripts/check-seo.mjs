import assert from 'node:assert/strict';

const canonicalOrigin = 'https://www.detacars.com.tr';
const baseUrl = new URL(process.argv[2] ?? canonicalOrigin);
const request = async (path) => {
  const response = await fetch(new URL(path, baseUrl), {
    redirect: 'manual',
    signal: AbortSignal.timeout(15000),
  });
  assert.equal(response.status, 200, path);
  return response.text();
};

const [robots, sitemap] = await Promise.all([request('/robots.txt'), request('/sitemap.xml')]);
assert.match(robots, /^Sitemap: https:\/\/www\.detacars\.com\.tr\/sitemap\.xml\s*$/m);
const urls = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), ([, url]) => new URL(url));
assert.ok(urls.length >= 10, 'Sitemap should include the commercial pages and guides');
assert.equal(new Set(urls.map(url => url.href)).size, urls.length);

await Promise.all(urls.map(async (url) => {
  assert.equal(url.origin, canonicalOrigin);
  const html = await request(url.pathname);
  const [, canonical] = html.match(/<link rel="canonical" href="([^"]+)"/) ?? [];
  assert.equal(canonical && new URL(canonical).href, url.href, "Canonical mismatch for " + url.pathname);
  assert.match(html, /<title>[^<]+<\/title>/);
  assert.match(html, /<meta name="description" content="[^"]+"/);
}));
console.log(`Verified robots.txt and ${urls.length} canonical pages on ${baseUrl.origin}`);
