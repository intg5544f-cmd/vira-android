
import {
  mkdir,
  rm,
  readdir,
  readFile,
  writeFile
} from 'node:fs/promises';

import path from 'node:path';
import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const run = (command, args) => {
  const result = spawnSync(command, args, {
    stdio: 'inherit',
    shell: process.platform === 'win32'
  });

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
};

const archive = 'source/VIRA_3.0_Starter.zip';

if (!existsSync(archive)) {
  console.error(`Missing ${archive}`);
  process.exit(1);
}

async function findIndex(dir) {
  const entries = await readdir(dir, {
    withFileTypes: true
  });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isFile() && entry.name === 'index.html') {
      return fullPath;
    }

    if (entry.isDirectory()) {
      const found = await findIndex(fullPath);
      if (found) return found;
    }
  }

  return null;
}

await rm('www', {
  recursive: true,
  force: true
});

await mkdir('www', {
  recursive: true
});

run('unzip', [
  '-q',
  '-o',
  archive,
  '-d',
  'www'
]);

const indexPath = await findIndex('www');

if (!indexPath) {
  console.error('ERROR: No index.html found inside ZIP.');
  process.exit(1);
}

const webDir = path
  .relative(process.cwd(), path.dirname(indexPath))
  .split(path.sep)
  .join('/');

console.log('Web application found at:', webDir);

const config = JSON.parse(
  await readFile('capacitor.config.json', 'utf8')
);

config.webDir = webDir;

await writeFile(
  'capacitor.config.json',
  JSON.stringify(config, null, 2)
);

if (!existsSync('android')) {
  run('npx', ['cap', 'add', 'android']);
}

run('npx', ['cap', 'sync', 'android']);

console.log('VIRA Android project prepared successfully.');
