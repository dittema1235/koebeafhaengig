import type { APIRoute } from 'astro';
import sharp from 'sharp';

// Samme tegning som public/favicon.svg. favicon.ico bygges af den ved hvert build,
// som en ICO-fil med PNG i 16, 32 og 48 pixel.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><circle cx="256" cy="256" r="256" fill="#FF914D"/><path d="M40 256C122 116 390 116 472 256 390 396 122 396 40 256Z" fill="#fff" stroke="#000" stroke-width="30" stroke-linejoin="round"/><circle cx="256" cy="256" r="90" fill="#FF914D" stroke="#000" stroke-width="30"/><circle cx="256" cy="256" r="34" fill="#000"/></svg>`;

const sizes = [16, 32, 48];

export const GET: APIRoute = async () => {
  const source = new TextEncoder().encode(svg);
  const pngs = await Promise.all(
    sizes.map((size) => sharp(source, { density: 384 }).resize(size, size).png().toBuffer()),
  );

  const headerSize = 6 + 16 * sizes.length;
  const total = headerSize + pngs.reduce((sum: number, png: Uint8Array) => sum + png.length, 0);
  const out = new Uint8Array(total);
  const view = new DataView(out.buffer);
  view.setUint16(0, 0, true); // reserveret
  view.setUint16(2, 1, true); // type 1 = ikon
  view.setUint16(4, sizes.length, true);

  let offset = headerSize;
  pngs.forEach((png: Uint8Array, i: number) => {
    const at = 6 + 16 * i;
    out[at] = sizes[i]; // bredde
    out[at + 1] = sizes[i]; // højde
    view.setUint16(at + 4, 1, true); // farveplaner
    view.setUint16(at + 6, 32, true); // bit pr. pixel
    view.setUint32(at + 8, png.length, true);
    view.setUint32(at + 12, offset, true);
    out.set(png, offset);
    offset += png.length;
  });

  return new Response(out, { headers: { 'Content-Type': 'image/x-icon' } });
};
