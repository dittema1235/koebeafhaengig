import sharp from 'sharp';
import { readFile } from 'node:fs/promises';

// Let JPEG-udgave af portrættet til deling på sociale medier (og:image).
export async function GET() {
  const original = await readFile('public/billeder/ditte-kontor-1-deling-kilde.webp');
  const body = await sharp(original).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
  return new Response(body, { headers: { 'Content-Type': 'image/jpeg' } });
}
