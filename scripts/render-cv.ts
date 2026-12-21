import { mkdir, writeFile } from 'node:fs/promises';
import { renderCvImage } from '../src/lib/cv/renderer';

const png = await renderCvImage();
await mkdir('dist', { recursive: true });
await writeFile('dist/cv.png', png);

console.log(`Rendered dist/cv.png (${Math.round(png.byteLength / 1024)} KB)`);
