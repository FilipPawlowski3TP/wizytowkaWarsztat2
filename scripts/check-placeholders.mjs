// Placeholder gate — łańcuchowany po `astro build` (pat. skill astro-site-build).
// Przerywa build, jeśli w plikach wynikowych pozostały niewypełnione placeholdery.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const DIST = new URL('../dist', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const ALLOWED_EXT = new Set(['.html', '.xml', '.txt', '.json']);
const FORBIDDEN = [
  /todo_/i,
  /\{\{/,
  /lorem ipsum/i,
  /example\.com/i,
];

function* walk(dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) yield* walk(full);
    else if (ALLOWED_EXT.has(extname(full))) yield full;
  }
}

let failures = 0;
for (const file of walk(DIST)) {
  const text = readFileSync(file, 'utf8');
  for (const pattern of FORBIDDEN) {
    const match = text.match(pattern);
    if (match) {
      const line = text.slice(0, match.index).split('\n').length;
      console.error(`PLACEHOLDER FOUND: ${file}:${line} → ${match[0]}`);
      failures += 1;
    }
  }
}

if (failures > 0) {
  console.error(`check-placeholders: ${failures} problem(y) — usuń placeholdery przed publikacją.`);
  process.exit(1);
}
console.log('check-placeholders: OK — brak placeholderów w dist/.');
