import sharp from 'sharp';
import { mkdir, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourceRoot = path.join(projectRoot, 'assets');
const outputRoot = path.join(sourceRoot, 'optimized');

// Only images imported by the React UI are optimized. Original assets stay untouched.
const usedImages = [
  { source: 'movimento/maria/mariastckersalt.png', key: 'mariastckersalt.png' },
  { source: 'movimento/maria/maria-talk.png', key: 'maria-talk.png' },
  { source: 'quizz/mariawuw.png', key: 'mariawuw.png' },
  { source: 'quizz/milenahappystcker.png', key: 'milenahappystcker.png' },
  { source: 'movimento/milena/milena-vogal.png', key: 'milena-vogal.png' },
  { source: 'movimento/milena/milenawow.png', key: 'milenawow.png' },
  { source: 'movimento/geovana/geovana-smile-nobg.png', key: 'geovana-smile-nobg.png' },
  { source: 'movimento/geovana/geovana-talk.png', key: 'geovana-talk.png' },
  { source: 'quizz/geovana-wow.png', key: 'geovana-wow.png' },
  { source: 'movimento/maria/maria-aceno.png', key: 'maria-aceno.png' },
  { source: 'fundos/fundo-juventude-viva.jpg', key: 'fundos/fundo-juventude-viva.jpg' },
  { source: 'fundos/fundo-herdeiros-da-terra.jpg', key: 'fundos/fundo-herdeiros-da-terra.jpg' },
];

await mkdir(outputRoot, { recursive: true });

const manifestEntries = [];
const report = [];
let importIndex = 0;

for (const { source, key } of usedImages) {
  const sourcePath = path.join(sourceRoot, source);
  const metadata = await sharp(sourcePath).metadata();
  const originalBytes = (await stat(sourcePath)).size;
  const isPoster = key === 'maria-aceno.png';
  const isEditorialBackground = key.startsWith('fundos/');
  const widths = isPoster
    ? [780]
    : isEditorialBackground
      ? [640, 1280, 1920]
      : metadata.width <= 300
      ? [metadata.width]
      : [...new Set([260, 520, 780].filter((width) => width < metadata.width).concat(metadata.width < 780 ? [metadata.width] : []))];
  const variants = { avif: [], webp: [] };

  for (const width of widths) {
    const suffix = isPoster ? '' : `-${width}`;
    for (const format of isPoster ? ['webp'] : ['avif', 'webp']) {
      const outputName = `${path.parse(key).name}${suffix}.${format}`;
      const outputPath = path.join(outputRoot, outputName);
      const pipeline = sharp(sourcePath).resize({
        width,
        fit: 'inside',
        withoutEnlargement: true,
        kernel: sharp.kernel.lanczos3,
      });

      if (format === 'avif') {
        await pipeline.avif({ quality: 72, effort: 7, chromaSubsampling: '4:4:4' }).toFile(outputPath);
      } else {
        await pipeline.webp({ quality: 90, alphaQuality: 100, effort: 6, smartSubsample: false }).toFile(outputPath);
      }

      const outputBytes = (await stat(outputPath)).size;
      const variable = `optimizedImage${importIndex++}`;
      manifestEntries.push({ variable, outputName });
      variants[format].push({ variable, width, bytes: outputBytes, filename: outputName });
    }
  }

  report.push({
    original: key,
    source,
    originalBytes,
    width: metadata.width,
    height: metadata.height,
    hasAlpha: metadata.hasAlpha,
    isPoster,
    variants,
  });
}

const imports = manifestEntries
  .map(({ variable, outputName }) => `import ${variable} from './${outputName}';`)
  .join('\n');
const imageMap = report
  .filter((entry) => !entry.isPoster)
  .map((entry) => {
    const avif = entry.variants.avif.map(({ variable, width }) => `{ src: ${variable}, width: ${width} }`).join(', ');
    const webp = entry.variants.webp.map(({ variable, width }) => `{ src: ${variable}, width: ${width} }`).join(', ');
    return `  '${entry.original}': { avif: [${avif}], webp: [${webp}] },`;
  })
  .join('\n');
const poster = report.find((entry) => entry.isPoster).variants.webp[0].variable;
const manifest = `${imports}\n\nexport const optimizedImages = {\n${imageMap}\n};\n\nexport const optimizedPoster = ${poster};\n`;

await writeFile(path.join(outputRoot, 'manifest.js'), manifest, 'utf8');
await writeFile(path.join(outputRoot, 'report.json'), `${JSON.stringify(report, null, 2)}\n`, 'utf8');

const totals = report.flatMap((entry) =>
  entry.isPoster
    ? entry.variants.webp
    : entry.variants.avif.slice(0, 1),
);
console.log(`Generated ${manifestEntries.length} derivatives in ${path.relative(projectRoot, outputRoot)}.`);
console.log(`Source bytes: ${report.reduce((sum, entry) => sum + entry.originalBytes, 0)}.`);
console.log(`Smallest-variant bytes for first choice (poster WebP): ${totals.reduce((sum, entry) => sum + entry.bytes, 0)}.`);
