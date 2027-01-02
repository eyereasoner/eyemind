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

[mailing]: https://example.org/unclear-purpose#mailing
[prohibited]: https://eyereasoner.github.io/eyemind/odrl#Prohibited
[sponsored]: https://example.org/unclear-purpose#sponsored
[allowed]: https://eyereasoner.github.io/eyemind/odrl#Allowed
[thesis]: https://example.org/unclear-purpose#thesis
[survey]: https://example.org/unclear-purpose#survey
[commercial research]: https://w3id.org/dpv#CommercialResearch
[direct marketing]: https://w3id.org/dpv#DirectMarketing
