# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### granted(?person, ?department)

- granted([Alice], [finance])
- granted([Alice], [payroll])

### refused(?person, ?department)

- refused([Bob], [finance])
- refused([Mallory], [finance])
- refused([Mallory], [payroll])

### ignored(?number, ?statement)

- ignored(3, [same as])
- ignored(4, [clearance])
- ignored(5, [clearance])
- ignored(6, [required clearance])

## Check results

- [x] granted(?person, ?department): holds for 2 answers, shares only requester, department, clearance, signed and holder
- [x] accepted(?message, ?statement): holds for 6 answers, shares only claimedMinimum
- [x] requester(?request, ?person, ?message): holds for 5 answers, shares only requester
- [x] says(?message, ?statement): holds for 10 answers, shares the rules of says
- [x] claimedMinimum(?department, ?level, ?message): holds for 1 answer, shares only claimedMinimum
- [x] refused(?person, ?department): holds for 3 answers, shares only clearance, signed, holder and requires

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
- This check does not show whether the program derives a contradiction.

[Alice]: https://example.org/badges#alice
[finance]: https://example.org/badges#finance
[payroll]: https://example.org/badges#payroll
[Bob]: https://example.org/badges#bob
[Mallory]: https://example.org/badges#mallory
[same as]: http://www.w3.org/2002/07/owl#sameAs
[clearance]: https://example.org/badges#clearance
[required clearance]: https://example.org/badges#requiredClearance
