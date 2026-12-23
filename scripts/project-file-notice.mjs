// SessionStart hook. Prints a reminder only if PROJECT.md carries the keel marker.
// Its content is never passed to the model by this script.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.env.CLAUDE_PROJECT_DIR || process.cwd();
try {
  if (readFileSync(join(dir, 'PROJECT.md'), 'utf8').includes('<!-- keel -->')) {
    console.log('This folder has a keel PROJECT.md. Before working, load the keel skill, then read PROJECT.md and resume from the next step.');
  }
} catch {
  // no PROJECT.md: stay silent
}
