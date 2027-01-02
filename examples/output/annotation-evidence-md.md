## Answers

### note(?note, ?s, ?p, ?o)

- note(t, a, name, Alice)

### author(?s, ?who)

- author(a, Bob)

### written(?s, ?day)

- written(a, 2021-07-07)

### about(?who, ?s)

- about(Bob, a)
- about(Eve, a)

## Check results

- [x] author(?s, ?who): holds for 1 answer, shares only stands, writer and quotes
- [x] written(?s, ?day): holds for 1 answer, shares the rules of written and note
