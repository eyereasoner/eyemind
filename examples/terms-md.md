<!-- A quotation is a list of statements, and each statement a list of three parts. Shows `in` to look inside a
     quotation, and `some` for a name that nobody gave. -->

# What does the quotation say?

Somebody wrote: "this page has the title hello". We can say that it **stands there**. Whether it is true is another matter.

## Facts

Subject, property and value. The text has a language.

- quoted(note1, ((page, title, (hello, English)), (page, author, Ann)))

- stated(page, language, English)

## Rules

### found(?note, ?statement) if

- quoted(?note, ?statements)
- ?statement in ?statements

What we state ourselves counts as true, and a quotation does not.

### true((?subject, ?property, ?value)) if

- stated(?subject, ?property, ?value)

Somebody wrote each note, but we do not know who.

### writer(?note, ?someone) if

- quoted(?note, ?statements)
- some ?someone

## Questions

- found(?note, ?statement)
- true(?statement)
- writer(?note, ?someone)

## Checks

### found(?note, (?subject, ?property, ?value)) only if

- quoted(?note, ?statements)
- length(?statements) >= 1
- count(true((?subject, ?property, ?value))) = 0

### true((?subject, ?property, ?value)) only if

- stated(?subject, ?property, ?value)

### writer(?note, ?someone) only if

- quoted(?note, ?statements)

## Expectations

- [x] found(note1, (page, title, (hello, English)))
- [ ] true((page, title, (hello, English)))
- [x] true((page, language, English))
