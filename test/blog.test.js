// The blog: its index lists every post, newest first, each post's cartoons
// exist with alt text that is their SVG title, and tools/blog.js reads the
// facts of a period from Git.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { blogFacts, blogNotes, reportRows } from '../tools/blog.js';
import { assert } from './helpers.js';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const BLOG = join(ROOT, 'blog');
const fullHistory = () => {
  try {
    return execFileSync('git', ['-C', ROOT, 'rev-parse', '--is-shallow-repository'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim() === 'false';
  } catch {
    return false;
  }
};
const posts = () => readdirSync(BLOG).filter((name) => /^\d{4}-\d{2}-\d{2}-[a-z0-9-]+\.md$/.test(name)).sort().reverse();

export const tests = {
  'the blog index lists every post, newest first'() {
    const index = readFileSync(join(BLOG, 'README.md'), 'utf8');
    const listed = [...index.matchAll(/^- \[[^\]]+\]\((\d{4}-\d{2}-\d{2}-[a-z0-9-]+\.md)\)/gm)].map((m) => m[1]);
    assert.ok(posts().length > 0);
    assert.deepEqual(listed, posts());
  },

  'every blog post has a title, a period line and cartoons whose alt text is their title'() {
    for (const post of posts()) {
      const text = readFileSync(join(BLOG, post), 'utf8');
      const day = post.slice(0, 10);
      assert.match(text, /^# \S.*\n\n\*[^*\n]+\*\n/, post);
      assert.ok(existsSync(join(BLOG, 'cartoons', `${day}.js`)), `${post}: blog/cartoons/${day}.js`);
      const images = [...text.matchAll(/!\[([^\]]+)\]\(([^)]+\.svg)\)/g)];
      assert.ok(images.length > 0, post);
      for (const [, alt, src] of images) {
        assert.ok(src.startsWith(`../assets/blog/${day}/`), `${post}: ${src}`);
        const svg = join(dirname(join(BLOG, post)), src);
        assert.ok(existsSync(svg), `${post}: ${src}`);
        assert.equal(/<title>([^<]*)<\/title>/.exec(readFileSync(svg, 'utf8'))?.[1], alt, `${post}: ${src}`);
      }
    }
  },

  'tools/blog.js reads the test report and the facts of a period'() {
    const rows = reportRows('| Suite | Cases | Passed | Result | Time |\n| npm test: unit tests | 1,185 | 1,184 | ❌ 1 failed | 66.01 s |\n| **Total** | **9349** | **9324** | **99.7% ok** | **204.64 s** |\n');
    assert.deepEqual(rows.get('npm test: unit tests'), { cases: 1185, passed: 1184 });
    assert.deepEqual(rows.get('Total'), { cases: 9349, passed: 9324 });
    assert.throws(() => blogFacts({ since: '26 November' }), /YYYY-MM-DD/);
    // A shallow clone, as CI checks out, has no history of the period.
    if (!fullHistory()) return;
    // A closed period, whose facts no later commit changes.
    const notes = blogNotes(blogFacts({ since: '2026-11-26', until: '2026-12-01' }));
    assert.match(notes, /^- Versions: 0\.9\.1 to 0\.9\.45, 44 releases \(v0\.9\.2 to v0\.9\.45\)$/m);
    assert.match(notes, /^- Examples: 163 to 218$/m);
    assert.match(notes, /\| Total \| 9,324 \/ 9,349 \| 12,954 \/ 12,954 \|\n\n## Commits/);
  },
};
