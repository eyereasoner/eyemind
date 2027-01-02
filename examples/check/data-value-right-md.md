# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### analysis(?part, ?fit, ?provisions)

- analysis(control, by interpretation, (GDPR art. 21, "GDPR art. 7(3)"))
- analysis(enforcement, in the law, (GDPR art. 79 and 82))
- analysis(mobility, by interpretation, ("DMA art. 6(9)", GDPR art. 20))
- analysis(recognition, in the law, ("Directive 2019/770 art. 3(1)"))
- analysis(share, missing, ())
- analysis(together, by interpretation, (DGA ch. III))
- analysis(transparency, by interpretation, ("AI Act art. 53(1)(d)", GDPR art. 13-15))

### objection(?option, ?why)

- objection(data dividend, gives people no claim of their own)
- objection(data dividend, (does not bring, control))
- objection(data dividend, (does not bring, mobility))
- objection(data dividend, (does not bring, transparency))
- objection(data ownership, sells personal data as goods)
- objection(data ownership, (does not bring, together))
- objection(data ownership, (does not bring, transparency))
- objection(more portability, (does not bring, control))
- objection(more portability, (does not bring, share))
- objection(more portability, (does not bring, together))
- objection(read it into the law, (does not bring, share))

### recommended(?option)

- recommended(a right of its own)

## Check results

- [x] recommended(?option): holds for 1 answer, shares the rules of delivers, objection, found and complete
- [x] analysis(?part, missing, ?provisions): holds for 1 answer, shares only part
- [x] analysis(?part, ?fit, ?provisions): holds for 7 answers, shares the rules of fit, complete and found

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
