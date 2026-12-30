# <img src="assets/eye.png" alt="" width="48" height="48" align="absmiddle"> eyemind

[![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.23824021-blue.svg)](https://doi.org/10.5281/zenodo.23824021)
[![npm](https://img.shields.io/npm/v/eyemind.svg)](https://www.npmjs.com/package/eyemind)

eyemind is a dependency-free Logic Script (LS) reasoner with checkable proofs.
It reads Logical English, Prolog, Datalog, Logic Markdown, Notation3, SPARQL RL, SPARQL and SHACL,
and reads and writes RDF as Turtle, TriG, N-Triples, N-Quads, RDF/XML, JSON-LD,
YAML-LD, CBOR-LD and Jelly.

Give it facts, rules and a question. It finds answers and can produce a
proof that someone else can check against the same inputs.
LS can [prove a conclusion from signed facts](https://eyereasoner.github.io/eyemind/LS-SPEC#24-selective-disclosure)
while keeping an integer private. The cryptography is unaudited.

## Try it

Open [Socrates in the Playground](https://eyereasoner.github.io/eyemind/playground/#example=socrates).
Run the program to see why Socrates is mortal, then inspect the proof.
Browse the [Examples](https://eyereasoner.github.io/eyemind/examples/) for more programs to run and edit.

With Node.js 24 or later, run the same example from a repository checkout.

```sh
node bin/eyemind.js --prove-and-check examples/socrates.jsonld examples/data/socrates.jsonld
```

Look for `verdict('checked')` at the end of the report.
[Getting started](https://eyereasoner.github.io/eyemind/BOOK#getting-started) covers installation and the example files.

## Find your way

| I want to… | Start here |
| --- | --- |
| Learn by doing | [From data to proof](https://eyereasoner.github.io/eyemind/TUTORIAL), a tutorial with pages to run in the playground |
| Read a short introduction | [Answers that can be checked](https://eyereasoner.github.io/eyemind/PAPER), a white paper |
| Learn how rules work | [The art of eyemind](https://eyereasoner.github.io/eyemind/BOOK) · [A program is a little theory](https://eyereasoner.github.io/eyemind/BOOK#1-a-program-is-a-little-theory) |
| Run a program | [Playground](https://eyereasoner.github.io/eyemind/playground/) · [Command line](https://eyereasoner.github.io/eyemind/BOOK#15-command-line) · [JavaScript library](https://eyereasoner.github.io/eyemind/BOOK#16-javascript-library) |
| Understand an answer | [Proofs you can check](https://eyereasoner.github.io/eyemind/BOOK#3-proofs-you-can-check) · [Trace a missing answer with `--why-not`](https://eyereasoner.github.io/eyemind/BOOK#153-questions-and-explanations) · [What must change?](https://eyereasoner.github.io/eyemind/BOOK#what-must-change) |
| Work with RDF | [Data with names](https://eyereasoner.github.io/eyemind/BOOK#10-data-with-names) · [RDF formats](https://eyereasoner.github.io/eyemind/BOOK#18-rdf-formats) · [RDF profiles](https://eyereasoner.github.io/eyemind/BOOK#12-vocabularies-that-promise-more) |
| Contribute | [Testing and releasing](https://eyereasoner.github.io/eyemind/BOOK#22-testing-and-releasing) |

## Languages and formats

Write Logic Script in JSON-LD with type `Program`. Load a `.jsonld` file,
read it from standard input or build a program with the JavaScript library.

| Language | Reference | Run the tests in your browser |
| --- | --- | --- |
| Logic Script | [LS specification](https://eyereasoner.github.io/eyemind/LS-SPEC) | [Logic Script suite](https://eyereasoner.github.io/eyemind/playground/conformance) |
| Logical English | [LE specification](https://eyereasoner.github.io/eyemind/LE-SPEC) | [Logical English suite](https://eyereasoner.github.io/eyemind/playground/conformance?suite=le) |
| Prolog | [Prolog specification](https://eyereasoner.github.io/eyemind/PL-SPEC) | [Prolog suite](https://eyereasoner.github.io/eyemind/playground/conformance?suite=pl) |
| Datalog | [Datalog specification](https://eyereasoner.github.io/eyemind/DL-SPEC) | [Datalog suite](https://eyereasoner.github.io/eyemind/playground/conformance?suite=dl) |
| Logic Markdown | [Logic Markdown specification](https://eyereasoner.github.io/eyemind/MD-SPEC) | [Logic Markdown suite](https://eyereasoner.github.io/eyemind/playground/conformance?suite=md) |
| Notation3 | [Notation3 specification](https://eyereasoner.github.io/eyemind/N3-SPEC) | [Notation3 suite](https://eyereasoner.github.io/eyemind/playground/conformance?suite=n3) |

Try [a travel discount in Logic Markdown](https://eyereasoner.github.io/eyemind/playground/#example=discount-md).
A `.md` document states facts and rules in lists. Its checkboxes
test who qualifies, and its checks look at every answer in a second way. The playground renders the input and answers, with
**Edit source** and **View source** to see the Markdown. The [tutorial](https://eyereasoner.github.io/eyemind/TUTORIAL) goes from a first page
to data, vocabularies and proofs.

Try [reachable stops in Datalog](https://eyereasoner.github.io/eyemind/playground/#example=routes-dl).
A `.dl` program declares typed tables and uses `.output` to select the
relations to return. The [walkthrough](https://eyereasoner.github.io/eyemind/BOOK#66-datalog-tables)
shows how a recursive rule finds journeys with a change of trains.

eyemind is authored and maintained by Jos De Roo. Codex and Claude Code
are development tools used by the author. [MIT license](LICENSE.md)
