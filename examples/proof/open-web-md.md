# Proof in Logic Markdown

## Answers

### restsOn(?work, [Aaron Swartz])

- restsOn([Markdown], [Aaron Swartz])
- restsOn([RSS 1.0], [Aaron Swartz])
- restsOn([RDF], [Aaron Swartz])
- restsOn([Creative Commons], [Aaron Swartz])
- restsOn([CommonMark], [Aaron Swartz])
- restsOn([JSON-LD], [Aaron Swartz])
- restsOn([GitHub Flavored Markdown], [Aaron Swartz])
- restsOn([Logic Markdown], [Aaron Swartz])

## Check results

### contributed(?person, ?work, ?source)

- [x] contributed([Aaron Swartz], [Markdown], [CommonMark])
- [x] contributed([Aaron Swartz], [RSS 1.0], [RSS 1.0])
- [x] contributed([Aaron Swartz], [RDF], [RDF Core Working Group])
- [x] contributed([Aaron Swartz], [Creative Commons], [Remembering Aaron Swartz])

### restsOn(?work, ?person)

- [x] restsOn([Markdown], [Aaron Swartz])
- [x] restsOn([RSS 1.0], [Aaron Swartz])
- [x] restsOn([RDF], [Aaron Swartz])
- [x] restsOn([Creative Commons], [Aaron Swartz])
- [x] restsOn([CommonMark], [Aaron Swartz])
- [x] restsOn([JSON-LD], [Aaron Swartz])
- [x] restsOn([GitHub Flavored Markdown], [Aaron Swartz])
- [x] restsOn([Logic Markdown], [Aaron Swartz])

## Steps

### question 1([Markdown])

Clause 13, line 44:

?work = [Markdown]

- restsOn([Markdown], [Aaron Swartz])

### restsOn([Markdown], [Aaron Swartz])

Clause 11, line 33:

?person = [Aaron Swartz], ?work = [Markdown], ?source = [CommonMark]

- contributed([Aaron Swartz], [Markdown], [CommonMark])

### question 1([RSS 1.0])

Clause 13, line 44:

?work = [RSS 1.0]

- restsOn([RSS 1.0], [Aaron Swartz])

### restsOn([RSS 1.0], [Aaron Swartz])

Clause 11, line 33:

?person = [Aaron Swartz], ?work = [RSS 1.0], ?source = [RSS 1.0]

- contributed([Aaron Swartz], [RSS 1.0], [RSS 1.0])

### question 1([RDF])

Clause 13, line 44:

?work = [RDF]

- restsOn([RDF], [Aaron Swartz])

### restsOn([RDF], [Aaron Swartz])

Clause 11, line 33:

?person = [Aaron Swartz], ?work = [RDF], ?source = [RDF Core Working Group]

- contributed([Aaron Swartz], [RDF], [RDF Core Working Group])

### question 1([Creative Commons])

Clause 13, line 44:

?work = [Creative Commons]

- restsOn([Creative Commons], [Aaron Swartz])

### restsOn([Creative Commons], [Aaron Swartz])

Clause 11, line 33:

?person = [Aaron Swartz], ?work = [Creative Commons], ?source = [Remembering Aaron Swartz]

- contributed([Aaron Swartz], [Creative Commons], [Remembering Aaron Swartz])

### question 1([CommonMark])

Clause 13, line 44:

?work = [CommonMark]

- restsOn([CommonMark], [Aaron Swartz])

### restsOn([CommonMark], [Aaron Swartz])

Clause 12, line 37:

?work = [CommonMark], ?earlier = [Markdown], ?person = [Aaron Swartz]

- buildsOn([CommonMark], [Markdown])
- restsOn([Markdown], [Aaron Swartz])

### question 1([JSON-LD])

Clause 13, line 44:

?work = [JSON-LD]

- restsOn([JSON-LD], [Aaron Swartz])

### restsOn([JSON-LD], [Aaron Swartz])

Clause 12, line 37:

?work = [JSON-LD], ?earlier = [RDF], ?person = [Aaron Swartz]

- buildsOn([JSON-LD], [RDF])
- restsOn([RDF], [Aaron Swartz])

