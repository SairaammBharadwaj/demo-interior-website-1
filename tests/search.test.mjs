import assert from 'node:assert/strict';
import test from 'node:test';
import { build } from 'vite';
import { studio } from '../src/data/studio.js';
import { pages } from '../build/collections.js';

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
  assert.equal(business.logo, origin + '/favicon.png');
  const icon = Buffer.from(files.get('favicon.png'));
  assert.equal(icon.readUInt32BE(0), 0x89504e47);
  assert.deepEqual([icon.readUInt32BE(16), icon.readUInt32BE(20)], [192, 192]);
  assert.ok(files.has('favicon.ico'));
  const iconLink = 'rel="icon" type="image/png" sizes="192x192" href="/favicon.png"';
  assert.ok(html.includes(iconLink));

  const robots = read('robots.txt');
  assert.ok(robots.includes('Sitemap: ' + origin + '/sitemap.xml'));
  assert.match(robots, /User-agent: \*\s+Allow: \/\s/);
  const urls = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)];
  assert.equal(pages.length, 11);
  assert.deepEqual(urls.map(match => match[1]), [site.url, ...pages.map(page => origin + page.path)]);
  const titles = new Set();
  for (const page of pages) {
    const pageHtml = read(page.path.slice(1) + 'index.html');
    assert.ok(pageHtml.includes(iconLink));
    assert.ok(html.includes('href="' + page.path + '"'), page.path);
    assert.ok(pageHtml.includes('rel="canonical" href="' + origin + page.path + '"'));
    assert.ok(pageHtml.includes('property="og:url" content="' + origin + page.path + '"'));
    assert.ok(pageHtml.includes('AI visualisation') && pageHtml.includes(studio.whatsapp));
    assert.doesNotMatch(pageHtml, /noindex|undefined|localhost/);
    assert.equal(pageHtml.match(/<h1>/g).length, 1);
    titles.add(pageHtml.match(/<title>(.*?)<\/title>/)[1]);
    const graph = JSON.parse(pageHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    assert.equal(graph['@graph'].find(node => node['@type'] === 'WebPage').url, origin + page.path);
    for (const [, path] of pageHtml.matchAll(/(?:href|src)="\/(?!#)([^"]+)"/g)) {
      assert.ok(files.has(path.endsWith('/') ? path + 'index.html' : path), path);
    }
  }
  assert.equal(titles.size, pages.length);
  assert.match(read('404.html'), /content="noindex"/);
});
