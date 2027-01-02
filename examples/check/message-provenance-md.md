# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### report(?number, ?station, ?graph, ?degrees)

- report(1, [station A], [readings], 24)
- report(2, [station B], [readings], 27)

### warmest(?station, ?degrees)

- warmest([station B], 27)

## Check results

- [x] report(?number, ?station, ?graph, ?degrees): holds for 2 answers, shares the rules of report
- [x] warmest(?station, ?degrees): holds for 1 answer, shares the rules of report

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[station A]: https://example.org/provenance#stationA
[readings]: https://example.org/provenance#readings
[station B]: https://example.org/provenance#stationB
