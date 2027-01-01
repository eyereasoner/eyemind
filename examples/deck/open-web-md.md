# What rests on this work? in Logic Markdown

*Links name the projects in two lists, and recursion finds what rests on the work of Aaron Swartz.*

[open-web-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/open-web-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/open-web-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/open-web-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/open-web-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=open-web-md)

## The question

This page is written in Markdown. Aaron Swartz helped design that format.
Which other work on the open web builds on something Swartz contributed to?

## Intuitive answer

Quite a lot: besides Markdown also RSS 1.0, RDF and Creative Commons, and whatever was built on those, this page
included. Begin with what Aaron Swartz worked on, and then ask of each thing what was built on it, and so on. It is
like a family tree, for ideas instead of people.

## Historical background

John Gruber's [Markdown page](https://daringfireball.net/projects/markdown/)
credits Aaron Swartz for feedback on the design of the syntax. The
[RSS 1.0 specification](https://web.resource.org/rss/1.0/spec) lists Swartz
among its authors, and the
[RDF Core Working Group](https://www.w3.org/2001/sw/RDFCore/members.html) among
its members. Swartz also registered the
[media type of RDF/XML](https://www.rfc-editor.org/rfc/rfc3870). Lawrence Lessig
called Swartz [one of the early architects of Creative Commons](https://creativecommons.org/2013/01/12/remembering-aaron-swartz/).

RDF names things with web addresses. In 2006 Tim Berners-Lee made that the
first rule of [Linked Data](https://www.w3.org/DesignIssues/LinkedData.html).
A Markdown link already holds a name for people and an address for the
web. In this example the address decides which thing a name is about.

## What we tell eyemind

One list records contributions with a source for each. The other records
what builds on what. The same address appears as `Markdown` in one fact and
`John Gruber's Markdown` in another. Both links name one thing, so the two
facts join.

```markdown
<!-- Work on the open web builds on earlier work. Linked names identify each
     project, and a recursive rule finds what rests on the work of Aaron Swartz.
     The sources are the pages behind the links. -->

# What rests on this work?

Aaron Swartz helped shape **Markdown**, the format of this page. The authors
of RSS 1.0 include Swartz too. How far does that work reach?

## Facts

Each link names one thing. Follow it to check the fact. Several people
contributed to all of these. The list follows one of them, with a source for each.

- contributed([Aaron Swartz], [Markdown], [CommonMark])
- contributed([Aaron Swartz], [RSS 1.0], [RSS 1.0])
- contributed([Aaron Swartz], [RDF], [RDF Core Working Group])
- contributed([Aaron Swartz], [Creative Commons], [Remembering Aaron Swartz])

The first work builds on the second.

- buildsOn([Markdown], [HTML])
- buildsOn([CommonMark], [John Gruber's Markdown])
- buildsOn([GitHub Flavored Markdown], [CommonMark])
- buildsOn([Logic Markdown], [GitHub Flavored Markdown])
- buildsOn([RSS 1.0], [RDF])
- buildsOn([JSON-LD], [RDF])

## Rules

Work rests on a person's contribution directly, or through anything it builds on.

### restsOn(?work, ?person) if

- contributed(?person, ?work, ?source)

### restsOn(?work, ?person) if

- buildsOn(?work, ?earlier)
- restsOn(?earlier, ?person)

## Questions

- restsOn(?work, [Aaron Swartz])

## Checks

Every contributor counts for the work itself, and nobody gets credit without a
contribution.

### contributed(?person, ?work, ?source) only if

- restsOn(?work, ?person)

### restsOn(?work, ?person) only if

- contributed(?person, ?origin, ?source)

## Expectations

The last box stays empty. Markdown builds on HTML, and the rule never
credits a contribution backwards.

- [x] restsOn([Logic Markdown], [Aaron Swartz])
- [x] restsOn([JSON-LD], [Aaron Swartz])
- [ ] restsOn([HTML], [Aaron Swartz])

[Aaron Swartz]: http://www.aaronsw.com/
[Markdown]: https://daringfireball.net/projects/markdown/
[CommonMark]: https://spec.commonmark.org/0.31.2/
[RSS 1.0]: https://web.resource.org/rss/1.0/spec
[RDF]: https://www.w3.org/RDF/
[RDF Core Working Group]: https://www.w3.org/2001/sw/RDFCore/members.html
[Creative Commons]: https://creativecommons.org/
[Remembering Aaron Swartz]: https://creativecommons.org/2013/01/12/remembering-aaron-swartz/
[HTML]: https://html.spec.whatwg.org/multipage/
[John Gruber's Markdown]: https://daringfireball.net/projects/markdown/
[GitHub Flavored Markdown]: https://github.github.com/gfm/
[Logic Markdown]: https://eyereasoner.github.io/eyemind/MD-SPEC
[JSON-LD]: https://www.w3.org/TR/json-ld11/
```

## What eyemind concludes

```text
### restsOn(?work, [Aaron Swartz])

- restsOn([Creative Commons], [Aaron Swartz])
- restsOn([Markdown], [Aaron Swartz])
- restsOn([Logic Markdown], [Aaron Swartz])
- restsOn([GitHub Flavored Markdown], [Aaron Swartz])
- restsOn([CommonMark], [Aaron Swartz])
- restsOn([RSS 1.0], [Aaron Swartz])
- restsOn([RDF], [Aaron Swartz])
- restsOn([JSON-LD], [Aaron Swartz])
```

The page also has checks, which look at the results in a second way:

```text
- [x] contributed(?person, ?work, ?source): holds for 4 answers, shares only contributed
- [x] restsOn(?work, ?person): holds for 8 answers, shares only contributed
```

## What the proof establishes

The verdict is **checked**. CommonMark specifies the syntax of Markdown,
GitHub Flavored Markdown extends CommonMark, and Logic Markdown takes its
task lists from there. JSON-LD arrives by the other road,
through RDF. HTML is absent because the rule runs from later work to
earlier work. The proof rests on the facts. Each link leads to the page
that a reader can check them against.

## Try it

```sh
node bin/eyemind.js examples/open-web-md.md
node bin/eyemind.js --explain examples/open-web-md.md
node bin/eyemind.js --prove-and-check --to md examples/open-web-md.md
```

Add a `buildsOn` fact for a project of your own. Give it a link and see
whether it reaches one of the four contributions.
