# Working on eyemind

eyemind is a dependency-free reasoner for Logic Script (LS), a rule language
with JavaScript syntax, forward and backward reasoning, and checkable proofs.
It reads and writes RDF in every common syntax, and reads Notation3 (N3),
SPARQL queries and updates, SPARQL RL (SRL), Logic Script in JSON-LD and SHACL.
Logic Script presents conclusions of public rules over signed, private
facts, with zero-knowledge range proofs a verifier checks.
Logic Script files use JSON-LD with type `Program` and the `.jsonld`
extension. Loading them supplies statements to the reasoner. The JavaScript library also states programs from scripts.
LS text conclusions, proofs and check reports are JavaScript expressions that a
reader turns back into terms without running them. N3, SRL and SPARQL query
inputs write the same JavaScript proofs, citing the clauses of their compiled
program; a SPARQL query (`.rq`) writes its answer as SPARQL results.
Logical English (`.le`), Kowalski's controlled natural language, compiles to
LS and writes its query answers as `.le` sentences, with the same `.js` proofs
and check reports. Prolog (`.pl`), a pure subset with set semantics, compiles
to LS too and writes its answers as a Prolog document.
Datalog (`.dl`) compiles typed facts and rules to LS and writes sorted output facts.
Logic Markdown (`.md`) compiles lists of facts, rules, questions, checks and expectations to LS,
with links as IRIs, also as reference links whose addresses stand apart and as names of relations, `#name` links as blank nodes of one file, `some ?x` for existential
rules, `or` and `never` in rule heads, `if` at the end of the heading of a rule with conditions, `only if` of a check and `never if` for a fuse, lists, exact integers, decimals and mathematical functions, recursion that counts its rounds,
and facts from RDF data and RDF Messages through the properties and classes under `## Data`.
It runs as a command-line
program, a JavaScript library, and a browser application. Describe what it
implements as it currently is, distinguish demonstrated behavior from design
goals, and keep error messages specific and user-facing text direct. Never
call a capability experimental: eyemind is research, which can fail, and
development alike. Say what a capability does and state its concrete limits
instead.

## Repository map

