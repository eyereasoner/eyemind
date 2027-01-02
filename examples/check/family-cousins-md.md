# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### cousins(?a, ?b)

- cousins(Dave, Frank)
- cousins(Dave, Grace)
- cousins(Eve, Frank)
- cousins(Eve, Grace)
- cousins(Frank, Dave)
- cousins(Frank, Eve)
- cousins(Grace, Dave)
- cousins(Grace, Eve)
- cousins(Heidi, Judy)
- cousins(Ivan, Judy)
- cousins(Judy, Heidi)
- cousins(Judy, Ivan)

## Check results

- [x] cousins(?a, ?b): holds for 12 answers, shares the rules of cousins, generation and branch

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
