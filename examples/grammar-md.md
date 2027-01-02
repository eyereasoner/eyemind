<!-- A grammar of two verbs and two nouns reads sentences as lists of words. Shows lists that lose their
     first value at each step, and a list that says what a sentence means. -->

# What does the sentence ask?

`open door` is a command. In `close window please`, one polite word is **left over**.

## Facts

- said(1, (open, door))
- said(2, (close, window, please))
- said(3, (door, open))

- verb(open)
- verb(close)

- noun(door)
- noun(window)

## Rules

A sentence starts with a verb. What comes after it is for the next rule.

### begins(?n, ?verb, ?rest) if

- said(?n, (?verb, ...?rest))
- verb(?verb)

### means(?n, (?verb, ?noun), ?rest) if

- begins(?n, ?verb, (?noun, ...?rest))
- noun(?noun)

### command(?n, ?meaning) if

- means(?n, ?meaning, ())

### puzzling(?n, ?words) if

- said(?n, ?words)
- not understood(?n)

### understood(?n) if

- means(?n, ?meaning, ?rest)

## Questions

- means(?n, ?meaning, ?rest)
- command(?n, ?meaning)
- puzzling(?n, ?words)

## Checks

Put the meaning and the rest together again: that is the sentence.

### means(?n, (?verb, ?noun), ?rest) only if

- said(?n, (?verb, ?noun, ...?rest))
- verb(?verb)
- noun(?noun)

### command(?n, ?meaning) only if

- said(?n, ?meaning)

## Expectations

- [x] command(1, (open, door))
- [x] means(2, (close, window), (please))
- [ ] command(2, (close, window))
- [x] puzzling(3, (door, open))
- [ ] puzzling(1, (open, door))
