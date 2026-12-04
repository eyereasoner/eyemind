# The eyemind blog

*What changed in eyemind, period by period, told with Mind, Checker and
Quill, the characters of
[The Art of eyemind](https://eyereasoner.github.io/eyemind/BOOK) and
[The Art of Logical English](https://eyereasoner.github.io/eyemind/LE-BOOK).*

## Posts

- [Prolog joins eyemind](2026-12-04-prolog-joins-eyemind.md) · 4 December 2026 ·
  Prolog with checked proofs, tabled rules, and the history behind the example decks.
- [A week of eyemind](2026-12-02-a-week-of-eyemind.md) · 2 December 2026 ·
  faster reasoning, Logical English and Logisch Nederlands, more formats,
  every W3C suite passing, and RDF Dataset Canonicalization.

## Writing a post

A post covers a period, a week or two or whatever has passed since the last
one, and starts where the previous one ended:

1. `node tools/blog.js --since YYYY-MM-DD [--until YYYY-MM-DD]` prints the
   period's notes from Git: the versions and releases, the test report at its
   start and end, the number of examples, the changes to `src/`, and the
   commit subjects by day. Write the post from them, and state only what they
   or the documents they name support.
2. Name the post `blog/YYYY-MM-DD-title.md` after its last day, with a title
   as its first heading and the period and versions in an italic line below.
3. Draw its cartoons with a scene script, `blog/cartoons/YYYY-MM-DD.js`, that
   uses `tools/cartoon.js`, the style and characters of the books; running
   it writes the frames to `assets/blog/YYYY-MM-DD/`. Every image needs alt
   text that describes the scene, the same as its SVG title.
4. Add the post at the top of the list above, and check it with
   `npm test -- -k blog`.
