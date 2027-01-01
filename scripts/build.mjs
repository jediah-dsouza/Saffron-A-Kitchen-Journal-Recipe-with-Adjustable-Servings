import { cp, copyFile, mkdir, rm } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outputDirectory = resolve(projectRoot, 'dist');

await rm(outputDirectory, { recursive: true, force: true });
await mkdir(outputDirectory, { recursive: true });

for (const file of ['index.html', 'styles.css', 'app.js', 'recipe.mjs']) {
  await copyFile(resolve(projectRoot, file), resolve(outputDirectory, file));
}

await cp(resolve(projectRoot, 'assets'), resolve(outputDirectory, 'assets'), { recursive: true });
await copyFile(
  resolve(projectRoot, 'public/manus-routes.json'),
  resolve(outputDirectory, 'manus-routes.json'),
);

console.log(`Static site assembled in ${outputDirectory}`);
