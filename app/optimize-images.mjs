import sharp from 'sharp';
import { readdir, stat } from 'fs/promises';
import { join, extname, basename } from 'path';

const imagesDir = './public/images';
const files = await readdir(imagesDir);

for (const file of files) {
  const ext = extname(file).toLowerCase();
  if (ext !== '.png' && ext !== '.jpg' && ext !== '.jpeg') continue;

  const inputPath = join(imagesDir, file);
  const info = await stat(inputPath);
  const sizeMB = (info.size / 1024 / 1024).toFixed(2);

  const outputName = basename(file, ext) + '.webp';
  const outputPath = join(imagesDir, outputName);

  await sharp(inputPath)
    .webp({ quality: 80 })
    .toFile(outputPath);

  const outInfo = await stat(outputPath);
  const outSizeMB = (outInfo.size / 1024 / 1024).toFixed(2);
  const savings = ((1 - outInfo.size / info.size) * 100).toFixed(0);

  console.log(`${file} (${sizeMB}MB) -> ${outputName} (${outSizeMB}MB) [${savings}% smaller]`);
}

console.log('\nDone! You can now delete the original PNG/JPG files.');
