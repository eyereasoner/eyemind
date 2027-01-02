## Answers

### field(Alice, ?name, ?value, ?from)

- field(Alice, age, 30, source\_age)
- field(Alice, name, Alice, source\_name)

### untranslated(?who, ?word)

- untranslated(Alice, source\_zip)

## Check results

- [x] field(?who, ?ours, ?value, ?theirs): holds for 2 answers, shares the rules of field
- [x] untranslated(?who, ?word): holds for 1 answer, shares only record and means
