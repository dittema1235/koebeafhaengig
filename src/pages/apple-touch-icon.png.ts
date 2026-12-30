import type { APIRoute } from 'astro';
import sharp from 'sharp';

// Ikon til iPhone/iPad-hjemmeskærmen: samme øje som favicon.svg, men på helt orange baggrund
// (iOS runder selv hjørnerne), og lidt mindre, så intet bliver skåret af.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="#FF914D"/><g transform="translate(256 256) scale(.82) translate(-256 -256)"><path d="M40 256C122 116 390 116 472 256 390 396 122 396 40 256Z" fill="#fff" stroke="#000" stroke-width="30" stroke-linejoin="round"/><circle cx="256" cy="256" r="90" fill="#FF914D" stroke="#000" stroke-width="30"/><circle cx="256" cy="256" r="34" fill="#000"/></g></svg>`;

export const GET: APIRoute = async () => {
  const png = await sharp(new TextEncoder().encode(svg), { density: 384 })
    .resize(180, 180)
    .png()
    .toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
