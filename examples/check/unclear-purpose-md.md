# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### decided(?request, ?decision)

- decided([mailing], [prohibited])
- decided([sponsored], [allowed])
- decided([thesis], [allowed])

### ask(?request, ?purpose, ?decision)

- ask([survey], [commercial research], [allowed])
- ask([survey], [direct marketing], [prohibited])

## Check results

- [x] ask(?request, ?purpose, ?decision): holds for 2 answers, shares the rules of ask
- [x] decided(?request, ?decision): holds for 3 answers, shares the rules of decided

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[mailing]: https://example.org/unclear-purpose#mailing
[prohibited]: https://eyereasoner.github.io/eyemind/odrl#Prohibited
[sponsored]: https://example.org/unclear-purpose#sponsored
[allowed]: https://eyereasoner.github.io/eyemind/odrl#Allowed
[thesis]: https://example.org/unclear-purpose#thesis
[survey]: https://example.org/unclear-purpose#survey
[commercial research]: https://w3id.org/dpv#CommercialResearch
[direct marketing]: https://w3id.org/dpv#DirectMarketing
