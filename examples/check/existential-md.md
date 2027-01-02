# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### mother(?child, ?mother)

- mother(Ann, *mother 1*)
- mother(Bob, *mother 2*)

### woman(?mother)

- woman(*mother 1*)
- woman(*mother 2*)

### child(?mother, ?child)

- child(*mother 1*, Ann)
- child(*mother 2*, Bob)

### women(?number)

- women(2)

## Check results

- [x] mother(?child, ?mother): holds for 2 answers, shares the rules of mother

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
