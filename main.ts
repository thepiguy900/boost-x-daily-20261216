// Copy the X post list from the entry repository into the grader output directory.
// Outside the grader, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR replace /bot and /output.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true, mode: 0o755 });
const posts = JSON.parse(readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8'));
if (!posts || !Array.isArray(posts.posts) || posts.posts.length < 1 || posts.posts.length > 4) {
  console.error('POSTS.json must contain a posts array with 1 to 4 addresses');
  process.exit(1);
}
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