- `src/`: every source file lives directly here, with no subdirectories.
  - `terms.js`: terms, unification with the occurs check, the trail, the
    standard order. `writer.js`, `reader.js`: the canonical text, and
    reading documents back without executing them.
  - `lang.js`: stating Logic Script programs in JavaScript (the implicit-name
    scope, statements, line numbers). `goals.js`: arrays as conjunctions.
  - `program.js`: clause validation, indexing and stratification, statements that run last (the expectations of Logic Markdown), and the
    guards and restraint order of restricted rules. `chains.js`: chain
    stratification for programs whose negations lie on a dependency cycle.
    `cases.js`: `or` and `never` in conclusions, `certain` and `open_case`, translated to ordinary clauses (LS-SPEC Section 6.5), also for Logic Markdown, and for Notation3 with
    `log:or`, `log:never`, `log:certain` and `log:openCase`.
    `le-cases.js`: the same for Logical English, whose rules about what a case decides become forward rules (LE-SPEC Section 7.1).
    `amounts.js`: the cases of Logic Markdown with unknown amounts (MD-SPEC Section 4.2), decided by a simplex method in ordinary rules that proofs replay.
    `templates.js`: potential derived clauses, scopes and generator links.
    `builtins.js`, `arith.js`, `xml.js`: primitives, arithmetic, and XML content validation and documents;
    `float-math.js`: the elementary functions of floats, rounded once from 200-bit fixed point, the same on every host;
    `digest.js`: the message digests of `digest/3`, without Node.
    `inspection.js`: source rule inspection through `implies/2` and `implied_by/2` goals.
  - `engine.js`: backward search as an explicit machine, the tables of
    tabled calls, semi-naive forward rounds, Skolem terms, proof recording,
    unused clauses. `facts.js`: derived facts in publication order, exact
    lookups and argument indexes over the facts a search can see.
    `certify.js`: a run's certificate, the call tables and
    listings its proof is checked by. `common.js`: renaming clauses apart, head matching and
    variant tests, shared by the engine and the proof checker.
  - `proof.js`: proof rendering, reading and check reports; the checker
    never calls the engine. `closure.js`: answering calls from a proof's
    call tables, each expanded one level against the program, and the
    closure of its listings. `fidelity.js`: the check itself: the original
    questions, their answers against the claims, and the replay of recorded
    firings.
  - `command.js`: the command line, with no Node imports so the playground's
    worker runs it too. `optional.js` loads the parts that only some inputs
    or options need: `bin/eyemind.js` asks for those of its arguments, while
    `cli.js` and `formats.js` load every part (`every-part.js`), for hosts
    that call them as functions. `changes.js`: the smallest changes of facts that give an answer, for `--what-must-change`. `node.js`: Node's file access for it. `index.js`:
    library API. `version.js`: the version, synced from `package.json`.
    `namespaces.js`: the namespace IRIs (RDF, RDFS, XSD, OWL, SHACL, SKOS)
    the modules share.
  - `rdf-logic.js` combines explicit RDF profiles over one working graph,
    and reasons over streamed messages with a background graph, planning
    the rules by property and class from trusted SHACL shapes;
    `specialize.js` specializes a program to the shape of facts that arrive
    repeatedly, after closing its own facts once, leaving rules whose negations new facts can overturn whole, and prunes it to an output
    contract of `query(rdf(...))` statements or SHACL output shapes, after
    specializing it at once to the message triples SHACL input shapes describe; `rdf-values.js` supplies
    shared LS datatype and value rules. `qudt.js`, `skos.js` and `shacl.js`
    compile quantity normalization, SKOS entailment and SHACL validation to
    standalone LS; `qudt.js` reads a local unit alias given by `owl:sameAs` or
    `skos:exactMatch` in either direction. `shacl-expr.js` compiles SHACL node expressions,
    and `shacl-sparql.js` SHACL-SPARQL constraints, components and expressions with the SPARQL query compiler;
    `shacl-rules.js` executes SHACL 1.2 inference rule sets, one LS run per group of rules, and
    `shacl-ui.js` computes SHACL 1.2 UI orderings.
    `qudt-catalog.js` is QUDT's unit catalog, generated; never edit it.
  - `owl2rl.js`: explicit `--owl2rl` inference, including RDFS, and OWL contradiction rules that halt on `'false'`, compiled to standalone LS.
  - `le.js`: Logical English (`.le`) compiled to LS: it reads the declarations of a document, its
    clauses in turn, and states them with the helper relations of `le-helpers.js`.
    `calendar.js` has the rules that count days, for Logical English and Logic Markdown.
    `le-words.js` has the tokens and templates, `le-documents.js` splits a document into sections
    and sentences, `le-compiler.js` turns sentences into goals, and `le-data.js` RDF data into facts.
    `le-passes.js` (recursion, flip queries, source-scoped proofs, levels of negation) and
    `le-abduction.js` rewrite the clauses, on the goals of `le-goals.js`; `le-review.js` warns of
    doubtful wording. `le-answers.js` writes the answers as `.le` sentences. `LE-SPEC.md`
    says what it reads of the core that LE 1.0 and Logical English 2 share, and how
    `the RDF properties are:` makes RDF triples, also of streamed messages, sentences of templates.
    `le-languages.js`: the vocabularies of the localized `.le` languages, each made when first read, selected by a document's
    first sentence (`de doeltaal is: prolog.`, `la langue cible est: prolog.`, ...): English, Dutch,
    Portuguese, Spanish, French, Italian, German, Swedish, Danish and Polish.
    `LE-SPEC.md` describes them; `le-words.js` matches a Scandinavian definite suffix and Polish cases by stem, when a phrase refers back to a variable.
    `le-model.js` lowers quantity models with units, formulas and scenario
    checks to ordinary LE. `le-decimal.js`: LE decimals, on the coefficient
    and scale arithmetic of SRL, as LS rules whose work proofs check. `le-explain.js`: `--explain`, each LE answer
    explained in English from its checked proof.
  - `md.js`: Logic Markdown from `MD-SPEC.md`, its answers and explanations from checked proofs, and the results of `## Checks`, a second way to look at the answers (MD-SPEC Section 6.1).
    `md-why-not.js` explains questions and goals without an answer by the first condition that fails in each rule, for `--explain` and `--why-not`.
    `md-test-checks.js` makes mistakes in the rules of a page and lists those that no check or expectation notices, for `--test-checks`.
    `md-proofs.js` writes proofs and check reports as Logic Markdown for `--to md`, and reads such a proof back as the LS proof it holds.
    `md-lines.js` reads lines, quoted fields, links and their references for the compiler and `md-preview.js`,
    which renders the playground's Markdown inputs and answers.
    `md-data.js` turns RDF data into facts of the relations under `## Data`, with a last place for the graph or replayed message, or two for both;
    with RDF profiles, rules read their working graph and reports instead, and state RDF values as `rdfValue` does.
    `md-credentials.js` lets a page sign, present or check private facts with `## Credential`, `## Presentation` and `## Verification` (MD-SPEC Section 8), as the LS statements of `credentials.js`.
    `data-integrity.js` checks the `eddsa-rdfc-2022` signatures of messages for a page that names `verifiedKey`, `failedKey` or `unknownKey`, and computes their `digest` (MD-SPEC Section 3.4),
    with keys from inputs that are no message, and refuses every proof that says something it does not check.
    `md-decimal.js` has its exact decimals and floats, as LS rules whose work proofs check, and `md-totals.js` has `count`, `sum`, `min`, `max` and `list` over the facts that match.
    `md-lists.js` has lists, `in` and `length` (MD-SPEC Section 3.5), and finds the counter that recursion with new values needs (Section 4.3).
  - `dl.js`: typed Datalog from `DL-SPEC.md`, with positive recursion,
    stratified negation and sorted answer facts. `statement.js` writes
    compiled statements for Datalog, Prolog, Logic Markdown and Logical English.
  - `pl.js`: Prolog (`.pl`), a pure subset with set semantics, compiled to LS, and its answers as a
    Prolog document; `pl-reader.js` reads its text. `PL-SPEC.md` says what it reads. Range-restricted rules run forward, other
    demand-driven rules backward, and recursive ones forward behind demand facts (magic sets),
    split into supplementary links; a negation over a demand its consumer derives gets its own copy.
  - `credentials.js`: `GenerateKey`, `Issue`, `Present`, `Verify` and `Revoke` in LS-SPEC Section 24,
    whose threat model says what they protect. An issuer program signs claims about a holder, bound to the
    holder's key and a period, their integers as Pedersen commitments; a holder's program considers
    up to 64 proofs to depth 32, refuses those its policy forbids, and presents the one with
    the fewest cited claims plus hidden comparisons, signed for one audience and nonce; a hidden comparison is on a sum of hidden integers with public
    coefficients, and shows with one range proof that it is not negative; batches of keys and credentials that serve once keep verifiers from linking presentations; a verifier's document checks a presentation with `--check-proof`, without
    searching. `credential-crypto.js` is its cryptography over edwards25519: Ed25519 signatures, salted
    claim digests, commitments and zero-knowledge range proofs, unaudited; a `seed` makes it deterministic for demonstrations.
  - `inputs.js`: inputs by extension and output with `--to`. `rdf.js`:
    RDF 1.2 (Turtle, TriG, N-Triples, N-Quads) to and from eyemind terms,
    read by the RDF parser (`rdf-lexer.js`, `rdf-parser.js`,
    `rdf-prelude.js`) after the strict token pass of `rdf-syntax.js`;
    `rdf-xml.js` reads RDF/XML, and RDF/XML message logs, from the XML tree
    of `parseXml` in `xml.js`, and writes RDF/XML; `jsonld.js` deserializes
    JSON-LD 1.2 to RDF and serializes RDF as JSON-LD, and `jsonld-forms.js` compacts,
    flattens and frames JSON-LD documents; `jsonld-rules.js`
    compiles `.jsonld` facts, rules and queries, whose patterns are JSON-LD graphs and whose ordered goals
    call logical relations, to LS, with `quote` graph terms matched up to isomorphism as Notation3 defines them, as described in `LS-SPEC.md`; it holds the published context that
    `logic-script.jsonld` repeats for Pages, and `logic-script.html` sends the `ls:` namespace to the
    specification; `ls-jsonld-graph.js` makes canonical graph terms with RDFC-1.0, and
    `ls-jsonld-explain.js` explains a checked claim through the source statements behind its
    clauses, for `--explain`; `ls-jsonld-proofs.js` writes proofs and check reports as Logic Script and reads a LS in JSON-LD proof back as the LS proof it holds, term by term, for the LS checker; `jelly.js` reads and
    writes Jelly, with its own Protocol Buffers wire format, and reads its
    files as one character per byte. `rdfc.js` canonicalizes RDF datasets with
    RDFC-1.0, and `entailment.js` decides simple, RDF and RDFS entailment between
    graphs, with recognized datatypes. `rdf-interop.js` converts RDF 1.2 Full
    datasets to Basic RDF and back, for `--basic-encode` and `--basic-decode`,
    by the RDF 1.2 Interoperability draft. `yaml.js` reads
    YAML-LD (`.yamlld`) as the JSON text of the JSON-LD documents its YAML 1.2
    represents, by the YAML-LD 1.0 Working Draft, and splits a stream of several
    documents into the messages of an RDF Message Log. `cbor.js` reads and writes
    CBOR data items, and `cbor-ld.js` converts CBOR-LD (`.cborld`, `.cbor`) and
    JSON-LD with registry entries 0 and 1 of the CBOR-LD 1.0 Working Draft.
    `html.js` reads the JSON-LD
    and YAML-LD script elements of an HTML page (`.html`) as JSON-LD 1.1 embeds them.
    `n3.js`, `n3-parser.js`, `n3-builtins.js`,
    `n3-writer.js`, `n3-documents.js`, `n3-formulas.js` (one term for equal formulas): Notation3 compiled to a program, as `N3-SPEC.md` describes.
    The W3C Notation 3 Community Group's documents decide what is correct; its Section 10 lists each difference.
    `messages.js`: incremental RDF Message parsing, NDJSON-LD logs included,
    envelope replay, and writing message logs;
    `node-messages.js`: Node's incremental file, stdin and HTTP(S) input.
    `srl.js`, `srl-functions.js`, `srl-decimal.js`: SPARQL 1.2 RL compiled to a program,
    with exact decimal rules and a captured clock/seed for execution functions, read
    by the SRL tokenizer, parser and analysis (`srl-tokenizer.js`,
    `srl-parser.js`, `srl-term.js`, `srl-assignments.js`, `srl-analyze.js`,
    `srl-builtin-names.js`). `srl-construct.js` translates each rule to a SPARQL CONSTRUCT
    query for `--program --to rq`, by the Working Group's note on translating SPARQL-RL to SPARQL.
    `sparql-update.js`: SPARQL 1.2 Update requests (`.ru`) over asserted RDF
    snapshots, only their WHERE patterns evaluated by LS, each against the
    dataset of its operation.
    `sparql.js`: SPARQL 1.2 queries (`.rq`) compiled to a program over the dataset
    of the RDF inputs or of FROM and FROM NAMED, or over the working graph of the RDF
    logic profiles, with SELECT rows collected by `findall_sorted` so duplicates stay,
    and their answers as SPARQL JSON, XML, CSV and TSV results, read by
    `sparql-parser.js`, which adds query forms and group graph patterns to the SRL parser.
    `cdt.js`: SPARQL CDTs, lists and maps as `cdt:List` and `cdt:Map` literals, with their
    functions, comparisons, FOLD and UNFOLD as LS rules over the lexical forms, the blank
    nodes inside them read and written as the document's, and their values for Logical English.
  - `odrl.js`: the ODRL snapshot profile enabled by `--odrl`, compiling a snapshot of
    policies, requests and SOTW, one Turtle input or the union of the RDF inputs, and
    with `--stream-messages` each message with the others, into LS validation and evaluation rules, which decide a state with `eval:oneOf` once per value; with
    RDF profiles, `rdf-logic.js` adds them as `odrlProfileRules` over the entailed graph.
    `dpv.js`: DPV category rules over SKOS `broader` and `narrower` links, used by
    `odrl.js`.
