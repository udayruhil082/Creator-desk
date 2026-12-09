// Syntax-checks every JavaScript file in web/js so a typo can never reach the live site.
import { readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
const dir = 'web/js';
let bad = 0;
for (const f of readdirSync(dir).filter(n => n.endsWith('.js'))) {
  try { execFileSync(process.execPath, ['--check', join(dir, f)], { stdio: 'pipe' }); console.log('ok  ', f); }
  catch (e) { bad++; console.error('FAIL', f, '\n' + e.stderr); }
}
process.exit(bad ? 1 : 0);
