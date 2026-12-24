import { renderVideo } from '@revideo/renderer';
import fs from 'node:fs';
import path from 'node:path';

const slug = (process.argv[2] ?? 'tile-palette-antes-depois').replace(/\.ts$/, '');
const projectFile = path.resolve(import.meta.dirname, 'projects', `${slug}.ts`);

if (!fs.existsSync(projectFile)) {
  console.error(`Project not found: src/projects/${slug}.ts`);
  process.exit(1);
}

const outDir = path.resolve(import.meta.dirname, '..', 'out');
fs.mkdirSync(outDir, { recursive: true });

console.log(`Rendering Revideo project "${slug}" -> videos/out/${slug}.mp4 ...`);
const outPath = await renderVideo({
  projectFile,
  settings: {
    outDir,
    outFile: `${slug}.mp4`,
    logProgress: true,
    workers: 1,
  },
});

const sizeKb = Math.round(fs.statSync(outPath).size / 1024);
console.log(`Saved ${path.relative(process.cwd(), outPath)} (${sizeKb} KB)`);
