import assert from 'node:assert/strict';
import test from 'node:test';
import { build } from 'vite';
import { studio } from '../src/data/studio.js';

const origin = 'https://www.dreamspaceinteriors.in';

test('production HTML and crawler files describe the public website', async () => {
  const bundle = await build({ logLevel: 'silent', build: { write: false } });
  const files = new Map(bundle.output.map(item => [item.fileName, item.source]));
  const read = name => {
    assert.ok(files.has(name), 'Missing release file ' + name);
    return Buffer.from(files.get(name)).toString('utf8');
  };

  const html = read('index.html');
  assert.ok(html.includes(`rel="canonical" href="${origin}/"`));
  assert.ok(html.includes(`property="og:url" content="${origin}/"`));
  assert.match(html, /<meta name="google-site-verification" content="[-\w]+"/);
  assert.doesNotMatch(html, /__STUDIO_ORIGIN__|noindex|\.pages\.dev|\.vercel\.app/);
  assert.ok(html.includes(studio.telephone) && html.includes(studio.email));

  const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const site = schema['@graph'].find(item => item['@type'] === 'WebSite');
  const business = schema['@graph'].find(item => item['@type'] === 'LocalBusiness');
  assert.equal(site.name, studio.name);
  assert.equal(site.url, origin + '/');
  assert.equal(site.publisher['@id'], business['@id']);
  assert.equal(business.url, site.url);
  assert.equal('tel:' + business.telephone, studio.telephone);
  assert.equal(business.address.streetAddress, studio.address.slice(0, -1).join(', '));
  assert.ok(files.has(new URL(business.image).pathname.slice(1)));

  const robots = read('robots.txt');
  assert.ok(robots.includes('Sitemap: ' + origin + '/sitemap.xml'));
  assert.match(robots, /User-agent: \*\s+Allow: \/\s/);
  const urls = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)];
  assert.deepEqual(urls.map(match => match[1]), [site.url]);
  assert.match(read('404.html'), /content="noindex"/);
});
