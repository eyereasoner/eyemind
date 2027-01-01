// The playground's tests, run in a real Chrome by npm test (section
// playground) and by test/browser.mjs. Extended workflows run with the
// standalone runner or a -k filter. Each test gets the page connection and
// the URL of playground/ and opens or sets up what it needs.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { loadCases } from '../ls-conformance/run.js';
import { loadCases as loadLeCases } from '../le-conformance/run.js';
import { loadCases as loadPlCases } from '../pl-conformance/run.js';
import { loadCases as loadDlCases } from '../dl-conformance/run.js';
import { loadCases as loadMdCases } from '../md-conformance/run.js';
import { loadCases as loadN3Cases } from '../n3-conformance/run.js';
import { documentTerms, lsJsonToProof, proofToLsJson } from '../src/ls-jsonld-proofs.js';
import { encodeCborLd } from '../src/cbor-ld.js';
import { LS_JSONLD_CONTEXT } from '../src/jsonld-rules.js';
import { artifactPath, readManifest, sourceFiles } from '../tools/corpus.js';
import { dutchLe, localizedCases } from './le-languages.test.js';
import { jsonProgram } from './helpers.js';
import { serve } from './chrome.js';
import { tutorialRuns } from '../tools/tutorial.js';

const expected = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version;
const socrates = readFileSync(new URL('../examples/output/socrates.jsonld', import.meta.url), 'utf8');
const manifest = readManifest();

// Render the catalogue's headings and lists for the browser harness, which
// serves repository files without running Jekyll.
function exampleCatalog(base) {
  const source = readFileSync(new URL('../examples/README.md', import.meta.url), 'utf8');
  const content = source.slice(source.indexOf('## Contents'))
    .replace(/^## (.+)$/gm, (_, title) =>
      `<h2 id="${title.toLowerCase().replace(/[^a-z ]/g, '').replaceAll(' ', '-')}">${title}</h2>`)
    .replace(/(?:^- .+\n)+/gm, (list) => {
      const rows = list.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
        .replace(/^- (.+)$/gm, '<li>$1</li>');
      return `<ul>${rows}</ul>`;
    });
  return `<!doctype html><meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="stylesheet" href="${new URL('../assets/docs.css', base)}">
    <script defer src="${new URL('../assets/examples.js', base)}"></script>
    <main class="documentation"><article>${content}</article></main>`;
}

