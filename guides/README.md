# eyemind guides

*Illustrated guides to eyemind, with Mind, Checker and Quill. The most
recently updated guides come first.*

## Guides

- [From words to checked answers](reading-logic-programs.md) · updated 8 December 2026 ·
  parse an ambiguous note, follow a list tail and a running count, then test what a rewrite preserves.
- [From river crossings to shortest routes](river-crossing.md) · updated 8 December 2026 ·
  plan Alcuin's safe crossing, then see why the fewest roads and the least time can give different routes.
- [Prolog with checked proofs](prolog.md) · updated 8 December 2026 ·
  a pure Prolog with set semantics, disjunction, grammar rules and a list
  library, puzzles and schedules, and tabled calls.
- [Walking every bridge once](eulerian-circuits.md) · updated 8 December 2026 ·
  Euler's bridges of Königsberg: count degrees, test reachability, and see one bridge break the circuit.
- [Exact Markov chains](markov-chains.md) · updated 8 December 2026 ·
  Markov's chains from Eugene Onegin: validate a matrix and follow probabilities with exact integers.
- [Encoding a statute with a rebuttable presumption](statutes.md) · updated 8 December 2026 ·
  one rule per subsection, a presumption as negation, scenario tests, and explanations from the checked proof.
- [Proof by cases in Logical English](proof-by-cases.md) · updated 8 December 2026 ·
  keep alternatives together, rule one out, and pass a guarantee up a tree of cases.
- [Tracing a wrong answer to a Prolog rule](tracing-rule-errors.md) · updated 8 December 2026 ·
  find the first wrong recursive call and test both branches of a list rule.
- [Reasoning with incomplete records](incomplete-records.md) · updated 8 December 2026 ·
  record a confirmed absence, answer the questions the evidence settles, and find the fields still needed.
- [Logical English in twelve languages](logical-english.md) · updated 8 December 2026 ·
  one `.le` extension for English, Dutch, Portuguese, Spanish, French, Italian,
  German, Swedish, Danish, Norwegian, Greek and Polish, a Dutch case, answers
  explained in their own language, and the language in full.
- [Reviewing decisions with checked proofs](checked-decisions.md) · updated 8 December 2026 ·
  trace a changed research assessment to its evidence and share a checkable result.
- [Modeling consumer withdrawals in Logical English](consumer-withdrawal.md) · updated 8 December 2026 ·
  write rules for deadlines and exceptions and test them in a web-shop scenario.
- [Proofs you can check](proofs.md) · updated 8 December 2026 ·
  what a proof holds, how a forged one fails, and the clauses no conclusion needs.
- [SPARQL queries, Update and RL](sparql.md) · updated 8 December 2026 ·
  queries with checked proofs, lists and maps, updates, and rules in SPARQL.
- [Reasoning over RDF: OWL 2 RL, SKOS, QUDT and SHACL](rdf-profiles.md) · updated 8 December 2026 ·
  the profile switches, units in SI, and standard validation reports.
- [Policies with ODRL](odrl.md) · updated 8 December 2026 ·
  decisions and conflicts, DPV categories, duties and streamed requests.
- [Notation3 rules](notation3.md) · updated 8 December 2026 ·
  rules over graphs, graph terms, scoped negation and Skolem witnesses.
- [Standards and formats](standards.md) · updated 8 December 2026 ·
  RDF in every syntax, SPARQL, SHACL and the profiles, the upstream suites,
  and canonical RDF.
- [Translating a Logical English program](translating-logical-english.md) · updated 8 December 2026 ·
  translate templates for every value they hold, refer back with letters, and confirm the compiled rules match.
- [Reviewing conflicting readings in a sliding window](message-windows.md) · updated 8 December 2026 ·
  trace entering and expiring readings, and report a verdict alongside any raw conflict.
- [Separating quoted claims from recorded measurements](quoted-claims.md) · updated 8 December 2026 ·
  ask what each report says and verify where a recorded value comes from.
- [Choosing repairs that restore a service](recovery-plans.md) · updated 8 December 2026 ·
  model service dependencies, compare feasible repairs, and test a cycle that lacks independent support.
- [Running eyemind from the command line](command-line.md) · updated 7 December 2026 ·
  input and output options, exit codes, JSON reports and resource limits.
- [Using eyemind from JavaScript](javascript.md) · updated 7 December 2026 ·
  run a program, check a proof and work with the format and profile APIs.
- [Testing and releasing eyemind](development.md) · updated 7 December 2026 ·
  run the tests and benchmarks, refresh the upstream data and publish a release.
- [Writing Logic Script](logic-script.md) · updated 7 December 2026 ·
  statements, terms and names, derived and inspected rules, how eyemind
  reasons, why negation is safe, and troubleshooting.
- [RDF Messages and streaming](rdf-messages.md) · updated 6 December 2026 ·
  message logs with a checked proof, one message at a time, rules specialized
  to a background and an output contract.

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
   title as alt text. Leave counts and versions out of cartoons and link the
   [test report](https://github.com/eyereasoner/eyemind/blob/main/REPORT.md)
   for numbers.
3. Link examples, decks and documents through
   `https://eyereasoner.github.io/eyemind/`, so the links work on the site.
4. When you update a guide, change its date, here and in the guide, and move
   it to the top of the list above. A release message can name the guide
   that tells its story.
5. Check it with `npm test -- -k guide`: the list matches the guides and
   their dates, the cartoons exist with their alt text, and every example,
   deck, playground and document link resolves.
