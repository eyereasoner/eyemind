# Staffing a Rust project in Logic Markdown

*Choose the developers who know enough Rust and are not on leave, with a manager if there is one.*

[staffing-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/staffing-md.md) · [data/staffing-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/staffing-md.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/staffing-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/staffing-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/staffing-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=staffing-md)

## The question

A project needs Rust developers. Which team members know Rust well enough
and are not on leave, which team would each join, and who is their manager
where one is recorded?

## Intuitive answer

Ada and Linus. Hold the list against the demands and strike out whoever fails one: one is on leave, one does not know
Rust and one does not know it well enough. Ada is at level 3, so she joins the platform team under Grace. Linus joins
the tools team. He has no manager on record, and that is no reason to drop him.

## Historical background

The first SPARQL Recommendation, of 15 January 2008, already had optional
query parts and filters. SPARQL 1.1, a W3C Recommendation of 21 March 2013,
added value assignment and two styles of negation. Each of these has a
counterpart in the rules of this page: an optional part is a second rule,
and a default is a rule for when nothing is written down.
[SPARQL 1.1 Overview](https://www.w3.org/TR/sparql11-overview/) · [SPARQL 1.1 Query Language](https://www.w3.org/TR/sparql11-query/)

## What we tell eyemind

The rule `developer` has the three demands. Two rules choose the team, and two rules look for a manager: one for when there is one, one for when there is none.

```markdown
<!-- A project looks for Rust developers of level 2 or more who are not on leave. Shows a comparison, `not`, and two rules
     where the data may say nothing. -->

# Who can join the project?

Hold the list against three demands: Rust, level 2 or more, and **not on leave**.

## Data

- skill(?person, ?skill) is [skill](https://example.org/staff#skill)
- level(?person, ?level) is [level](https://example.org/staff#level)
- manager(?person, ?manager) is [reports to](https://example.org/staff#reportsTo)
- leave(?person, ?when) is [leave](https://example.org/staff#leave)

## Rules

### away(?person) if

- leave(?person, ?when)

### developer(?person, ?level) if

- skill(?person, [rust])
- level(?person, ?level)
- ?level >= 2
- not away(?person)

From level 3 on you join the platform team, and below it the tools team.

### joins(?person, platform) if

- developer(?person, ?level)
- ?level >= 3

### joins(?person, tools) if

- developer(?person, ?level)
- ?level < 3

### managed(?person) if

- manager(?person, ?manager)

### contact(?person, ?manager) if

- developer(?person, ?level)
- manager(?person, ?manager)

### contact(?person, nobody) if

- developer(?person, ?level)
- not managed(?person)

## Questions

- developer(?person, ?level)
- joins(?person, ?team)
- contact(?person, ?manager)

## Checks

Everybody gets one team and one contact.

### developer(?person, ?level) only if

- count(joins(?person, ?team)) = 1
- count(contact(?person, ?manager)) = 1
- count(leave(?person, ?when)) = 0
- ?level > 1

## Expectations

- [x] joins([Ada], platform)
- [x] contact([Ada], [Grace])
- [x] joins([Linus], tools)
- [x] contact([Linus], nobody)
- [ ] developer([Alan], 4)
- [ ] developer([Barbara], 3)
- [ ] joins([Ken], tools)

[Ada]: https://example.org/staff#ada
[Grace]: https://example.org/staff#grace
[Linus]: https://example.org/staff#linus
[Alan]: https://example.org/staff#alan
[Barbara]: https://example.org/staff#barbara
[Ken]: https://example.org/staff#ken
[rust]: https://example.org/staff#rust
```

## What eyemind concludes

```text
### developer(?person, ?level)

- developer([Ada], 3)
- developer([Linus], 2)

### joins(?person, ?team)

- joins([Ada], platform)
- joins([Linus], tools)

### contact(?person, ?manager)

- contact([Ada], [Grace])
- contact([Linus], nobody)
```

Ada joins the platform team and Linus the tools team. Linus has no manager on record, and stays in the list.

## What the proof establishes

The verdict is **checked**. The checker confirms that nobody in the list is on leave, and that no manager of Linus is known.

## Try it

```sh
node bin/eyemind.js examples/staffing-md.md examples/data/staffing-md.ttl
node bin/eyemind.js --prove-and-check --to md examples/staffing-md.md examples/data/staffing-md.ttl
```

Remove `; :leave :now` from Alan's line, and the expectations. Alan joins the platform team as well.
