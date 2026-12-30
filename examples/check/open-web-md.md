# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### restsOn(?work, [Aaron Swartz])

- restsOn([Creative Commons], [Aaron Swartz])
- restsOn([Markdown], [Aaron Swartz])
- restsOn([Logic Markdown], [Aaron Swartz])
- restsOn([GitHub Flavored Markdown], [Aaron Swartz])
- restsOn([CommonMark], [Aaron Swartz])
- restsOn([RSS 1.0], [Aaron Swartz])
- restsOn([RDF], [Aaron Swartz])
- restsOn([JSON-LD], [Aaron Swartz])

## Check results

- [x] contributed(?person, ?work, ?source): holds for 4 answers, shares only contributed
- [x] restsOn(?work, ?person): holds for 8 answers, shares only contributed

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[Aaron Swartz]: http://www.aaronsw.com/
[Creative Commons]: https://creativecommons.org/
[Markdown]: https://daringfireball.net/projects/markdown/
[Logic Markdown]: https://eyereasoner.github.io/eyemind/MD-SPEC
[GitHub Flavored Markdown]: https://github.github.com/gfm/
[CommonMark]: https://spec.commonmark.org/0.31.2/
[RSS 1.0]: https://web.resource.org/rss/1.0/spec
[RDF]: https://www.w3.org/RDF/
[JSON-LD]: https://www.w3.org/TR/json-ld11/
