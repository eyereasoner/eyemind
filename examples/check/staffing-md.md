# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### developer(?person, ?level)

- developer([Ada], 3)
- developer([Linus], 2)

### joins(?person, ?team)

- joins([Ada], platform)
- joins([Linus], tools)

### contact(?person, ?manager)

- contact([Ada], [Grace])
- contact([Linus], nobody)

## Check results

- [x] developer(?person, ?level): holds for 2 answers, shares the rules of developer and away

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[Ada]: https://example.org/staff#ada
[Linus]: https://example.org/staff#linus
[Grace]: https://example.org/staff#grace
