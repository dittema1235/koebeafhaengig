import sharp from 'sharp';
import { readFile } from 'node:fs/promises';

// Laver en let udgave af portrættet, når sitet bygges.
// Originalen (public/billeder/ditte.png) bliver ikke ændret.
export async function GET() {
  const original = await readFile('public/billeder/ditte-forfatter.webp');
  const body = await sharp(original).webp({ quality: 82 }).toBuffer();
  return new Response(body, { headers: { 'Content-Type': 'image/webp' } });
}
