# <img src="assets/eye.png" alt="" width="48" height="48" align="absmiddle"> eyemind

[![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.23824021-blue.svg)](https://doi.org/10.5281/zenodo.23824021)
[![npm](https://img.shields.io/npm/v/eyemind.svg)](https://www.npmjs.com/package/eyemind)

eyemind is a dependency-free Logic Script (LS) reasoner with checkable proofs.
It reads LS, Logical English (LE), Prolog, Notation3 (N3), SPARQL RL (SRL), JSON-LD Rules (JRL), SPARQL and SHACL,
and reads and writes RDF as Turtle, TriG, N-Triples, N-Quads, RDF/XML, JSON-LD and Jelly.
It runs on the command line, in JavaScript and in the browser.

Write Logic Script programs as JSON-LD documents of type `Program`. The
command accepts `.jsonld` files or standard input. JavaScript callers can
also state rules through the library's program builders. For a first run,
open [Socrates in the Playground](https://eyereasoner.github.io/eyemind/playground/#example=socrates).

- **Try it** · [Playground](https://eyereasoner.github.io/eyemind/playground/) ·
  [Examples](https://eyereasoner.github.io/eyemind/examples/)
- **Install and run** · [Command line](https://eyereasoner.github.io/eyemind/BOOK#command-line) ·
  [JavaScript library](https://eyereasoner.github.io/eyemind/BOOK#javascript-library)
- **Learn** · [The Art of eyemind](https://eyereasoner.github.io/eyemind/BOOK), an illustrated book ·
  [A program is a little theory](https://eyereasoner.github.io/eyemind/BOOK#1-a-program-is-a-little-theory) ·
  [Proofs you can check](https://eyereasoner.github.io/eyemind/BOOK#3-proofs-you-can-check)
- **Language references** · [Logic Script](https://eyereasoner.github.io/eyemind/LS-SPEC) ·
  [JSON-LD Rules](https://eyereasoner.github.io/eyemind/JRL-SPEC) ·
  [Logical English](https://eyereasoner.github.io/eyemind/LE-SPEC) ·
  [Prolog](https://eyereasoner.github.io/eyemind/PL-SPEC)
- **RDF and interoperability** · [Data with names](https://eyereasoner.github.io/eyemind/BOOK#9-data-with-names) ·
  [RDF profiles](https://eyereasoner.github.io/eyemind/BOOK#11-vocabularies-that-promise-more)
- **Browser conformance** · [Logic Script](https://eyereasoner.github.io/eyemind/playground/conformance) ·
  [JSON-LD Rules](https://eyereasoner.github.io/eyemind/playground/conformance?suite=jrl) ·
  [Logical English](https://eyereasoner.github.io/eyemind/playground/conformance?suite=le) ·
  [Prolog](https://eyereasoner.github.io/eyemind/playground/conformance?suite=pl)
- **Development** · [Testing and releases](https://eyereasoner.github.io/eyemind/BOOK#testing-and-releasing)

eyemind is authored and maintained by Jos De Roo. Codex and Claude Code
are development tools used by the author. [MIT license](LICENSE.md)
