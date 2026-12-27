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
