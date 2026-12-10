# <img src="assets/eye.png" alt="" width="48" height="48" align="absmiddle"> eyemind

[![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.23824021-blue.svg)](https://doi.org/10.5281/zenodo.23824021)
[![npm](https://img.shields.io/npm/v/eyemind.svg)](https://www.npmjs.com/package/eyemind)

eyemind is a dependency-free reasoner for Logic Script (LS), a rule language
with JavaScript syntax, forward and backward reasoning, and checkable proofs.
It runs on the command line, in JavaScript and in the browser.

[Playground](https://eyereasoner.github.io/eyemind/playground/) ·
[Examples](https://eyereasoner.github.io/eyemind/examples/) ·
[Illustrated guides](https://eyereasoner.github.io/eyemind/guides/)

## Your first program

Install with `npm install --global eyemind` on Node.js 18 or later.
Save this as `family.js` or paste it into the playground.

```js
fact(parent('alice', 'bob'))
fact(parent('bob', 'carol'))

implies(parent(X, Y), ancestor(X, Y))
implies([ancestor(X, Y), parent(Y, Z)], ancestor(X, Z))

implied_by(related(X, Y), ancestor(X, Y))
implied_by(related(X, Y), ancestor(Y, X))

query(related('alice', 'carol'))
```

`eyemind family.js` prints `related('alice', 'carol')`.
`eyemind -c family.js` also generates and checks its proof.
From a checkout, use `node bin/eyemind.js` in place of `eyemind`.

[Writing Logic Script](https://eyereasoner.github.io/eyemind/guides/logic-script) ·
[Proofs you can check](https://eyereasoner.github.io/eyemind/guides/proofs)

## Languages and data

eyemind reads RDF 1.2, Notation3, SPARQL 1.2 queries, Update and RL,
JSON-LD Rules, Logical English in ten languages, and a pure subset of Prolog
with set semantics. Its RDF profiles cover OWL 2 RL, SKOS, QUDT, SHACL and ODRL.

[Logic Script specification](https://eyereasoner.github.io/eyemind/LS-SPEC) ·
[Logical English reference](https://eyereasoner.github.io/eyemind/LE-SPEC) ·
[Prolog reference](https://eyereasoner.github.io/eyemind/PL-SPEC) ·
[JSON-LD Rules specification](https://eyereasoner.github.io/eyemind/JRL-SPEC) ·
[Getting started with JSON-LD and JSON-LD Rules](https://eyereasoner.github.io/eyemind/guides/jsonld-intro) ·
[Writing JSON-LD Rules](https://eyereasoner.github.io/eyemind/guides/jsonld-rules) ·
[Standards and formats](https://eyereasoner.github.io/eyemind/guides/standards)

## Running and developing eyemind

[Command line](https://eyereasoner.github.io/eyemind/guides/command-line) ·
[JavaScript library](https://eyereasoner.github.io/eyemind/guides/javascript) ·
[Testing and releases](https://eyereasoner.github.io/eyemind/guides/development)

Run conformance in the browser for
[Logic Script](https://eyereasoner.github.io/eyemind/playground/conformance),
[Logical English](https://eyereasoner.github.io/eyemind/playground/conformance?suite=le)
or [Prolog](https://eyereasoner.github.io/eyemind/playground/conformance?suite=pl).

eyemind is authored and maintained by Jos De Roo. Codex and Claude Code
are development tools used by the author. [MIT license](LICENSE.md)
