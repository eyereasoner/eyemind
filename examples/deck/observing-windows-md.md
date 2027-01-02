# When can Mira use the telescope? in Logic Markdown

*Three strips of time, and only where all of them cover each other can Mira look through the telescope.*

[observing-windows-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/observing-windows-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/observing-windows-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/observing-windows-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/observing-windows-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=observing-windows-md)

## The question

Mira’s team has booked the Ridge telescope for three hours. At 20:45
she is still on the team and the telescope is theirs. Can she observe?
What about 22:00, when a fresh forecast promises clear skies?

## Intuitive answer

Neither at 20:45 nor at 22:00. She can observe from 20:00 to 20:30 and from 21:00 to 22:00. Put the strips of time
above each other: on the team, telescope booked, clear sky. Where all three cover each other, she can look. An overlap
begins with the latest start and ends with the earliest end. At 20:45 no clear sky is forecast, and at 22:00 the sky
clears just as her membership ends.

## Historical background

James Allen’s calculus of time intervals, from 1983, distinguishes periods
that meet at a boundary from periods that overlap. The W3C’s [Time Ontology
in OWL](https://www.w3.org/TR/owl-time/) describes these relations. That
distinction matters here. If the sky clears the instant Mira’s access ends,
there are zero minutes at the telescope.

## What we tell eyemind

The rule `access` lays two strips on each other, and the rule `window` lays the result on the third. `?start < ?end` demands that something is left.

```markdown
<!-- Mira is on a team, the team has booked a telescope, and the sky is clear now and then. Shows the overlap of periods: the latest start
     and the earliest end, in two steps. Times are in hours, so 20.5 is half past eight. -->

# When can Mira look?

Put three strips of time above each other. She can look where **all three** cover each other.

## Facts

From one hour until another.

- member(Mira, Orion, 19, 22)
- booked(Orion, Ridge, 20, 23)

- clear(Ridge, 19.5, 20.5)
- clear(Ridge, 21, 22.5)
- clear(Ridge, 22, 23)

Five moments to check.

- moment(20)
- moment(20.5)
- moment(20.75)
- moment(21)
- moment(22)

## Rules

An overlap starts at the latest start, and ends at the earliest end.

### access(?person, ?telescope, ?start, ?end) if

- member(?person, ?team, ?a, ?b)
- booked(?team, ?telescope, ?c, ?d)
- ?start = max(?a, ?c)
- ?end = min(?b, ?d)
- ?start < ?end

### window(?person, ?telescope, ?start, ?end) if

- access(?person, ?telescope, ?a, ?b)
- clear(?telescope, ?c, ?d)
- ?start = max(?a, ?c)
- ?end = min(?b, ?d)
- ?start < ?end

A window has its first moment, but not its last one.

### can(?person, ?time) if

- moment(?time)
- window(?person, ?telescope, ?start, ?end)
- ?start <= ?time
- ?time < ?end

## Questions

- window(?person, ?telescope, ?start, ?end)
- can(?person, ?time)

## Checks

At such a moment Mira is a member, and the telescope is booked.

### can(?person, ?time) only if

- member(?person, ?team, ?a, ?b)
- booked(?team, ?telescope, ?c, ?d)
- ?a <= ?time
- ?time < ?b
- ?c <= ?time
- ?time < ?d

## Expectations

- [x] window(Mira, Ridge, 20, 20.5)
- [x] window(Mira, Ridge, 21, 22)
- [x] can(Mira, 20)
- [x] can(Mira, 21)
- [ ] can(Mira, 20.5)
- [ ] can(Mira, 20.75)
- [ ] can(Mira, 22)
- [ ] window(Mira, Ridge, 22, 22)
```

## What eyemind concludes

```text
### window(?person, ?telescope, ?start, ?end)

- window(Mira, Ridge, 20, 20.5)
- window(Mira, Ridge, 21, 22)

### can(?person, ?time)

- can(Mira, 20)
- can(Mira, 21)
```

Mira has two windows, from 20 to half past 20 and from 21 to 22. At a quarter to nine the sky is not clear, and at 22 her membership has just ended.

## What the proof establishes

The verdict is **checked**. The checker repeats each overlap. The last clear period only touches the end, so it gives no window.

## Try it

```sh
node bin/eyemind.js examples/observing-windows-md.md
node bin/eyemind.js --prove-and-check --to md examples/observing-windows-md.md
```

Let Mira be a member until 23 and remove the expectations. Then her windows grow: there is one until half past ten, and a new one from 22 to 23.
