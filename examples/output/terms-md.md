## Answers

### found(?note, ?statement)

- found(note1, (page, author, Ann))
- found(note1, (page, title, (hello, English)))

### true(?statement)

- true((page, language, English))

### writer(?note, ?someone)

- writer(note1, *someone 1*)

## Check results

- [x] found(?note, (?subject, ?property, ?value)): holds for 2 answers, shares only quoted
- [x] true((?subject, ?property, ?value)): holds for 1 answer, shares only stated
- [x] writer(?note, ?someone): holds for 1 answer, shares only quoted