// What the tests do with the page.
export function driver(page) {
  const { command, evaluate } = page;
  async function duringNavigation(expression) {
    try {
      return await evaluate(expression);
    } catch (error) {
      // Chrome can discard an evaluation when it replaces the document.
      const message = error.cause?.message;
      if (message !== 'Inspected target navigated or closed' &&
          message !== 'Cannot find default execution context' &&
          message !== 'Cannot find context with specified id') throw error;
      return false;
    }
  }
  async function until(expression, what, ms = 30000, read = evaluate) {
    const end = Date.now() + ms;
    while (Date.now() < end) {
      if (await read(expression)) return;
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
    const status = await read("document.getElementById('status')?.textContent ?? ''");
    throw new Error(`timed out waiting for ${what}${status ? ': ' + status : ''}`);
  }
  return {
    until,
    async open(url, width = 1280, mobile = false) {
      await command('Emulation.setDeviceMetricsOverride', { width, height: mobile ? 900 : 1000, deviceScaleFactor: 1, mobile });
      // A fresh document each time: a navigation that changes only the
      // fragment would keep the previous page until it reloads itself.
      await command('Page.navigate', { url: 'about:blank' });
      await until("location.href === 'about:blank'", 'a blank page', 30000, duringNavigation);
      await command('Page.navigate', { url });
      await until("document.readyState === 'complete' && !!document.getElementById('status') && /^(Ready|Could|Done|Failed|Contradiction|Proof not)/.test(document.getElementById('status').textContent)", 'the page', 30000, duringNavigation);
    },
    async follow(selector, url) {
      await duringNavigation(`document.querySelector(${JSON.stringify(selector)}).click()`);
      await until(`location.href === ${JSON.stringify(url)} && document.readyState === 'complete'`, `navigation to ${url}`, 30000, duringNavigation);
    },
    status: () => evaluate("document.getElementById('status').textContent"),
    output: () => evaluate("document.getElementById('output').value"),
    // The colored input: its text, and each token with its class.
    highlighted: () => evaluate(`(() => {
      const layer = document.querySelector('.input-card .highlight');
      return { text: layer.textContent, tokens: [...layer.querySelectorAll('span')].map((span) => [span.className, span.textContent]) };
    })()`),
    messagesColor: () => evaluate("getComputedStyle(document.getElementById('messages')).color"),
    messages: () => evaluate("document.getElementById('messages').textContent"),
    // Prove the program, then enter the proof as the one to check.
    async enterProof(pattern = /^step\(/m) {
      await this.select('mode', '--proof');
      await this.run();
      const proof = await this.output();
      assert.match(proof, pattern);
      await this.select('mode', '--check-proof');
      await this.type('proof-input', proof);
      return proof;
    },
    async run() {
      await evaluate("document.getElementById('run').click()");
      await until("!document.getElementById('run').disabled && document.getElementById('status').textContent !== 'Running…'", 'the run');
    },
    async select(id, value) {
      await evaluate(`(() => { const el = document.getElementById(${JSON.stringify(id)}); el.value = ${JSON.stringify(value)}; el.dispatchEvent(new Event('input')); el.dispatchEvent(new Event('change')); })()`);
    },
    async type(id, text) {
      await evaluate(`(() => { const el = document.getElementById(${JSON.stringify(id)}); el.value = ${JSON.stringify(text)}; el.dispatchEvent(new Event('input')); })()`);
    },
    // The text the input's error bar marks, or null when no line is marked.
    marked: () => evaluate(`(() => {
      const frame = document.getElementById('input').parentElement;
      const bar = frame.querySelector('.error-bar');
      if (bar.hidden) return null;
      return [...frame.querySelectorAll('mark.error-line')].map((mark) => mark.textContent).join('');
    })()`),
  };
}

export const tests = [
  ['CBOR-LD programs and proofs load from binary URLs in the playground', async (page, base) => {
    const p = driver(page);
    await p.open(base);
    const loadDocument = (url) => ({ document: LS_JSONLD_CONTEXT, documentUrl: url });
    const program = encodeCborLd(jsonProgram("fact(p('a'))\nquery(p(X))"), { loadDocument });
    const inputUrl = new URL('test.cborld', base).href;
    const proofUrl = new URL('proof.cborld', base).href;
    await page.evaluate(`(() => {
      const fetchSource = window.fetch;
      window.binaryDocuments = new Map([[${JSON.stringify(inputUrl)}, ${JSON.stringify([...program])}]]);
      window.fetch = (url, options) => {
        const bytes = window.binaryDocuments.get(String(url));
        if (!bytes) return fetchSource(url, options);
        const response = new Response(Uint8Array.from(bytes), { headers: { 'content-type': 'application/cbor' } });
        Object.defineProperty(response, 'url', { value: String(url) });
        return Promise.resolve(response);
      };
    })()`);
    await p.type('input-url', inputUrl);
    await page.evaluate("document.getElementById('input-url-form').requestSubmit()");
    await p.until("document.getElementById('status').textContent === 'Inputs ready.'", 'the binary program');
    await p.select('goal', 'p(X)');
    await p.run();
    assert.match(await p.status(), /^Done · exit 0/, await p.messages());
    assert.match(await p.output(), /p\('a'\)/);
    await p.select('mode', '--proof');
    await p.run();
    const proof = encodeCborLd(proofToLsJson(await p.output()), { loadDocument });
    await page.evaluate(`window.binaryDocuments.set(${JSON.stringify(proofUrl)}, ${JSON.stringify([...proof])})`);
    await p.select('mode', '--check-proof');
    await p.type('proof-url', proofUrl);
    await page.evaluate("document.getElementById('proof-url-form').requestSubmit()");
    await p.until("document.getElementById('status').textContent === 'Inputs ready.'", 'the binary proof');
    await p.run();
    assert.match(await p.status(), /^Done · exit 0/, await p.messages());
    assert.match(await p.output(), /verdict\('checked'\)/);
  }],
  ['documentation wraps inline code without forcing Markdown source breaks', async (page, base) => {
    const { command, evaluate } = page, p = driver(page);
    await p.open(base);
    const { frameTree } = await command('Page.getFrameTree');
    // GitHub Pages can keep a Markdown source newline inside inline code.
    const template = '*een dossier* heeft voor *een onderdeel* een score van *een score*';
    const wrapped = template.replace('van ', 'van\n');
    const block = `de sjablonen zijn:\n    ${template}.`;
    await command('Page.setDocumentContent', { frameId: frameTree.frame.id, html: `<!doctype html>
      <link rel="stylesheet" href="${new URL('../assets/docs.css', base)}">
      <main class="documentation"><article>
        <p><code id="inline-template">${wrapped}</code></p>
        <pre><code id="template-block">${block}</code></pre>
      </article></main>` });
    await p.until('document.styleSheets.length === 1', 'the documentation stylesheet');
    assert.equal(await evaluate("document.getElementById('inline-template').innerText"), template);
    assert.equal(await evaluate("document.getElementById('template-block').innerText"), block);
  }],
  ['documentation tables fit the page on desktop and show their rows as cards on a phone', async (page, base) => {
    const { command, evaluate } = page, p = driver(page);
    // The widest table of the Logical English reference, as GitHub Pages renders it.
    const spec = readFileSync(new URL('../LE-SPEC.md', import.meta.url), 'utf8');
    const rows = spec.split('### 18.7 ')[1].split('\n\n').find((part) => part.startsWith('| Use | English')).split('\n');
    const cells = (row) => row.split('|').slice(1, -1).map((cell) => cell.trim()
      .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replace(/`([^`]+)`/g, '<code>$1</code>'));
    const table = `<table><thead><tr>${cells(rows[0]).map((cell) => `<th>${cell}</th>`).join('')}</tr></thead><tbody>${
      rows.slice(2).map((row) => `<tr>${cells(row).map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    for (const [width, mobile] of [[1280, false], [390, true]]) {
      await p.open(base, width, mobile);
      const { frameTree } = await command('Page.getFrameTree');
      await command('Page.setDocumentContent', { frameId: frameTree.frame.id, html: `<!doctype html>
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <link rel="stylesheet" href="${new URL('../assets/docs.css', base)}">
        <main class="documentation"><article>${table}</article></main>` });
      // A script of the content does not run; the layout's nav.js is loaded as the page loads it.
      await evaluate(`import(${JSON.stringify(String(new URL('../assets/nav.js', base)))})`);
      await p.until("document.styleSheets.length === 1 && document.querySelector('table.cards')", 'the documentation table');
      const layout = await evaluate(`(() => {
        const table = document.querySelector('article table'), cell = table.querySelector('tbody td:nth-child(3)');
        return { page: document.documentElement.scrollWidth, table: table.getBoundingClientRect().width,
          article: document.querySelector('article').clientWidth, display: getComputedStyle(table).display, label: cell.dataset.label };
      })()`);
      assert.ok(layout.page <= width, `${width}: the page scrolls sideways`);
      assert.ok(layout.table <= layout.article + 1, `${width}: the table is wider than the article`);
      assert.equal(layout.label, 'Nederlands');
      assert.equal(layout.display, mobile ? 'block' : 'table');
    }
  }],
  ['book blocks align with the text on desktop and phone', async (page, base) => {
    const { command, evaluate } = page, p = driver(page);
    for (const [width, mobile] of [[1280, false], [390, true]]) {
      await p.open(base, width, mobile);
      const { frameTree } = await command('Page.getFrameTree');
      await command('Page.setDocumentContent', { frameId: frameTree.frame.id, html: `<!doctype html>
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <link rel="stylesheet" href="${new URL('../assets/docs.css', base)}">
        <main class="documentation"><header class="masthead">The art of eyemind</header>
          <article class="book">
          <h2>Command line</h2>
          <p>Run a Logic Script program.</p>
          <div class="highlighter-rouge"><div class="highlight"><pre><code>eyemind examples/socrates.jsonld</code></pre></div></div>
          <table><thead><tr><th>Option</th><th>Meaning</th></tr></thead>
          <tbody><tr><td>--proof</td><td>Write a proof</td></tr></tbody></table>
          <figure><figcaption>Illustration</figcaption></figure>
          </article><footer>eyemind</footer></main>` });
      await p.until('document.styleSheets.length === 1', 'the book stylesheet');
      const boxes = await evaluate(`Object.fromEntries(
        ['.masthead', 'article', 'article > h2', 'article > p', 'article > .highlighter-rouge',
          'article > table', 'article > figure', 'footer'].map(selector => {
          const { left, right } = document.querySelector(selector).getBoundingClientRect();
          return [selector, { left, right }];
        }))`);
      for (const [selector, box] of Object.entries(boxes)) {
        assert.deepEqual(box, boxes.article, `${width}: ${selector} does not align with the book column`);
      }
      assert.ok(await evaluate('document.documentElement.scrollWidth <= innerWidth'), `${width}: the book scrolls sideways`);
    }
  }],
  ['the example contents jump to visible topics on desktop and phone', async (page, base) => {
    const { command, evaluate } = page, p = driver(page);
    for (const [width, mobile] of [[1280, false], [390, true]]) {
      await p.open(base, width, mobile);
      const { frameTree } = await command('Page.getFrameTree');
      await command('Page.setDocumentContent', { frameId: frameTree.frame.id, html: exampleCatalog(base) });
      await p.until("document.styleSheets.length === 1 && !!document.querySelector('.catalog-filter input')", 'the examples controls');
      assert.deepEqual(await evaluate("[...document.querySelector('.catalog-filter select').options].map(({ value }) => value)"),
        ['en', 'nl', 'pt', 'es', 'fr', 'it', 'de', 'sv', 'da', 'pl']);
      const topic = 'policy-rights-and-privacy';
      await evaluate(`document.querySelector('article a[href="#${topic}"]').click()`);
      await p.until(`(() => {
        const heading = document.getElementById('${topic}').getBoundingClientRect();
        return location.hash === '#${topic}' && heading.top >= 0 && heading.bottom <= innerHeight;
      })()`, 'the topic from the contents');
      await evaluate(`(() => {
        const search = document.querySelector('.catalog-filter input');
        search.value = 'unknown facts';
        search.dispatchEvent(new Event('input'));
        const language = document.querySelector('.catalog-filter select');
        language.value = 'pl';
        language.dispatchEvent(new Event('change'));
      })()`);
      assert.equal(await evaluate("document.querySelector('a[href$=\"/unknown-facts-pl-le\"]').closest('li').hidden"), false);
      assert.equal(await evaluate("document.querySelector('a[href$=\"/socrates-pl-le\"]').closest('li').hidden"), true);
      assert.equal(await evaluate("document.getElementById('mathematics-and-computing').hidden"), true);
      await evaluate(`(() => {
        const search = document.querySelector('.catalog-filter input');
        search.value = 'no such example';
        search.dispatchEvent(new Event('input'));
      })()`);
      assert.equal(await evaluate("document.querySelector('[role=status]').textContent"), 'No examples match your search.');
      assert.ok(await evaluate('document.documentElement.scrollWidth <= innerWidth'));
    }
  }],
  ['the playground filters examples by topic and language without replacing loaded input', async (page, base) => {
    const p = driver(page);
    for (const [width, mobile] of [[1280, false], [390, true]]) {
      await p.open(`${base}#example=socrates`, width, mobile);
      await p.type('example-search', 'unknown facts');
      await p.select('example-format', 'Logiczny Polski');
      assert.deepEqual(await page.evaluate("[...document.getElementById('examples').options].map(option => option.value)"),
        ['', 'unknown-facts-pl-le']);
      assert.equal(await page.evaluate("document.getElementById('input-source').textContent"), 'examples/socrates.jsonld + examples/data/socrates.jsonld');
      await p.select('examples', 'unknown-facts-pl-le');
      await p.until("document.getElementById('input-source').textContent === 'examples/unknown-facts-pl.le'", 'the chosen Polish example');
      await p.type('example-search', 'no such example');
      assert.equal(await page.evaluate("document.getElementById('example-matches').textContent"), 'No examples match.');
      await p.type('example-search', '');
      assert.equal(await page.evaluate("document.getElementById('examples').value"), 'unknown-facts-pl-le');
      assert.ok(await page.evaluate('document.documentElement.scrollWidth <= innerWidth'));
    }
  }],
  ['the catalog loads and socrates runs, answers a goal and checks its proof', async (page, base) => {
    const p = driver(page);
    await p.open(`${base}#example=socrates`);
    assert.equal(await page.evaluate('document.title'), 'The eyemind playground');
    assert.equal(await page.evaluate("document.querySelector('h1').textContent"), 'The eyemind playground');
    assert.match(await page.evaluate("document.querySelector('.about-card p').textContent"), /^Write facts, rules and questions .* Logic Markdown page/);
    assert.equal(await page.evaluate("document.querySelector('a[href=\"https://github.com/eyereasoner/eyemind\"]').textContent"), 'Repository ↗');
    assert.equal(await page.evaluate("document.getElementById('version').textContent"), expected);
    assert.equal(await page.evaluate("document.getElementById('examples').value"), 'socrates');
    assert.deepEqual(await page.evaluate("[...document.getElementById('examples').options].map(option => option.value).filter(Boolean).sort()"),
      manifest.map((entry) => entry.name).sort());
    // The examples are grouped by input language, Logic Script first, with
    // each Logical English language in a group of its own.
    const groups = await page.evaluate(`Object.fromEntries([...document.querySelectorAll('#examples optgroup')]
      .map((group) => [group.label, [...group.children].map((option) => option.value)]))`);
    assert.equal(Object.keys(groups)[0], 'Logic Script');
    assert.ok(groups['Logic Script'].includes('socrates'));
    assert.ok(groups['Logical English'].includes('socrates-en-le'));
    assert.ok(groups['Logisch Nederlands'].includes('socrates-nl-le'));
    assert.ok(groups['Logiczny Polski'].includes('socrates-pl-le'));
    assert.ok(groups['Logic Markdown'].includes('discount-md'));
    assert.ok(groups.Datalog.includes('routes-dl'));
    assert.ok(groups.Prolog.includes('socrates-pl') && !groups.Prolog.includes('socrates-pl-le'));
    assert.ok(groups['SPARQL RL'].includes('socrates-srl'));
    assert.ok(groups['Logic Script'].includes('family') && groups['Logic Script'].includes('age'));
    // The format filter lists Logic Script, then the inputs compiled to it.
    const formats = await page.evaluate(`[...document.getElementById('example-format').children]
      .map((child) => child.tagName === 'OPTGROUP' ? [child.label, [...child.children].map((o) => o.value)] : child.value)`);
    assert.deepEqual(formats.slice(0, 2), ['', 'Logic Script']);
    assert.equal(formats[2][0], 'Compiled to Logic Script');
    assert.ok(['Prolog', 'Notation3', 'Logical English', 'RDF'].every((label) => formats[2][1].includes(label)));
    assert.match(await page.evaluate("document.querySelector('.about-card p + p').textContent"), /^The other languages here are Logic Script.*Prolog.*Notation3/);
    assert.ok(groups['Logic Script'].includes('train-network'));
    await p.run();
    assert.match(await p.status(), /^Done · exit 0/);
    assert.equal(await p.output(), socrates);
    const mortal = "rdf(X, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/socrates#Mortal'), G)";
    await p.select('goal', mortal);
    await p.run();
    assert.equal(await p.output(), "// Answers: each instance of a goal that holds.\n" +
      "rdf(iri('http://example.org/socrates#Socrates'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/socrates#Mortal'), 'default_graph')\n");
    await p.select('goal', '');
    const proof = await p.enterProof();
    await p.run();
    assert.match(await p.output(), /verdict\('checked'\)/);
    assert.match(await page.evaluate("document.getElementById('command').textContent"), /^eyemind --check-proof proof\.js examples\/socrates\.jsonld examples\/data\/socrates\.jsonld$/);
    await p.select('mode', '');
  }],

  ['an ODRL Turtle snapshot runs, downloads as Turtle and checks its proof', async (page, base) => {
    const p = driver(page);
    await p.open(`${base}#example=handicap-card`);
    assert.equal(await page.evaluate("document.getElementById('odrl').checked"), true);
    assert.match(await page.evaluate("document.getElementById('command').textContent"), /--odrl/);
    await p.run();
    assert.match(await p.status(), /^Done · exit 0/);
    assert.equal(await p.output(), readFileSync(new URL('../examples/output/handicap-card.ttl', import.meta.url), 'utf8'));
    await page.evaluate(`(() => {
      HTMLAnchorElement.prototype.click = function () { window.savedFilename = this.download; };
      document.getElementById('save-output').click();
    })()`);
    assert.equal(await page.evaluate('window.savedFilename'), 'output.ttl');
    await page.evaluate("document.getElementById('odrl').click()");
    assert.doesNotMatch(await page.evaluate("document.getElementById('command').textContent"), /--odrl/);
    await p.run();
    assert.doesNotMatch(await p.output(), /canHappen|EvaluationReport/);
    await page.evaluate("document.getElementById('share-link').click()");
    await p.until("document.getElementById('share-url').value.includes('#state=')", 'the disabled ODRL switch');
    const withoutOdrl = await page.evaluate("document.getElementById('share-url').value");
    await p.open(withoutOdrl, 390, true);
    assert.equal(await page.evaluate("document.getElementById('odrl').checked"), false);
    await page.evaluate("document.getElementById('odrl').click()");
    await p.enterProof();
    await page.evaluate("document.getElementById('share-link').click()");
    await p.until("document.getElementById('share-url').value.includes('#state=')", 'the enabled ODRL switch and proof');
    const withOdrl = await page.evaluate("document.getElementById('share-url').value");
    await p.open(withOdrl);
    assert.equal(await page.evaluate("document.getElementById('odrl').checked"), true);
    await p.run();
    assert.match(await p.output(), /verdict\('checked'\)/);
    await p.select('mode', '');
  }, { extended: true }],

  ['Logic Script and their JSON-LD output are colored as JSON', async (page, base) => {
    const p = driver(page);
    await p.open(`${base}#example=critical-path`);
    const colored = (selector, kind) => page.evaluate(`[...document.querySelectorAll('${selector} .highlight .${kind}')].map((node) => node.textContent)`);
    const keys = await colored('.input-card', 't-keyword');
    assert.ok(keys.includes('"@context"') && keys.includes('"statements"'), keys.slice(0, 5).join(' '));
    assert.ok((await colored('.input-card', 't-string')).includes('"BackwardRule"'));
    assert.ok((await colored('.input-card', 't-number')).includes('0'));
    await p.run();
    assert.ok((await page.evaluate("[...document.querySelectorAll('.editor > .highlight .t-keyword')].map((node) => node.textContent)")).includes('"@id"'));
  }],

  ['LS in JSON-LD explains the policy and the accepted report in separate files', async (page, base) => {
    const p = driver(page);
    await p.open(`${base}#example=trusted-reports`);
    await p.select('mode', '--explain');
    await p.run();
    assert.match(await p.status(), /^Done · exit 0/);
    const text = await p.output();
    assert.match(text, /Answer <https:\/\/example.org\/rail\/North>/);
    assert.match(text, /Rule .*reopening>.*statement 1/);
    assert.match(text, /wasAttributedTo> .*dispatcher>/);
    assert.doesNotMatch(text, /South|traveller/);
  }],

  ['OWL 2 RL runs RDFS and OWL examples, checks proofs and survives shared links', async (page, base) => {
    const p = driver(page);
    for (const name of ['family-owl2rl', 'people-owl2rl']) {
      await p.open(`${base}#example=${name}`);
      assert.equal(await page.evaluate("document.querySelectorAll('#rdfs, #owl-rl').length"), 0);
      assert.equal(await page.evaluate("document.getElementById('owl2rl').checked"), true);
      assert.match(await page.evaluate("document.getElementById('command').textContent"), /--owl2rl/);
      await p.run();
      assert.match(await p.status(), name === 'family-owl2rl' ? /^Contradiction · exit 65/ : /^Done · exit 0/);
      assert.equal(await p.output(), readFileSync(new URL(`../examples/output/${name}.ttl`, import.meta.url), 'utf8'));
    }
    // Both examples have corpus proof checks. Exercise the browser's proof,
    // download and sharing controls once with the smaller example.
    await page.evaluate(`(() => {
      HTMLAnchorElement.prototype.click = function () { window.savedFilename = this.download; };
      document.getElementById('save-output').click();
    })()`);
    assert.equal(await page.evaluate('window.savedFilename'), 'output.ttl');
    await p.enterProof();
    await page.evaluate("document.getElementById('share-link').click()");
    await p.until("document.getElementById('share-url').value.includes('#state=')", 'the entailment switch and proof');
    await p.open(await page.evaluate("document.getElementById('share-url').value"), 390, true);
    assert.equal(await page.evaluate("document.getElementById('owl2rl').checked"), true);
    await p.run();
    assert.match(await p.output(), /verdict\('checked'\)/);
    await p.select('mode', '');
    await p.type('proof-input', '');
    await page.evaluate("document.getElementById('owl2rl').click()");
    await page.evaluate("document.getElementById('share-link').click()");
    await p.until("document.getElementById('share-url').value.includes('#state=')", 'the disabled entailment switch');
    await p.open(await page.evaluate("document.getElementById('share-url').value"));
    assert.equal(await page.evaluate("document.getElementById('owl2rl').checked"), false);
    await p.run();
    assert.doesNotMatch(await p.output(), /result_rdf|ent:Conflict/);
  }, { extended: true }],

  ['SPARQL Update runs with its RDF dataset and downloads TriG', async (page, base) => {
    const p = driver(page);
    await p.open(`${base}#example=correct-reading-ru`);
    await p.run();
    assert.equal(await p.output(), readFileSync(new URL('../examples/output/correct-reading-ru.trig', import.meta.url), 'utf8'));
    await page.evaluate(`(() => {
      HTMLAnchorElement.prototype.click = function () { window.savedFilename = this.download; };
      document.getElementById('save-output').click();
    })()`);
    assert.equal(await page.evaluate('window.savedFilename'), 'output.trig');
  }],

  ['QUDT, SKOS and SHACL switches run examples and preserve composed sessions', async (page, base) => {
    const p = driver(page);
    for (const [name, flags] of [['quantities-qudt', ['qudt']], ['thesaurus-skos', ['skos']],
      ['people-shacl', ['shacl']], ['measurement-shacl', ['qudt', 'shacl']]]) {
      await p.open(`${base}#example=${name}`);
      for (const flag of flags) assert.equal(await page.evaluate(`document.getElementById('${flag}').checked`), true);
      await p.run();
      assert.match(await p.status(), /^Done · exit 0/);
      assert.equal(await p.output(), readFileSync(new URL(`../examples/output/${name}.ttl`, import.meta.url), 'utf8'));
      const proof = await p.enterProof();
      if (name === 'measurement-shacl') continue; // check the proof after restoring the shared session
      await p.run();
      assert.match(await p.output(), /verdict\('checked'\)/);
    }
    await page.evaluate("document.getElementById('share-link').click()");
    await p.until("document.getElementById('share-url').value.includes('#state=')", 'the composed RDF profiles');
    await p.open(await page.evaluate("document.getElementById('share-url').value"), 390, true);
    for (const flag of ['qudt', 'shacl']) assert.equal(await page.evaluate(`document.getElementById('${flag}').checked`), true);
    await p.run();
    assert.match(await p.output(), /verdict\('checked'\)/);
    await p.select('mode', '');
    await p.type('proof-input', '');
    await page.evaluate("document.getElementById('qudt').click()");
    await p.run();
    assert.doesNotMatch(await p.output(), /qconv:normalizedCdtLiteral/);
    assert.match(await p.output(), /sh:conforms false/);
    await page.evaluate("document.getElementById('share-link').click()");
    await p.until("document.getElementById('share-url').value.includes('#state=')", 'the disabled conversion profile');
    await p.open(await page.evaluate("document.getElementById('share-url').value"));
    assert.equal(await page.evaluate("document.getElementById('qudt').checked"), false);
    assert.equal(await page.evaluate("document.getElementById('shacl').checked"), true);
  }, { extended: true }],

  ['RDF profile switches load from examples and reach the browser worker', async (page, base) => {
    const p = driver(page);
    for (const [name, flags] of [['handicap-card', ['odrl']], ['people-owl2rl', ['owl2rl']],
      ['thesaurus-skos', ['skos']], ['measurement-shacl', ['qudt', 'shacl']]]) {
      await p.open(`${base}#example=${name}`);
      const command = await page.evaluate("document.getElementById('command').textContent");
      for (const flag of flags) {
        assert.equal(await page.evaluate(`document.getElementById('${flag}').checked`), true, name);
        assert.ok(command.includes(`--${flag}`), command);
      }
    }
    // The corpus checks the profile results and proofs individually.
    await p.run();
    assert.match(await p.status(), /^Done · exit 0/);
    assert.equal(await p.output(), readFileSync(new URL('../examples/output/measurement-shacl.ttl', import.meta.url), 'utf8'));
    await p.open(`${base}#example=family-owl2rl`);
    await p.run();
    assert.match(await p.status(), /^Contradiction · exit 65/);
    assert.equal(await p.output(), '');
  }],

  ['Logic Markdown renders editable examples and answers at both widths', async (page, base) => {
    const p = driver(page);
    for (const [name, width] of [['family-md', 1280], ['routes-md', 1280], ['bird-count-md', 390]]) {
      await p.open(`${base}#example=${name}`, width, width === 390);
      assert.ok(await page.evaluate("document.querySelector('#input-preview ul').offsetWidth > 0 && !document.querySelector('#input-preview table')"));
      assert.ok(await page.evaluate("document.querySelector('#input-preview strong') !== null"));
      assert.equal(await page.evaluate("document.querySelectorAll('#input-preview .task').length"), 3);
      await p.run();
      const saved = readFileSync(new URL(`../examples/output/${name}.md`, import.meta.url), 'utf8');
      assert.equal(await p.output(), saved);
      assert.ok(await page.evaluate("document.querySelector('#output-preview li').offsetWidth > 0"));
      assert.equal(await page.evaluate("document.querySelector('#output-preview p').textContent"), name === 'bird-count-md' ? 'No answers.' : 'No.');
      assert.ok(await page.evaluate('document.documentElement.scrollWidth <= innerWidth'));
      await page.evaluate("document.getElementById('output-toggle').click()");
      assert.ok(await page.evaluate("document.getElementById('output').offsetWidth > 0"));
      await page.evaluate("document.getElementById('output-toggle').click()");
      assert.equal(await p.output(), saved);
    }
    assert.equal(await page.evaluate("document.querySelector('#output-preview li').textContent"),
      'increase(Courtyard, Robin, 1, 4)');
    await page.evaluate(`(() => {
      HTMLAnchorElement.prototype.click = function () { window.savedFilename = this.download; };
      document.getElementById('save-output').click();
    })()`);
    assert.equal(await page.evaluate('window.savedFilename'), 'output.md');
    await p.select('examples', 'socrates-dl');
    await p.until("document.getElementById('input-source').textContent.endsWith('socrates-dl.dl')", 'Datalog source');
    assert.ok(await page.evaluate("['input-toggle','output-toggle','input-preview','output-preview'].every(id => document.getElementById(id).hidden)"));
  }],

  ['Logic Markdown previews literal values and never interprets embedded HTML', async (page, base) => {
    const p = driver(page);
    await p.open(`${base}#example=discount-md`);
    const program = [
      '# **Notes**', '<img src=x onerror=alert(1)>', '[unsafe](javascript:alert(1))', '<!-- hidden -->',
      '~~~', '## Rules', '~~~', '## Facts', '- entry("<tag>|a_b")',
      '## Questions', '- entry(?text)',
    ].join('\n');
    const toggle = () => page.evaluate("document.getElementById('input-toggle').click()");
    await toggle();
    assert.ok(await page.evaluate("document.getElementById('input').offsetWidth > 0"));
    await p.type('input', program);
    await toggle();
    assert.ok(await page.evaluate("document.querySelector('#input-preview pre').textContent.includes('## Rules')"));
    assert.ok(await page.evaluate("!document.getElementById('input-preview').textContent.includes('hidden')"));
    await p.run();
    for (const [id, cell, text] of [['input-preview', 'li', 'entry("<tag>|a_b")'], ['output-preview', 'li', 'entry("<tag>|a_b")']]) {
      assert.equal(await page.evaluate(`document.querySelector('#${id} ${cell}').textContent`), text);
      assert.equal(await page.evaluate(`document.querySelectorAll('#${id} img, #${id} a, #${id} tag').length`), 0);
    }
    await toggle();
    assert.equal(await page.evaluate("document.getElementById('input').value"), program);
    await p.type('input', program.replace('?text', '?'));
    await toggle();
    await p.run();
    assert.equal(await p.marked(), '- entry(?)');
    assert.ok(await page.evaluate("document.getElementById('input-preview').hidden && document.getElementById('output-preview').hidden"));
  }],

  ['Logic Markdown links in facts, rules, answers and evidence open the pages they name', async (page, base) => {
    const p = driver(page);
    await p.open(`${base}#example=open-web-md`, 390, true);
    const links = (selector) => page.evaluate(`[...document.querySelectorAll('${selector} a')].map((a) => [a.textContent, a.href])`);
    assert.deepEqual((await links('#input-preview ul'))[0], ['Aaron Swartz', 'http://www.aaronsw.com/']);
    assert.ok((await links('#input-preview .task')).some(([label]) => label === 'HTML'));
    // The addresses of the references stay out of sight, as in other viewers.
    assert.doesNotMatch(await page.evaluate("document.getElementById('input-preview').textContent"), /[\[\]]|https?:/);
    await p.select('mode', '--explain');
    await p.run();
    assert.deepEqual(await links('#output-preview h3'), [['Aaron Swartz', 'http://www.aaronsw.com/']]);
    assert.equal((await links('#output-preview ul:first-of-type')).filter(([label]) => label !== 'Aaron Swartz').length, 8);
    assert.ok((await links('#output-preview li')).some(([label]) => label === 'RSS 1.0'));
    assert.ok(await page.evaluate('document.documentElement.scrollWidth <= innerWidth'));
  }],

  ['Logic Markdown shows local and introduced things without leaving the page', async (page, base) => {
    const p = driver(page);
    await p.open(`${base}#example=lost-umbrellas-md`);
    assert.equal(await page.evaluate("document.querySelector('#input-preview li span').title"), '#umbrella-1');
    assert.equal(await page.evaluate("document.querySelectorAll('#input-preview a').length"), 0);
    await p.run();
    assert.equal(await page.evaluate("document.querySelector('#output-preview li span').textContent"), 'umbrella with a wooden handle');
    await p.open(`${base}#example=existential-rules-md`, 390, true);
    await p.run();
    assert.deepEqual(await page.evaluate("[...document.querySelectorAll('#output-preview em')].map((node) => node.textContent)"),
      ['parent 1', 'parent 2', 'invoice 1', 'invoice 2', 'meeting 1', 'meeting 1']);
  }],

  ['source views number their lines, also where a line wraps, up to the size that is colored', async (page, base) => {
    const p = driver(page);
    // The lines that are numbered, those of the text, whether the first number is a line and a half
    // above the second, and whether the text field wraps as the colored copy does.
    const numbers = (selector) => page.evaluate(`(() => {
      const area = document.querySelector(${JSON.stringify(selector)}), layer = area.parentElement.querySelector('.highlight');
      const starts = [...layer.querySelectorAll('.line-start')], [first, second] = starts.map((start) => start.getClientRects()[0].top);
      return { count: starts.length, lines: area.value.split('\\n').length, wraps: second - first > 1.5 * parseFloat(getComputedStyle(layer).lineHeight),
        aligned: Math.abs(area.scrollHeight - layer.scrollHeight) <= 1 && area.value + ' ' === layer.textContent && getComputedStyle(area).paddingLeft === getComputedStyle(layer).paddingLeft };
    })()`);
    for (const width of [1280, 390]) {
      await p.open(`${base}#example=library-loans-md`, width, width < 981);
      await page.evaluate("document.getElementById('input-toggle').click(); document.querySelector('#companions summary').click()");
      await p.until("document.querySelector('#companions textarea')", 'the data of the page');
      await p.type('input', `<!-- ${'a long line '.repeat(30)} -->\n\n` + await page.evaluate("document.getElementById('input').value"));
      await p.run();
      await page.evaluate("document.getElementById('output-toggle').click()");
      const { count, lines, wraps, aligned } = await numbers('#input');
      assert.deepEqual([count, wraps, aligned], [lines, true, true], `the input at ${width} pixels`);
      for (const view of ['#output', '#companions textarea']) {
        const found = await numbers(view);
        assert.deepEqual([found.count, found.aligned], [found.lines, true], `${view} at ${width} pixels`);
      }
    }
    await p.select('mode', '--check-proof');
    await p.type('proof-input', 'one\ntwo\n');
    assert.equal((await numbers('#proof-input')).count, 3);
    // A text too long to color keeps its place without numbers.
    await p.type('input', 'a line\n'.repeat(30000));
    assert.equal(await page.evaluate("document.querySelectorAll('.editor .line-start').length > 0 && document.getElementById('input').parentElement.querySelectorAll('.line-start').length"), 0);
    assert.ok(await page.evaluate("(() => { const area = document.getElementById('input'); return getComputedStyle(area).paddingLeft === getComputedStyle(area.parentElement.querySelector('.highlight')).paddingLeft; })()"));
  }],
  ['the files that come with a page can be read, changed and shared', async (page, base) => {
    const p = driver(page), runs = tutorialRuns(readFileSync(new URL('../TUTORIAL.md', import.meta.url), 'utf8'));
    const open = async (command, width) => { const { link } = runs.find((run) => run.command === command); await p.open(base + link.slice(link.indexOf('#')), width, width < 500); };
    const edit = (change) => page.evaluate(`(() => { const area = document.querySelector('#companions textarea'); area.value = area.value.${change}; area.dispatchEvent(new Event('input')); })()`);
    for (const width of [1280, 390]) {
      await open('fetch.md stock.ttl', width);
      assert.equal(await page.evaluate("document.querySelector('#companions summary').textContent"), 'Edit stock.ttl');
      await page.evaluate("document.querySelector('#companions summary').click()");
      await p.until("document.querySelector('#companions textarea')?.value.includes(':shelf \"B2\"')", 'the data');
      assert.ok(await page.evaluate("document.querySelector('#companions textarea').offsetHeight > 100 && document.documentElement.scrollWidth <= innerWidth"));
      await edit("replace('B2', 'D4')");
      await p.run();
      assert.match(await p.output(), /fetch\(Noor, \[saw 7\], D4\)/);
    }
    await page.evaluate("document.getElementById('share-link').click()");
    await p.until("/#state=/.test(document.getElementById('share-url').value)", 'the share link');
    const shared = await page.evaluate("document.getElementById('share-url').value");
    await p.open(base + shared.slice(shared.indexOf('#')));
    await p.run();
    assert.match(await p.output(), /D4/);

    // A malformed data file is marked itself, not the page.
    await open('fetch.md stock.jsonld', 1280);
    await page.evaluate("document.querySelector('#companions summary').click()");
    await p.until("document.querySelector('#companions textarea')", 'the JSON-LD data');
    await edit(`replace('"shelf": "C1"', '"shelf" "C1"')`);
    await p.run();
    assert.equal(await p.marked(), null);
    assert.match(await page.evaluate("[...document.querySelectorAll('#companions mark.error-line')].map(mark => mark.textContent).join('')"), /saw9/);

    // An edited example is shared with its change, and a binary file only named.
    await p.open(`${base}#example=badge-requests-md`);
    assert.match(await page.evaluate("document.querySelector('#companions p').textContent"), /jelly is a binary file/);
    await page.evaluate("document.querySelector('#companions summary').click()");
    await p.until("document.querySelector('#companions textarea')", 'the background data');
    await edit("concat('# changed')");
    await page.evaluate("document.getElementById('share-link').click()");
    await p.until("/#state=/.test(document.getElementById('share-url').value)", 'a link that holds the change');
    await p.open(`${base}#example=socrates-pl`);
    assert.equal(await page.evaluate("document.getElementById('companions').hidden"), true);
  }],

  ['every link of the tutorial opens its page, ready to run', async (page, base) => {
    const p = driver(page), runs = tutorialRuns(readFileSync(new URL('../TUTORIAL.md', import.meta.url), 'utf8')).filter(({ link }) => link);
    for (const [i, { command, link, answer, files, state }] of runs.entries()) {
      await p.open(base + link.slice(link.indexOf('#')), i % 2 ? 390 : 1280, i % 2 === 1);
      assert.equal(await page.evaluate("document.getElementById('input').value"), files.get(state.source.name), command);
      assert.ok(await page.evaluate("document.querySelector('#input-preview h2').offsetWidth > 0"), command);
      await p.run();
      const shown = await p.output() + await page.evaluate("document.getElementById('messages').textContent");
      assert.ok(shown.includes(answer), `${command}: ${shown}`);
      assert.ok(await page.evaluate('document.documentElement.scrollWidth <= innerWidth'), command);
    }
  }],

  ['Logic Markdown shows the discount table and explains a checked answer', async (page, base) => {
    const p = driver(page);
    await p.open(`${base}#example=discount-md`);
    await p.run();
    assert.equal(await p.output(), readFileSync(new URL('../examples/output/discount-md.md', import.meta.url), 'utf8'));
    await p.select('mode', '--explain');
    await p.run();
    assert.ok(await page.evaluate("[...document.querySelectorAll('#output-preview li')].some((item) => item.textContent.includes('16 < 18'))"));
    assert.ok((await p.output()).includes('discount(Alice) follows from passenger(Alice, 16, true)'));
    await p.type('input', '## Facts\n- a(1)\n## Rules\n### b(?x) if\n- a(?x)\n- ?x > 1\n## Questions\n- b(?x)\n');
    await p.run();
    assert.ok((await p.output()).includes('a(1) holds, but 1 \\> 1 does not.'));
    await p.open(`${base}#example=discount-md`);
    await p.select('mode', '--prove-and-check');
    await p.run();
    assert.match(await p.output(), /The proof is \*\*checked\*\*/);
    assert.ok(await page.evaluate("[...document.querySelectorAll('#output-preview li')].some((item) => item.textContent.startsWith('Every step was repeated'))"));
    assert.equal(await page.evaluate("document.querySelector('#output-preview strong').textContent"), 'checked');
  }],

  ['Logic Markdown shows the results of its checks, and a failed one beside its answers', async (page, base) => {
    const p = driver(page);
    for (const width of [1280, 390]) {
      await p.open(`${base}#example=pizza-order-md`, width, width === 390);
      await p.run();
      assert.equal(await page.evaluate("document.querySelectorAll('#output-preview .task').length"), 2);
      const source = readFileSync(new URL('../examples/pizza-order-md.md', import.meta.url), 'utf8').split('## Expectations')[0];
      await p.type('input', source.replace('ceiling(', 'floor('));
      await p.run();
      assert.match(await p.output(), /- order\(gluten-free, 0\)[^]*- \[ \] order\(\?kind, \?pizzas\): fails for 1 of 2 answers/);
      assert.ok(await page.evaluate("document.body.innerText.includes('failed check order(?kind, ?pizzas)')"));
    }
  }],

  ['the checks of a Logic Markdown page are tested, and the mistakes that nothing notices come first', async (page, base) => {
    const p = driver(page);
    for (const width of [1280, 390]) {
      await p.open(`${base}#example=loan-limit-md`, width, width === 390);
      await p.select('mode', '--test-checks');
      await p.run();
      assert.match(await p.output(), /The page notices (\d+) of \1 mistakes in its rules\.\n\n## Noticed\n/);
      const source = readFileSync(new URL('../examples/loan-limit-md.md', import.meta.url), 'utf8');
      await p.type('input', source.replace(/^## Checks[^]*(?=^## Expectations)/m, ''));
      await p.run();
      assert.match(await p.output(), /^# Test of the checks\n\nThe page notices \d+ of \d+ mistakes in its rules\.\n\n## Not noticed\n\n- \[ \] line \d+: /);
      assert.ok(await page.evaluate("document.querySelectorAll('#output-preview .task').length > 3"));
      assert.match(await page.evaluate("document.getElementById('command').textContent"), /^eyemind --test-checks examples\/loan-limit-md\.md$/);
    }
  }],

  ['the questions and answers of a Logic Markdown page stand in one document, which is checked', async (page, base) => {
    const p = driver(page), saved = readFileSync(new URL('../examples/qa/pickup-md.md', import.meta.url), 'utf8');
    for (const width of [1280, 390]) {
      await p.open(`${base}#example=pickup-md&mode=--qa`, width, width === 390);
      assert.equal(await page.evaluate("document.getElementById('mode').value"), '--qa');
      await p.run();
      assert.equal(await p.output(), saved);
      // Each explanation stands under a live link to its Schema.org property.
      assert.equal(await page.evaluate("document.querySelectorAll('#output-preview a[href=\"https://schema.org/answerExplanation\"]').length"), 4);
      assert.ok(await page.evaluate("document.querySelectorAll('#output-preview h4').length > 3"));
      assert.match(await page.evaluate("document.getElementById('command').textContent"), /^eyemind --qa examples\/pickup-md\.md$/);
      await p.select('mode', '--check-proof');
      await p.type('proof-input', saved);
      await p.run();
      assert.match(await p.output(), /The proof is \*\*checked\*\*/);
    }
  }],

  ['every output and format is a visible button, and only formats that fit can be chosen', async (page, base) => {
    const p = driver(page);
    const fitting = () => page.evaluate("[...document.querySelectorAll('#format input:not(:disabled)')].map((button) => button.value).filter(Boolean).join(' ')");
    const click = (group, value) => page.evaluate(`document.querySelector('#${group} input[value="${value}"]').click()`);
    const commandLine = () => page.evaluate("document.getElementById('command').textContent");
    const saved = () => page.evaluate(`(async () => {
      let blob, name;
      const create = URL.createObjectURL, open = HTMLAnchorElement.prototype.click;
      URL.createObjectURL = (value) => { blob = value; return create.call(URL, value); };
      HTMLAnchorElement.prototype.click = function () { name = this.download; };
      document.getElementById('save-output').click();
      URL.createObjectURL = create;
      HTMLAnchorElement.prototype.click = open;
      return [name, [...new Uint8Array(await blob.arrayBuffer())].slice(0, 4), blob.size];
    })()`);
    for (const width of [1280, 390]) {
      await p.open(`${base}#example=pickup-md`, width, width === 390);
      assert.ok(await page.evaluate("document.documentElement.scrollWidth <= innerWidth && [...document.querySelectorAll('.choice span')].length > 25 && [...document.querySelectorAll('.choice span')].every((label) => { const box = label.getBoundingClientRect(); return box.width > 0 && box.left >= 0 && box.right <= innerWidth; })"));
      assert.equal(await fitting(), 'md eyemind');
      await click('mode', '--qa');
      assert.equal(await fitting(), 'md json-ld');
      assert.match(await page.evaluate("document.getElementById('mode-hint').textContent"), /questions with answers, explanations and proof/);
      await click('format', 'json-ld');
      assert.equal(await commandLine(), 'eyemind --qa --to json-ld examples/pickup-md.md');
      await p.run();
      assert.equal(await p.output(), readFileSync(new URL('../examples/qa/pickup-md.jsonld', import.meta.url), 'utf8'));
      assert.equal((await saved())[0], 'qa.jsonld');
      // A format that the next output does not have gives way to the default.
      await click('mode', '--explain');
      assert.equal(await commandLine(), 'eyemind --explain examples/pickup-md.md');
      await click('mode', '--proof');
      assert.equal(await commandLine(), 'eyemind --proof --to md examples/pickup-md.md');
      await click('format', 'eyemind');
      await p.run();
      assert.match(await p.output(), /^step\(/m);
    }
    await p.open(`${base}#example=pickup-md&mode=--qa&to=json-ld`);
    assert.equal(await commandLine(), 'eyemind --qa --to json-ld examples/pickup-md.md');
    for (const [name, expected] of [['socrates-n3', /^n3 eyemind turtle .*jelly$/], ['socrates-pl', /^pl eyemind$/], ['species-rq', /^sparql-json sparql-xml csv tsv$/], ['correct-reading-ru', /^trig n-quads$/]]) {
      await p.open(`${base}#example=${name}`);
      assert.match(await fitting(), expected, name);
      for (const format of (await fitting()).split(' ')) {
        await click('format', format);
        await p.run();
        assert.match(await p.status(), /^Done · exit 0/, name + ' ' + format + await p.messages());
        if (format === 'jelly') {
          assert.match(await p.output(), /^output\.jelly is a binary file of \d+ bytes\./);
          const [file, bytes, size] = await saved();
          assert.ok(file === 'output.jelly' && bytes.length === 4 && (await p.output()).includes(` ${size} bytes`));
        }
      }
    }
  }],

  ['the bar stays in view, the panes scroll beside each other, and everything fits a phone', async (page, base) => {
    const p = driver(page);
    const top = (selector) => page.evaluate(`document.querySelector('${selector}').getBoundingClientRect().top`);
    const inView = (selector) => page.evaluate(`(() => { const box = document.querySelector('${selector}').getBoundingClientRect(); return box.top >= 0 && box.bottom <= innerHeight; })()`);
    await p.open(`${base}#example=pickup-md`);
    await p.run();
    // The input starts high, beside the options, and the output is in view.
    assert.ok(await top('.input-card') < 260);
    assert.ok(Math.abs(await top('.input-card') - await top('.options-card')) < 2);
    assert.ok(await top('.output-card') < 700);
    const before = await top('.output-card');
    await page.evaluate("document.querySelector('.column.left').scrollTop = 600; scrollTo(0, 100000)");
    assert.ok(await inView('#run') && await inView('#command') && await inView('#examples'));
    await page.evaluate('scrollTo(0, 0)');
    assert.equal(await top('.output-card'), before);
    assert.ok(await top('.input-card') < 0);
    // A low window scrolls as one page, and a phone has one column.
    await page.command('Emulation.setDeviceMetricsOverride', { width: 1280, height: 600, deviceScaleFactor: 1, mobile: false });
    assert.equal(await page.evaluate("getComputedStyle(document.querySelector('.column.left')).overflowY"), 'visible');
    await p.open(`${base}#example=pickup-md`, 390, true);
    const order = [];
    for (const card of ['header', '.run-toolbar', '.input-card', '.options-card', '.command', '.output-card', '.about-card']) order.push(await top(card));
    assert.deepEqual(order, [...order].sort((a, b) => a - b));
    assert.ok(await page.evaluate('document.documentElement.scrollWidth <= innerWidth'));
  }],

  ['an example runs when it opens and when an option changes, and a shared program waits for Run', async (page, base) => {
    const p = driver(page);
    const click = (group, value) => page.evaluate(`document.querySelector('#${group} input[value="${value}"]').click()`);
    const done = () => p.until("/^(Done|Failed|Contradiction)/.test(document.getElementById('status').textContent) && !document.getElementById('run').disabled", 'the automatic run');
    await p.open(`${base}#example=pickup-md`);
    assert.equal(await p.status(), 'Ready.');
    await page.evaluate("document.getElementById('auto').click()");
    await done();
    try {
      for (const [width, mobile] of [[1280, false], [390, true]]) {
        await p.open(`${base}#example=pickup-md&mode=--qa&to=json-ld`, width, mobile);
        await done();
        assert.match(await p.output(), /"answerExplanation": \{/);
        assert.equal(await page.evaluate('scrollY'), 0);
        await page.evaluate("document.querySelector('#mode input[value=\"--explain\"]').focus()");
        await click('mode', '--explain');
        await done();
        assert.match(await p.output(), /follows from/);
        assert.doesNotMatch(await p.output(), /answerExplanation/);
        assert.equal(await page.evaluate('document.activeElement.value'), '--explain');
      }
      // Choosing an example runs it; checking a proof waits for the proof.
      await p.select('examples', 'discount-md');
      await p.until("document.getElementById('output').value.includes('discount(Alice)')", 'the chosen example');
      await done();
      await click('mode', '--check-proof');
      assert.match(await p.status(), /^Done/);
      assert.equal(await page.evaluate("document.getElementById('run').disabled"), false);
      // Nobody here has read a shared program yet.
      const state = Buffer.from(JSON.stringify({ v: 1, source: { name: 'page.pl', text: 'p(a).\n?- p(X).\n' } })).toString('base64url');
      await p.open(`${base}#state=j.${state}`);
      assert.equal(await p.status(), 'Ready.');
      await click('mode', '--proof');
      assert.equal(await p.status(), 'Ready.');
      assert.equal(await p.output(), '');
      await p.run();
      await click('mode', '');
      await done();
      await p.until("document.getElementById('output').value.includes('p(a)') && !document.getElementById('output').value.includes('step(')", 'the run after Run');
    } finally {
      await page.evaluate("localStorage.setItem('eyemind-playground-auto', 'off')");
    }
  }],

  ['after a deployment the page runs the new modules, not those the browser kept', async (page) => {
    const p = driver(page);
    const site = { date: 'Fri, 01 Jan 2027 13:00:00 GMT', change: (file, body) => file.endsWith('md-qa.js') ? String(body).replace("'[answerExplanation](", "'[oldName](") : body };
    const server = await serve(fileURLToPath(new URL('..', import.meta.url)).replace(/[\\/]$/, ''), site);
    try {
      const url = `${server.url}playground/#example=pickup-md&mode=--qa`;
      await p.open(url);
      await p.run();
      assert.match(await p.output(), /\[oldName\]/);
      site.date = 'Fri, 01 Jan 2027 14:00:00 GMT';
      site.change = (file, body) => body;
      await p.open(url);
      await p.run();
      assert.match(await p.output(), /\[answerExplanation\]/);
      assert.doesNotMatch(await p.output(), /oldName/);
      // Without a new deployment the browser uses what it has.
      await p.open(url);
      assert.deepEqual(await page.evaluate("performance.getEntriesByType('resource').filter((entry) => entry.initiatorType === 'fetch' && entry.name.endsWith('/src/md-qa.js')).length"), 0);
    } finally {
      await server.close();
    }
  }],

  ['a shared example has a short link, with the output and format that were chosen', async (page, base) => {
    const p = driver(page);
    const share = async () => {
      await page.evaluate("document.getElementById('share-url').value = ''; document.getElementById('share-link').click()");
      await p.until("document.getElementById('share-url').value !== '' && !document.getElementById('share-link').disabled", 'the share link');
      return (await page.evaluate("document.getElementById('share-url').value")).slice(base.length);
    };
    const link = '#example=pickup-md&mode=--qa&to=json-ld';
    await p.open(base + link);
    assert.equal(await share(), link);
    await p.run();
    assert.match(await p.output(), /"answerExplanation": \{/);
    assert.equal(await share(), link);
    await p.select('format', '');
    assert.equal(await share(), '#example=pickup-md&mode=--qa');
    await p.select('mode', '');
    assert.equal(await share(), '#example=pickup-md');
    await p.select('format', 'eyemind');
    assert.equal(await share(), '#example=pickup-md&to=eyemind');
    // A changed page, a goal or a report as JSON needs the whole state.
    await p.select('mode', '--prove-and-check');
    await p.select('format', '');
    assert.equal(await share(), '#example=pickup-md&mode=--prove-and-check');
    await page.evaluate("document.getElementById('json').click()");
    assert.match(await share(), /^#state=/);
    await page.evaluate("document.getElementById('json').click()");
    await p.select('mode', '--qa');
    await p.type('input', readFileSync(new URL('../examples/pickup-md.md', import.meta.url), 'utf8').replace('1735', '1736'));
    const changed = await share();
    assert.match(changed, /^#state=/);
    await p.open(base + changed);
    assert.equal(await page.evaluate("document.getElementById('command').textContent"), 'eyemind --qa examples/pickup-md.md');
    const streamed = manifest.find((entry) => entry.stream_messages).name;
    await p.open(`${base}#example=${streamed}`);
    assert.equal(await share(), `#example=${streamed}`);
  }],

  ['Datalog examples show typed rules, save sorted facts and check proofs', async (page, base) => {
    const p = driver(page);
    for (const name of ['socrates-dl', 'routes-dl', 'restock-dl']) {
      await p.open(`${base}#example=${name}`);
      await p.run();
      assert.equal(await p.output(), readFileSync(new URL(`../examples/output/${name}.dl`, import.meta.url), 'utf8'));
    }
    await page.evaluate(`(() => {
      HTMLAnchorElement.prototype.click = function () { window.savedFilename = this.download; };
      document.getElementById('save-output').click();
    })()`);
    assert.equal(await page.evaluate('window.savedFilename'), 'output.dl');
    await p.select('mode', '--prove-and-check');
    await p.run();
    assert.match(await p.output(), /verdict\('checked'\)/);
  }],

  ['Prolog examples download Prolog answers and check their JavaScript proofs', async (page, base) => {
    const p = driver(page);
    for (const name of ['socrates-pl', 'customer-vouchers-pl', 'river-crossing-pl']) {
      await p.open(`${base}#example=${name}`);
      await p.run();
      assert.match(await p.status(), /^Done · exit 0/);
      assert.equal(await p.output(), readFileSync(new URL(`../examples/output/${name}.pl`, import.meta.url), 'utf8'));
    }
    await page.evaluate(`(() => {
      HTMLAnchorElement.prototype.click = function () { window.savedFilename = this.download; };
      document.getElementById('save-output').click();
    })()`);
    assert.equal(await page.evaluate('window.savedFilename'), 'output.pl');
    assert.equal(await page.evaluate("document.querySelector('.output-card .t-comment').textContent"), '% Answer 1');
    await p.select('mode', '--prove-and-check');
    await p.run();
    assert.match(await p.output(), /verdict\('checked'\)/);
    assert.match(await page.evaluate("document.querySelector('.output-card .t-comment').textContent"), /^\/\//);
  }],

  ['the Beetle examples reason about every case in the browser', async (page, base) => {
    const p = driver(page);
    for (const name of ['beetle-limit', 'beetle-conditional', 'beetle-limit-md', 'beetle-conditional-md', 'beetle12-md', 'beetle-limit-n3', 'beetle-limit-en-le']) {
      const entry = manifest.find((example) => example.name === name);
      await p.open(`${base}#example=${name}`);
      await p.run();
      assert.equal(await p.output(), readFileSync(artifactPath('output', entry), 'utf8'));
      await p.select('mode', '--prove-and-check');
      await p.run();
      const saved = readFileSync(artifactPath('check', entry), 'utf8');
      assert.equal(await p.output(), name.endsWith('-md') ? saved : documentTerms(saved));
    }
  }],

  ['a Logic Markdown proof is written, shown and checked as Logic Markdown', async (page, base) => {
    const p = driver(page), entry = manifest.find((example) => example.name === 'discount-md');
    for (const width of [1280, 390]) {
      await p.open(`${base}#example=discount-md`, width, width === 390);
      await p.select('mode', '--proof');
      assert.match(await page.evaluate("document.getElementById('command').textContent"), /--proof --to md /);
      await p.run();
      const document = await p.output();
      assert.equal(document, readFileSync(artifactPath('proof', entry), 'utf8'));
      assert.equal(await page.evaluate("document.getElementById('output-preview').hidden"), false);
      await p.select('mode', '--check-proof');
      await p.type('proof-input', document);
      await p.run();
      assert.match(await p.status(), /^Done · exit 0/);
      assert.equal(await p.output(), readFileSync(artifactPath('check', entry), 'utf8'));
      await p.type('proof-input', document.replace('- 16 \\< 18', '- 16 \\< 21'));
      await p.run();
      assert.match(await p.status(), /^Proof not valid · exit 2/);
      assert.match(await p.output(), /expected - 16 \\< 18, found - 16 \\< 21/);
    }
    await p.select('mode', '');
  }],

  ['Logic Markdown pages read RDF data and RDF Messages, and show their answers and proofs as pages', async (page, base) => {
    const p = driver(page), shown = () => page.evaluate("document.getElementById('output-preview').hidden");
    for (const width of [1280, 390]) {
      const entry = manifest.find((example) => example.name === 'message-alerts-md');
      await p.open(`${base}#example=message-alerts-md`, width, width === 390);
      await p.run();
      assert.equal(await p.output(), readFileSync(artifactPath('output', entry), 'utf8'));
      await p.select('mode', '--proof');
      assert.match(await page.evaluate("document.getElementById('command').textContent"), /--proof --to md /);
      await p.run();
      const proof = await p.output();
      assert.equal(proof, readFileSync(artifactPath('proof', entry), 'utf8'));
      assert.equal(await shown(), false);
      await p.select('mode', '--check-proof');
      await p.type('proof-input', proof);
      await p.run();
      assert.equal(await p.output(), readFileSync(artifactPath('check', entry), 'utf8'));
      await p.select('mode', '');
      await p.open(`${base}#example=badge-requests-md`, width, width === 390);
      assert.equal(await page.evaluate("document.getElementById('mode').value"), '--stream-messages');
      await p.run();
      assert.match(await p.status(), /^Done · exit 0/, await p.messages());
      assert.equal(await p.output(), readFileSync(artifactPath('output', entry).replace('message-alerts', 'badge-requests'), 'utf8'));
      assert.equal(await shown(), false);
      assert.deepEqual(await page.evaluate("[...document.querySelectorAll('#output-preview h1')].map((node) => node.textContent)"), ['Message 1', 'Message 2', 'Message 3']);
    }
    await p.select('mode', '');
  }],

  ['a Logic Markdown page runs with the RDF profiles its example sets', async (page, base) => {
    const p = driver(page), entry = manifest.find((example) => example.name === 'reading-list-md');
    for (const width of [1280, 390]) {
      await p.open(`${base}#example=reading-list-md`, width, width === 390);
      assert.deepEqual(await page.evaluate("['skos', 'shacl', 'owl2rl'].map((id) => document.getElementById(id).checked)"), [true, true, false]);
      await p.run();
      assert.equal(await p.output(), readFileSync(artifactPath('output', entry), 'utf8'));
      assert.equal(await page.evaluate("document.getElementById('output-preview').hidden"), false);
      await p.select('mode', '--explain');
      await p.run();
      assert.match(await p.output(), /is given in reading-list-md\.ttl/);
      await p.select('mode', '');
    }
  }],

  ['a Logic Markdown page checks signed messages in the browser', async (page, base) => {
    const p = driver(page), entry = manifest.find((example) => example.name === 'signed-badges-md');
    await p.open(`${base}#example=signed-badges-md`, 1280, false);
    await p.run();
    assert.equal(await p.output(), readFileSync(artifactPath('output', entry), 'utf8'));
    assert.match(await p.messages(), /message 5: not counted as signed with .*hrKey, because the signature does not fit its statements/);
    // A warning is amber, statistics are gray, and a run that failed is red.
    assert.equal(await p.messagesColor(), 'rgb(146, 64, 14)');
    await p.open(`${base}#example=discount-md`, 390, true);
    await page.evaluate("document.getElementById('stats').click()");
    await p.run();
    assert.match(await p.messages(), /^\{/);
    assert.equal(await p.messagesColor(), 'rgb(55, 65, 81)');
    await p.type('input', '## Questions\n\n- nobody(?x');
    await p.run();
    assert.match(await p.status(), /^Failed/);
    assert.equal(await p.messagesColor(), 'rgb(153, 27, 27)');
  }],

  ['Logic Script examples run with their referenced documents', async (page, base) => {
    const p = driver(page);
    for (const name of ['audited-grants', 'delfour']) {
      const entry = manifest.find((example) => example.name === name);
      await p.open(`${base}#example=${name}`);
      const keys = await page.evaluate("[...document.querySelectorAll('.input-card .highlight .t-keyword')].map((node) => JSON.parse(node.textContent))");
      for (const key of ['@context', '@type', 'statements', 'document']) assert.ok(keys.includes(key), key);
      await p.run();
      assert.match(await p.status(), /^Done · exit 0/, await p.messages());
      assert.equal(await p.output(), readFileSync(artifactPath('output', entry), 'utf8'));
      await p.select('mode', '--prove-and-check');
      await p.run();
      assert.equal(await p.output(), documentTerms(readFileSync(artifactPath('check', entry), 'utf8')));
    }
  }],
  ['the Prolog editor colors its comments, quotes, variables and operators', async (page, base) => {
    const p = driver(page);
    await p.open(`${base}#example=socrates-pl`);
    const source = String.raw`% comment with :- and uppercase Name
/* comment with ?- */
fact('it''s 50%', "a""b\"c").
mortal(Person) :- human(Person), \+ immortal(Person).
?- Value is 6 // 2, _Result = -1.5e+2.
`;
    await p.type('input', source);
    const { tokens } = await p.highlighted();
    for (const token of [
      ['t-comment', '% comment with :- and uppercase Name'], ['t-comment', '/* comment with ?- */'],
      ['t-iri', 'fact'], ['t-string', "'it''s 50%'"], ['t-string', String.raw`"a""b\"c"`],
      ['t-var', 'Person'], ['t-var', '_Result'], ['t-number', '1.5e+2'],
      ['t-keyword', ':-'], ['t-keyword', '\\+'], ['t-keyword', '?-'], ['t-keyword', 'is'], ['t-keyword', '//'],
    ]) assert.ok(tokens.some(([kind, text]) => kind === token[0] && text === token[1]), JSON.stringify(token));
    assert.equal(await page.evaluate("document.querySelector('.input-card .highlight').textContent"), source + ' ');
  }],

  ['the Logical English editor colors headings, template places and rule phrases', async (page, base) => {
    const p = driver(page);
    const source = String.raw`% comment with if and *a person*
# another comment
/* comment across
   two lines */
THE TEMPLATES ARE:
    the *a person's full name* is *a name*.

the knowledge base people includes:
Jean-Luc's name is ['Jean', 'Luc', "a \"name\" # still quoted"].
A date is 2026-03-04.
A time is 2026-03-04T12:30:18+01:00.
A page is https://example.org/a#part.
A number is 1,000.25e-2.
the *person*'s record exists IF:
1. it is not the case that the person is absent.
A number is 2 * the number * 3.

query names is:
    which person is Jean-Luc.
`;
    for (const [width, mobile] of [[1280, false], [390, true]]) {
      await p.open(`${base}#example=socrates-en-le`, width, mobile);
      await p.type('input', source);
      const { text, tokens } = await p.highlighted();
      assert.equal(text, source + ' ');
      for (const token of [
        ['t-comment', '% comment with if and *a person*'], ['t-comment', '# another comment'], ['t-comment', '/* comment across\n   two lines */'],
        ['t-keyword', 'THE TEMPLATES ARE'], ['t-keyword', 'the knowledge base'], ['t-keyword', 'includes'], ['t-keyword', 'query'],
        ['t-keyword', 'IF'], ['t-keyword', 'it is not the case that'], ['t-keyword', 'which'], ['t-keyword', '*'],
        ['t-var', "*a person's full name*"], ['t-var', '*a name*'], ['t-var', '*person*'],
        ['t-string', "'Jean'"], ['t-string', "'Luc'"], ['t-string', String.raw`"a \"name\" # still quoted"`],
        ['t-number', '2026-03-04'], ['t-number', '2026-03-04T12:30:18+01:00'], ['t-number', '1,000.25e-2'], ['t-number', '1.'],
        ['t-iri', 'https://example.org/a#part'], ['t-brace', '['], ['t-punct', '.'],
      ]) assert.ok(tokens.some(([kind, text]) => kind === token[0] && text === token[1]), JSON.stringify(token));
      assert.equal(tokens.filter(([kind]) => kind === 't-string').length, 3);
      assert.ok(!tokens.some(([, text]) => text.includes('Jean-Luc') || text === '* the number *'));
    }
  }],

  ['the Logisch Nederlands editor colors headings, template places and rule phrases', async (page, base) => {
    const p = driver(page);
    const source = `% commentaar met als en *een zaak*
# toelichting
/* commentaar op
   twee regels */
de doeltaal is: prolog.
DE SJABLONEN ZIJN:
    *een dossier* heeft *een score*.
de RDF-eigenschappen zijn:
    *een dossier* heeft *een score* is ex:score.
de kennisbank dossiers bevat:
regel beoordeling:
    een dossier is aanvaard ALS:
1. het is niet zo dat dossier-Zoë ontbreekt.
2. voor alle gevallen waarin het dossier een score heeft geldt dat de score >= 3.
    een totaal is de som van elke score waarvoor het dossier de score heeft.
scenario dossiers is:
    dossier-Zoë heeft [2026-03-04, "ja", nee, 1,000.25].
vraag scores is:
    welk dossier heeft welke score.
`;
    for (const [width, mobile] of [[1280, false], [390, true]]) {
      await p.open(`${base}#example=mobility-dossiers-nl-le`, width, mobile);
      await p.type('input', source);
      const { text, tokens } = await p.highlighted();
      assert.equal(text, source + ' ');
      for (const token of [
        ['t-comment', '% commentaar met als en *een zaak*'], ['t-comment', '# toelichting'],
        ['t-comment', '/* commentaar op\n   twee regels */'],
        ['t-keyword', 'DE SJABLONEN ZIJN'], ['t-keyword', 'de RDF-eigenschappen zijn'],
        ['t-keyword', 'de kennisbank'], ['t-keyword', 'bevat'], ['t-keyword', 'regel'],
        ['t-keyword', 'scenario'], ['t-keyword', 'vraag'], ['t-keyword', 'ALS'],
        ['t-keyword', 'het is niet zo dat'], ['t-keyword', 'voor alle gevallen waarin'], ['t-keyword', 'geldt dat'],
        ['t-keyword', 'is de som van elke'], ['t-keyword', 'waarvoor'], ['t-keyword', 'welk'], ['t-keyword', 'welke'],
        ['t-keyword', '>='], ['t-keyword', 'nee'], ['t-var', '*een dossier*'], ['t-var', '*een score*'],
        ['t-string', '"ja"'], ['t-number', '2026-03-04'], ['t-number', '1,000.25'], ['t-number', '1.'],
        ['t-iri', 'ex:score'], ['t-brace', '['], ['t-punct', '.'],
      ]) assert.ok(tokens.some(([kind, text]) => kind === token[0] && text === token[1]), JSON.stringify(token));
      assert.ok(!tokens.some(([, text]) => text === '-'));
    }
  }],

  ['declared .le languages switch syntax coloring and write localized answers', async (page, base) => {
    const p = driver(page);
    const cases = [...localizedCases, {
      name: 'Logisch Nederlands', source: dutchLe, heading: 'de sjablonen zijn', expected: '% vraag goed\nNoor is goedgekeurd.\n',
    }];
    for (const [width, mobile] of [[1280, false], [390, true]]) {
      await p.open(`${base}#example=socrates-en-le`, width, mobile);
      for (const { name, source, heading, number, expected } of cases) {
        await p.type('input', source);
        const colored = await page.evaluate(`(() => {
          const layer = document.querySelector('.input-card .highlight');
          return {
            text: layer.textContent,
            keywords: [...layer.querySelectorAll('.t-keyword')].map((node) => node.textContent),
            numbers: [...layer.querySelectorAll('.t-number')].map((node) => node.textContent),
          };
        })()`);
        assert.equal(colored.text, source + ' ', name);
        assert.ok(colored.keywords.includes(heading), name);
        if (number) assert.ok(colored.numbers.includes(number), name);
        await p.run();
        assert.match(await p.status(), /^Done · exit 0/, name);
        assert.equal(await p.output(), expected, name);
      }
    }
  }],

  ['Logical English examples download LE conclusions and keep JavaScript proofs', async (page, base) => {
    const p = driver(page);
    await p.open(`${base}#example=river-crossing-en-le`);
    await p.run();
    assert.match(await p.status(), /^Done · exit 0/);
    assert.equal(await p.output(), readFileSync(new URL('../examples/output/river-crossing-en.le', import.meta.url), 'utf8'));
    await p.until("document.querySelector('.output-card .t-comment')?.textContent.startsWith('%')", 'LE answer coloring');
    // The river crossing's lists appear in its LE answers and JavaScript proof.
    await page.evaluate(`(() => {
      HTMLAnchorElement.prototype.click = function () { window.savedFilename = this.download; };
      document.getElementById('save-output').click();
    })()`);
    assert.equal(await page.evaluate('window.savedFilename'), 'output.le');
    await p.select('mode', '--proof');
    await p.run();
    const proof = await p.output();
    assert.match(proof, /^called\(/m);
    await p.until("document.querySelector('.output-card .t-comment')?.textContent.startsWith('//')", 'JavaScript proof coloring');
    await page.evaluate("document.getElementById('save-output').click()");
    assert.equal(await page.evaluate('window.savedFilename'), 'proof.js');
    await p.select('mode', '--check-proof');
    await p.type('proof-input', proof);
    await page.evaluate("document.getElementById('share-link').click()");
    await p.until("document.getElementById('share-url').value.includes('#state=')", 'the LE source and JavaScript proof');
    await p.open(await page.evaluate("document.getElementById('share-url').value"), 390, true);
    await p.run();
    assert.match(await p.output(), /verdict\('checked'\)/);
    // Explanations of the LE answers, read from their checked proof.
    await p.open(`${base}#example=british-citizenship-en-le`);
    await p.select('mode', '--explain');
    await p.run();
    assert.match(await p.status(), /^Done · exit 0/);
    assert.match(await p.output(), /^Ben is a British citizen\n    because Ben is born in the UK on 2015-08-20\n/m);
    assert.match(await p.output(), /^        and Anna is a British citizen\n            because Anna is born in the UK on 1990-05-12$/m);
    await page.evaluate(`(() => {
      HTMLAnchorElement.prototype.click = function () { window.savedFilename = this.download; };
      document.getElementById('save-output').click();
    })()`);
    assert.equal(await page.evaluate('window.savedFilename'), 'explanation.txt');
    assert.match(await page.evaluate("document.getElementById('command').textContent"), /^eyemind --explain examples\/british-citizenship-en\.le$/);
    await p.select('mode', '');
    await p.type('input', '% Header\n\nSocrates is human.');
    await p.run();
    assert.match(await p.messages(), /line 3: Logical English: a sentence comes before any section/);
    assert.equal(await p.marked(), 'Socrates is human.');
  }],

  ['a Logical English quantity model runs and reports dimension errors on the measurement line', async (page, base) => {
    const p = driver(page), name = 'pendulum-model-en-le';
    await p.open(`${base}#example=${name}`);
    await p.run();
    const entry = manifest.find((entry) => entry.name === name);
    assert.equal(await p.output(), readFileSync(artifactPath('output', entry), 'utf8'));
    await p.type('input', readFileSync(new URL('../examples/pendulum-model-en.le', import.meta.url), 'utf8')
      .replace('g = 9.81 m/s^2', 'g = 9.81 m/s'));
    await p.run();
    assert.match(await p.messages(), /unit m\/s is incompatible with m\/s\^2/);
    assert.equal((await p.marked()).trim(), 'g = 9.81 m/s');
  }],

  ['the tabling switch runs a Logical English example, proves and explains it, and survives shared links', async (page, base) => {
    const p = driver(page);
    await p.open(`${base}#example=reachable-number-en-le`);
    assert.equal(await page.evaluate("document.getElementById('tabling').checked"), true);
    assert.match(await page.evaluate("document.getElementById('command').textContent"), /^eyemind --tabling examples\/reachable-number-en\.le$/);
    await p.run();
    assert.match(await p.status(), /^Done · exit 0/);
    assert.equal(await p.output(), readFileSync(new URL('../examples/output/reachable-number-en.le', import.meta.url), 'utf8'));
    await p.select('mode', '--explain');
    await p.run();
    assert.match(await p.output(), /^3 is reachable\n    because 2 is reachable\n/m);
    await p.enterProof(/^called\(is_reachable\(3\), \[is_reachable\(3\)\]\)$/m);
    await page.evaluate("document.getElementById('share-link').click()");
    await p.until("document.getElementById('share-url').value.includes('#state=')", 'the tabling switch and proof');
    await p.open(await page.evaluate("document.getElementById('share-url').value"), 390, true);
    assert.equal(await page.evaluate("document.getElementById('tabling').checked"), true);
    await p.run();
    assert.match(await p.output(), /verdict\('checked'\)/);
    await p.select('mode', '');
    await p.type('max-inferences', '1000');
    await page.evaluate("document.getElementById('tabling').click()");
    await p.run();
    assert.match(await p.messages(), /exceeded max_inferences\. Use --max-inferences N to raise the limit/);
    // A Logic Script program states tabled() itself: the switch is off for
    // it, and a session that kept it ticked runs without it.
    await p.open(`${base}#example=train-network`);
    assert.equal(await page.evaluate("document.getElementById('tabling').disabled"), true);
    await page.evaluate(`(() => {
      const box = document.getElementById('tabling');
      box.checked = true;
      box.dispatchEvent(new Event('input'));
    })()`);
    assert.match(await page.evaluate("document.getElementById('command').textContent"), /^eyemind examples\/train-network\.jsonld$/);
    await p.run();
    assert.match(await p.status(), /^Done · exit 0/);
    assert.equal(await p.output(), readFileSync(new URL('../examples/output/train-network.jsonld', import.meta.url), 'utf8'));
  }, { extended: true }],

  ['Logisch Nederlands dossiers run, save Dutch answers and show Dutch explanations', async (page, base) => {
    const p = driver(page);
    await p.open(`${base}#example=mobility-dossiers-nl-le`);
    await p.run();
    assert.match(await p.status(), /^Done · exit 0/);
    const saved = readFileSync(new URL('../examples/output/mobility-dossiers-nl.le', import.meta.url), 'utf8');
    assert.equal(await p.output(), saved);
    await p.until("document.querySelector('.output-card .t-comment')?.textContent.startsWith('% vraag')", 'LN answer coloring');
    await page.evaluate(`(() => {
      HTMLAnchorElement.prototype.click = function () { window.savedFilename = this.download; };
      document.getElementById('save-output').click();
    })()`);
    assert.equal(await page.evaluate('window.savedFilename'), 'output.le');
    await p.select('mode', '--explain');
    await p.run();
    assert.match(await p.output(), /oordeel onvolledig\n    omdat dossier-Milan mist voor EU-handicaptenkaart/);
    await p.select('mode', '--prove-and-check');
    await p.run();
    assert.match(await p.output(), /verdict\('checked'\)/);
    await p.select('mode', '');
    const source = readFileSync(new URL('../examples/mobility-dossiers-nl.le', import.meta.url), 'utf8');
    await p.type('input', source.replace('welk dossier heeft voor welk onderdeel', 'dossier-Milan heeft voor welk onderdeel'));
    await p.run();
    assert.match(await p.output(), /^% vraag scores bij scenario dossier-Zoë\n% geen antwoorden/m);
    assert.match(await p.output(), /^% vraag scores bij scenario dossier-Milan\ndossier-Milan heeft voor loopafstand een score van 4/m);
  }],

  ['practical and mathematical examples load from the manifest and run', async (page, base) => {
    const p = driver(page);
    // The corpus checks every example. Here exercise representative browser
    // loads for planning, exact arithmetic and list-valued answers.
    for (const name of ['battery-dispatch', 'pell-equation', 'hamming-code', 'socrates-fr-le', 'invoice-line-total-de-le']) {
      await p.open(`${base}#example=${name}`);
      assert.equal(await page.evaluate("document.getElementById('examples').value"), name);
      await p.run();
      assert.match(await p.status(), /^Done · exit 0/, name);
      const entry = manifest.find((entry) => entry.name === name);
      assert.equal(await p.output(), readFileSync(artifactPath('output', entry), 'utf8'), name);
    }
  }, { extended: true }],

  ['shared example links resolve catalog entries and language-coded sources', async (page, base) => {
    const p = driver(page);
    for (const [link, name] of [
      ['annotation', 'annotation-n3'], ['annotation-evidence', 'annotation-evidence-srl'], ['socrates', 'socrates'],
      ['socrates-fr-le', 'socrates-fr-le'], ['socrates-pl.le', 'socrates-pl-le'],
      ['socrates-pl', 'socrates-pl'], ['molar-mass-en-le', 'molar-mass-en-le'],
    ]) {
      await p.open(`${base}#example=${link}`);
      assert.equal(await page.evaluate("document.getElementById('examples').value"), name, link);
    }
    await p.run();
    assert.match(await p.status(), /^Done · exit 0/);
    assert.match(await p.output(), /^the molar mass of water is 18015 mg per mole\.$/m);
    await p.open(`${base}#example=molar-mass-le`);
    assert.match(await p.status(), /Unknown bundled example/);
  }, { extended: true }],

  ['SRL decimal arithmetic and execution functions work with saved proofs', async (page, base) => {
    const p = driver(page);
    await p.open(`${base}#example=exact-decimals-srl`);
    await p.run();
    assert.match(await p.status(), /^Done · exit 0/);
    assert.equal(await p.output(), readFileSync(artifactPath('output', manifest.find((e) => e.name === 'exact-decimals-srl')), 'utf8'));
    await p.open(`${base}#example=execution-identifiers-srl`);
    await p.select('mode', '--proof');
    await p.run();
    assert.match(await p.status(), /^Done · exit 0/);
    const proof = await p.output();
    assert.match(proof, /^\/\/ Answers:/);
    assert.match(proof, /urn:uuid:/);
    await p.select('mode', '--check-proof');
    await p.type('proof-input', proof);
    await p.run();
    assert.match(await p.status(), /^Done · exit 0/);
    assert.match(await p.output(), /verdict\('checked'\)/);
  }],

  ['native input combinations run and their saved proofs check in the playground', async (page, base) => {
    const p = driver(page);
    // Cover each loading path, including a contradiction and message replay.
    // The example corpus checks the remaining programs outside the browser.
    for (const example of [
      'trig-named-graph-n3', 'distances-srl', 'family', 'staffing-rq',
      'public-catalog-rq', 'fuse-n3', 'message-boundaries-n3', 'library-n3', 'named-graphs-nl-le',
    ]) {
      const entry = manifest.find(({ name }) => name === example);
      assert.ok(entry, `missing browser example: ${example}`);
      const { name } = entry;
      const files = sourceFiles(entry).map((file) => `examples/${file}`);
      const mobile = name === 'trig-named-graph-n3';
      await p.open(`${base}#example=${name}`, mobile ? 390 : 1280, mobile);
      assert.equal(await page.evaluate("document.getElementById('input-source').textContent"), files.join(' + '), name);
      await p.run();
      const status = entry.halt_code === 65 ? 'Contradiction' : 'Done';
      assert.match(await p.status(), new RegExp(`^${status} · exit ${entry.halt_code ?? 0}`), name);
      assert.equal(await p.output(), readFileSync(artifactPath('output', entry), 'utf8'), name);
      if (name === 'family') {
        await page.evaluate(`(() => {
          HTMLAnchorElement.prototype.click = function () { window.savedFilename = this.download; };
          document.getElementById('save-output').click();
        })()`);
        assert.equal(await page.evaluate('window.savedFilename'), 'output.jsonld');
      }
      await p.select('mode', '--check-proof');
      await p.type('proof-input', readFileSync(artifactPath('proof', entry), 'utf8'));
      if (mobile) {
        await page.evaluate("document.getElementById('share-link').click()");
        await p.until("document.getElementById('share-url').value.includes('#state=')", 'the shared proof and inputs');
        const shared = await page.evaluate("document.getElementById('share-url').value");
        await p.open(shared, 390, true);
      }
      await p.run();
      assert.match(await p.status(), /^Done · exit 0/, name);
      assert.equal(await p.output(), documentTerms(readFileSync(new URL(`../examples/check/${name}.jsonld`, import.meta.url), 'utf8')), name);
      await p.select('mode', '');
    }
  }],

  ['RDF Messages stream independently and preserve their mode in shared links', async (page, base) => {
    const p = driver(page);
    const output = readFileSync(new URL('../examples/output/message-alerts-n3.n3', import.meta.url), 'utf8');
    await p.open(`${base}#example=message-alerts-n3`, 390, true);
    await p.select('mode', '--stream-messages');
    assert.match(await page.evaluate("document.getElementById('command').textContent"), /^eyemind --stream-messages /);
    assert.ok(await page.evaluate("document.getElementById('json').disabled"));
    await p.run();
    assert.match(await p.status(), /^Done · exit 0/);
    // A streamed message is its own triples, with no envelope for the rule to read.
    assert.equal(await p.output(), '');
    await page.evaluate("document.getElementById('share-link').click()");
    await p.until("document.getElementById('share-url').value.endsWith('#example=message-alerts-n3&mode=--stream-messages')", 'the shared streaming mode');
    const url = await page.evaluate("document.getElementById('share-url').value");
    await p.open(url, 390, true);
    assert.equal(await page.evaluate("document.getElementById('mode').value"), '--stream-messages');
    await p.select('mode', '');
    await p.run();
    assert.equal(await p.output(), output);
    await p.select('mode', '--check-proof');
    await p.type('proof-input', readFileSync(new URL('../examples/proof/message-alerts-n3.jsonld', import.meta.url), 'utf8'));
    await p.run();
    assert.match(await p.status(), /^Done · exit 0/);
    assert.equal(await p.output(), documentTerms(readFileSync(new URL('../examples/check/message-alerts-n3.jsonld', import.meta.url), 'utf8')));
    await p.select('mode', '');
  }],

  ['streamed OWL 2 RL examples run their messages with specialized rules, from SHACL shapes too, and leave streaming with the example', async (page, base) => {
    const p = driver(page);
    const entry = manifest.find(({ name }) => name === 'observations-owl2rl');
    await p.open(`${base}#example=observations-owl2rl`, 390, true);
    assert.equal(await page.evaluate("document.getElementById('mode').value"), '--stream-messages');
    assert.ok(await page.evaluate("document.getElementById('owl2rl').checked"));
    assert.match(await page.evaluate("document.getElementById('command').textContent"), /--stream-messages/);
    await p.run();
    assert.match(await p.status(), /^Done · exit 0/);
    assert.equal(await p.output(), readFileSync(artifactPath('output', entry), 'utf8'));
    // An example's SHACL shapes are given with --shacl-in and --shacl-out.
    const shaped = manifest.find(({ name }) => name === 'shape-planning-owl2rl');
    await p.select('examples', 'shape-planning-owl2rl');
    await p.until("document.getElementById('status').textContent === 'Inputs ready.'", 'shape-planning-owl2rl');
    assert.match(await page.evaluate("document.getElementById('command').textContent"),
      /--shacl-in examples\/shape-planning-owl2rl-shacl-in\.ttl --shacl-out examples\/shape-planning-owl2rl-shacl-out\.ttl/);
    await p.run();
    assert.match(await p.status(), /^Done · exit 0/);
    assert.equal(await p.output(), readFileSync(artifactPath('output', shaped), 'utf8'));
    // A Jelly message log is fetched as bytes; the playground writes Turtle.
    await p.select('examples', 'readings-skos-qudt');
    await p.until("document.getElementById('status').textContent === 'Inputs ready.'", 'readings-skos-qudt');
    await p.run();
    assert.match(await p.status(), /^Done · exit 0/);
    assert.match(await p.output(), /ex:reading6 qconv:normalizedCdtLiteral "20\.0 m\/s"\^\^cdt:speed \./);
    await p.select('examples', 'socrates');
    await p.until("document.getElementById('examples').value === 'socrates' && document.getElementById('status').textContent === 'Inputs ready.'", 'socrates');
    assert.equal(await page.evaluate("document.getElementById('mode').value"), '');
  }],

  ['N3 and SRL proofs generate, download and check as JavaScript proofs', async (page, base) => {
    const p = driver(page);
    for (const [name, width] of [['socrates-n3', 1280], ['socrates-srl', 390]]) {
      const entry = manifest.find((entry) => entry.name === name);
      await p.open(`${base}#example=${name}`, width, width === 390);
      await p.select('mode', '--proof');
      await p.run();
      const document = await p.output();
      assert.equal(lsJsonToProof(proofToLsJson(document)), lsJsonToProof(readFileSync(artifactPath('proof', entry), 'utf8')));
      await page.evaluate(`(() => {
        HTMLAnchorElement.prototype.click = function () { window.savedFilename = this.download; };
        document.getElementById('save-output').click();
      })()`);
      assert.equal(await page.evaluate('window.savedFilename'), 'proof.js');
      await p.select('mode', '--check-proof');
      assert.match(await page.evaluate("document.getElementById('command').textContent"), /--check-proof proof\.js /);
      await p.type('proof-input', document);
      await p.run();
      assert.match(await p.status(), /^Done · exit 0/);
      assert.equal(await p.output(), documentTerms(readFileSync(artifactPath('check', entry), 'utf8')));
    }
    await p.select('mode', '');
  }],

  ['derived rule examples run, prove and check in the playground', async (page, base) => {
    const p = driver(page);
    for (const name of ['derived-rule', 'derived-backward-rule', 'derived-backward-rule-2']) {
      await p.open(`${base}#example=${name}`);
      await p.run();
      assert.equal(await p.output(), readFileSync(new URL(`../examples/output/${name}.jsonld`, import.meta.url), 'utf8'));
      const proof = await p.enterProof();
      assert.doesNotMatch(proof, /activated\(/);
      await p.run();
      assert.match(await p.output(), /verdict\('checked'\)/);
    }
    await p.select('mode', '');
  }],

  ['source rule inspection preserves variables and checks in the playground', async (page, base) => {
    const p = driver(page);
    await p.open(`${base}#example=rule-inspection`);
    await p.run();
    assert.equal(await p.output(), readFileSync(new URL('../examples/output/rule-inspection.jsonld', import.meta.url), 'utf8'));
    await p.select('mode', '--proof');
    await p.run();
    assert.match(await p.output(), /\[implies\(a\(B\), c\(B\)\)\]/);
    await p.select('mode', '--prove-and-check');
    await p.run();
    assert.match(await p.output(), /test\(a\(A\), c\(A\)\)/);
    assert.match(await p.output(), /verdict\('checked'\)/);
    await p.select('mode', '');
  }],

  ['a restricted rule runs and is colored as a statement in the playground', async (page, base) => {
    const p = driver(page);
    await p.open(`${base}#example=audited-grants`);
    await p.type('input', jsonProgram(`fact(human('jo'), father('jo', 'bob'), human('ann'))
restricted(human(X), [father(X, F), man(F)])
implies(father(X, Y), man(Y))
`));
    await p.select('goal', 'man(X)');
    await p.run();
    assert.match(await p.status(), /^Done · exit 0/, await p.messages());
    assert.match(await p.output(), /man\('bob'\)/);
    assert.match(await p.output(), /man\(skolem\(\d+, 'F', \['ann'\]\)\)/);
    assert.ok(await page.evaluate(`[...document.querySelectorAll('.input-card .highlight .t-string')].some((node) => JSON.parse(node.textContent) === 'RestrictedRule')`));
  }],

  ['nested rule calls in the playground require their generator', async (page, base) => {
    const p = driver(page);
    await p.open(`${base}#example=audited-grants`);
    await p.type('input', jsonProgram(`fact(p('a'))
implies(enabled('yes'), [implies(p(X), q(X)), implied_by(r(X), p(X))])
query(or(q(X), r(X)))`));
    await p.run();
    assert.match(await p.status(), /^Done · exit 0/);
    assert.deepEqual(JSON.parse(await p.output()), []);
    await p.select('mode', '--prove-and-check');
    await p.run();
    // The generator never holds, so neither derived rule has an instance, and
    // the certificate shows that the question has no answers.
    assert.match(await p.output(), /^\/\/ No answers: the original questions have none\./);
    assert.match(await p.output(), /verdict\('checked'\)/);
    await p.select('mode', '');
  }],

  ['prove-and-check shows checked answers and supports JSON output', async (page, base) => {
    const p = driver(page);
    await p.open(`${base}#example=socrates`);
    await p.select('mode', '--prove-and-check');
    assert.ok(await page.evaluate("document.getElementById('proof-panel').hidden"));
    await p.run();
    assert.equal(await p.output(), documentTerms(readFileSync(new URL('../examples/check/socrates.jsonld', import.meta.url), 'utf8')));
    assert.match(await p.output(), /Proof check \(LS-SPEC 11\.2-11\.6\):/);
    assert.match(await p.output(), /Call tables: every consulted table matches its one-level expansion/);
    assert.match(await p.output(), /Evidence: every recorded step, call table and listing is used/);
    assert.match(await page.evaluate("document.getElementById('command').textContent"), /^eyemind --prove-and-check examples\/socrates\.jsonld examples\/data\/socrates\.jsonld$/);
    await page.evaluate("document.getElementById('json').click()");
    await p.run();
    assert.deepEqual(JSON.parse(await p.output()).answers,
      ["rdf(iri('http://example.org/socrates#Socrates'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/socrates#Mortal'), 'default_graph')"]);
    await page.evaluate("document.getElementById('json').click()");
    await p.open(`${base}#example=witnesses-n3`);
    await p.select('mode', '--prove-and-check');
    await p.run();
    assert.match(await p.status(), /^Done · exit 0/);
    assert.match(await p.output(), /verdict\('checked'\)/);
    // A conclusion blank node makes a restricted rule, whose firing a proof
    // establishes through the rounds that made it.
    await p.type('input', '@prefix : <http://example.org/>.\n:a :p :b.\n{ ?x :p ?y } => { ?x :q _:w }.');
    await p.run();
    assert.match(await p.status(), /^Done · exit 0/);
    assert.match(await p.output(), /verdict\('checked'\)/);
    await p.select('mode', '');
  }],

  ['checking certifies the original questions and rejects a later once answer', async (page, base) => {
    const p = driver(page);
    await p.open(`${base}#example=socrates`);
    await p.select('mode', '--prove-and-check');
    await p.run();
    assert.match(await p.status(), /^Done · exit 0/);
    assert.match(await p.output(), /every answer of its questions/);
    await p.open(`${base}#example=audited-grants`);
    await p.type('input', jsonProgram("fact(p('a'), p('b'))\nimplied_by(q(X), once(p(X)))\nquery(q(X))"));
    await p.type('proof-input', "q('b')\ncalled(q(A), [q('a')])\n");
    await p.select('mode', '--check-proof');
    await p.run();
    assert.match(await p.status(), /^Proof not valid · exit 2/);
    assert.match(await p.output(), /failed; no claim is certified by this report/);
    assert.doesNotMatch(await p.output(), /\/\/ Replay:/);
    assert.match(await p.output(), /failure\('the question does not return this answer: q\(\\'b\\'\)'\)/);
    await p.type('proof-input', "q('a')\ncalled(q(A), [q('a')])\n");
    await p.run();
    assert.match(await p.status(), /^Done · exit 0/);
    assert.match(await p.output(), /verdict\('checked'\)/);
    await p.select('mode', '');
  }],

  ['a shared Prolog run shows its error by Run on desktop and phone', async (page, base) => {
    const p = driver(page);
    const name = 'examples/socrates-pl.pl';
    const source = { name, text: readFileSync(new URL(`../${name}`, import.meta.url), 'utf8') };
    const snapshot = { v: 1, source, mode: '--explain', example: 'socrates-pl' };
    const state = Buffer.from(JSON.stringify(snapshot)).toString('base64url');
    for (const [width, mobile] of [[1280, false], [390, true]]) {
      await p.open(`${base}#state=j.${state}`, width, mobile);
      assert.equal(await page.evaluate("document.querySelector('.input-card .t-comment')?.textContent"),
        '% Socrates is a human, and the class of humans is a subclass of the mortals.');
      const top = await page.evaluate('scrollY');
      await p.run();
      assert.match(await p.status(), /^Failed · exit 1/);
      assert.match(await p.messages(), /^eyemind: --explain explains the answers of Logical English/);
      const visible = await page.evaluate(`(() => {
        const messages = document.getElementById('messages');
        const { top, bottom } = messages.getBoundingClientRect();
        return messages.closest('.run-toolbar') && !messages.hidden && top >= 0 && bottom <= innerHeight;
      })()`);
      assert.ok(visible, `run diagnostic is outside the viewport at ${width}px`);
      assert.equal(await page.evaluate('scrollY'), top);
      await p.select('mode', '');
      await p.run();
      assert.match(await p.status(), /^Done · exit 0/);
      assert.ok(await page.evaluate("document.getElementById('messages').hidden"));
    }
  }],

  ['JSON syntax errors mark their lines and editing clears them', async (page, base) => {
    const p = driver(page);
    await p.open(`${base}#example=audited-grants`);
    await p.type('input', '{\n  ]\n}');
    await p.run();
    assert.match(await p.status(), /^Failed · exit 1/);
    assert.match(await p.messages(), /the JSON is malformed/);
    assert.equal(await p.marked(), '  ]');
    await p.type('input', jsonProgram('fact(p(1))\nquery(p(X))'));
    assert.equal(await p.marked(), null);
    await p.run();
    assert.match(await p.status(), /^Done · exit 0/);
    assert.equal(await p.marked(), null);
  }],

  ['a run that would not end can be stopped', async (page, base) => {
    const p = driver(page);
    await p.open(`${base}#example=audited-grants`);
    // Bounds high enough that no machine reaches them before Stop is pressed.
    await p.type('input', jsonProgram('implied_by(p(X), p(s(X)))\nquery(p(z))\n'));
    await p.select('max-depth', '100000000');
    await p.select('max-inferences', '1000000000000');
    await page.evaluate("document.getElementById('run').click()");
    await p.until("document.getElementById('status').textContent === 'Running…'", 'the run to start');
    await new Promise((resolve) => setTimeout(resolve, 200));
    await page.evaluate("document.getElementById('stop').click()");
    await p.until("!document.getElementById('run').disabled", 'stopping');
    assert.equal(await p.status(), 'Stopped.');
    await p.select('max-depth', '');
    await p.select('max-inferences', '');
  }],

  ['the page fits desktop and phone widths', async (page, base) => {
    const p = driver(page);
    for (const [name, width, mobile] of [['desktop', 1280, false], ['phone', 390, true]]) {
      await p.open(`${base}#example=graphs`, width, mobile);
      const overflow = await page.evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth');
      assert.ok(overflow <= 0, `${name}: the page scrolls sideways by ${overflow}px`);
    }
  }],

  ['LS presents a hidden comparison without sending rejected evidence', async (page, base) => {
    const p = driver(page);
    await p.open(`${base}#example=private-eligibility`);
    await p.run();
    const output = await p.output();
    assert.equal(output, readFileSync(new URL('../examples/output/private-eligibility.json', import.meta.url), 'utf8'));
    assert.doesNotMatch(output, /Kerkstraat|18000|address/);
  }],

  ['shared links keep their query and open their example', async (page, base) => {
    const p = driver(page);
    await p.open(new URL('?probe=1#example=graphs', base).href);
    assert.equal(await page.evaluate('location.pathname'), '/playground/');
    assert.equal(await page.evaluate('location.search + location.hash'), '?probe=1#example=graphs');
    assert.equal(await page.evaluate("document.getElementById('examples').value"), 'graphs');
    await p.run();
    assert.equal(await p.output(), readFileSync(new URL('../examples/output/graphs.jsonld', import.meta.url), 'utf8'));
  }],

  ['the navigation opens conformance and a sample from each suite passes in the browser', async (page, base) => {
    const p = driver(page);
    await p.open(`${base}#example=socrates`);
    const labels = ['Playground', 'Tutorial', 'Examples', 'Specification', 'Conformance', 'Book', 'Paper', 'Repository ↗'];
    const topLabels = "[...document.querySelectorAll('nav > a, nav > details > summary')].map(item => item.textContent)";
    assert.deepEqual(await page.evaluate(topLabels), labels);

    // Specification and Conformance open menus that stay on screen at
    // both widths; opening one closes the others, and Escape closes them all.
    for (const width of [1280, 390]) {
      await page.command('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width === 390 });
      for (const label of ['Specification', 'Conformance']) {
        await page.evaluate(`[...document.querySelectorAll('nav summary')].find(s => s.textContent === '${label}').click()`);
        assert.deepEqual(await page.evaluate("[...document.querySelectorAll('nav details[open] summary')].map(s => s.textContent)"), [label]);
        assert.ok(await page.evaluate(`(() => { const box = document.querySelector('nav details[open] > div').getBoundingClientRect();
          return box.left >= 0 && box.right <= innerWidth && box.width > 0; })()`), `the ${label} menu fits at ${width}px`);
      }
      await page.evaluate("document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))");
      assert.equal(await page.evaluate("document.querySelectorAll('nav details[open]').length"), 0);
    }
    await page.command('Emulation.setDeviceMetricsOverride', { width: 1280, height: 1000, deviceScaleFactor: 1, mobile: false });
    assert.deepEqual(await page.evaluate("[...document.querySelectorAll('nav details:nth-of-type(1) a')].map(a => a.getAttribute('href'))"),
      ['../LS-SPEC', '../LE-SPEC', '../PL-SPEC', '../DL-SPEC', '../MD-SPEC', '../N3-SPEC']);
    assert.equal(await page.evaluate("[...document.querySelectorAll('nav > a')].find(a => a.textContent === 'Book').getAttribute('href')"), '../BOOK');
    assert.equal(await page.evaluate("[...document.querySelectorAll('nav > a')].find(a => a.textContent === 'Paper').getAttribute('href')"), '../PAPER');

    const ready = (count) => p.until(`document.querySelectorAll('.cases > li').length === ${count} && !document.getElementById('run').disabled`, 'conformance cases');
    const count = loadCases().length;
    await p.follow('nav a[href="conformance"]', new URL('conformance', base).href);
    await ready(count);
    assert.equal(await page.evaluate('location.pathname'), '/playground/conformance');
    assert.deepEqual(await page.evaluate(topLabels), labels);
    assert.equal(await page.evaluate("[...document.querySelectorAll('header a')].find(a => a.textContent === 'command-line reference').getAttribute('href')"),
      '../BOOK#15-command-line');
    assert.equal(await page.evaluate("document.querySelector('nav [aria-current=page]').textContent"), 'Logic Script');
    assert.equal(await page.evaluate("document.querySelector('nav [aria-current=page]').closest('details').querySelector('summary').textContent"), 'Conformance');
    assert.equal(await page.evaluate("document.getElementById('suite-title').textContent"), 'Logic Script (LS) conformance');
    assert.match(await page.evaluate("document.querySelector('footer').textContent"), /eyemind.*Logic Script \(LS\) reasoner/s);
    const runSample = async (needle, total) => {
      await p.type('filter', needle);
      const count = await page.evaluate("document.querySelectorAll('.cases > li:not(.hidden)').length");
      assert.ok(count > 0 && count <= 10 && count < total, `${needle}: ${count} visible cases`);
      await page.evaluate("document.getElementById('run').click()");
      await p.until(`!document.getElementById('run').disabled && document.querySelectorAll('.mark.pass, .mark.fail').length === ${count}`, 'the filtered browser conformance cases');
      assert.equal(await page.evaluate("[...document.querySelectorAll('.mark.fail')].map(mark => mark.closest('li').textContent).join('\\n')"), '');
      assert.equal(await page.evaluate("document.querySelectorAll('.cases > li:not(.hidden) .mark.pass').length"), count);
      assert.equal(await page.evaluate("document.querySelector('#status .badge.ok')?.textContent"), `${count} of ${count} cases passed`);
      assert.ok(await page.evaluate(`Array.from(document.querySelectorAll('.group')).every(group => {
        const size = group.querySelectorAll('.cases > li').length;
        const passed = group.querySelectorAll('.cases > li .mark.pass').length;
        return group.querySelector('.counts').textContent === (passed ? passed + ' / ' + size : size + ' cases');
      })`));
      for (const width of [1280, 390]) {
        await page.command('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width === 390 });
        assert.ok(await page.evaluate('document.documentElement.scrollWidth <= document.documentElement.clientWidth'), `conformance at ${width}px`);
        assert.ok(await page.evaluate("[...document.querySelectorAll('.spec')].every(node => node.getBoundingClientRect().right <= innerWidth)"),
          `conformance references fit at ${width}px`);
      }
    };
    assert.ok(await page.evaluate("[...document.querySelectorAll('.spec')].some(node => node.textContent.includes('README.command-line'))"));
    assert.ok(await page.evaluate("[...document.querySelectorAll('.spec')].every(node => !node.textContent.includes('LE-SPEC.'))"));
    await runSample('replay', count);
    await p.follow('#le-suite', new URL('conformance?suite=le', base).href);
    const leCount = loadLeCases().length;
    await ready(leCount);
    assert.equal(await page.evaluate('location.search'), '?suite=le');
    assert.equal(await page.evaluate("document.getElementById('suite-title').textContent"), 'Logical English (LE) conformance');
    assert.equal(await page.evaluate("document.getElementById('le-suite').getAttribute('aria-current')"), 'page');
    assert.equal(await page.evaluate("document.querySelector('nav [aria-current=page]').textContent"), 'Logical English');
    assert.ok(await page.evaluate("[...document.querySelectorAll('.spec')].every(node => node.textContent.startsWith('References: LE-SPEC.'))"));
    await runSample('proof checks', leCount);
    await p.follow('#pl-suite', new URL('conformance?suite=pl', base).href);
    const plCount = loadPlCases().length;
    await ready(plCount);
    assert.equal(await page.evaluate('location.search'), '?suite=pl');
    assert.equal(await page.evaluate("document.getElementById('suite-title').textContent"), 'Prolog conformance');
    assert.equal(await page.evaluate("document.querySelector('nav [aria-current=page]').textContent"), 'Prolog');
    assert.ok(await page.evaluate("[...document.querySelectorAll('.spec')].every(node => node.textContent.startsWith('References: PL-SPEC.'))"));
    await runSample('the first program', plCount);
    await p.follow('#dl-suite', new URL('conformance?suite=dl', base).href);
    const dlCount = loadDlCases().length;
    await ready(dlCount);
    assert.equal(await page.evaluate("document.querySelector('nav [aria-current=page]').textContent"), 'Datalog');
    await runSample('recursive paths', dlCount);
    await p.follow('#md-suite', new URL('conformance?suite=md', base).href);
    const mdCount = loadMdCases().length;
    await ready(mdCount);
    assert.equal(await page.evaluate("document.querySelector('nav [aria-current=page]').textContent"), 'Logic Markdown');
    await runSample('presence and absence', mdCount);
    await p.follow('#n3-suite', new URL('conformance?suite=n3', base).href);
    const n3Count = loadN3Cases().length;
    await ready(n3Count);
    assert.equal(await page.evaluate("document.querySelector('nav [aria-current=page]').textContent"), 'Notation3');
    await runSample('scope', n3Count);
    // The JSON-LD cases are part of the Logic Script suite, which an older link to them opens.
    await p.follow('#ls-suite', new URL('conformance', base).href);
    await ready(count);
    await runSample('isomorphic quotes', count);
    await page.evaluate("location.href = 'conformance?suite=ls-jsonld'");
    await p.until("location.search === '?suite=ls-jsonld' && document.readyState === 'complete'", 'the older suite link');
    await ready(count);
    assert.equal(await page.evaluate("document.getElementById('suite-title').textContent"), 'Logic Script (LS) conformance');
    await p.follow('nav a[href="./"]', base);
    await p.until("document.getElementById('input') && !document.getElementById('run').disabled", 'return to the playground');
  }],

  ['boxed labels in book cartoons fit with default and wide fallback fonts', async (page, base) => {
    const cartoonsDir = new URL('../assets/book/', import.meta.url);
    const files = readdirSync(cartoonsDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .flatMap(({ name: day }) => readdirSync(new URL(`${day}/`, cartoonsDir))
        .filter((file) => file.endsWith('.svg')).map((file) => `${day}/${file}`));
    assert.ok(files.length > 0);
    await driver(page).open(base);
    const measure = async (files) => {
      const failures = [];
      const style = document.head.appendChild(document.createElement('style'));
      try {
        for (const file of files) {
          const response = await fetch('../assets/book/' + file);
          if (!response.ok) throw new Error(`Could not load ${file}`);
          const doc = new DOMParser().parseFromString(await response.text(), 'image/svg+xml');
          const svg = document.body.appendChild(document.importNode(doc.documentElement, true));
          svg.style.position = 'absolute';
          svg.style.left = '-1000px';
          try {
            const boxes = [...svg.querySelectorAll('rect[class], circle[class], circle[stroke], path.paperf')]
              .filter((shape) => !shape.closest('defs'));
            const labels = svg.querySelectorAll('text');
            for (const font of ['', 'DejaVu Sans']) {
              style.textContent = font ? `svg .hand, svg .handok, svg .handno { font-family: "${font}", Arial, sans-serif !important }` : '';
              for (const label of labels) {
                const { x, y, width, height } = label.getBBox();
                const toSvg = label.getCTM();
                const point = (px, py) => new DOMPoint(px, py).matrixTransform(toSvg);
                const center = point(x + width / 2, y + height / 2);
                const contains = (box, p) => box.isPointInFill(p.matrixTransform(box.getCTM().inverse()));
                const card = label.parentElement.localName === 'g' && label.parentElement.querySelector(':scope > rect[class]');
                const box = card || boxes.find((shape) => contains(shape, center));
                if (!box) continue;
                const corners = [
                  point(x - 3, y - 3), point(x + width + 3, y - 3),
                  point(x - 3, y + height + 3), point(x + width + 3, y + height + 3),
                ];
                if (!corners.every((corner) => contains(box, corner))) {
                  failures.push(`${file} (${font || 'default'}): ${label.textContent.trim()}`);
                }
              }
            }
          } finally {
            svg.remove();
          }
        }
      } finally {
        style.remove();
      }
      return failures;
    };
    const overflow = await page.evaluate(`(${measure})(${JSON.stringify(files)})`);
    assert.deepEqual(overflow, []);
  }],

  ['the page threw no exceptions' , async (page) => {
    assert.deepEqual(page.exceptions, []);
  }],
];

// Start the page for the tests and collect JavaScript exceptions.
export async function prepare(page) {
  await page.command('Page.enable');
  await page.command('Runtime.enable');
  // The tests press Run themselves; the one about automatic runs switches them on.
  await page.command('Page.addScriptToEvaluateOnNewDocument', {
    source: "try { if (!localStorage.getItem('eyemind-playground-auto')) localStorage.setItem('eyemind-playground-auto', 'off'); } catch {}" });
}
