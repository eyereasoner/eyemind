# <img src="assets/eye.png" alt="" width="48" height="48" align="absmiddle"> eyemind

[![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.23824021-blue.svg)](https://doi.org/10.5281/zenodo.23824021)
[![npm](https://img.shields.io/npm/v/eyemind.svg)](https://www.npmjs.com/package/eyemind)

A dependency-free Logic Script (LS) reasoner with forward and backward reasoning and checkable proofs, for RDF 1.2, Notation3, SPARQL 1.2 (queries, Update and RL), SHACL 1.2, Logical English and Prolog.

LS is a rule language with JavaScript syntax. eyemind draws conclusions from
facts, rules and queries, and every conclusion can come with a proof that a
separate checker verifies against your program. It runs as a command-line
program, a JavaScript library and a browser application.

- [Playground](https://eyereasoner.github.io/eyemind/playground/): run
  examples or your own inputs in the browser, with proofs for reasoning runs.
- [Examples](https://eyereasoner.github.io/eyemind/examples/): the
  313 runnable programs, with a card deck and saved results for each. Reasoning
  examples also save proofs and check reports, except when they stream messages.
- [Specification](https://eyereasoner.github.io/eyemind/LS-SPEC): the
  language, the proof format and how a proof is checked.
- [Logic Script conformance](https://eyereasoner.github.io/eyemind/conformance/)
  has 1270 Logic Script cases, including proof checking.
  [Run LS in your browser](https://eyereasoner.github.io/eyemind/playground/conformance).
- [Logical English conformance](https://eyereasoner.github.io/eyemind/le-conformance/)
  has 665 Logical English cases for the LE reference.
  [Run LE in your browser](https://eyereasoner.github.io/eyemind/playground/conformance?suite=le).
- [Prolog conformance](https://eyereasoner.github.io/eyemind/pl-conformance/)
  has 127 Prolog cases for the Prolog reference.
  [Run Prolog in your browser](https://eyereasoner.github.io/eyemind/playground/conformance?suite=pl).
- [Book](https://eyereasoner.github.io/eyemind/BOOK): The Art of eyemind, an
  illustrated introduction for a wide audience. Its companion follows
  an online purchase in Logical English.
  [The Art of Logical English](https://eyereasoner.github.io/eyemind/LE-BOOK)
- [Guides](https://eyereasoner.github.io/eyemind/guides/): illustrated guides,
  one per topic, with the books' cartoons, kept up to date and listed with the
  most recently updated first.

## Contents

- [Why eyemind?](#why-eyemind)
- [Install and run](#install-and-run)
- [Your first program](#your-first-program)
- [Inputs and guides](#inputs-and-guides)
- [Proofs](#proofs)
- [Examples and the playground](#examples-and-the-playground)
- [Command line](#command-line)
  - [JSON check reports](#json-check-reports)
  - [Resource limits](#resource-limits)
  - [Unused clauses](#unused-clauses)
- [JavaScript library](#javascript-library)
- [Development](#development)
- [The name](#the-name)

## Why eyemind?

![Quill asks why the assessment changed. Mind points to the second study. In March it reports an unclear result. In April a corrected report says it found cooling, so both studies now support the conclusion.](assets/why-eyemind.svg)

A thermometer correction changes the answer. Can you show exactly why?
eyemind can give you a proof you can check for each review, using the reports
available at the time and the rules used to assess them. You can reopen an old
decision, see what supported it, and test which changes to the evidence or rules
would lead to a different answer. [Try the fictional research example.](https://eyereasoner.github.io/eyemind/playground/#example=research-evidence-le)

Notation3, SPARQL queries and RL, Logical English and Prolog keep their own
syntax and compile to Logic Script (LS). The OWL 2 RL, SKOS, QUDT, SHACL and
ODRL profiles also generate LS rules. One engine runs the compiled programs
and one checker verifies their proofs.

- **So conclusions can be checked, not trusted.** A proof is verified against
  the program by a checker that never runs the reasoner, and a forged proof
  never passes: you can hand a result to someone who does not trust your
  engine, for audits, compliance or decisions between parties.
- **So one program runs anywhere.** LS is JavaScript, with no dependencies: on
  the command line, as a library and in a browser tab.
- **So no one depends on eyemind alone.** A [specification](https://eyereasoner.github.io/eyemind/LS-SPEC) and a black-box
  [conformance suite](https://eyereasoner.github.io/eyemind/conformance/) let
  others implement LS independently.

## Install and run

eyemind needs Node.js 18 or later and nothing else. Install the command with `npm install --global eyemind`, or run `node bin/eyemind.js` from a checkout:

```sh
eyemind examples/socrates.js
```

prints

```js
// Answers: each instance of a query() that holds.
type('socrates', 'mortal')
type('socrates', 'human')
```

Ask for the explanation, and check it:

```sh
eyemind --proof examples/socrates.js > /tmp/socrates-proof.js
eyemind --check-proof /tmp/socrates-proof.js examples/socrates.js
```

The report ends with `verdict('checked')`. `eyemind -c examples/socrates.js` does both in one command.

## Your first program

Logic Script sources use the `.js` extension. Save this LS program as `/tmp/family.js`, or paste it into the [playground](https://eyereasoner.github.io/eyemind/playground/):

```js
fact(parent('alice', 'bob'))
fact(parent('bob', 'carol'))

implies(parent(X, Y), ancestor(X, Y))
implies([ancestor(X, Y), parent(Y, Z)], ancestor(X, Z))

implied_by(related(X, Y), ancestor(X, Y))
implied_by(related(X, Y), ancestor(Y, X))

query(related('alice', 'carol'))
```

`eyemind /tmp/family.js` prints `related('alice', 'carol')`. The `implies` rules run forward, adding conclusions until nothing new follows; the `implied_by` rules run backward, only when a goal asks for them. Without a `query`, a run prints the facts it derived; `--goal` asks a question from outside:

```sh
eyemind --goal "ancestor('alice', Who)" /tmp/family.js
```

Now add `fact(parent('carol', 'dave'))`, or remove a rule, and watch which answers appear or disappear.

[Writing Logic Script](https://eyereasoner.github.io/eyemind/guides/logic-script) covers the
statements, terms and names of a program, how eyemind reasons, and what to do
when a run stops with an error.

## Inputs and guides

Every input compiles to an ordinary Logic Script program, so its conclusions
get the same checked proofs, and `--program` prints that program. The file
extension selects the format; proofs and check reports are always `.js`. The
illustrated [guides](https://eyereasoner.github.io/eyemind/guides/) explain each input, and the references define
them.

| Input | Files | Guide | Reference |
| --- | --- | --- | --- |
| Logic Script | `.js` | [Writing Logic Script](https://eyereasoner.github.io/eyemind/guides/logic-script) | [Specification](https://eyereasoner.github.io/eyemind/LS-SPEC) |
| Logical English, in English, Dutch, Portuguese, Spanish, French, Italian or German | `.le` | [Logical English in seven languages](https://eyereasoner.github.io/eyemind/guides/logical-english) | [LE](https://eyereasoner.github.io/eyemind/LE-SPEC), [languages](https://eyereasoner.github.io/eyemind/LE-LANGUAGES) |
| Prolog, a pure subset with set semantics | `.pl` | [Prolog with checked proofs](https://eyereasoner.github.io/eyemind/guides/prolog) | [Prolog](https://eyereasoner.github.io/eyemind/PL-SPEC) |
| RDF 1.2 data | `.ttl`, `.trig`, `.nt`, `.nq`, `.rdf`, `.jsonld`, `.jelly` | [Standards and formats](https://eyereasoner.github.io/eyemind/guides/standards) | |
| Notation3 rules | `.n3` | [Notation3 rules](https://eyereasoner.github.io/eyemind/guides/notation3) | |
| RDF Message logs | any RDF syntax, `.ndjson` | [RDF Messages and streaming](https://eyereasoner.github.io/eyemind/guides/rdf-messages) | |
| SPARQL 1.2 queries, Update and RL | `.rq`, `.ru`, `.srl` | [SPARQL queries, Update and RL](https://eyereasoner.github.io/eyemind/guides/sparql) | |
| OWL 2 RL, SKOS, QUDT and SHACL | `--owl2rl`, `--skos`, `--qudt`, `--shacl` | [Reasoning over RDF](https://eyereasoner.github.io/eyemind/guides/rdf-profiles) | |
| ODRL policies | `--odrl` | [Policies with ODRL](https://eyereasoner.github.io/eyemind/guides/odrl) | |

## Proofs

Every answer can come with a proof: the claims, a step for each derived fact
and a certificate of the searches behind the answers. A separate checker
answers each question again from the certificate against the program, never
calling the reasoner, and the claims must be exactly the answers. A forged
proof never passes, and every proof eyemind returns has been checked first.

![Mind reports that Socrates is mortal. Checker asks for the other answer. The program also requires the answer that Socrates is human.](assets/cartoons/missing-answer.svg)

[Proofs you can check](https://eyereasoner.github.io/eyemind/guides/proofs) shows a proof and its check report
part by part, a forged proof failing, and `--unused`, which points at the
clauses no conclusion needs. [SPEC §11](https://eyereasoner.github.io/eyemind/LS-SPEC#11-proof-checking) defines
the check.

## Examples and the playground

The [examples](https://eyereasoner.github.io/eyemind/examples/) range from classics (Ackermann, the zebra puzzle) to planning, policy reasoning, mathematics, RDF 1.2 data and a hundred-thousand-level taxonomy. Each has its conclusions saved in `examples/output/`, all but the three streamed examples their proof and check report in `examples/proof/` and `examples/check/`, and each a card deck for a wide audience. Change a fact, run it, and compare with the saved output.

The [playground](https://eyereasoner.github.io/eyemind/playground/) runs eyemind in a worker in your browser, so **Stop** ends a long run. Choose an example, edit it, pick an output (conclusions, proof, checked answers, check of a saved proof, unused clauses, LE explanations, or independent RDF Messages) and press **Run** or Ctrl+Enter. A line an error names is marked red, the options panel shows the equivalent command, and **Share link** copies a link with the program and options.

## Command line

```text
eyemind [OPTION ...] [FILE ...]
```

| Option | Meaning |
| --- | --- |
| (none) | Load the files, or standard input, as one program and print its conclusions. `.js` files and standard input are Logic Script, `.ttl`, `.trig`, `.nt`, `.nq`, `.rdf` (RDF/XML), `.jsonld` (JSON-LD), `.ndjson` (NDJSON-LD message log) and `.jelly` (Jelly) files RDF data, `.n3` Notation3, `.srl` a SPARQL 1.2 RL rule set, `.rq` a SPARQL 1.2 query, `.le` Logical English in its declared language and `.pl` Prolog. A `.ru` request updates its RDF inputs and prints the resulting dataset. |
| `-p`, `--proof` | Print the proof instead. |
| `-c`, `--prove-and-check` | Generate a proof, check it, and print the checked answers with the report. |
| `--check-proof FILE` | Check a saved proof (`-` for standard input) against the program. |
| `--json` | With a checking mode, print the report as JSON. |
| `--goal GOAL` | Ask `GOAL` after forward reasoning; may be repeated. |
| `--unused` | List the clauses that make no difference to the conclusions. |
| `--explain` | Explain each LE answer in its own language, from its checked proof. |
| `--tabling` | Table the calls of LE recursive rules that run backward (`tabled(Name, Arity)`), so a call met again waits for its answers instead of recurring. |
| `--stream-messages` | Read an RDF Message Log and run the rules independently per message; Node reads files, stdin and HTTP(S) incrementally. With an RDF logic profile, the other inputs are a background closed once and the rules are specialized per message shape. LE, LN and `--odrl` read each message's triples with the other inputs. |
| `--shacl-in FILE` | With `--stream-messages` and an RDF logic profile, trust the SHACL shapes in `FILE` to describe the messages: the rules are planned and specialized for them before the first message, and a closed shape drops triples of other properties. |
| `--shacl-out FILE` | With an RDF logic profile, plan only the rules that conclude triples the SHACL shapes in `FILE` describe, or what those rules read, and write only those triples. |
| `--stats` | Print reasoning statistics as JSON to standard error. |
| `--max-depth N`, `--max-iterations N`, `--max-inferences N` | Bound backward depth (1000000), forward rounds per stratum (1000) and goals started (1000000). Compiled N3, SRL, SPARQL query, ODRL and RDF profile programs use 1000000, 100000 and 1000000000. |
| `--to FORMAT` | Write conclusions as `turtle`, `trig`, `n-triples`, `n-quads`, `rdf-xml`, `json-ld`, `jelly`, `n3` (N3 only), `le` (LE in the input language), `pl` (Prolog only) or `eyemind`. SELECT and ASK default to `sparql-json` and also accept `sparql-xml`. SELECT also accepts `csv` and `tsv`. SRL, ODRL, RDF profiles, CONSTRUCT and DESCRIBE default to Turtle. LE, Prolog and N3 default to their own formats. Other runs and `--goal` default to `eyemind`. |
| `--all` | With RDF or N3 output, write the given data too. |
| `--program` | Print the program the inputs compile to. |
| `--odrl` | Add the ODRL snapshot profile's validation and evaluation LS to a snapshot: one Turtle input, or the union of the RDF inputs; with `--stream-messages`, each message and the other inputs. With RDF logic profiles, the snapshot is one input and also reads what they entail about its states, not with `--stream-messages`, `--shacl-in` or `--shacl-out`. |
| `--owl2rl` | Add the documented OWL 2 RL inference rules, including RDFS, and RDF conflict reports to RDF inputs. |
| `--qudt` | Normalize supported QUDT/CDT quantities, with source provenance. |
| `--skos` | Add positive SKOS Core entailments. |
| `--shacl` | Compile supported SHACL Core shapes to LS and output RDF validation reports. |
| `--base IRI` | Resolve relative IRIs of the inputs against `IRI` instead of each file's location. |
| `--load-document FILE` | Make a local RDF document available under its file IRI to SPARQL Update `LOAD` and `USING`. Repeat for more documents. |
| `-v`, `--version`, `-h`, `--help` | Print the version or the usage. |

`--proof`, `--prove-and-check`, `--check-proof` and `--unused` are mutually
exclusive. `--json` needs a checking mode. `--goal` reads
each goal as a data document, with an array denoting conjunction. With
`--check-proof`, supply the original goals the proof answers.
An option that takes a value requires it immediately afterward; another
option, including a short alias such as `-v`, is reported as a missing value.
With `--goal`, answers default to eyemind terms even for LE, LN, N3, SRL, ODRL and RDF profile inputs;
use `--to` to request another output format.

With `--prove-and-check`, reasoning bounds and `--stats` apply to proof
generation; an invalid check returns 2, otherwise the run's halt code is
retained. Input with a line starting with `step(` or `called(` is recognized
as a proof document; when supplied as a program, it produces an error
explaining how to check it instead.

`--stats` writes `inferences` (goals started), `rounds` (forward rounds over
all strata), and `derived` (facts added during reasoning). `derived` excludes
source facts, query answers and `'false'`. A run that exceeds a reasoning
bound writes no conclusions to standard output, including answers found
before exhaustion.

| Exit code | Meaning |
| --- | --- |
| 0 | Success, including a valid proof check. |
| 1 | An error, printed to standard error as `eyemind: message`. |
| 2 | An invalid proof check; the report is printed as usual. |
| 65 | The run concluded `'false'` and halted. |

The command line, JSON output, additional input formats, library API and browser interface describe this implementation.
They are outside the language and proof specification.

### JSON check reports

With `--json`, checking modes write a JSON report instead of a term document:
`valid` (boolean), `claims` and `steps` (the numbers read), `answers` (the
claims' canonical texts, including unverified claims when `valid` is false),
`halted` (whether the claims contain `'false'`) and `failures` (a list of
`{detail, subject?}`, where `subject` is the canonical text of the term
concerned). Its variables keep the names the document gives them.

### Resource limits

The JavaScript implementation defaults to a depth limit of 1000000, an
inference limit of 1000000 and a limit of 1000 forward rounds per stratum.
Compiled N3, SRL, ODRL and RDF profile programs use 1000000, 1000000000 and 100000 respectively.
Each supplied bound must be a positive integer no greater than
9007199254740991.

Arithmetic also limits integer growth: `pow(A, B)` with integer `B > 0` and
`abs(A) > 1` raises an error when `B` times the bit length of `A` exceeds
2^26. An integer left shift `shl(A, B)` raises an error when `B` exceeds
2^26. These limits protect the process from excessively large allocations.

Making a proof's call tables is bounded per question by the smaller of the
run's inference limit and 500,000 calls plus answers, and by 8,388,608 UTF-16
code units of answer text. Exceeding these bounds makes `--proof` report an
error; it does not change the answers of a plain run.

### Unused clauses

A clause is **unused** when no conclusion's recorded derivation cites it,
unless a negation or collection in the proof could consult it and its
omission changes the conclusions or halt code, or causes an error. The clauses a
negation or collection could consult are those whose heads have the name and
arity of a goal it reaches through the program's bodies. Running the program
without a clause leaves every other clause its number ([Section 3.5](https://eyereasoner.github.io/eyemind/LS-SPEC#35-clause-constraints-and-numbering)), so the
Skolem terms of the other rules ([Section 8.2](https://eyereasoner.github.io/eyemind/LS-SPEC#82-forward-evaluation-and-witnesses)) do not change.

Unused clauses are reported one per line, in clause order, as
`unused(line(L), Display)`, where `L` is the source line where the statement call begins; facts read
by `facts_from` use that call's line. `Display` is as in [Section 10.2](https://eyereasoner.github.io/eyemind/LS-SPEC#102-clause-displays); with several
scripts, clause order tells which script a line belongs to. The listing is
the result whether or not the program halts with `'false'`, and the command
exits with code 0 after it.

A clause compiled from a template inherits its generator's source line.

"Unused" is relative to the recorded derivations, which are the first ones
found ([Section 8.7](https://eyereasoner.github.io/eyemind/LS-SPEC#87-proof-generation)). A clause that only offers a second derivation of a
conclusion, such as a duplicate rule, is unused, though leaving out the
clause that offers the first one would make it used; leaving out several
unused clauses together can therefore change the conclusions. A
`contradiction` rule that never fires changes no conclusion and is unused,
though it guards the program against data that would make it fire; so are
the clauses only its negations or collections could consult, since they are
not in the proof.

## JavaScript library

```js
import { checkProof, loadText, run } from 'eyemind';

const socrates = loadText(`
fact(human('socrates'))
implies(human(X), mortal(X))
`);
const goals = ['mortal(X)'];
const result = run(socrates, { goals, proof: true });
console.log(result.answers);
console.log(result.bindings);
console.log(checkProof(socrates, result.proof, { goals }).valid);
```

`run()` returns `conclusions`, `answers`, `bindings`, `inferred`, `stdout`, `proof`, `proofReport`, `stats` and `haltCode`, and takes `goal`, `goals`, `proof`, `maxDepth`, `maxIterations` and `maxInferences`; exceeding a bound throws an `EyemindError`. `conclusions` holds the answer terms; `answers`, `bindings` and `stdout` are rendered when first read. Ground N3 conclusions are written directly from their terms. `loadSources([[text, filename], ...], io)` loads several sources as one program; pass `nodeIO` from `eyemind/node` as `io` to let `facts_from(path)` read files. `checkProof(program, document, { goals })` checks a proof. `checkReport`, `readTerm`, `readTerms` and `write` format reports and read and write the canonical text. `compileLe([[text, filename], ...], io)` returns the compiled LS `program` and standalone JavaScript `text`, reading included files with `io.readFile` when given; `writeLe(run(loaded.program), loaded)` writes the answers as LE sentences, given the value `loaded` that `compileLe` returned, and `explainLe(loaded, run(loaded.program, { proof: true }).proof)` explains each answer in the document’s language, as `--explain` does, after checking the proof. `compilePl([[text, filename], ...])` compiles Prolog the same way, and `writePl(run(loaded.program), loaded)` writes its answers as a Prolog document.

Further entry points serve applications built on the formats and profiles:

| Import | Gives |
| --- | --- |
| `eyemind/rdf` | `parseRdf(text, { format, base })` and `writeRdf(quads, { format, prefixes })`, RDF 1.2 to and from eyemind terms |
| `eyemind/messages` | `parseRdfMessages(text)`, `RdfMessageReader` and `writeRdfMessages(messages)`, for RDF Message logs |
| `eyemind/formats` | `loadInputs(inputs, io, options)` and `loadMessageReasoner(inputs, io, options)`, the command line's loading of `[text, name]` inputs with the options of the RDF profiles, such as `{ qudt: true, shaclIn, shaclOut }` |
| `eyemind/cli` | `main(argv, io)`, the command line itself, with `io` as in `eyemind/node` |
| `eyemind/qudt` | `unitConversion(from, to)` and `quantityKinds(unit)`, from the QUDT catalog of `--qudt` |
| `eyemind/shacl` | `shaclRules(quads, shapes)`, the triples SHACL 1.2 inference rules infer, and `shaclOrder(shapes, { context, nodeShape, propertyShape, role })`, a SHACL 1.2 UI ordering: `'presentation'`, `'role'` or `'columns'` |
| `eyemind/entailment` | `rdfEntails(premise, conclusion, { regime, datatypes })`, whether one graph entails another under `'simple'`, `'RDF'` or `'RDFS'` entailment with the recognized datatypes, as `{ entailed, inconsistent }` |
| `eyemind/rdfc` | `canonicalize(quads, { hash })`, RDF Dataset Canonicalization (RDFC-1.0) with SHA-256 or SHA-384: the canonical N-Quads and the identifiers issued |
| `eyemind/sparql` | `loadSparql(text, { data, base, load })`, a SPARQL 1.2 query compiled over RDF quads with its `nativeProgram`; `sparqlResult(loaded.query, run(loaded.nativeProgram))` gives its rows, boolean or triples, and `writeSparql(loaded.query, result, { format })` its results |

`unitConversion` takes two QUDT unit IRIs and returns `{ scale, offset,
dimensionVector, sharedQuantityKinds }`, where a value in the second unit is
the value in the first times `scale` plus `offset`, or `null` when either unit
is unknown or the dimensions differ. An empty `sharedQuantityKinds` marks a
conversion between quantity kinds, such as from irradiance to radiance, that a
caller may refuse.

## Development

eyemind is authored and maintained by Jos De Roo. Codex and Claude Code are
development tools used by the author.

```sh
npm test                                              # unit, examples, conformance, MobiBench, command line, playground
npm test -- -k skolem                                 # only tests whose line contains "skolem"
EYEMIND_PROPERTY_SCALE=20 npm test -- -k properties   # deeper generated tests
node tools/update-examples.js                         # regenerate example artifacts after an intended change
npm run sync                                          # refresh the cached upstream suites, QUDT catalog and benchmark inputs
node conformance/run.js --command "my-eyemind"        # test a Logic Script implementation
node le-conformance/run.js --command "my-le"          # test a Logical English implementation
node pl-conformance/run.js --command "my-prolog"      # test a Prolog implementation of the subset
npm run bench                                         # the RDF reasoning and Jelly codec benchmarks; see bench/README.md
./release patch "Describe the changes"                # test, tag and publish a release
node tools/submit-reports.js                          # submit the release's EARL reports to the W3C suites
```

The full suite needs a few GB of memory; on a small machine run it under a
cap, such as `systemd-run --user --scope -q -p MemoryMax=3G -p MemorySwapMax=0 -- npm test`.
The playground tests need Chrome (`CHROME` names it). Beside the unit tests,
the examples and then the playground run in a child process, so a full run
takes about four minutes and holds at most about 2.6 GB. A full run writes
[REPORT.md](REPORT.md), whose total is the run's own time. Full and filtered runs write the
[W3C EARL reports](reports/README.md) from the
[upstream suites](test/UPSTREAM.md) cached in Git-ignored `.cache/`.

The example tests reproduce every saved conclusion and proof, then check
the proofs from disk. The deck tests check the documented claims and run
commands with extra goals, conversions or redirects. The corpus and CLI
tests cover the standard example commands.

## The name

**eyemind** joins *eye* and *mind*: facts and rules lead to conclusions whose reasoning can be inspected and checked.

**Logic Script (LS)** names the language: facts, rules, and queries written in JavaScript syntax. eyemind is the reasoner that runs LS programs and checks their proofs.

MIT licensed; see [LICENSE.md](LICENSE.md).