- `bin/eyemind.js`: the `eyemind` command.
- `playground/index.html`: hand-written browser playground; it runs `src/`
  in a module worker, with no build step.
  `playground/conformance.html` and `ls-conformance/worker.js` run the shared suite in a browser.
- `_config.yml`, `_layouts/default.html`, `assets/docs.css`: GitHub Pages
  renders the Markdown documents with one masthead (Playground, Tutorial,
  Examples, Specification, Conformance, Book, Paper, Repository; the logo links home), the same nav the playground shows.
  Specification and Conformance are menus for the language references and suites,
  styled by `assets/nav.css` and closed and kept on screen by `assets/nav.js`.
- `examples/`: runnable examples, listed in `examples/manifest.json` with
  their description and halt code. An entry can list its
  source files in order; one that lists none is the Logic Script file
  `NAME.jsonld`, a JSON-LD document of type `Program`. The Beetle
  examples state their choices with `or` and `never` in Logic Script, Logic Markdown, Notation3 and Logical English, with
  the same rules in each, as `test/cases.test.js` checks.
  RDF examples pair Turtle or TriG data in
  `examples/data/` with companion N3 rules directly in `examples/`.
  An RDF profile example is one `.ttl` file directly in `examples/`, named
  after its profile (`people-owl2rl.ttl`, `thesaurus-skos.ttl`,
  `quantities-qudt.ttl`, `people-shacl.ttl`); its manifest entry sets
  `output` to `ttl` and flags each profile it runs with (`owl2rl`, `skos`,
  `qudt`, `shacl`, `odrl`). An ODRL snapshot example is `NAME-odrl.ttl`,
  such as `research-access-odrl.ttl`, run with `--odrl` and any profiles
  its entry flags; `handicap-card.ttl` keeps its earlier name.
  `examples/output/`,
  `examples/proof/` and `examples/check/` hold each one's saved conclusions,
  proof and check report; `examples/deck/` a card deck per example. Outputs
  use the input format’s default (`.jsonld` for a Logic Script input file, `.n3`, `.le`, `.ttl`, or `.srj` for a SPARQL query; `.txt` for the text
  report); proofs and check reports are `.jsonld`, and `.md` for Logic Markdown. Every file is named after the example, and the
  name of an N3, SRL or SPARQL query example ends in `-n3`, `-srl` or `-rq`: `socrates.jsonld`,
  `socrates-n3.n3` and `socrates-srl.srl` with
  `data/annotation-n3.ttl`, `output/socrates-srl.ttl`,
  `proof/socrates-n3.jsonld`, `check/socrates-n3.jsonld` and
  `deck/socrates-n3.md`. TriG joins N3 as quoted `graph:content` formulas.
  Logical English examples use one English stem across translations, with
  `name-en.le`, `name-nl.le`, `name-es.le` and so on for sources and conclusions.
  The catalog, decks, proofs and check reports use `name-en-le`, `name-nl-le`
  and `name-es-le` as stems. This gives Polish LE and Prolog distinct names
  for their decks and proofs. Prolog uses `name-pl.pl` and `name-pl.jsonld` for its proof.
  Logic Markdown uses `name-md.md` for programs, answers, proofs and checks, and `data/name-md.ttl` for RDF data. Pages that go with a page, such as message profiles, are `data/name-md-role.md`.
  Datalog uses `name-dl.dl` for programs and answers and `name-dl.jsonld` for proofs and checks.
  A selective disclosure example is an LS holder program `private-eligibility.jsonld` with its credential in `data/private-eligibility.json`, or with
  several documents named after their role, as in `data/private-rent-keys.json` and `data/private-rent-employer.json`; it
  saves only its presentation, `output/private-eligibility.json`. Its deck quotes the programs that make the documents, in the
  order of the manifest, then the holder's program and the verifier's.
  SPARQL query examples use `name-rq.rq` with data in
  `examples/data/name-rq.ttl`. SELECT and ASK save SPARQL JSON results in
  `output/name-rq.srj`. CONSTRUCT and DESCRIBE save Turtle in
  `output/name-rq.ttl`, with `output` set to `ttl` in the manifest. A profile
  flag such as `owl2rl` runs the query on that profile's entailments.
  A Logic Script program states logical facts itself, or matches JSON-LD graph patterns against
  RDF data in `examples/data/NAME.jsonld`; the pattern examples, most of them ports of an example
  of another input language, together cover the kinds of rule pattern of `LS-SPEC.md`. A deck
  quotes its program in ```json blocks, verbatim (`test/decks.test.js` checks it), and shows
  answers as terms. Programs are laid out one statement per line when short, or over several
  lines; programs over 1 MB keep one statement a line. `test/programs/` holds small programs
  the tests use, such as the Socrates program with its saved proof and check report.
  RDF Message examples keep their logs in `examples/data/`; a replayed log is one graph in every
  rule language, each payload an `eymsg:triple` triple term per triple of its message, and each named
  graph of a message an `eymsg:namedGraph` node of its payload. Replay has proofs and check reports;
  `--stream-messages` runs each message independently, every language reading its own triples with no envelope. A manifest entry with
  `stream_messages` runs that way and saves only its output; its files
  `NAME-shacl-in.ttl` and `NAME-shacl-out.ttl` are given with `--shacl-in`
  and `--shacl-out`, also in the playground.
- `ls-conformance/`: black-box language and proof cases from LS-SPEC.md, whose
  programs are Logic Script files in JSON-LD (01–24), cases of the optional JavaScript
  notation in `98-javascript-notation.js`, run through `script-cli.js` (in a
  process of its own through `script-process.js`), plus
  implementation interface checks tagged `README.` with the headings of the book's command-line reference.
  Every suite has one case file per chapter of its specification, numbered as the
  chapter (`11-proof-checking.js`), holding each case in the chapter of its first
  `spec` tag (`LS-SPEC.11.3`); `99-command-line.js` holds the interface checks.
  Each case file is an eyemind document of `conformance(Name, [Setting, ...])` terms, listed in
  order by `manifest.json` and read by `ls-conformance/run.js`; `cases.js` parses
  and compares cases for the Node runner and the browser `worker.js`, which
  runs them in memory through `memory.js`. `ls-conformance/README.md` describes the format.
- `le-conformance/`: black-box cases from LE-SPEC.md, with a separate runner
  and manifest. It uses the same case format and browser worker. The
  table-driven cases come from `tools/le-conformance-cases.js`, which writes
  them at the end of each chapter's file, after the hand-written cases.
- `md-conformance/`: Logic Markdown cases from MD-SPEC.md, also at `?suite=md`.
- `n3-conformance/`: Notation3 cases from N3-SPEC.md, also at `?suite=n3`.
- `dl-conformance/`: Datalog cases from DL-SPEC.md, also at `?suite=dl`.
- `pl-conformance/`: black-box cases from PL-SPEC.md and ISO/IEC 13211-1 queries, in the same
  format, with a separate runner and manifest; the browser runner takes `?suite=pl`.
- `test/`: `run.js` runs every `*.test.js` module, all six conformance suites and
  the playground tests of `playground.js` in a headless Chrome that
  `chrome.js` starts; `browser.mjs` runs those alone and can take screenshots.
  `w3c.js` runs the W3C RDF and SPARQL 1.2 RL suites cached in `.cache/w3c/`,
  the RDF suite with its canonicalization and entailment tests;
  `mobibench.js` runs MobiBench's OWL 2 RL subsuite, cached in `.cache/mobibench/`,
  as the `mobibench` section of `npm test`;
  `shacl.js` reads the W3C SHACL 1.2 manifest and scores every entry: Core,
  node expressions, SHACL-SPARQL, inference rules and UI ordering.
  `upstream-cases.js` scores independent MobiBench and SHACL cases on up to two threads.
  `logical-english.js` scores the Logical English 2 examples with expected answers,
  cached in `.cache/logical-english/`, as coverage in the upstream suites.
  `rdf-messages.js` scores the RDF Messages tests, cached in
  `.cache/w3c/rdf-messages/`, the same way.
  `jsonld.js` runs the JSON-LD API tests (`toRdf`, `fromRdf`, `expand`, `compact`,
  `flatten` and HTML) and the JSON-LD framing tests, cached in
  `.cache/w3c/json-ld/`, `jelly.js` the Jelly-RDF tests, cached in
  `.cache/jelly/`, and `rdf-canon.js` the RDF Dataset Canonicalization tests,
  cached in `.cache/w3c/rdf-canon/`; a wrong result fails.
  `srltests.js` runs Patrick Hochstenbach's SPARQL 1.2 RL tests, phochste/srltests,
  cached in `.cache/srltests/`; a wrong result fails.
  `manifest.js` reads the RDF test manifests of the upstream suites and
  follows their includes.
  `sparql.js` scores the W3C SPARQL 1.0, 1.1 and 1.2 query tests, with the
  result format tests, cached in
  `.cache/w3c/sparql-tests/`, as coverage: a feature not supported yet is
  counted, and a wrong answer fails.
  `sparql-update.js` scores the W3C SPARQL Update tests of the same cache as
  coverage, comparing whole datasets.
  `sparql-cdts.js` scores the SPARQL CDTs tests of awslabs/SPARQL-CDTs, cached
  in `.cache/sparql-cdts/`, the same way, and `yaml-ld.js` the W3C YAML-LD tests,
  cached in `.cache/w3c/yaml-ld/`, for YAML-LD input.
  `divided.js` divides unit tests and examples over processes that each take the next one, for `run.js`;
  `.cache/test-times.json` keeps their times, so that the slowest start first.
  `helpers.js` holds what the test modules share.
  `UPSTREAM.md` describes the cache and `upstream.json` records its provenance.
  N3 and SRL examples and their saved artifacts live in `examples/`.
- `bench/`: deterministic OWL 2 RL, SKOS, QUDT and SHACL workloads
  (`workloads.js`) and a runner (`run.js`) that times any reasoner through a
  command adapter and compares its conclusions, then runs `jelly.js`, which
  compares the Jelly codecs with rdfjs-jelly on RiverBench message streams;
  `bench/README.md` describes both and keeps their sample results.
  `npm run bench` runs both suites.
- `tools/`: `update-examples.js` regenerates the example artifacts,
  `corpus.js` evaluates the corpus, `version.js` syncs the version,
  `notation3tests.js` scores the Notation3 test suite, `shacltests.js` scores
  SHACL 1.2 with complete-report comparison, `earl.js` writes the EARL
  reports, and `report.js`
  writes `REPORT.md`, the table a whole `npm test` run ends with.
  `release-time.js` compares its total time with the latest releases, for `release`.
  `signed-badges.js` writes the signed messages of the examples `signed-badges-md`, `checked-badges-md` and `packages-md` with demonstration keys.
  `notation3-worker.js` is the reusable process the Notation3 scorer runs cases in.
  `sync.js`, run with `npm run sync`, stages and refreshes all fourteen upstream
  test caches and records their revisions, and regenerates
  `src/qudt-catalog.js` from the latest QUDT release with `qudt-catalog.js`;
  `sync-notation3tests.js` also
  refreshes Notation3's remote document fixtures. `sync-bench.js`, also run by
  `npm run sync`, fetches the Jelly benchmark inputs into `.cache/bench-jelly/`:
  the latest rdfjs-jelly, built with `npm ci`, and the RiverBench streams.
  `srltests-eyemind.js` lets srltests' own tester run the static W3C cases
  through `bin/eyemind.js` in a srltests checkout. `zip.js` reads the
  MobiBench archive; `test-cache.js` checks the cache inventory. `submit-reports.js` opens a
  pull request with a release's EARL reports in w3c/data-shapes and in w3c/rdf-tests, after asking. `npm test` reuses `.cache/` or creates it at the recorded revisions when incomplete;
  creating or refreshing it needs Git and network access. Never vendor the
  upstream suites into Git.
- `README.md` (a quick start and links to the playground, examples,
  language references and the book), served by Pages as the site root;
  the rest of the guidance lives in `BOOK.md`;
  `LS-SPEC.md` (RFC-style specification: terms, programs, arithmetic,
  reasoning, canonical text, proof documents and proof checking).
- `TUTORIAL.md`: *From data to proof*, a tutorial around Logic Markdown with one story, a tool library. It holds its
  pages, data and answers as code blocks; `tools/tutorial.js` writes the playground link of each page, so run it after changing one; `made` comments run a page whose output a later one reads, such as a credential.
  `test/tutorial.test.js` runs every page, compares its answer and reads its link. Each chapter has a question, a page, its answer,
  something to try, a short history with checked sources and a deck to read next. A change that makes it wrong updates it.
- `PAPER.md`: a white paper on eyemind, mostly prose,
  with a title box like the book's. A release updates it as it does the book: `tools/version.js`
  syncs its version, and a change that makes its text wrong updates the text with it.
- `BOOK.md`: *The art of eyemind*, an illustrated book
  and the stake in the ground for what eyemind does now: every capability
  has its place in it. It opens with its contents, which list every part, chapter and
  section; sections are numbered `### 3.2` within their chapter, and a new or moved one renumbers
  those after it, the contents and the links to them. Parts I–IV are short chapters, each ending with a
  section `Historical background` that tells the history with checked sources,
  and Part V is the reference (command line, library, RDF formats, profiles
  and ODRL in detail, troubleshooting, testing and releasing). A change that
  adds or alters a capability updates the book with it. The chapters explain how the
  technology works in the running text, mostly in prose with everyday comparisons and
  few formulas, as `PAPER.md` does. Keep it a pleasure to read. A scene script in `book/cartoons/` draws cartoons into
  `assets/book/TOPIC/` with `tools/cartoon.js` and its characters, Mind,
  Checker and Quill; use the SVG title as alt text and as a visible caption
  below the image. When a change makes the book wrong, update it with the
  change. Its title box, like those of the specifications, gives the title,
  the version and release date `tools/version.js` syncs and the author. `test/book.test.js`
  checks that it names every statement, input extension, output format,
  profile and package entry point, that the public descriptions agree, and
  the box, cartoons, captions, chapter endings, contents and every link to
  an example, deck or document.
