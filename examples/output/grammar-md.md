## Answers

### means(?n, ?meaning, ?rest)

- means(1, (open, door), ())
- means(2, (close, window), (please))

### command(?n, ?meaning)

- command(1, (open, door))

### puzzling(?n, ?words)

- puzzling(3, (door, open))

## Check results

- [x] means(?n, (?verb, ?noun), ?rest): holds for 2 answers, shares only said, verb and noun
- [x] command(?n, ?meaning): holds for 1 answer, shares only said
