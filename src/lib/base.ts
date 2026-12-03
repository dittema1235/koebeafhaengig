// Base-præfiks til preview-hosts, hvor sitet ligger i en undermappe
// (fx GitHub Pages: dittema1235.github.io/koebeafhaengig/).
// I produktion (www.koebeafhaengig.dk) bygges uden base, og alle
// links bliver uforandret absolute fra roden.
const raw = import.meta.env.BASE_URL ?? '/';
export const base = raw === '/' ? '' : raw.replace(/\/+$/, '');

/**
 * Byg et site-absolute link. Sidelinks får altid skråstreg til sidst, så de
 * matcher den adresse, Cloudflare Pages viser: u('/bloggen') → '/bloggen/'.
 */
export function u(path: string): string {
  const [, pathname = '', suffix = ''] = path.match(/^([^?#]*)(.*)$/) ?? [];
  const isFile = /\.[a-z0-9]+$/i.test(pathname);
  const slashed = isFile || pathname.endsWith('/') ? pathname : `${pathname}/`;
  return `${base}${slashed}${suffix}`;
}