- `release`, `.github/workflows/`, `.zenodo.json`: releases, CI, Pages,
  GitHub releases, npm publishing and Zenodo archiving.
- `reports/`: RDF, SPARQL RL, SHACL 1.2 and SPARQL query EARL reports, refreshed
  by a full `npm test` or any run explicitly naming `w3c`. RDF,
  SRL and SPARQL query failures fail the run; SHACL missing support is scored
  coverage, with unsupported processors untested and incorrect reports failed,
  and a SPARQL query using what eyemind does not support yet is untested.
  `node tools/shacltests.js --strict` fails for any non-passing SHACL case.

## Commands

Run `npm test` when verification calls for it. The user authorizes test
runs without a separate confirmation. Apply the memory cap below.

```sh
node bin/eyemind.js examples/age.jsonld
node bin/eyemind.js --proof examples/age.jsonld > /tmp/proof.js
node bin/eyemind.js --check-proof /tmp/proof.js examples/age.jsonld
node bin/eyemind.js --unused examples/policy-risk.jsonld
node bin/eyemind.js --explain examples/british-citizenship-en.le
npm test                                              # unit, examples, conformance, MobiBench, command line, playground
npm test -- unit ls-conformance                       # only these sections
npm test -- -k skolem                                 # only tests whose line contains "skolem", no upstream suites
npm test -- w3c                                       # only the upstream suites and W3C EARL
npm test -- playground                                # only the playground in a headless Chrome
npm test -- playground w3c                            # the playground plus upstream suites and W3C EARL
EYEMIND_PROPERTY_SCALE=20 npm test -- -k properties   # deeper generated tests
EYEMIND_CLI_ALL=1 npm test -- cli                     # every case through the command, as CI runs it
EYEMIND_PROOF_FORGERIES_ALL=1 npm test -- unit -k 'a forged proof of examples'
node test/browser.mjs                               # extended browser workflows as well as the default checks
node ls-conformance/run.js 11-proof-checking.js -v
node tools/update-examples.js [NAME ...]
npm run sync
npm run bench
node tools/submit-reports.js --dry-run
git diff --check
```

