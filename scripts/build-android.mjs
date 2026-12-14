import { mkdir, rm } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';

const run = (command, args) => {
  const result = spawnSync(command, args, { stdio: 'inherit', shell: process.platform === 'win32' });
  if (result.status !== 0) process.exit(result.status ?? 1);
};

const archive = 'source/VIRA_3.0_Starter.zip';
if (!existsSync(archive)) {
  console.error(`Missing ${archive}. Put the VIRA 3.0 web starter ZIP at this path.`);
  process.exit(1);
}

await rm('www', { recursive: true, force: true });
await mkdir('www', { recursive: true });
run('unzip', ['-q', '-o', archive, '-d', 'www']);

if (!existsSync('www/index.html')) {
  console.error('index.html was not found at the root of the extracted web app. Check the source ZIP layout.');
  process.exit(1);
}

if (!existsSync('android')) run('npx', ['cap', 'add', 'android']);
run('npx', ['cap', 'sync', 'android']);
console.log('Android project is ready. Build a debug APK with: cd android && ./gradlew assembleDebug');
