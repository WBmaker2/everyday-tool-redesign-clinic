import { readdir, readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';

const roots = ['src', 'tests', 'e2e', 'scripts'];
const extensions = new Set(['.ts', '.tsx', '.css', '.mjs']);
const failures = [];

async function walk(path) {
  for (const entry of await readdir(path, { withFileTypes: true })) {
    const file = join(path, entry.name);
    if (entry.isDirectory()) await walk(file);
    else if (extensions.has(extname(file))) {
      const lines = (await readFile(file, 'utf8')).split(/\r?\n/).length;
      if (lines >= 500) failures.push(`${file}: ${lines}줄`);
    }
  }
}

for (const root of roots) await walk(root).catch(() => undefined);
if (failures.length) {
  console.error(`500줄 이상 코드 파일:\n${failures.join('\n')}`);
  process.exit(1);
}
console.log('모든 코드 파일이 500줄 미만입니다.');
