# eyemind guides

*Illustrated guides to eyemind, with Mind, Checker and Quill. The most
recently updated guides come first.*

## Guides

- [Testing and releasing eyemind](development.md) · updated 14 December 2026 ·
  run the tests and benchmarks, refresh the upstream data and publish a release.
- [Running eyemind from the command line](command-line.md) · updated 14 December 2026 ·
  input and output options, Logical English rule review, exit codes, JSON reports and resource limits.
- [Notation3 rules](notation3.md) · updated 13 December 2026 ·
  rules over graphs, built-ins that wait for their inputs, graph terms, applying a stored rule, scoped negation and Skolem witnesses.
- [Writing JSON-LD Rules](jsonld-rules.md) · updated 13 December 2026 ·
  write rules as JSON-LD graphs that read like the data they match, derive a new type for Socrates, make new nodes, record what sources say with graph terms, write tabled rules and aggregates, and compare the answers with N3, SRL and Logical English.
- [Prolog with checked proofs](prolog.md) · updated 12 December 2026 ·
  a pure Prolog with set semantics, disjunction, grammar rules and a list
  library, puzzles and schedules, and tabled calls.
- [Writing Logic Script](logic-script.md) · updated 12 December 2026 ·
  statements, terms and names, derived and inspected rules, how eyemind
  reasons, goals that wait, why negation is safe, and troubleshooting.
- [SPARQL queries, Update and RL](sparql.md) · updated 12 December 2026 ·
  queries with checked proofs, lists and maps, updates, rules in SPARQL and their translation to CONSTRUCT queries.
- [Getting started with JSON-LD and JSON-LD Rules](jsonld-intro.md) · updated 12 December 2026 ·
  read a link between two people, infer an ancestor link, and check family data with a list and a graph pattern.
- [One message log, every rule language](message-languages.md) · updated 11 December 2026 ·
  replay a log of RDF Messages with a checked proof in Notation3, JSON-LD Rules, Prolog, Logical English, SPARQL RL and SPARQL, which all compile to Logic Script, or stream it one message at a time.
- [RDF Messages and streaming](rdf-messages.md) · updated 11 December 2026 ·
  message logs with a checked proof in every rule language, one message at a time, rules specialized
  to a background and an output contract.
- [Logical English in ten languages](logical-english.md) · updated 11 December 2026 ·
  one `.le` extension for ten languages, checked explanations, and quantity
  models with units, equations and scenario checks.
- [Standards and formats](standards.md) · updated 9 December 2026 ·
  RDF in every syntax, JSON-LD Rules, SPARQL, SHACL, the profiles and canonical RDF.
- [Using eyemind from JavaScript](javascript.md) · updated 9 December 2026 ·
  run a program, check a proof and work with the format and profile APIs.
- [From river crossings to shortest routes](river-crossing.md) · updated 9 December 2026 ·
  plan Alcuin's safe crossing, then see why the fewest roads and the least time can give different routes.
- [Exact Markov chains](markov-chains.md) · updated 9 December 2026 ·
  Markov's chains from Eugene Onegin: validate a matrix and follow probabilities with exact integers.
- [Encoding a statute with a rebuttable presumption](statutes.md) · updated 9 December 2026 ·
  one rule per subsection, a presumption as negation, scenario tests, and explanations from the checked proof.
- [Proof by cases in Logical English](proof-by-cases.md) · updated 9 December 2026 ·
  keep alternatives together, rule one out, and pass a guarantee up a tree of cases.
- [Reasoning with incomplete records](incomplete-records.md) · updated 9 December 2026 ·
  record a confirmed absence, answer the questions the evidence settles, and find the fields still needed.
- [Modeling consumer withdrawals in Logical English](consumer-withdrawal.md) · updated 9 December 2026 ·
  write rules for deadlines and exceptions and test them in a web-shop scenario.
- [Proofs you can check](proofs.md) · updated 9 December 2026 ·
  what a proof holds, how a forged one fails, and the clauses no conclusion needs.
- [Translating a Logical English program](translating-logical-english.md) · updated 9 December 2026 ·
  translate templates for every value they hold, refer back with letters, and confirm the compiled rules match.
- [Separating quoted claims from recorded measurements](quoted-claims.md) · updated 9 December 2026 ·
  ask what each report says and verify where a recorded value comes from.
- [From words to checked answers](reading-logic-programs.md) · updated 9 December 2026 ·
  parse an ambiguous note, follow a list tail and a running count, then test what a rewrite preserves.
- [Walking every bridge once](eulerian-circuits.md) · updated 9 December 2026 ·
  Euler's bridges of Königsberg: count degrees, test reachability, and see one bridge break the circuit.
- [Tracing a wrong answer to a Prolog rule](tracing-rule-errors.md) · updated 9 December 2026 ·
  find the first wrong recursive call and test both branches of a list rule.
- [Reviewing decisions with checked proofs](checked-decisions.md) · updated 9 December 2026 ·
  trace a changed research assessment to its evidence and share a checkable result.
- [Reasoning over RDF: OWL 2 RL, SKOS, QUDT and SHACL](rdf-profiles.md) · updated 9 December 2026 ·
  the profile switches, units in SI, and standard validation reports.
- [Policies with ODRL](odrl.md) · updated 9 December 2026 ·
  decisions and conflicts, DPV categories, duties and streamed requests.
- [Reviewing conflicting readings in a sliding window](message-windows.md) · updated 9 December 2026 ·
  trace entering and expiring readings, and report a verdict alongside any raw conflict.
- [Choosing repairs that restore a service](recovery-plans.md) · updated 9 December 2026 ·
  model service dependencies, compare feasible repairs, and test a cycle that lacks independent support.

## Writing or updating a guide

Give a worked guide a question that carries across examples. Bring in a
second example when it lets the reader test an idea in a different setting
or see where it stops applying. Decks hold the details of individual
examples. When a change affects a guide, update the guide in the same change.

1. Name a new guide `guides/topic.md`, with its title as the first heading
   and `*Updated D Month YYYY*` in the line below.
2. Draw its cartoons with a scene script, `guides/cartoons/topic.js`, that
   uses `tools/cartoon.js` and its characters. Run the script to write the
   frames to `assets/guides/topic/`. Use the scene description from the SVG
   title as alt text and as a visible caption immediately below the image.
   Wrap the repeated description in `<p aria-hidden="true"><em>…</em></p>`
   so screen readers read it once. Leave counts and versions out of cartoons
   and link the [test report](https://github.com/eyereasoner/eyemind/blob/main/REPORT.md)
   for numbers.
3. Link examples, decks and documents through
   `https://eyereasoner.github.io/eyemind/`, so the links work on the site.
4. When you update a guide, change its date, here and in the guide, and move
   it to the top of the list above. A release message can name the guide
   that tells its story.
5. Check it with `npm test -- -k guide`: the list matches the guides and
   their dates, the cartoons exist with their alt text, and every example,
   deck, playground and document link resolves.
