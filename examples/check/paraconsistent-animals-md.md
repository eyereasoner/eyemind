# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### conflict(?animal, ?what)

- conflict(Batsy, has wings)
- conflict(Mythic, flies)
- conflict(Tweety, flies)

### safely(?animal, ?what, ?answer)

- safely(Batsy, flies, yes)
- safely(Falco, flies, yes)
- safely(Falco, has wings, yes)
- safely(Mythic, has wings, yes)
- safely(Nemo, has wings, no)
- safely(Nemo, swims, yes)
- safely(Opus, flies, no)
- safely(Tweety, has wings, yes)

### moves(?animal, ?how)

- moves(Batsy, flying)
- moves(Falco, flying)
- moves(Opus, walking)

## Check results

- [x] safely(?animal, ?what, ?answer): holds for 8 answers, shares the rules of evidence
- [x] conflict(?animal, ?what): holds for 3 answers, shares the rules of evidence
- [x] moves(?animal, ?how): holds for 3 answers, shares the rules of conflict, moves, evidence and safely

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
