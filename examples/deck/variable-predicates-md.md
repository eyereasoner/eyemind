# Renaming fields with a table in Logic Markdown

*One rule and a small dictionary translate the field names of somebody else's data.*

[variable-predicates-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/variable-predicates-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/variable-predicates-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/variable-predicates-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/variable-predicates-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=variable-predicates-md)

## The question

Data often arrives with someone else's field names. A source system sends
Alice's record with fields called `source_name` and `source_age`; we want
them called `name` and `age`.

**Can we translate the field names with a lookup table, instead of writing
one rule per field, and still see where each translated value came from?**

## Intuitive answer

Yes. The table is a small dictionary: "source_name" means "name". One rule looks up each field and writes the value
under the new word. A new field asks for a new line in the dictionary, not for a new rule. And for each value you can
point to the line that was used.

## Historical background

Weidong Chen, Michael Kifer and David S. Warren first described HiLog in
1989, a logic programming language with higher-order syntax and a
first-order model theory: arbitrary terms, variables among them, may
appear in predicate positions. Storing every statement as
`t(Subject, Property, Value)` gives a similar freedom here, since the
property is an argument that a variable can match.
[HiLog](https://en.wikipedia.org/wiki/HiLog)

## What we tell eyemind

The name of a field is a value here, and no relation. So the rule can look it up in the table `means`.

```markdown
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
```

## What eyemind concludes

```text
### field(Alice, ?name, ?value, ?from)

- field(Alice, age, 30, source\_age)
- field(Alice, name, Alice, source\_name)

### untranslated(?who, ?word)

- untranslated(Alice, source\_zip)
```

Alice's name and age are there under our own words, each with the word it came from. The field `source_zip` is not in the dictionary, and the page says so.

## What the proof establishes

The verdict is **checked**. Each translated value leads back to one record and one line of the dictionary.

## Try it

```sh
node bin/eyemind.js examples/variable-predicates-md.md
node bin/eyemind.js --prove-and-check --to md examples/variable-predicates-md.md
```

Add `- means(source_zip, postcode)` and remove the expectations. A new line in the dictionary is enough, and no rule changes.
