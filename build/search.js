import { studio } from '../src/data/studio.js';

// Sections use fragments on one page. Add only real, canonical pages to the sitemap.
export function searchFiles(origin) {
  return {
    'robots.txt': `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`,
    'sitemap.xml': `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${origin}/</loc></url>
</urlset>
`,
  };
}

export function structuredData(origin) {
  const url = origin + '/';
  const businessId = url + '#studio';
  const { street, city, region, postalCode } = studio.location;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': url + '#website',
        name: studio.name,
        url,
        inLanguage: 'en-IN',
        publisher: { '@id': businessId },
      },
      {
        '@type': 'LocalBusiness',
        '@id': businessId,
        name: studio.name,
        url,
        description: 'Interior design studio in Boduppal, Hyderabad for homes, modular kitchens and commercial spaces.',
        image: url + 'dream-space-interiors.jpg',
        telephone: studio.telephone.slice(4),
        email: studio.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: street.join(', '),
          addressLocality: city,
          addressRegion: region,
          postalCode,
          addressCountry: 'IN',
        },
        sameAs: [studio.instagram, studio.youtube],
      },
    ],
  };
}
