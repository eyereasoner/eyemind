# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### certain sees(Alex, ?day, exhibit)

- certain sees(Alex, Monday, exhibit)

### open sees(Alex, ?day, exhibit)

- open sees(Alex, Tuesday, exhibit): enters(Alex, Tuesday, atrium), visits(Alex, Tuesday, gallery), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never sees(Alex, Tuesday, exhibit), never visits(Alex, Tuesday, courtyard)

### open enters(Alex, Monday, ?hall)

- open enters(Alex, Monday, atrium): enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard), never enters(Alex, Monday, atrium)
- open enters(Alex, Monday, east hall): enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard), never enters(Alex, Monday, east hall)
- open enters(Alex, Monday, west hall): enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard), never enters(Alex, Monday, west hall)

## Check results

- [x] pass(?who, Monday): holds for 1 answer, shares only pass
- [x] pass(?who, Tuesday): holds for 1 answer, shares only pass

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
- This check does not show whether the program derives a contradiction.
