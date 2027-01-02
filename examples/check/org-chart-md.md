# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### team(?name, ?number, ?names)

- team(Ada, 6, (Alan, Barbara, Dennis, Grace, Ken, Linus))
- team(Alan, 1, (Dennis))
- team(Grace, 3, (Alan, Barbara, Dennis))
- team(Linus, 1, (Ken))

### largest(?name)

- largest(Ada)

## Check results

- [x] team(?name, ?number, ?names): holds for 4 answers, shares nothing
- [x] largest(?name): holds for 1 answer, shares the rules of team, manager and under

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
