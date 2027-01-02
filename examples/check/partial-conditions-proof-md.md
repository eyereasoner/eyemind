# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### shows(?who, ?condition, ?how)

- shows(Ada, age, birth date)
- shows(Ada, income, income data)
- shows(Bo, age, note)
- shows(Bo, income, note)
- shows(Cleo, income, income data)

### pass(?who)

- pass(Ada)
- pass(Bo)

## Check results

- [x] pass(?who): holds for 2 answers, shares the rules of shows
- [x] shows(?who, ?condition, note): holds for 2 answers, shares only note and applies

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
