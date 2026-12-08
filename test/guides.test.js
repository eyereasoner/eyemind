// The guides: the index lists every guide with the date of its last update,
// most recent first; each guide's cartoons exist with alt text that is their
// SVG title; and every link to an example, a deck, the playground or a
// document of the site resolves, so a guide notices when what it names goes.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { assert } from './helpers.js';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const GUIDES = join(ROOT, 'guides');
const SITE = 'https://eyereasoner.github.io/eyemind/';
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const guides = () => readdirSync(GUIDES).filter((name) => /^[a-z0-9-]+\.md$/.test(name) && name !== 'README.md').sort();
const read = (path) => readFileSync(join(ROOT, path), 'utf8');

// A date as the guides write it, 6 December 2026, as an ISO date.
const isoDate = (text) => {
  const [, day, month, year] = /^(\d{1,2}) ([A-Z][a-z]+) (\d{4})$/.exec(text) ?? [];
  assert.ok(MONTHS.includes(month), `not a date: ${text}`);
  return `${year}-${String(MONTHS.indexOf(month) + 1).padStart(2, '0')}-${day.padStart(2, '0')}`;
};

// The anchor GitHub and the site's kramdown give a heading.
const slug = (title) => title.trim().toLowerCase().replace(/[^\p{L}\p{N}_\- ]/gu, '').replace(/ /g, '-');
const anchors = (path) => new Set([...read(path).replace(/^```[\s\S]*?^```/gm, '').matchAll(/^#{1,6} (.+)$/gm)].map(([, title]) => slug(title)));

// The file of the repository a page of the site is rendered from.
function sitePage(path) {
  if (path === '') return 'README.md';
  if (path.endsWith('/')) return [`${path}README.md`, `${path}index.html`].find((file) => existsSync(join(ROOT, file))) ?? `${path}README.md`;
  return [`${path}.md`, `${path}.html`, path].find((file) => existsSync(join(ROOT, file))) ?? `${path}.md`;
}

export const tests = {
  'the guide index lists every guide with its date, the most recently updated first'() {
    const index = read('guides/README.md');
    const listed = [...index.matchAll(/^- \[([^\]]+)\]\(([a-z0-9-]+\.md)\) · updated ([^·\n]+?) ·/gm)];
    assert.ok(guides().length > 0);
    assert.deepEqual(listed.map(([, , file]) => file).sort(), guides());
    const dates = listed.map(([, title, file, date]) => {
      const guide = read(`guides/${file}`);
      assert.equal(/^# (.+)\n/.exec(guide)?.[1], title, `${file}: the index gives its title`);
      assert.equal(/^# .+\n\n\*Updated ([^*\n]+)\*\n/.exec(guide)?.[1], date, `${file}: the index gives the date of its updated line`);
      return isoDate(date);
    });
    assert.deepEqual(dates, [...dates].sort().reverse(), 'the most recently updated guide comes first');
  },

  'every guide has its scene script and cartoons with alt text and visible captions'() {
    for (const guide of guides()) {
      const topic = guide.slice(0, -3), text = read(`guides/${guide}`);
      assert.ok(existsSync(join(GUIDES, 'cartoons', `${topic}.js`)), `${guide}: guides/cartoons/${topic}.js`);
      const images = [...text.matchAll(/!\[([^\]]+)\]\(([^)]+\.svg)\)/g)];
      assert.ok(images.length > 0, guide);
      for (const image of images) {
        const [markup, alt, src] = image;
        assert.ok(src.startsWith(`../assets/guides/${topic}/`), `${guide}: ${src}`);
        const svg = join(GUIDES, src);
        assert.ok(existsSync(svg), `${guide}: ${src}`);
        assert.equal(/<title>([^<]*)<\/title>/.exec(readFileSync(svg, 'utf8'))?.[1], alt, `${guide}: ${src}`);
        const below = text.slice(image.index + markup.length);
        assert.match(below, /^\n\n<p aria-hidden="true"><em>[^\n]+<\/em><\/p>\n/, `${guide}: caption for ${src}`);
      }
      // A frame the guide no longer shows is removed with its scene.
      const shown = new Set(images.map(([, , src]) => src.split('/').pop()));
      for (const file of readdirSync(join(ROOT, 'assets', 'guides', topic))) assert.ok(shown.has(file), `${guide} does not show assets/guides/${topic}/${file}`);
    }
  },

  'every link of a guide to the site, an example or a guide resolves'() {
    const examples = new Set(JSON.parse(read('examples/manifest.json')).map(({ name }) => name));
    for (const guide of ['README.md', ...guides()]) {
      const text = read(`guides/${guide}`).replace(/^```[\s\S]*?^```/gm, '');
      for (const [, target] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
        if (target.endsWith('.svg')) continue;
        const where = `guides/${guide}: ${target}`;
        let file, fragment;
        if (target.startsWith(SITE)) {
          const [path, hash = ''] = target.slice(SITE.length).split('#');
          const page = path.split('?')[0];
          if (page === 'playground/' && hash.startsWith('example=')) {
            assert.ok(examples.has(hash.slice('example='.length)), `${where}: no such example`);
            continue;
          }
          [file, fragment] = [sitePage(page), hash];
        } else if (target.startsWith('https://github.com/eyereasoner/eyemind/blob/main/')) {
          [file, fragment] = target.slice('https://github.com/eyereasoner/eyemind/blob/main/'.length).split('#');
        } else if (target.startsWith('#')) {
          [file, fragment] = [`guides/${guide}`, target.slice(1)];
        } else if (/^[a-z0-9-]+\.md(#|$)/.test(target)) {
          const [name, hash] = target.split('#');
          [file, fragment] = [`guides/${name}`, hash];
        } else {
          assert.match(target, /^https:\/\//, `${where}: link examples, decks and documents through ${SITE}`);
          continue;
        }
        assert.ok(existsSync(join(ROOT, file)), `${where}: ${file} does not exist`);
        if (fragment && file.endsWith('.md')) assert.ok(anchors(file).has(fragment), `${where}: #${fragment} names no heading of ${file}`);
        if (file.startsWith('examples/deck/')) assert.ok(examples.has(file.slice('examples/deck/'.length, -3)), `${where}: no such example`);
      }
    }
  },

  'the guides directory holds only guides, their index and their scene scripts'() {
    for (const name of readdirSync(GUIDES)) assert.ok(name === 'cartoons' || name.endsWith('.md'), `guides/${name}`);
    for (const name of readdirSync(join(GUIDES, 'cartoons'))) assert.ok(guides().includes(name.replace(/\.js$/, '.md')), `guides/cartoons/${name} draws no guide`);
    assert.ok(!existsSync(join(ROOT, 'blog')) && !existsSync(join(ROOT, 'assets', 'blog')), 'the guides replace the blog');
  },
};
