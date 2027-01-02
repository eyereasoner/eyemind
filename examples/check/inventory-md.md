# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### stock(?product, ?places, ?total, ?smallest, ?largest)

- stock([bolt], 2, 200, 80, 120)
- stock([nut], 1, 500, 500, 500)

### missing(?product)

- missing([gear])

## Check results

- [x] stock(?product, ?places, ?total, ?smallest, ?largest): holds for 2 answers, shares only of

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[bolt]: http://example.org/inventory#bolt
[nut]: http://example.org/inventory#nut
[gear]: http://example.org/inventory#gear
