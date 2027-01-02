# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### placed(?child, ?school)

- placed(Ada, Centrum)
- placed(Bjorn, Centrum)
- placed(Clara, Haga)
- placed(Davi, Centrum)

### better(?child, ?school, ?score)

- better(Ada, Lindholmen, 1800)
- better(Bjorn, Backa, 2600)
- better(Clara, Haga, 800)
- better(Davi, Haga, 1600)

### flag(?child, ?reason)

- flag(Ada, another school is better)
- flag(Ada, the walk is too long)
- flag(Bjorn, another school is better)
- flag(Bjorn, the walk is too long)
- flag(Davi, another school is better)
- flag(Davi, the walk is too long)

### detour(?child, ?meters)

- detour(Ada, 3000)
- detour(Bjorn, 2000)
- detour(Clara, 150)
- detour(Davi, 1800)

## Check results

- [x] placed(?child, ?school): holds for 4 answers, shares the rules of placed
- [x] better(?child, ?school, ?score): holds for 4 answers, shares only candidate
- [x] detour(?child, ?meters): holds for 4 answers, shares the rules of placed

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
