import sharp from 'sharp';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = join(__dirname, '..');

const size = 512; // Très haute résolution

// Créer un masque circulaire SVG
const circleMask = Buffer.from(`
  <svg width="${size}" height="${size}">
    <circle cx="${size/2}" cy="${size/2}" r="${size/2}" fill="white"/>
  </svg>
`);

async function generateFavicon() {
  const inputPath = join(rootDir, 'public', 'img', 'profile.png');
  const outputPath = join(rootDir, 'app', 'icon.png');

  await sharp(inputPath)
    .resize(size, size, {
      fit: 'cover',
      position: 'center'
    })
    .composite([{
      input: circleMask,
      blend: 'dest-in'
    }])
    .png({
      quality: 100,
      compressionLevel: 9
    })
    .toFile(outputPath);

  console.log(`Favicon circulaire créé: ${outputPath} (${size}x${size}px)`);
}

generateFavicon().catch(console.error);
