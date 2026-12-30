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
