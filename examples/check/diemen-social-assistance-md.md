# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### reduction(?case, ?percent, ?months)

- reduction(first case, 30, 1)
- reduction(lighter case, 5, 1)

### off(?case, ?euros)

- off(first case, 327.513)
- off(lighter case, 54.5855)

### benefit(?case, ?euros)

- benefit(first case, 764.197)
- benefit(lighter case, 1037.1245)

### decision(?case, ?what, ?article)

- decision(first case, give reasons, Awb 3:46)
- decision(first case, object within 6 weeks, Awb 6:7)
- decision(lighter case, give reasons, Awb 3:46)
- decision(lighter case, object within 6 weeks, Awb 6:7)

## Check results

- [x] benefit(?case, ?left): holds for 2 answers, shares the rules of off, entitled and reduction
- [x] reduction(?case, ?percent, ?months): holds for 2 answers, shares the rules of reduction
- [x] decision(?case, ?what, ?article): holds for 4 answers, shares the rules of decision, benefit, entitled, off and reduction

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
