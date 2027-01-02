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

[freezer]: https://example.org/instrument-logs#freezer
[kettle]: https://example.org/instrument-logs#kettle
[patient]: https://example.org/instrument-logs#patient
[oven]: https://example.org/instrument-logs#oven
[gas mark]: https://example.org/instrument-logs#GasMark
