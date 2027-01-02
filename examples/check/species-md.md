# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### number(?class, ?number)

- number([Animal], 5)
- number([Bird], 1)
- number([Cat], 1)
- number([Dog], 2)
- number([Mammal], 3)

### unsorted(?animal)

- unsorted([Nemo])

## Check results

- [x] number(?class, ?number): holds for 5 answers, shares only under and is

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
- This check does not show whether the program derives a contradiction.

[Animal]: https://example.org/zoo#Animal
[Bird]: https://example.org/zoo#Bird
[Cat]: https://example.org/zoo#Cat
[Dog]: https://example.org/zoo#Dog
[Mammal]: https://example.org/zoo#Mammal
[Nemo]: https://example.org/zoo#nemo
