import { servicePages, projectPages } from './collections.js';
import { studio, imageUrl, imageWidths } from '../src/data/studio.js';
import { structuredData } from './search.js';

const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

function picture(view, hero = false) {
  const sources = imageWidths.map(width => imageUrl(view.id, width) + ' ' + width + 'w');
  return `<img src="${imageUrl(view.id, 768)}" srcset="${sources.join(', ')}"
    sizes="(max-width: 760px) 90vw, ${hero ? 'min(54vw, 685px)' : 'min(42vw, 520px)'}"
    width="1536" height="1024" alt="${escape(view.alt)}" ${hero ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
}

export function details(page, origin) {
  const service = page.path.startsWith('/services/');
  const category = service ? 'Services' : 'Projects';
  const back = '/#' + category.toLowerCase();
  function projectLink(view) {
    if (!service) return '';
    const project = projectPages.find(item => item.views.includes(view));
    return `<a class="source" href="${project.path}">${escape(project.name)} ↗</a>`;
  }
  const heading = service ? page.name + ' in Hyderabad' : page.name;
  const title = escape(heading + (service ? '' : ' | ' + page.type + ' interiors') + ' | ' + studio.name);
  const url = origin + page.path;
  const [cover, ...others] = page.views;
  const image = origin + imageUrl(cover.id, 1536);
  const related = (service ? projectPages : servicePages).filter(item =>
    item.views.some(view => page.views.includes(view)));
  const schema = structuredData(origin);
  schema['@graph'].push({
    '@type': 'WebPage', url, name: heading, description: page.intro, image,
    isPartOf: { '@id': origin + '/#website' },
    mainEntity: service
      ? { '@type': 'Service', name: page.name, areaServed: 'Hyderabad', provider: { '@id': origin + '/#studio' } }
      : { '@type': 'CreativeWork', name: page.name, image, creator: { '@id': origin + '/#studio' } },
  });
  const message = 'Hello Dream Space Interiors! I would like to discuss ' +
    (service ? page.name.toLowerCase() : 'a space inspired by ' + page.name) + '. ' + url;
  return `<!doctype html>
<html lang="en-IN"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${escape(page.intro)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${studio.name}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${escape(page.intro)}">
<meta property="og:image" content="${image}">
<meta property="og:image:alt" content="AI visualisation. ${escape(cover.alt)}">
<meta property="og:url" content="${url}">
<link rel="icon" type="image/png" sizes="192x192" href="/favicon.png">
<link rel="apple-touch-icon" href="/favicon.png">
<link rel="stylesheet" href="/details.css">
<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>
</head><body>
<header><a href="/" class="brand"><img src="/favicon.svg" width="42" height="42" alt="">Dream Space Interiors</a>
<nav><a href="${back}">← ${category}</a><a href="/#contact">Contact</a></nav></header>
<main>
<section class="lead">
<div><small>${service ? 'Design services' : page.type + ' project'} / ${studio.name}</small>
<h1>${escape(heading)}</h1><p>${escape(page.intro)}</p>
<a class="action" href="${studio.whatsapp}?text=${encodeURIComponent(message)}">Discuss on WhatsApp ↗</a></div>
<figure>${picture(cover, true)}<figcaption>${escape(cover.room)} · AI visualisation ${projectLink(cover)}</figcaption></figure>
</section>
<section class="note"><small>${service ? 'Planning notes' : '01 / ' + escape(cover.room)}</small>
<h2>${service ? escape(page.focus) : 'A closer look'}</h2>
<p>${escape(service ? page.advice : cover.detail)}</p>
${service ? '<p><strong>For your first conversation</strong> · ' + escape(page.brief) + '</p>' : ''}
</section>
<section class="rooms"><h2>${service ? 'From our projects' : 'Inside the project'}</h2>
<p>These AI visualisations are based on studio photographs. Finishes and furnishings may differ.</p>
<div class="grid">${others.map(view => `<article>${picture(view)}
<h3>${escape(view.room)}</h3><p>${escape(view.detail)}</p>${projectLink(view)}</article>`).join('')}</div>
</section>
<section class="related"><small>${service ? 'Explore the projects' : 'Related services'}</small>
${related.map(item => `<a href="${item.path}">${escape(item.name)} <span>↗</span></a>`).join('')}
</section></main>
<footer><a href="/">Dream Space Interiors · Boduppal, Hyderabad</a><a href="${studio.telephone}">${studio.phone}</a></footer>
</body></html>`;
}
