import data from '../data/articles.json';

export const prerender = true;
export function GET() {
  const base = 'https://www.koebeafhaengig.dk';
  const routes = [
    { path: '/' }, { path: '/bloggen/' }, { path: '/kontakt/' }, { path: '/om-ditte/' }, { path: '/individuelle-samtaler/' }, { path: '/privatlivspolitik/' }, { path: '/handelsbetingelser/' },
    ...data.modern.map(p => ({ path: `/bloggen/${p.slug}/`, lastmod: p.updated })),
    ...data.legacy.map(p => ({ path: `/blog/${p.slug}/` }))
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map(route => `<url><loc>${base}${route.path}</loc>${route.lastmod ? `<lastmod>${route.lastmod}</lastmod>` : ''}</url>`).join('')}</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
