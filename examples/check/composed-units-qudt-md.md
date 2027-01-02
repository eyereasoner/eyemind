# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### reading(?thing, ?text)

- reading([benzene], 5e-12 kg/m3)
- reading([bridge], 0.5 s-1)
- reading(<https://example.org/readings#lead>, 1.2e-11 kg/m3)
- reading(<https://example.org/readings#pm10>, 4e-08 kg/m3)
- reading([pump], 7200000.0 s)
- reading(<https://example.org/readings#pyranometer>, 650.0 W.m-2)
- reading([screen], 500.0 cd.m-2)
- reading(<https://example.org/readings#sensor>, 0.00025 s)

### composed(?thing, ?unit)

- composed([benzene], <https://example.org/readings#ng-per-m3>)
- composed([bridge], [vehicles per hour])
- composed(<https://example.org/readings#lead>, <https://example.org/readings#ng-per-m3>)

### days(?thing, ?number)

- days([pump], 83)

### price(?thing, ?unit)

- price([repair], [US dollar])

## Check results

- [x] price(?thing, ?unit): holds for 1 answer, shares nothing
- [x] composed(?thing, ?unit): holds for 3 answers, shares only pieces
- [x] days(?thing, ?number): holds for 1 answer, shares nothing

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[benzene]: https://example.org/readings#benzene
[bridge]: https://example.org/readings#bridge
[pump]: https://example.org/readings#pump
[screen]: https://example.org/readings#screen
[vehicles per hour]: https://example.org/readings#vehicles-per-hour
[repair]: https://example.org/readings#repair
[US dollar]: http://qudt.org/vocab/unit/CCY_USD
