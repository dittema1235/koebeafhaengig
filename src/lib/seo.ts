// Små hjælpefunktioner til SEO-elementer (meta-beskrivelser og strukturerede data).
// De ændrer ikke på de synlige tekster på siderne.

const site = 'https://www.koebeafhaengig.dk';

const months: Record<string, string> = {
  jan: '01', feb: '02', mar: '03', apr: '04', maj: '05', jun: '06',
  jul: '07', aug: '08', sep: '09', okt: '10', nov: '11', dec: '12'
};

/** Gør datoen fra de gamle indlæg ("29 Nov '19 10:00") til ISO-format ("2019-11-29"). */
export function legacyDateToIso(date?: string): string | undefined {
  const m = date?.match(/^(\d{1,2})\s+([A-Za-zæøåÆØÅ]+)\s+'(\d{2})\b/);
  if (!m) return undefined;
  const month = months[m[2].toLowerCase().slice(0, 3)];
  if (!month) return undefined;
  return `20${m[3]}-${month}-${m[1].padStart(2, '0')}`;
}

/**
 * Lav en meta-beskrivelse på højst `max` tegn ud af en tekst.
 * Skærer helst ved et punktum, ellers ved et ord, og retter ord, der er hægtet sammen
 * af punktopstillinger ("deadlineEt skænderi" → "deadline Et skænderi").
 */
export function metaDescription(text: string, max = 155): string {
  const wasCut = /…\s*$/.test(text);
  const clean = text
    .replace(/…\s*$/, '')
    .replace(/([a-zæøå])([A-ZÆØÅ])/g, '$1 $2')
    .replace(/\s+/g, ' ')
    .trim();
  if (clean.length <= max) return wasCut ? `${clean}…` : clean;
  const cut = clean.slice(0, max);
  const sentenceEnd = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('? '), cut.lastIndexOf('! '));
  if (sentenceEnd >= 90) return cut.slice(0, sentenceEnd + 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${cut.slice(0, lastSpace).replace(/[\s,;:–-]+$/, '')}…`;
}

/** Brødkrummer (BreadcrumbList) til Google. `path` skal være en sti med skråstreg til sidst. */
export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${site}${item.path}`
    }))
  };
}