This machine has little memory and has frozen under heavy jobs. Run the full
suite and large examples under a cap with no swap, and never start a second
heavy job alongside one already running:
`systemd-run --user --scope -q -p MemoryMax=3G -p MemorySwapMax=0 -- npm test`.
`npm test` already divides its tests over two processes, and the playground's, which together
peak at about 2.5 GB; `EYEMIND_TEST_PROCESSES=1` runs them in one. A third saves about a tenth of
the time and needs a 4 GB cap, since the processes share the speed of the memory.
Large examples such as `deep-taxonomy-100000` and `path-discovery` produce
very large proofs; redirect them to a file and inspect focused parts.

## Language and examples

- Read the relevant section of `LS-SPEC.md` before changing language behavior,
  and Sections 10–12 before changing proofs. Keep the implementation, LS-SPEC,
  README, the book, examples, conformance cases and tests consistent.
- Operators never build terms: `add(X, 1)`, `gt(X, 1)`, and an array for a
  conjunction. A term used with an operator must raise an error that says
  what to write instead.
- In a program an integral number is an integer and `float(N)` a float;
  integers are BigInts and exact. Do not coerce between integers and floats.
- Documents are data: the reader accepts only the forms of LS-SPEC Section 9
  and must never execute text.
- Every example starts with header comments in its source format saying
  what situation it models, what it concludes, and which feature it shows.
  Separate the header from the body with an empty line. Add body comments
  where they explain the reasoning, with an empty line before each comment block.
  Describe the example as it is. Keep credits to external sources (authors,
  papers, puzzles, standards) in the program and its deck, but never
  mention sibling projects.