### question 1([GitHub Flavored Markdown])

Clause 13, line 44:

?work = [GitHub Flavored Markdown]

- restsOn([GitHub Flavored Markdown], [Aaron Swartz])

### restsOn([GitHub Flavored Markdown], [Aaron Swartz])

Clause 12, line 37:

?work = [GitHub Flavored Markdown], ?earlier = [CommonMark], ?person = [Aaron Swartz]

- buildsOn([GitHub Flavored Markdown], [CommonMark])
- restsOn([CommonMark], [Aaron Swartz])

### question 1([Logic Markdown])

Clause 13, line 44:

?work = [Logic Markdown]

- restsOn([Logic Markdown], [Aaron Swartz])

### restsOn([Logic Markdown], [Aaron Swartz])

Clause 12, line 37:

?work = [Logic Markdown], ?earlier = [GitHub Flavored Markdown], ?person = [Aaron Swartz]

- buildsOn([Logic Markdown], [GitHub Flavored Markdown])
- restsOn([GitHub Flavored Markdown], [Aaron Swartz])

### check 1 holds([Aaron Swartz], [Markdown], [CommonMark])

Clause 15, line 51:

?person = [Aaron Swartz], ?work = [Markdown], ?source = [CommonMark]

- contributed([Aaron Swartz], [Markdown], [CommonMark])
- restsOn([Markdown], [Aaron Swartz])

### check 1 holds([Aaron Swartz], [RSS 1.0], [RSS 1.0])

Clause 15, line 51:

?person = [Aaron Swartz], ?work = [RSS 1.0], ?source = [RSS 1.0]

- contributed([Aaron Swartz], [RSS 1.0], [RSS 1.0])
- restsOn([RSS 1.0], [Aaron Swartz])

### check 1 holds([Aaron Swartz], [RDF], [RDF Core Working Group])

Clause 15, line 51:

?person = [Aaron Swartz], ?work = [RDF], ?source = [RDF Core Working Group]

- contributed([Aaron Swartz], [RDF], [RDF Core Working Group])
- restsOn([RDF], [Aaron Swartz])

### check 1 holds([Aaron Swartz], [Creative Commons], [Remembering Aaron Swartz])

Clause 15, line 51:

?person = [Aaron Swartz], ?work = [Creative Commons], ?source = [Remembering Aaron Swartz]

- contributed([Aaron Swartz], [Creative Commons], [Remembering Aaron Swartz])
- restsOn([Creative Commons], [Aaron Swartz])

### check 2 holds([Markdown], [Aaron Swartz])

Clause 19, line 55:

?work = [Markdown], ?person = [Aaron Swartz], ?origin = [Markdown], ?source = [CommonMark]

- restsOn([Markdown], [Aaron Swartz])
- contributed([Aaron Swartz], [Markdown], [CommonMark])

### check 2 holds([RSS 1.0], [Aaron Swartz])

Clause 19, line 55:

?work = [RSS 1.0], ?person = [Aaron Swartz], ?origin = [Markdown], ?source = [CommonMark]

- restsOn([RSS 1.0], [Aaron Swartz])
- contributed([Aaron Swartz], [Markdown], [CommonMark])

### check 2 holds([RDF], [Aaron Swartz])

Clause 19, line 55:

?work = [RDF], ?person = [Aaron Swartz], ?origin = [Markdown], ?source = [CommonMark]

- restsOn([RDF], [Aaron Swartz])
- contributed([Aaron Swartz], [Markdown], [CommonMark])

### check 2 holds([Creative Commons], [Aaron Swartz])

Clause 19, line 55:

?work = [Creative Commons], ?person = [Aaron Swartz], ?origin = [Markdown], ?source = [CommonMark]

- restsOn([Creative Commons], [Aaron Swartz])
- contributed([Aaron Swartz], [Markdown], [CommonMark])

### check 2 holds([CommonMark], [Aaron Swartz])

Clause 19, line 55:

?work = [CommonMark], ?person = [Aaron Swartz], ?origin = [Markdown], ?source = [CommonMark]

- restsOn([CommonMark], [Aaron Swartz])
- contributed([Aaron Swartz], [Markdown], [CommonMark])

