import { checkProof, compileDl, loadText, run, writeDl } from '../src/index.js';
import { loadInputs } from '../src/formats.js';
import { loadCases } from '../dl-conformance/run.js';
import { assert, cli, random } from './helpers.js';

export const tests = {
  'every successful Datalog case has a checked proof and a standalone LS translation'() {
    for (const item of loadCases().filter((item) => item.exit === 0)) {
      const loaded = compileDl(item.args.split(' ').map((file) => [item.files[file], file]));
      const result = run(loaded.program, { proof: true });
      assert.equal(writeDl(result, loaded), item.stdout, item.name);
      assert.ok(checkProof(loaded.program, result.proof).valid, item.name);
      assert.deepEqual(run(loadText(loaded.text)).answers, result.answers, item.name);
    }
  },

  'Datalog paths and their complement agree with a graph walk on cyclic graphs'() {
    const { chance } = random(492);
    const nodes = [0, 1, 2, 3, 4, 5];
    for (let trial = 0; trial < 24; trial++) {
      const graph = nodes.map(() => nodes.filter(() => chance(0.25)));
      const source = [
        '.decl edge(x:number,y:number) .decl node(x:number)',
        '.decl path(x:number,y:number) .decl missing(x:number,y:number)',
        'path(x,y) :- edge(x,y). path(x,z) :- path(x,y), edge(y,z).',
        'missing(x,y) :- !path(x,y), node(x), node(y).',
        '.output path .output missing',
        ...nodes.map((x) => `node(${x}).`),
        ...nodes.flatMap((x) => graph[x].map((y) => `edge(${x},${y}).`)),
      ].join('\n');
      const loaded = compileDl([[source, 'graph.dl']]);
      const path = [], missing = [];
      for (const x of nodes) {
        const reached = new Set(graph[x]);
        for (const y of reached) for (const z of graph[y]) reached.add(z);
        for (const y of nodes) {
          if (reached.has(y)) path.push(`path(${x}, ${y}).`);
          else missing.push(`missing(${x}, ${y}).`);
        }
      }
      const result = run(loaded.program, { proof: true });
      assert.equal(writeDl(result, loaded), [...path, ...missing, ''].join('\n'), source);
    }
  },

  'Datalog diagnostics retain the input filename and line across comments'() {
    assert.throws(() => loadInputs([['.decl p(x:number) .output p', 'schema.dl'],
      ['/* one\r\ntwo */\r\np("bad").', 'data.dl']]), /data.dl: line 3: Datalog: p argument 1 expects number/);
    assert.throws(() => loadInputs([['.decl p() .output p', 'test.dl']], null, { shacl: true }), /only .dl files/);
  },

  'Datalog output is restricted to Datalog, and a forged route fails checking'() {
    const file = 'examples/routes-dl.dl';
    assert.equal(cli(['--to', 'dl', file]).stdout, cli([file]).stdout);
    assert.match(cli(['--to', 'dl', 'examples/socrates-pl.pl']).stderr, /Datalog run/);
    const proof = cli(['--proof', file]).stdout;
    assert.ok(proof.includes("'beach'"));
    const forged = proof.replaceAll("'beach'", "'airport'");
    assert.notEqual(cli(['--check-proof', '-', file], forged).code, 0);
  },
};
