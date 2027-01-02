<!-- A statement about a name, and a note on it that has a name of its own. Shows how to go from the statement to the note, from the note to
     its author and date, and back again. -->

# Who wrote this, and when?

A sticky note is stuck on a sentence. The note is called t. **So we can speak about the note.**

## Facts

- stands(a, name, Alice)

- quotes(t, (a, name, Alice))
- writer(t, Bob)
- date(t, 2021-07-07)

A second note quotes something that does not stand anywhere.

- quotes(u, (a, name, Alicia))
- writer(u, Eve)
- date(u, 2021-07-08)

## Rules

### note(?note, ?s, ?p, ?o) if

- stands(?s, ?p, ?o)
- quotes(?note, (?s, ?p, ?o))

### author(?s, ?who) if

- note(?note, ?s, ?p, ?o)
- writer(?note, ?who)

### written(?s, ?day) if

- note(?note, ?s, ?p, ?o)
- date(?note, ?day)

And back: everything that somebody has notes on.

### about(?who, ?s) if

- writer(?note, ?who)
- quotes(?note, (?s, ?p, ?o))

## Questions

- note(?note, ?s, ?p, ?o)
- author(?s, ?who)
- written(?s, ?day)
- about(?who, ?s)

## Checks

Go to the author and come back.

### author(?s, ?who) only if

- about(?who, ?s)
- count(stands(?s, ?p, ?o)) > 0

### written(?s, ?day) only if

- count(date(?note, ?day)) = 1
- count(written(?s, ?any)) = count(author(?s, ?who))

## Expectations

- [x] note(t, a, name, Alice)
- [ ] note(u, a, name, Alicia)
- [x] author(a, Bob)
- [ ] author(a, Eve)
- [x] written(a, 2021-07-07)
- [x] about(Eve, a)
