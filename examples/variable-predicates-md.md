<!-- Data arrives with other names for its fields. Shows a field name as a value, so that one rule can translate them
     all with a table. -->

# What do these fields mean?

The data calls it `source_name`. We call it `name`. A small **dictionary** knows both words.

## Facts

- record(Alice, source_name, Alice)
- record(Alice, source_age, 30)
- record(Alice, source_zip, 9000)

- means(source_name, name)
- means(source_age, age)

## Rules

### field(?who, ?ours, ?value, ?theirs) if

- record(?who, ?theirs, ?value)
- means(?theirs, ?ours)

### translated(?word) if

- means(?word, ?ours)

### untranslated(?who, ?word) if

- record(?who, ?word, ?value)
- not translated(?word)

## Questions

- field(Alice, ?name, ?value, ?from)
- untranslated(?who, ?word)

## Checks

### field(?who, ?ours, ?value, ?theirs) only if

- record(?who, ?theirs, ?value)
- count(field(?who, ?ours, ?any, ?word)) = 1

### untranslated(?who, ?word) only if

- record(?who, ?word, ?value)
- count(means(?word, ?ours)) = 0

## Expectations

- [x] field(Alice, name, Alice, source_name)
- [x] field(Alice, age, 30, source_age)
- [x] untranslated(Alice, source_zip)
- [ ] untranslated(Alice, source_age)
