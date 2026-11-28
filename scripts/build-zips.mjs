// Packs each project's photos into public/downloads/<slug>.zip for the
// "Download all images" button on its case study page.
// Project photos are named <slug>-01.jpg, <slug>-02.jpg, ... in public/images/projects/.
// Runs automatically before `npm run dev` and `npm run build`.
import { zipSync } from 'fflate';
import { mkdir, readdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';

const DIR = 'public/images/projects';
const OUT = 'public/downloads';

const groups = new Map();
for (const file of (await readdir(DIR)).sort()) {
  const match = file.match(/^(.+)-(\d{2})\.jpg$/);
  if (match) groups.set(match[1], [...(groups.get(match[1]) ?? []), file]);
}

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

for (const [slug, files] of groups) {
  const entries = {};
  for (const file of files) entries[`adash-${file}`] = [await readFile(path.join(DIR, file)), { level: 0 }];
  // JPEGs are already compressed, so files are stored as they are.
  await writeFile(path.join(OUT, `${slug}.zip`), zipSync(entries));
}

const sizes = await Promise.all([...groups.keys()].map((slug) => stat(path.join(OUT, `${slug}.zip`))));
const total = sizes.reduce((sum, s) => sum + s.size, 0);
console.log(`Packed ${groups.size} project downloads (${(total / 1e6).toFixed(1)} MB).`);
