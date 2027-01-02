# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### si(?thing, ?value, ?unit)

- si([amplifier], 100.0e0, <http://qudt.org/vocab/unit/UNITLESS>)
- si([car], 10.0e0, <http://qudt.org/vocab/unit/M-PER-SEC>)
- si([room], 293.15000000000003e0, [kelvin])
- si([table], 2.0e0, [metre])

### celsius(?thing, ?degrees)

- celsius([room], 20)

### tables(?number)

- tables(2)

## Check results

- [x] celsius(?thing, ?degrees): holds for 1 answer, shares nothing
- [x] si(?thing, ?value, ?unit): holds for 4 answers, shares the rules of si

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[amplifier]: https://example.org/measurements#amplifier
[car]: https://example.org/measurements#car
[room]: https://example.org/measurements#room
[kelvin]: http://qudt.org/vocab/unit/K
[table]: https://example.org/measurements#table
[metre]: http://qudt.org/vocab/unit/M
