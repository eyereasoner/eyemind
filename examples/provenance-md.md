<!-- Three links between places, each with a note: how strong it is and who reported it. Only strong links connect. Shows a quoted link as
     a list, with facts about the quote. -->

# Which links can we build on?

A rumor is a link too. We **write it down**, but we do not travel along it.

## Facts

Each note quotes a link.

- note(1, (a, link, b))
- weight(1, 9)
- source(1, survey)

- note(2, (b, link, c))
- weight(2, 2)
- source(2, rumor)

- note(3, (b, link, d))
- weight(3, 7)
- source(3, survey)

- strong(5)

## Rules

### connected(?x, ?y) if

- note(?note, (?x, link, ?y))
- weight(?note, ?weight)
- strong(?limit)
- ?weight > ?limit

### connected(?x, ?z) if

- connected(?x, ?y)
- connected(?y, ?z)

Who reported a link does not depend on its weight.

### reported(?source, ?link) if

- note(?note, ?link)
- source(?note, ?source)

## Questions

- connected(?x, ?y)
- reported(?source, ?link)

## Checks

Both ends have a strong link.

### connected(?x, ?y) only if

- note(?first, (?x, link, ?any))
- note(?last, (?other, link, ?y))
- weight(?last, ?weight)
- ?weight >= 6
- ?x != ?y

Nothing that was said gets lost.

### reported(?source, ?link) only if

- count(reported(?s, ?l)) = count(note(?n, ?q))

## Expectations

- [x] connected(a, b)
- [x] connected(a, d)
- [x] connected(b, d)
- [ ] connected(b, c)
- [x] reported(rumor, (b, link, c))
