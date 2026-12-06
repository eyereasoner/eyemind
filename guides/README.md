# eyemind guides

*Illustrated guides to what eyemind does, told with Mind, Checker and Quill,
the characters of
[The Art of eyemind](https://eyereasoner.github.io/eyemind/BOOK) and
[The Art of Logical English](https://eyereasoner.github.io/eyemind/LE-BOOK).
Each guide describes eyemind as it is now and is updated when that changes,
so the most recently updated guide comes first.*

## Guides

- [Writing Logic Script](logic-script.md) · updated 6 December 2026 ·
  statements, terms and names, derived and inspected rules, how eyemind
  reasons, why negation is safe, and troubleshooting.
- [SPARQL queries, Update and RL](sparql.md) · updated 6 December 2026 ·
  queries with checked proofs, lists and maps, updates, and rules in SPARQL.
- [RDF Messages and streaming](rdf-messages.md) · updated 6 December 2026 ·
  message logs with a checked proof, one message at a time, rules specialized
  to a background and an output contract.
- [Proofs you can check](proofs.md) · updated 6 December 2026 ·
  what a proof holds, how a forged one fails, and the clauses no conclusion needs.
- [Reasoning over RDF: OWL 2 RL, SKOS, QUDT and SHACL](rdf-profiles.md) · updated 6 December 2026 ·
  the profile switches, units in SI, and standard validation reports.
- [Policies with ODRL](odrl.md) · updated 6 December 2026 ·
  decisions and conflicts, DPV categories, duties and streamed requests.
- [Notation3 rules](notation3.md) · updated 6 December 2026 ·
  rules over graphs, graph terms, scoped negation and Skolem witnesses.
- [Logical English in seven languages](logical-english.md) · updated 6 December 2026 ·
  one `.le` extension for English, Dutch, Portuguese, Spanish, French, Italian
  and German, a Dutch case, answers explained in their own language, and the
  language in full.
- [Prolog with checked proofs](prolog.md) · updated 6 December 2026 ·
  a pure Prolog with set semantics, puzzles and schedules, and tabled calls.
- [Standards and formats](standards.md) · updated 6 December 2026 ·
  RDF in every syntax, SPARQL, SHACL and the profiles, the upstream suites,
  and canonical RDF.

## Writing or updating a guide

A guide covers one topic and describes the current behavior, as every
document of eyemind does. When a change makes a guide wrong or incomplete,
update the guide in the same change.

1. Name a new guide `guides/topic.md`, with its title as the first heading
   and `*Updated D Month YYYY*` in the line below.
2. Draw its cartoons with a scene script, `guides/cartoons/topic.js`, that
   uses `tools/cartoon.js`, the style and characters of the books; running
   it writes the frames to `assets/guides/topic/`. Every image needs alt
   text that describes the scene, the same as its SVG title. Draw what stays
   true: leave counts and versions out of cartoons and text, and link the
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