### check 2 holds([JSON-LD], [Aaron Swartz])

Clause 19, line 55:

?work = [JSON-LD], ?person = [Aaron Swartz], ?origin = [Markdown], ?source = [CommonMark]

- restsOn([JSON-LD], [Aaron Swartz])
- contributed([Aaron Swartz], [Markdown], [CommonMark])

### check 2 holds([GitHub Flavored Markdown], [Aaron Swartz])

Clause 19, line 55:

?work = [GitHub Flavored Markdown], ?person = [Aaron Swartz], ?origin = [Markdown], ?source = [CommonMark]

- restsOn([GitHub Flavored Markdown], [Aaron Swartz])
- contributed([Aaron Swartz], [Markdown], [CommonMark])

### check 2 holds([Logic Markdown], [Aaron Swartz])

Clause 19, line 55:

?work = [Logic Markdown], ?person = [Aaron Swartz], ?origin = [Markdown], ?source = [CommonMark]

- restsOn([Logic Markdown], [Aaron Swartz])
- contributed([Aaron Swartz], [Markdown], [CommonMark])

## Derived facts

### question 1(?A)

- question 1([Markdown])
- question 1([RSS 1.0])
- question 1([RDF])
- question 1([Creative Commons])
- question 1([CommonMark])
- question 1([JSON-LD])
- question 1([GitHub Flavored Markdown])
- question 1([Logic Markdown])

### restsOn(?A, ?B)

- restsOn([Markdown], [Aaron Swartz])
- restsOn([RSS 1.0], [Aaron Swartz])
- restsOn([RDF], [Aaron Swartz])
- restsOn([Creative Commons], [Aaron Swartz])
- restsOn([CommonMark], [Aaron Swartz])
- restsOn([JSON-LD], [Aaron Swartz])
- restsOn([GitHub Flavored Markdown], [Aaron Swartz])
- restsOn([Logic Markdown], [Aaron Swartz])

### check 1 holds(?A, ?B, ?C)

- check 1 holds([Aaron Swartz], [Markdown], [CommonMark])
- check 1 holds([Aaron Swartz], [RSS 1.0], [RSS 1.0])
- check 1 holds([Aaron Swartz], [RDF], [RDF Core Working Group])
- check 1 holds([Aaron Swartz], [Creative Commons], [Remembering Aaron Swartz])

### check 1 fails(?A, ?B, ?C)

No answers.

### check 2 holds(?A, ?B)

- check 2 holds([Markdown], [Aaron Swartz])
- check 2 holds([RSS 1.0], [Aaron Swartz])
- check 2 holds([RDF], [Aaron Swartz])
- check 2 holds([Creative Commons], [Aaron Swartz])
- check 2 holds([CommonMark], [Aaron Swartz])
- check 2 holds([JSON-LD], [Aaron Swartz])
- check 2 holds([GitHub Flavored Markdown], [Aaron Swartz])
- check 2 holds([Logic Markdown], [Aaron Swartz])

### check 2 fails(?A, ?B)

No answers.

## Calls

### question 1(?A)

- question 1([Markdown])
- question 1([RSS 1.0])
- question 1([RDF])
- question 1([Creative Commons])
- question 1([CommonMark])
- question 1([JSON-LD])
- question 1([GitHub Flavored Markdown])
- question 1([Logic Markdown])

### restsOn(?B, [Aaron Swartz])

- restsOn([Markdown], [Aaron Swartz])
- restsOn([RSS 1.0], [Aaron Swartz])
- restsOn([RDF], [Aaron Swartz])
- restsOn([Creative Commons], [Aaron Swartz])
- restsOn([CommonMark], [Aaron Swartz])
- restsOn([JSON-LD], [Aaron Swartz])
- restsOn([GitHub Flavored Markdown], [Aaron Swartz])
- restsOn([Logic Markdown], [Aaron Swartz])

### restsOn([HTML], ?C)

No answers.

### restsOn([Markdown], ?C)

- restsOn([Markdown], [Aaron Swartz])

### restsOn([CommonMark], ?C)

- restsOn([CommonMark], [Aaron Swartz])

### restsOn([GitHub Flavored Markdown], ?C)

