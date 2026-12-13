# <img src="assets/eye.png" alt="" width="48" height="48" align="absmiddle"> eyemind

[![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.23824021-blue.svg)](https://doi.org/10.5281/zenodo.23824021)
[![npm](https://img.shields.io/npm/v/eyemind.svg)](https://www.npmjs.com/package/eyemind)

eyemind is a dependency-free Logic Script (LS) reasoner with forward and backward reasoning and checkable proofs,
for RDF 1.2, Notation3, SPARQL 1.2 (queries, Update and RL), JSON-LD Rules, SHACL 1.2, Logical English and Prolog.
It runs on the command line, in JavaScript and in the browser.

- **Try it** · [Playground](https://eyereasoner.github.io/eyemind/playground/) ·
  [Examples](https://eyereasoner.github.io/eyemind/examples/)
- **Install and run** · [Command line](https://eyereasoner.github.io/eyemind/guides/command-line) ·
  [JavaScript library](https://eyereasoner.github.io/eyemind/guides/javascript)
- **Learn** · [Illustrated guides](https://eyereasoner.github.io/eyemind/guides/) ·
  [Writing Logic Script](https://eyereasoner.github.io/eyemind/guides/logic-script) ·
  [Checkable proofs](https://eyereasoner.github.io/eyemind/guides/proofs)
- **Language references** · [Logic Script](https://eyereasoner.github.io/eyemind/LS-SPEC) ·
  [JSON-LD Rules](https://eyereasoner.github.io/eyemind/JRL-SPEC) ·
  [Logical English](https://eyereasoner.github.io/eyemind/LE-SPEC) ·
  [Prolog](https://eyereasoner.github.io/eyemind/PL-SPEC)
- **RDF and interoperability** · [Standards and formats](https://eyereasoner.github.io/eyemind/guides/standards) ·
  [RDF profiles](https://eyereasoner.github.io/eyemind/guides/rdf-profiles)
- **Browser conformance** · [Logic Script](https://eyereasoner.github.io/eyemind/playground/conformance) ·
  [JSON-LD Rules](https://eyereasoner.github.io/eyemind/playground/conformance?suite=jrl) ·
  [Logical English](https://eyereasoner.github.io/eyemind/playground/conformance?suite=le) ·
  [Prolog](https://eyereasoner.github.io/eyemind/playground/conformance?suite=pl)
- **Development** · [Testing and releases](https://eyereasoner.github.io/eyemind/guides/development)

Every input language compiles to Logic Script and gets the same checked proofs.
Of these languages, [JSON-LD Rules](https://eyereasoner.github.io/eyemind/JRL-SPEC) has the most inherent potential:

- **Its rules are RDF.** A rule document is plain JSON-LD and means exactly its RDF dataset,
  so rules are data in the same model as the facts they reason over.
- **It joins what the others have separately:** SPARQL's graph patterns and named graphs,
  Notation3's graph terms, and Logic Script's ordered goals, negation, aggregates and tabling.
- **The others can be exported to it.** `eyemind --program --to jrl` writes the compiled clauses
  of any input language as JSON-LD Rules.
- **A policy can inspect its own rules.** [Trusted reopening reports](https://eyereasoner.github.io/eyemind/examples/deck/trusted-reports-jrl)
  combines two named programs. Run it with `--explain` to trace the accepted claim to its issuer and policy.

<img src="assets/guides/jsonld-rules/03-export.svg" width="520" alt="Notation3, SPARQL, Prolog and Logical English programs flow into one JSON-LD Rules document, whose if, and and then make an RDF dataset. Quill says every language exports to it, and Mind says its rules are RDF data too.">

<p aria-hidden="true"><em>Notation3, SPARQL, Prolog and Logical English programs flow into one JSON-LD Rules document, whose if, and and then make an RDF dataset. Quill says every language exports to it, and Mind says its rules are RDF data too.</em></p>

eyemind is authored and maintained by Jos De Roo. Codex and Claude Code
are development tools used by the author. [MIT license](LICENSE.md)
