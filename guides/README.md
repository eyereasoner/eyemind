# eyemind guides

*Illustrated guides to what eyemind does, told with Mind, Checker and Quill,
the characters of
[The Art of eyemind](https://eyereasoner.github.io/eyemind/BOOK) and
[The Art of Logical English](https://eyereasoner.github.io/eyemind/LE-BOOK).
Each guide describes eyemind as it is now and is updated when that changes,
so the most recently updated guide comes first.*

## Guides

- [Logical English in seven languages](logical-english.md) · updated 6 December 2026 ·
  one `.le` extension for English, Dutch, Portuguese, Spanish, French, Italian
  and German, answers explained in their own language, and recursive rules.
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
