import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';

const root = new URL('../tgcloud/', import.meta.url).pathname;
const allowedBare = new Set(['sdk', 'sdk/db', 'sdk/api', 'sdk/fetch']);
const errors = [];
let checked = 0;

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (['handlers', 'endpoints', 'lib'].includes(entry.name) || relative(root, path).startsWith('lib/')) {
        await walk(path);
      } else {
        errors.push(`Unexpected directory inside tgcloud/: ${relative(root, path)}`);
      }
      continue;
    }
    if (!entry.isFile() || !entry.name.endsWith('.js')) {
      errors.push(`Only .js modules may be deployed: ${relative(root, path)}`);
      continue;
    }
    checked += 1;
    const source = await readFile(path, 'utf8');
    const imports = [...source.matchAll(/\b(?:import|export)\s+(?:[^'";]*?\s+from\s*)?['"]([^'"]+)['"]/g)];
    for (const [, specifier] of imports) {
      if (specifier.startsWith('.')) {
        if (!specifier.endsWith('.js')) errors.push(`${relative(root, path)}: relative import must end in .js (${specifier})`);
      } else if (!allowedBare.has(specifier)) {
        errors.push(`${relative(root, path)}: unsupported runtime import (${specifier})`);
      }
    }
    if (/\bprocess\.env\b|\bnode:|from\s+['"](?:fs|path|crypto|http|https|os|child_process|buffer)['"]/.test(source)) {
      errors.push(`${relative(root, path)}: Node environment or built-in API is not allowed in Serverless runtime`);
    }
  }
}

await walk(root);
if (errors.length) {
  console.error(errors.map((e) => `✗ ${e}`).join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Serverless static check passed (${checked} modules).`);
}
