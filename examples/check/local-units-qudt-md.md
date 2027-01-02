# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### kelvin(?thing, ?value, ?unit)

- kelvin([freezer], 233.15e0, <http://qudt.org/vocab/unit/DEG_F>)
- kelvin([kettle], 373.15e0, <https://example.org/instrument-logs#Reaumur>)
- kelvin([patient], 310.15e0, <http://qudt.org/vocab/unit/DEG_F>)

### celsius(?thing, ?degrees)

- celsius([freezer], -40)
- celsius([kettle], 100)
- celsius([patient], 37)

### unresolved(?thing, ?unit)

- unresolved([oven], [gas mark])

## Check results

- [x] celsius(?thing, ?degrees): holds for 3 answers, shares nothing
- [x] kelvin(?thing, ?value, ?unit): holds for 3 answers, shares nothing

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[freezer]: https://example.org/instrument-logs#freezer
[kettle]: https://example.org/instrument-logs#kettle
[patient]: https://example.org/instrument-logs#patient
[oven]: https://example.org/instrument-logs#oven
[gas mark]: https://example.org/instrument-logs#GasMark
