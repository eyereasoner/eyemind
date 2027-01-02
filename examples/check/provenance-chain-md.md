# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### problem(?data, ?source, ?steps, ?way)

- problem(asthma risk map, hospital admissions, 2, (asthma risk map, admissions by district, hospital admissions))
- problem(risk dashboard, hospital admissions, 3, (risk dashboard, asthma risk map, admissions by district, hospital admissions))

### answers(?team, ?person, ?data)

- answers(open data team, Ben, asthma risk map)
- answers(press office, Cleo, risk dashboard)

### clear(?data)

- clear(monthly air report)

## Check results

- [x] problem(?data, ?source, ?steps, ?way): holds for 2 answers, shares only restricted and published
- [x] clear(?data): holds for 1 answer, shares the rules of tainted, problem and rests

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
