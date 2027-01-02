# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### verdict(?who, ?provision, ?verdict)

- verdict(Milan, disability card, incomplete)
- verdict(Milan, parking, yes)
- verdict(Samira, disability card, yes)
- verdict(Samira, parking, no)
- verdict(Zoë, disability card, no)
- verdict(Zoë, parking, yes)

### lacks(?who, ?provision, ?part)

- lacks(Milan, disability card, transport)

### low(?who, ?provision, ?part)

- low(Samira, parking, walking)
- low(Zoë, disability card, transport)

## Check results

- [x] verdict(?who, ?provision, ?verdict): holds for 6 answers, shares the rules of verdict, incomplete, short, lacks, low and known
- [x] lacks(?who, ?provision, ?part): holds for 1 answer, shares the rules of lacks and known

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
