# What rests on this work? in Logic Markdown

*Links name the projects in two tables, and recursion finds what rests on the work of Aaron Swartz.*

[open-web-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/open-web-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/open-web-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/open-web-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/open-web-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=open-web-md)

## The question

This page is written in Markdown. Aaron Swartz helped design that format.
Which other work on the open web builds on something Swartz contributed to?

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
web. In this example the address decides which thing a cell is about.

## What we tell eyemind

One table records contributions with a source for each. The other records
what builds on what. The same address appears as `Markdown` in one row and
`John Gruber's Markdown` in another. Both links name one thing, so the two
rows join.

```markdown
<!-- Work on the open web builds on earlier work. Linked names identify each
     project, and a recursive rule finds what rests on the work of Aaron Swartz.
     The sources are the pages behind the links. -->

# What rests on this work?

Aaron Swartz helped shape **Markdown**, the format of this page. The authors
of RSS 1.0 include Swartz too. How far does that work reach?

## Facts

Each link names one thing. Follow it to check the row. Several people
contributed to all of these. The table follows one of them.

### contributed

| Person | Work | According to |
| --- | --- | --- |
| [Aaron Swartz](http://www.aaronsw.com/) | [Markdown](https://daringfireball.net/projects/markdown/) | [CommonMark](https://spec.commonmark.org/0.31.2/) |
| [Aaron Swartz](http://www.aaronsw.com/) | [RSS 1.0](https://web.resource.org/rss/1.0/spec) | [RSS 1.0](https://web.resource.org/rss/1.0/spec) |
| [Aaron Swartz](http://www.aaronsw.com/) | [RDF](https://www.w3.org/RDF/) | [RDF Core Working Group](https://www.w3.org/2001/sw/RDFCore/members.html) |
| [Aaron Swartz](http://www.aaronsw.com/) | [Creative Commons](https://creativecommons.org/) | [Remembering Aaron Swartz](https://creativecommons.org/2013/01/12/remembering-aaron-swartz/) |

### buildsOn

| Work | Earlier work |
| --- | --- |
| [Markdown](https://daringfireball.net/projects/markdown/) | [HTML](https://html.spec.whatwg.org/multipage/) |
| [CommonMark](https://spec.commonmark.org/0.31.2/) | [John Gruber's Markdown](https://daringfireball.net/projects/markdown/) |
| [GitHub Flavored Markdown](https://github.github.com/gfm/) | [CommonMark](https://spec.commonmark.org/0.31.2/) |
| [Logic Markdown](https://eyereasoner.github.io/eyemind/MD-SPEC) | [GitHub Flavored Markdown](https://github.github.com/gfm/) |
| [RSS 1.0](https://web.resource.org/rss/1.0/spec) | [RDF](https://www.w3.org/RDF/) |
| [JSON-LD](https://www.w3.org/TR/json-ld11/) | [RDF](https://www.w3.org/RDF/) |

## Rules

Work rests on a person's contribution directly, or through anything it builds on.

### restsOn(?work, ?person)

- contributed(?person, ?work, ?source)

### restsOn(?work, ?person)

- buildsOn(?work, ?earlier)
- restsOn(?earlier, ?person)

## Questions

- restsOn(?work, [Aaron Swartz](http://www.aaronsw.com/))

## Expectations

The last box stays empty. Markdown builds on HTML, and the rule never
credits a contribution backwards.

- [x] restsOn([Logic Markdown](https://eyereasoner.github.io/eyemind/MD-SPEC), [Aaron Swartz](http://www.aaronsw.com/))
- [x] restsOn([JSON-LD](https://www.w3.org/TR/json-ld11/), [Aaron Swartz](http://www.aaronsw.com/))
- [ ] restsOn([HTML](https://html.spec.whatwg.org/multipage/), [Aaron Swartz](http://www.aaronsw.com/))
```

## What eyemind concludes

```text
### restsOn(?work, [Aaron Swartz](http://www.aaronsw.com/))

| work |
| --- |
| [Creative Commons](https://creativecommons.org/) |
| [Markdown](https://daringfireball.net/projects/markdown/) |
| [Logic Markdown](https://eyereasoner.github.io/eyemind/MD-SPEC) |
| [GitHub Flavored Markdown](https://github.github.com/gfm/) |
| [CommonMark](https://spec.commonmark.org/0.31.2/) |
| [RSS 1.0](https://web.resource.org/rss/1.0/spec) |
| [RDF](https://www.w3.org/RDF/) |
| [JSON-LD](https://www.w3.org/TR/json-ld11/) |
```

## What the proof establishes

The verdict is **checked**. CommonMark specifies the syntax of Markdown,
GitHub Flavored Markdown extends CommonMark, and Logic Markdown takes its
tables and task lists from there. JSON-LD arrives by the other road,
through RDF. HTML is absent because the rule runs from later work to
earlier work. The proof rests on the rows. Each link leads to the page
that a reader can check them against.

## Try it

```sh
node bin/eyemind.js examples/open-web-md.md
node bin/eyemind.js --explain examples/open-web-md.md
node bin/eyemind.js --prove-and-check --to md examples/open-web-md.md
```

Add a row to `buildsOn` for a project of your own. Give it a link and see
whether it reaches one of the four contributions.