- When adding an example, register it in `examples/manifest.json`, write its
  deck in `examples/deck/`, and generate its artifacts. The playground lists
  examples from the manifest.
- A deck is written in one language, its section headings included: a
  Dutch deck has `## De vraag`, `## Intuïtief antwoord`,
  `## Historische achtergrond`, `## Wat we eyemind vertellen`, `## Wat eyemind besluit`,
  `## Wat het bewijs vaststelt` and `## Probeer het`.
- Titles and headings use sentence case in every document, deck and page: only the first word, names
  and abbreviations have a capital, as in `Proof checking` and `Logic Script files`. The title box repeats the title that way.
- Give each cartoon a visible caption directly below the image in the
  book's or deck's language. When it repeats the alt text, mark the caption
  with `aria-hidden="true"` so screen readers read it once.
- Every deck has a `## Intuitive answer` section right after the deck's question
  (`## Intuïtief antwoord` in a Dutch deck). It starts with the answer itself and then says in
  plain words why it is so, with the names of the example and an everyday comparison, in one
  short paragraph, without claiming more than the example concludes.
- Every deck has a `## Historical background` section after that answer
  (`## Historische achtergrond` in a Dutch deck). Tell the documented
  history of the example itself when it has one, and otherwise that of the
  problem, the domain practice or the reasoning technique it demonstrates.
  Cite the sources with links you have opened and checked, never from memory
  alone, and connect the history to what the example demonstrates.
  `test/decks.test.js` checks that both sections are there.
