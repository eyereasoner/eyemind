// Proofs and check reports in Logic Markdown: they hold exactly the LS proof,
// and no line of them can say anything else than the program does. The example
// tests read back and check the saved proof of every example.
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fullLinks } from '../src/md-lines.js';
import { checkProof, loadText, mdToProof, proofToMd, run } from '../src/index.js';
import { loadInputs } from '../src/formats.js';
import { explainMd, hasRole, writeMd } from '../src/md.js';
import { loadCases } from '../md-conformance/run.js';
import { readTerms } from '../src/reader.js';
import { write } from '../src/writer.js';
import { caseInputs, cli } from './helpers.js';

const LIMITS = { proof: true, maxInferences: 100_000_000 };
const example = (name) => [readFileSync(new URL('../examples/' + name, import.meta.url), 'utf8'), name];
const proved = (inputs, options = {}) => {
  const loaded = loadInputs(inputs, null, options);
  return { loaded, proof: run(loaded.program, LIMITS).proof };
};

// The statements of a proof, its claims in any order: a Logic Markdown proof
// lists them by question.
function statements(proof) {
  const all = readTerms(proof).map(([term]) => write(term)), claims = all.findIndex((text) => /^(?:step|derived|called)\(/.test(text));
  return claims < 0 ? all.sort() : [...all.slice(0, claims).sort(), ...all.slice(claims)];
}

function roundTrip(inputs, name, options, made = proved(inputs, options)) {
  const { loaded, proof } = made, document = proofToMd(loaded, proof), back = mdToProof(loaded, document);
  assert.deepEqual(statements(back), statements(proof), name);
  assert.ok(checkProof(loaded.program, back).valid, name);
  return document;
}

const discount = example('discount-md.md');

const CASES = '## Rules\n\n### green(car) or blue(car)\n\n### bright(?c) if\n\n- green(?c)\n\n## Questions\n\n- certain bright(car)\n- open blue(car)\n';

export const tests = {
  'every conformance case has a standalone LS translation, a checked explanation, and a Logic Markdown proof that holds its whole LS proof'() {
    for (const item of loadCases().filter(({ exit, args }) => (exit === 0 || exit === 65) && !args.startsWith('--stream-messages'))) {
      const { inputs, options } = caseInputs(item);
      if (hasRole(inputs)) continue; // it writes its own documents, no proof
      const loaded = loadInputs(inputs, null, options), result = run(loaded.program, LIMITS);
      roundTrip(inputs, item.name, options, { loaded, proof: result.proof });
      if (item.exit !== 0) continue;
      assert.equal(writeMd(result, loaded), item.stdout, item.name);
      // Both end with the addresses of their own links.
      assert.ok(fullLinks(explainMd(loaded, result.proof)).startsWith(fullLinks(item.stdout)), item.name);
      assert.deepEqual(run(loadText(loaded.text)).answers, result.answers, item.name);
    }
  },

  'a step reads as its rule with the values filled in'() {
    // Its check calculates with abs, whose steps in eyemind's own rules have code.
    const document = roundTrip([[discount[0].replace(/^## Checks\n[^]*?(?=^## )/m, ''), discount[1]]], 'discount');
    assert.ok(document.includes('### discount(Alice)\n\nClause 5, line 19:\n\n?person = Alice, ?age = 16\n\n- passenger(Alice, 16, true)\n'), document);
    assert.ok(!document.includes('`'), document);
  },

  'values that look like notation read back as themselves'() {
    const strange = ['discount(Alice)', 'never p(x)', 'question 1(x)', '`x`', 'a|b', 'a, b', '?x', '[x]', '\\', '"', 'x\ny', '16', '2026-12-28', 'some x(y)', 'a = 1', '<b>', '# x', 'x \\| y', 'income(A) <= 3', 'amount:x(a)', 'cases:x(a)', '(', 'a)', '\u2028', 'é'];
    const rows = strange.map((text) => `- p(${JSON.stringify(text)})`).join('\n');
    const document = roundTrip([[`## Facts\n\n${rows}\n\n## Rules\n\n### q(?x) if\n\n- p(?x)\n\n## Questions\n\n- q(?x)\n`, 'strange.md']], 'strange');
    assert.equal(document.split('## Steps')[0].split('\n').filter((line) => line.startsWith('- ')).length, strange.length);
  },

  'a proof with an RDF profile rejects other conclusions, other data and a disjunction with other parts'() {
    const page = example('reading-list-md.md'), [turtle, name] = example('data/reading-list-md.ttl'), profiles = { skos: true, shacl: true };
    const { loaded, proof } = proved([page, [turtle, name]], profiles), document = proofToMd(loaded, proof);
    const accepted = (program, text) => {
      try { return checkProof(program.program, mdToProof(program, text)).valid; } catch { return false; }
    };
    assert.ok(accepted(loaded, document));
    assert.ok(!accepted(loaded, document.replaceAll('Moby Whale', 'Rivers of Ice')));
    for (const other of [turtle.replace('t:whales skos:broader t:biology .\n', ''), turtle.replace(' ; dct:creator "A. Shore"', '')]) {
      assert.notEqual(other, turtle);
      const changed = loadInputs([page, [other, name]], null, profiles);
      assert.ok(!checkProof(changed.program, proof).valid);
    }
    const policy = '## Data\n\n- decision(?q, ?d) is <https://eyereasoner.github.io/eyemind/odrl#decision>\n\n## Questions\n\n- decision(?q, ?d)\n';
    const odrl = proved([[policy, 'policy.md'], example('unclear-purpose-odrl.ttl')], { odrl: true }), text = proofToMd(odrl.loaded, odrl.proof);
    const parts = [...text.matchAll(/^By its parts:\n\n(- .*\n)/gm)];
    assert.ok(parts.length && accepted(odrl.loaded, text));
    for (const { 0: whole, 1: first, index } of parts.slice(0, 3)) {
      assert.ok(!accepted(odrl.loaded, text.slice(0, index) + whole.replace(first, '') + text.slice(index + whole.length)));
    }
  },

  'a proof can have its links whole or as references, and an address in it cannot be changed'() {
    const { loaded, proof } = proved([example('socrates-md.md')]), document = proofToMd(loaded, proof), whole = fullLinks(document);
    assert.ok(document.includes('### [type]([Socrates], [Mortal])') && document.includes('\n[Human]: http://example.org/socrates#Human\n'));
    assert.ok(whole.includes('### [type](http://www.w3.org/1999/02/22-rdf-syntax-ns#type)([Socrates](http://example.org/socrates#Socrates), [Mortal](http://example.org/socrates#Mortal))') && !whole.includes(']: '));
    assert.equal(mdToProof(loaded, whole), mdToProof(loaded, document));
    assert.ok(checkProof(loaded.program, mdToProof(loaded, document)).valid);
    const mortal = '[Mortal]: http://example.org/socrates#Mortal\n';
    for (const forged of [document.replace(mortal, '[Mortal]: http://example.org/socrates#Immortal\n'), document.replace('22-rdf-syntax-ns#type', '22-rdf-syntax-ns#value'), document.replace(mortal, ''),
      document + '[God]: http://example.org/socrates#God\n', document + mortal, document.replace('### [type]([Socrates], [Mortal])', '### [type]([Human], [Mortal])'),
      mortal + document, document.replace('[Mortal]: ', '[mortal]: '), whole + '\n' + mortal]) {
      assert.notEqual(forged, document);
      assert.throws(() => mdToProof(loaded, forged), { name: 'EyemindError' }, forged.slice(-200));
    }
  },

  'no line of a Logic Markdown proof can be changed'() {
    for (const inputs of [[discount], [example('existential-rules-md.md')], [example('socrates-md.md')], [[CASES, 'cases.md']], [example('message-alerts-md.md'), example('data/message-alerts-md.nt')]]) {
      const { loaded, proof } = proved(inputs), lines = proofToMd(loaded, proof).split('\n');
      const accepted = (changed) => {
        try {
          return checkProof(loaded.program, mdToProof(loaded, changed.join('\n'))).valid;
        } catch (error) {
          assert.equal(error.name, 'EyemindError', error.stack);
          return false;
        }
      };
      assert.ok(accepted(lines));
      const step = Math.ceil(lines.length / 80);
      for (let i = 0; i < lines.length; i += step) {
        const without = lines.toSpliced(i, 1);
        assert.ok(!accepted(without), `without line ${i + 1}: ${lines[i]}`);
        assert.ok(!accepted(lines.with(i, lines[i] + 'x')), `line ${i + 1} longer: ${lines[i]}`);
        const word = /[A-Za-z]{3,}/.exec(lines[i]);
        if (word) assert.ok(!accepted(lines.with(i, lines[i].replace(word[0], 'Zoe'))), `another word in line ${i + 1}: ${lines[i]}`);
        // Another name for a variable says the same.
        const digit = /(?<![?\w])\d/.exec(lines[i]);
        if (digit) assert.ok(!accepted(lines.with(i, lines[i].replace(digit[0], String((Number(digit[0]) + 1) % 10)))), `another number in line ${i + 1}: ${lines[i]}`);
      }
    }
  },

  'the command writes and checks proofs in Logic Markdown'() {
    const path = 'examples/discount-md.md', source = discount[0];
    const written = cli(['--proof', '--to', 'md', path]);
    assert.equal(written.code, 0, written.stderr);
    const folder = mkdtempSync(join(tmpdir(), 'eyemind-md-proof-'));
    const saved = (name, text) => {
      writeFileSync(join(folder, name), text);
      return join(folder, name);
    };
    try {
      commands(path, source, written, saved);
    } finally {
      rmSync(folder, { recursive: true });
    }
  },
};

function commands(path, source, written, saved) {
  const proof = saved('proof.md', written.stdout);
  const checked = cli(['--check-proof', proof, '--to', 'md', path]);
  assert.equal(checked.code, 0, checked.stdout + checked.stderr);
  assert.ok(checked.stdout.startsWith('# Proof check\n\nThe proof is **checked**.'), checked.stdout);
  assert.equal(cli(['--prove-and-check', '--to', 'md', path]).stdout, checked.stdout);
  assert.match(cli(['--check-proof', proof, path]).stdout, /verdict\('checked'\)/);
  const forged = cli(['--check-proof', saved('forged.md', written.stdout.replace('- 16 \\< 18', '- 16 \\< 21')), '--to', 'md', path]);
  assert.equal(forged.code, 2);
  assert.match(forged.stdout, /\*\*not valid\*\*[^]*expected - 16 \\< 18, found - 16 \\< 21/);
  const stricter = cli(['--check-proof', proof, saved('other.md', source.replace('?age < 18', '?age < 16'))]);
  assert.equal(stricter.code, 2);
  assert.match(cli(['--proof', '--to', 'md', 'examples/age.jsonld']).stderr, /Logic Markdown \(\.md\) inputs/);
  assert.match(cli(['--prove-and-check', '--json', '--to', 'md', path]).stderr, /use one of them/);
}
