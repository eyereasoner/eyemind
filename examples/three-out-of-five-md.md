<!-- Submissions and the criteria that they meet. Shows a count of what is on the checklist, also when it is zero, and a limit. -->

# Who meets three of the five?

Ticks for other things are nice, but they **do not count**.

## Facts

- checklist(1)
- checklist(2)
- checklist(3)
- checklist(4)
- checklist(5)

- submission(sample)
- submission("near miss")
- submission(complete)
- submission(empty)

- meets(sample, 1)
- meets(sample, 3)
- meets(sample, 4)
- meets(sample, 6)
- meets(sample, 7)
- meets("near miss", 1)
- meets("near miss", 3)
- meets("near miss", 6)
- meets(complete, 1)
- meets(complete, 2)
- meets(complete, 3)
- meets(complete, 4)
- meets(complete, 5)

- needed(3)

## Rules

### counts(?who, ?criterion) if

- meets(?who, ?criterion)
- checklist(?criterion)

### score(?who, ?score) if

- submission(?who)
- ?score = count(counts(?who, ?criterion))

### qualified(?who) if

- score(?who, ?score)
- needed(?needed)
- ?score >= ?needed

For the checks: what is not there.

### missing(?who, ?criterion) if

- submission(?who)
- checklist(?criterion)
- not meets(?who, ?criterion)

## Questions

- score(?who, ?score)
- qualified(?who)

## Checks

What is missing and what is there make five together.

### score(?who, ?score) only if

- ?score + count(missing(?who, ?criterion)) = 5

Who qualifies misses at most two.

### qualified(?who) only if

- count(missing(?who, ?criterion)) <= 2

## Expectations

- [x] score(sample, 3)
- [x] score("near miss", 2)
- [x] score(complete, 5)
- [x] score(empty, 0)
- [x] qualified(sample)
- [ ] qualified("near miss")