- Ordinary test runs only read the saved artifacts. After an intentional
  change, run `node tools/update-examples.js` and review the diff: no
  artifact should change unless intended.
- Expected conformance outputs come from the specification, not from running
  eyemind. When a language or proof case and eyemind disagree, LS-SPEC.md decides
  which is wrong. Interface compatibility cases cite the book's command-line reference.

## Other formats

RDF data, N3, SPARQL 1.2 RL, SPARQL 1.2 queries, Logic Script, Logical English in its ten languages,
Prolog, Logic Markdown and Datalog are inputs of the command line, compiled to ordinary LS programs.
They are implementation extensions described in the book,
outside the language and proof specification. For Logical English, the upstream
implementations decide what is correct, and their examples that state
`expects answers` show it: a full `npm test` scores the cached Logical English 2
examples, and a wrong answer fails it. LE-SPEC.md records where eyemind
follows one of them. The RDF lexer and parser, and the SRL tokenizer, parser and
analysis, are maintained in `src/` as ES modules. Preserve the `eyemind:`
comments that explain adaptations in these modules. The W3C suites decide
what is correct: all RDF tests of `.cache/w3c/rdf-tests` and all SPARQL 1.2 RL
tests of `.cache/w3c/sparql-rl` pass, and must keep passing. The W3C SPARQL
query tests of `.cache/w3c/sparql-tests` give no wrong answers, and must keep
giving none; those using what is not supported yet are counted as coverage.

## Implementation and verification

Match the surrounding JavaScript: its naming, comment density, and comments
that say why. Align the inline comments of consecutive lines in one column,
in every hand-written file: sources, tests, tools, examples, the playground and
the code blocks of documents alike. `test/docs.test.js` checks it, so a
misaligned comment fails `npm test`. Prefer small, direct changes over new
machinery, add no dependencies, and fix the code that produces a wrong result
rather than patching its output.

