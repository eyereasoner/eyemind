<!-- For all humans there is a mother. Shows which variable of a rule means "for all" and which one "there is", and two rules that make
     an unnamed thing in different ways. -->

# For all, or there is?

"For all x there is a y." In a rule you hear the difference: **?human** comes from the facts, and **some ?mother** does not.

## Facts

- human(Tom)
- human(Ann)

## Rules

### mother(?human, ?mother) if

- human(?human)
- some ?mother

Ask twice, and compare.

### again(?human) if

- mother(?human, ?first)
- mother(?human, ?second)
- ?first = ?second

Another rule, and so another unnamed person. It may be the same woman, but nobody said so.

### teacher(?human, ?teacher) if

- human(?human)
- some ?teacher

### known(?human, mother is teacher) if

- mother(?human, ?person)
- teacher(?human, ?person)

## Questions

- mother(?human, ?mother)
- again(?human)
- teacher(?human, ?teacher)
- known(?human, ?what)

## Checks

### mother(?human, ?mother) only if

- count(mother(?human, ?any)) = 1
- count(mother(?any, ?mother)) = 1
- again(?human)

### teacher(?human, ?teacher) only if

- count(teacher(?any, ?teacher)) = 1
- count(mother(?any, ?teacher)) = 0

## Expectations

- [x] again(Tom)
- [x] again(Ann)
- [ ] known(Tom, mother is teacher)
