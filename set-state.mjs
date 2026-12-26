import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const mode = process.argv[2] === 'walk' ? 'walk' : 'idle';
const stateFile = path.join(dir, '.state');
const src = path.join(dir, 'assets', `gemini-chan-${mode}.svg`);
const dst = path.join(dir, 'assets', 'gemini-chan.svg');

try {
  const current = fs.existsSync(stateFile) ? fs.readFileSync(stateFile, 'utf8').trim() : '';
  if (current !== mode) {
    fs.copyFileSync(src, dst);
    fs.writeFileSync(stateFile, mode);
  }
} catch {
  // Never block agent execution on a visual state update
}