- restsOn([GitHub Flavored Markdown], [Aaron Swartz])

### restsOn([RDF], ?C)

- restsOn([RDF], [Aaron Swartz])

### check 1 holds(?D, ?E, ?F)

- check 1 holds([Aaron Swartz], [Markdown], [CommonMark])
- check 1 holds([Aaron Swartz], [RSS 1.0], [RSS 1.0])
- check 1 holds([Aaron Swartz], [RDF], [RDF Core Working Group])
- check 1 holds([Aaron Swartz], [Creative Commons], [Remembering Aaron Swartz])

### restsOn([Markdown], [Aaron Swartz])

Yes.

### restsOn([RSS 1.0], [Aaron Swartz])

Yes.

### restsOn([RDF], [Aaron Swartz])

Yes.

### restsOn([Creative Commons], [Aaron Swartz])

Yes.

### check 1 fails(?G, ?H, ?I)

No answers.

### check 1 holds([Aaron Swartz], [Markdown], [CommonMark])

Yes.

### check 1 holds([Aaron Swartz], [RSS 1.0], [RSS 1.0])

Yes.

### check 1 holds([Aaron Swartz], [RDF], [RDF Core Working Group])

Yes.

### check 1 holds([Aaron Swartz], [Creative Commons], [Remembering Aaron Swartz])

Yes.

### check 2 holds(?J, ?K)

- check 2 holds([Markdown], [Aaron Swartz])
- check 2 holds([RSS 1.0], [Aaron Swartz])
- check 2 holds([RDF], [Aaron Swartz])
- check 2 holds([Creative Commons], [Aaron Swartz])
- check 2 holds([CommonMark], [Aaron Swartz])
- check 2 holds([JSON-LD], [Aaron Swartz])
- check 2 holds([GitHub Flavored Markdown], [Aaron Swartz])
- check 2 holds([Logic Markdown], [Aaron Swartz])

### restsOn(?L, ?M)

- restsOn([Markdown], [Aaron Swartz])
- restsOn([RSS 1.0], [Aaron Swartz])
- restsOn([RDF], [Aaron Swartz])
- restsOn([Creative Commons], [Aaron Swartz])
- restsOn([CommonMark], [Aaron Swartz])
- restsOn([JSON-LD], [Aaron Swartz])
- restsOn([GitHub Flavored Markdown], [Aaron Swartz])
- restsOn([Logic Markdown], [Aaron Swartz])

### check 2 fails(?N, ?O)

No answers.

### check 2 holds([Markdown], [Aaron Swartz])

Yes.

### check 2 holds([RSS 1.0], [Aaron Swartz])

Yes.

### check 2 holds([RDF], [Aaron Swartz])

Yes.

### check 2 holds([Creative Commons], [Aaron Swartz])

Yes.

### check 2 holds([CommonMark], [Aaron Swartz])

Yes.

### check 2 holds([JSON-LD], [Aaron Swartz])

Yes.

### check 2 holds([GitHub Flavored Markdown], [Aaron Swartz])

Yes.

### check 2 holds([Logic Markdown], [Aaron Swartz])

Yes.

### restsOn([Logic Markdown], [Aaron Swartz])

Yes.

### restsOn([JSON-LD], [Aaron Swartz])

Yes.

### restsOn([HTML], [Aaron Swartz])

No.

[Aaron Swartz]: http://www.aaronsw.com/
[Markdown]: https://daringfireball.net/projects/markdown/
[RSS 1.0]: https://web.resource.org/rss/1.0/spec
[RDF]: https://www.w3.org/RDF/
[Creative Commons]: https://creativecommons.org/
[CommonMark]: https://spec.commonmark.org/0.31.2/
[JSON-LD]: https://www.w3.org/TR/json-ld11/
[GitHub Flavored Markdown]: https://github.github.com/gfm/
[Logic Markdown]: https://eyereasoner.github.io/eyemind/MD-SPEC
[RDF Core Working Group]: https://www.w3.org/2001/sw/RDFCore/members.html
[Remembering Aaron Swartz]: https://creativecommons.org/2013/01/12/remembering-aaron-swartz/
[HTML]: https://html.spec.whatwg.org/multipage/