Derived rule instances carry their generator's captured values and evidence;
never reevaluate a generator under a backward caller's bindings. Analyze all
potential rules and their generator dependencies before evaluating negation
or collection, including rules whose generator never succeeds. Steps cite
generator premises directly.

Proof checking must stay sound: a forged proof must never report `checked`.
The checker follows the proof and never calls the engine to fill a gap; the
source program is the authority, and a proof cites its clauses by number.
Checking is one procedure, with no conditions: the original questions are
answered from the proof's call tables, each checked by expanding its call one
level against the program; every consulted listing of derived facts is
closed under the forward rules, and each listed fact replays the firing its
step records, from no bindings, so primitives, negations, collections, first
answers and Skolem witnesses are decided as the search decided them. A call
whose search rests on derived facts follows its step instead, never in a
cycle. The claims must be exactly the answers, and a step, table or listing
the check does not use fails it. When an answer rests on the order in which
facts were derived, and for every relation a restricted rule concludes, the
checker recomputes the forward rounds of those relations over the listings,
each guard over the facts known when its rule fired, and requires the listed
order. What the format
cannot establish (an order or a restricted firing those rounds cannot
follow, `compare/3` on nonground terms, a table beyond its bound) fails, and the
reasoner then refuses to certify rather than return an unchecked proof. The checker accepts any
supported, closed set of facts consistent with its negations, so chain
stratification must only accept programs with one stable model:
`test/properties.test.js` searches random chases for another. Every proof the
engine generates is checked before it is returned. For every new check, add a
forged proof the checker rejects, and confirm that all saved example proofs
still check. `test/properties.test.js` forges proofs at random; after changing
the checker, run it with a larger `EYEMIND_PROPERTY_SCALE`. Set
`EYEMIND_PROOF_FORGERIES_ALL=1` to mutate all eligible saved proofs.

LS-SPEC.md and the conformance suite are written for implementations by
independent parties: interoperability comes from them, not from keeping
another implementation's code in sync. Decide behavior from the
specification, keep the suite free of anything only eyemind can run, and put
what another implementer needs in LS-SPEC.md rather than only in eyemind's code.
Floats of `exp`, `log`, trigonometry and `pow` may differ in the last place
between implementations; LS-SPEC Section 13 allows it, and a proof whose
answers rest on such a result may then not check on another implementation.
eyemind computes these functions itself, in `float-math.js`, so every host
gives the same bits and its saved proofs check on any of them; never call a
host's `Math.sin`, `Math.exp` or the like for a value a proof records.

Run focused tests while working, then the full suite before finishing code
changes. Add a regression test for each behavior change, in the style of the
file it joins. Browser changes need a test in `test/playground.js`, which npm
test runs in Chrome at desktop and phone widths; `node test/browser.mjs DIR`
also saves screenshots of both. Documentation describes the
current behavior, not how it came to be; documentation-only edits need a
review and `git diff --check`.

## Versions and releases

Jos De Roo is the author and maintainer. Codex and Claude Code are development
tools, not authors or contributors. Keep commits under the user's configured
Git identity. Do not add AI `Co-Authored-By` trailers or AI author bylines to
commits, pull requests, releases or contributor lists. Describe AI assistance
as tool use when relevant. Preserve credits to external human authors and
sources.

Commit directly to `main`. When a commit is about an issue, mention
its number in the message, as in `Warn about unread OWL terms (#7)`. Never put
a closing keyword (`close`, `fix` or `resolve`, in any form) before the number,
as in `Fixes #7`: GitHub would then close the issue, and issues are closed by
hand. The same holds for release messages. Follow the user's instructions
about committing, pushing, and releasing.

When the user asks for a release, run `./release` without asking for a
second confirmation.

`package.json` is the version source; never bump it by hand. Releases are cut
with the release script:

```sh
./release patch "Improve reasoning and broaden conformance coverage"
./release minor "Add rule inspection"
./release major "Describe the incompatible language change"
```

Every release message must describe what changed; never use only
`Release vX.Y.Z` or a version number. Pass the message explicitly to the
release script. It becomes the release commit subject, annotated tag message,
GitHub release description and Actions run title for the release, publishing,
CI and Pages workflows. Check the Actions titles and publication after a
release. The script rejects empty and version-only messages before doing work.

The script requires a clean working tree, switches to `main`, pulls with
`--ff-only`, runs `npm test` under a memory cap, checks its time with
`tools/release-time.js`, bumps the version with
`npm version`, writes it into `src/version.js`, the specifications, the tutorial, the book and the paper with
`node tools/version.js`, commits, creates an annotated `v*` tag, and pushes
the branch and tag atomically. A push to `main` runs CI and deploys GitHub
Pages; a `v*` tag creates the GitHub release (which Zenodo archives) and
publishes the npm package `eyemind` through
`.github/workflows/publish-npm.yml`, only through npm trusted publishing. See
the book's Testing and releasing section for existing-tag dispatch.

A release never ships with much slower tests: a run over 25% slower than the
median of the last five releases is repeated once, in case the machine was
busy, and a second slow run stops the release before the bump. Then find the
cause; set `EYEMIND_RELEASE_SECONDS` only for time that added tests explain.

After the bump and version sync, the script runs `npm test -- w3c`, which
reruns all complete W3C suites, so the committed reports identify the
release version. A failure stops before the release commit, tag and push.
