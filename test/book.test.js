// The book is the stake in the ground: it names every statement, input,
// output format, profile and entry point eyemind has, and the public
// descriptions agree with it. It opens with a title box and the contents; each scene script
// draws cartoons the book shows, with alt text that is their SVG title and a
// visible caption; every chapter ends with its historical background; and
// every link to an example, a deck, the playground or a document of the site
// resolves, so the book notices when what it names goes.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { HELP } from '../src/cli.js';
import { OUTPUT_FORMATS, RDF_PROFILES } from '../src/formats.js';
import { assert, slug } from './helpers.js';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const SITE = 'https://eyereasoner.github.io/eyemind/';
const read = (path) => readFileSync(join(ROOT, path), 'utf8');
const book = () => read('BOOK.md');

// The anchor GitHub and the site's kramdown give a heading.
const anchors = (path) => new Set([...read(path).replace(/^```[\s\S]*?^```/gm, '').matchAll(/^#{1,6} (.+)$/gm)].map(([, title]) => slug(title)));

// The file of the repository a page of the site is rendered from.
function sitePage(path) {
  if (path === '') return 'README.md';
  if (path.endsWith('/')) return [`${path}README.md`, `${path}index.html`].find((file) => existsSync(join(ROOT, file))) ?? `${path}README.md`;
  return [`${path}.md`, `${path}.html`, path].find((file) => existsSync(join(ROOT, file))) ?? `${path}.md`;
}

export const tests = {
  'the book names every statement, input, output format, profile and entry point'() {
    const text = book();
    const statements = JSON.parse(/const STATEMENT_NAMES = (\[[^\]]*\])/.exec(read('src/lang.js'))[1].replace(/'/g, '"'));
    for (const name of statements) assert.ok(text.includes(`\`${name}(`), `the book shows the statement ${name}`);
    // The extensions the command reads, as its help lists them.
    const extensions = [...new Set(HELP.split('Usage:')[1].split('  -p,')[0].match(/(?<![\w/])\.[a-z0-9]+\b/g))];
    assert.ok(extensions.length > 10);
    for (const extension of extensions) assert.ok(text.includes(`\`${extension}\``), `the book names ${extension} files`);
    for (const format of OUTPUT_FORMATS) assert.ok(text.includes(`\`${format}\``), `the book names the output format ${format}`);
    for (const profile of [...RDF_PROFILES, 'odrl']) assert.ok(text.includes(`\`--${profile}\``), `the book names --${profile}`);
    for (const entry of Object.keys(JSON.parse(read('package.json')).exports)) {
      const name = entry === '.' ? 'eyemind' : `eyemind/${entry.slice(2)}`;
      if (entry !== './package.json') assert.ok(text.includes(`\`${name}\``) || text.includes(`'${name}'`), `the book names ${name}`);
    }
  },

  'the public descriptions agree, and no page links the guides the book replaced'() {
    const { description } = JSON.parse(read('package.json'));
    assert.ok(JSON.parse(read('.zenodo.json')).description.startsWith(description));
    const readme = read('README.md').split('\n\n').find((paragraph) => paragraph.startsWith('eyemind is ')).replace(/\n/g, ' ');
    assert.ok(readme.includes(description.replace(/^A /, '')), 'the README opens with the package description');
    const pages = ['README.md', 'BOOK.md', 'AGENTS.md', 'LS-SPEC.md', 'LE-SPEC.md', 'PL-SPEC.md', 'DL-SPEC.md', 'MD-SPEC.md', 'N3-SPEC.md', '_layouts/default.html',
      ...['playground', 'examples', 'examples/deck', 'ls-conformance', 'le-conformance', 'pl-conformance', 'dl-conformance', 'md-conformance', 'n3-conformance', 'src', 'tools']
        .flatMap((dir) => readdirSync(join(ROOT, dir)).filter((name) => /\.(md|html|js)$/.test(name)).map((name) => `${dir}/${name}`))];
    for (const path of pages) assert.doesNotMatch(read(path), /(?:eyemind|\.\.)\/guides\//, `${path} links the guides`);
  },

  'the book, the tutorial and the paper open with a title box like the specifications, at the package version'() {
    const { version } = JSON.parse(read('package.json'));
    for (const [text, title] of [[book(), /^Title: {6}The art of eyemind\b/m], [read('TUTORIAL.md'), /^Title: {6}From data to proof\b/m], [read('PAPER.md'), /^Title: {6}Answers that can be checked\b/m]]) {
      const box = /^# .+\n\n```text\n([\s\S]*?)\n```\n/.exec(text)?.[1] ?? '';
      assert.match(box, title);
      assert.match(box, new RegExp(`^Version: {4}eyemind ${version.replace(/\./g, '\\.')}$`, 'm'));
      assert.match(box, /^Author: {5}Jos De Roo /m);
      assert.match(box, /^Date: {7}\d{4}-\d{2}-\d{2}$/m);
      assert.deepEqual(box.split('\n').slice(2, 4), /^Date: .+\nAuthor: .+$/m.exec(read('LS-SPEC.md'))[0].split('\n'), 'the date and author lines of the specifications');
    }
  },

  'the book shows every cartoon of its scene scripts, with alt text and a visible caption'() {
    const text = book();
    const images = [...text.matchAll(/!\[([^\]]+)\]\(([^)]+\.svg)\)/g)];
    assert.ok(images.length > 0);
    for (const [markup, alt, src] of images) {
      assert.match(src, /^assets\/book\/[a-z0-9-]+\/[a-z0-9-]+\.svg$/, src);
      assert.ok(existsSync(join(ROOT, src)), src);
      assert.equal(/<title>([^<]*)<\/title>/.exec(read(src))?.[1], alt, src);
      const below = text.slice(text.indexOf(markup) + markup.length);
      assert.match(below, /^\n\n<p aria-hidden="true"><em>[^\n]+<\/em><\/p>\n/, `caption for ${src}`);
    }
    // Every frame is shown, and drawn by the scene script of its directory.
    const shown = new Set(images.map(([, , src]) => src));
    const scripts = readdirSync(join(ROOT, 'book', 'cartoons')).map((name) => name.replace(/\.js$/, '')).sort();
    assert.deepEqual(readdirSync(join(ROOT, 'assets', 'book')).sort(), scripts);
    for (const topic of scripts) {
      const script = read(`book/cartoons/${topic}.js`);
      assert.ok(script.includes(`assets/book/${topic}/`), `book/cartoons/${topic}.js writes assets/book/${topic}/`);
      for (const file of readdirSync(join(ROOT, 'assets', 'book', topic))) {
        assert.ok(shown.has(`assets/book/${topic}/${file}`), `BOOK.md does not show assets/book/${topic}/${file}`);
      }
    }
    assert.ok(!existsSync(join(ROOT, 'guides')) && !existsSync(join(ROOT, 'assets', 'guides')), 'the book replaces the guides');
  },

  'every chapter ends with its historical background and the contents list the chapters'() {
    const text = book();
    const chapters = text.split('\n# Part V ')[0].split(/^(?=## \d+\. )/m).slice(1).map((chapter) => chapter.split(/^# /m)[0]);
    assert.ok(chapters.length > 0);
    for (const chapter of chapters) {
      const title = /^## (.+)$/m.exec(chapter)[1];
      const sections = [...chapter.matchAll(/^### (.+)$/gm)].map(([, heading]) => heading);
      assert.match(sections.at(-1), /^[\d.]+ Historical background$/, `${title} ends with its historical background`);
      assert.match(chapter.split(' Historical background\n')[1], /\]\(https:\/\//, `${title}: the background cites its sources`);
    }
    // The contents open the book, and list every part, chapter and section in
    // order; chapters count on through the parts and sections within a chapter.
    const outline = text.replace(/^```[\s\S]*?^```/gm, '');
    assert.match(outline, /^# .+\s+## Contents\n/, 'the contents come first');
    const listed = [...outline.split('## Contents\n')[1].split(/^#/m)[0].matchAll(/^ *- \[(.+)\]\(#([^)]+)\)$/gm)];
    const headings = [...outline.matchAll(/^(#{1,3}) (.+)$/gm)].slice(2);
    assert.deepEqual(listed.map(([, title]) => title), headings.map(([, , title]) => title));
    for (const [, title, anchor] of listed) assert.equal(anchor, slug(title), title);
    let chapter = 0, section = 0;
    for (const [, level, title] of headings) {
      if (level === '##' && (chapter || /^\d/.test(title))) {
        [chapter, section] = [chapter + 1, 0];
        assert.ok(title.startsWith(`${chapter}. `), title);
      } else if (level === '###' && chapter) assert.ok(title.startsWith(`${chapter}.${++section} `), title);
    }
  },

  'every link of the book and the tutorial to the site, an example or itself resolves'() {
    const examples = new Set(JSON.parse(read('examples/manifest.json')).map(({ name }) => name));
    // A link shown as code is an example of a link.
    const links = ['BOOK.md', 'TUTORIAL.md'].flatMap((path) => [...read(path).replace(/^```[\s\S]*?^```/gm, '').replace(/`[^`\n]+`/g, '').matchAll(/\]\(([^)\s]+)\)/g)].map(([, target]) => [path, target]));
    for (const [path, target] of links) {
      if (target.endsWith('.svg')) continue;
      const where = `${path}: ${target}`;
      let file, fragment;
      if (target.startsWith(SITE)) {
        const [place, hash = ''] = target.slice(SITE.length).split('#');
        const page = place.split('?')[0];
        if (page === 'playground/' && hash.startsWith('example=')) {
          // The link can also choose the output and its format.
          const chosen = new URLSearchParams(hash), choices = { mode: chosen.get('mode'), format: chosen.get('to') };
          assert.ok(examples.has(chosen.get('example')), `${where}: no such example`);
          for (const [name, value] of Object.entries(choices)) assert.ok(value === null || read('playground/index.html').includes(`name="${name}" value="${value}"`), `${where}: no such ${name}`);
          continue;
        }
        [file, fragment] = [sitePage(page), hash];
      } else if (target.startsWith('https://github.com/eyereasoner/eyemind/blob/main/')) {
        [file, fragment] = target.slice('https://github.com/eyereasoner/eyemind/blob/main/'.length).split('#');
      } else if (target.startsWith('#')) {
        [file, fragment] = [path, target.slice(1)];
      } else {
        assert.match(target, /^https:\/\//, `${where}: link examples, decks and documents through ${SITE}`);
        continue;
      }
      assert.ok(existsSync(join(ROOT, file)), `${where}: ${file} does not exist`);
      if (fragment && file.endsWith('.md')) assert.ok(anchors(file).has(fragment), `${where}: #${fragment} names no heading of ${file}`);
      if (file.startsWith('examples/deck/')) assert.ok(examples.has(file.slice('examples/deck/'.length, -3)), `${where}: no such example`);
    }
  },

  'links to the book from other documents name its headings'() {
    const documents = ['README.md', 'TUTORIAL.md', 'PAPER.md', 'LS-SPEC.md', 'LE-SPEC.md', 'PL-SPEC.md', 'DL-SPEC.md', 'MD-SPEC.md', 'N3-SPEC.md', 'dl-conformance/README.md', 'md-conformance/README.md', 'n3-conformance/README.md', 'ls-conformance/README.md',
      ...readdirSync(join(ROOT, 'examples', 'deck')).map((name) => `examples/deck/${name}`)];
    const headings = anchors('BOOK.md');
    for (const path of documents) {
      for (const [, hash] of read(path).matchAll(/\]\(https:\/\/eyereasoner\.github\.io\/eyemind\/BOOK(?:#([^)]+))?\)/g)) {
        if (hash) assert.ok(headings.has(hash), `${path}: #${hash} names no heading of BOOK.md`);
      }
      assert.doesNotMatch(read(path), /eyemind\/guides\b/, `${path} links the guides`);
    }
  },
};
