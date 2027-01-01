# Kompetensfrågor för en ontologi

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/ontology-questions-sv.le) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/ontology-questions-sv.ttl) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/ontology-questions-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/ontology-questions-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/ontology-questions-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=ontology-questions-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/ontology-questions-en-le)

## Frågan

Vilka frågor kan forskningskatalogen svara på?

## Intuitivt svar

Det är sex, till exempel: vad skiljer en replikering från en studie? En ontologi säger vilka sorters saker som finns
och hur de hänger ihop. Av varje sådan mening kan man göra en fråga. Kan man inte svara, så saknas något eller så är
något oklart. En bra lärare gör likadant med en lektion.

## Historisk bakgrund

Grüninger och Fox använde kompetensfrågor för att ange vad en ontologi ska kunna svara på. Här ger RDF-deklarationer exempel på sådana frågor. [Michael Grüninger & Mark S. Fox (1995)](https://eil.mie.utoronto.ca/wp-content/uploads/enterprise-modelling/papers/gruninger-ijcai95.pdf)

## Vad vi berättar för eyemind

Klasser, underklasser, domäner, värdemängder och inversa egenskaper fyller frågornas fält.

## Vad eyemind drar för slutsats

```text
ontologin föreslår frågan [instanser av, ex:Study] med svarsformen individer.
ontologin föreslår frågan [instanser av, ex:Replication] med svarsformen individer.
ontologin föreslår frågan [instanser av, ex:Dataset] med svarsformen individer.
ontologin föreslår frågan [skilj åt, ex:Replication, ex:Study] med svarsformen definition.
ontologin föreslår frågan [länkade par, ex:Study, ex:uses, ex:Dataset] med svarsformen par.
ontologin föreslår frågan [omvända länkar, ex:uses, ex:usedBy] med svarsformen matchande par.
```

## Vad beviset visar

Utlåtandet **checked** bekräftar sex frågor med förväntade svarsformer.

## Prova själv

```sh
node bin/eyemind.js examples/ontology-questions-sv.le examples/data/ontology-questions-sv.ttl
node bin/eyemind.js --check-proof examples/proof/ontology-questions-sv-le.jsonld examples/ontology-questions-sv.le examples/data/ontology-questions-sv.ttl
```
