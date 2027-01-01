# Trin i en Markovkæde

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/markov-chain-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/markov-chain-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/markov-chain-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/markov-chain-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=markov-chain-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/markov-chain-en-le)

## Spørgsmålet

Hvordan ændrer fordelingen sig på tre trin? Hvad sker der, hvis en række kun giver 99 procent?

## Intuitivt svar

Alfa går fra 60 til cirka 47 procent, beta fra 30 til 35 og gamma fra 10 til 17. Tænk på tre vandtanke med rør
imellem. Ved hvert trin løber en fast del af hver tank over i de andre. Tilsammen er det stadig 100 procent. Giver en
række kun 99, er der en utæthed et sted. Så passer planen ikke, og eyemind regner ikke videre.

## Historisk baggrund

Markov undersøgte i 1913 afhængigheden mellem på hinanden følgende bogstaver i Jevgenij Onegin. I denne kæde bestemmer den aktuelle tilstand sandsynlighederne for næste trin. [Andrei Markov (1913)](https://doi.org/10.1017/s0269889706001074)

## Hvad vi fortæller eyemind

Startvægtene er 60, 30 og 10 af 100. Ved hvert trin ganges vægtene med matricen. En gyldig række indeholder ikke-negative værdier med summen 100.

## Hvad eyemind konkluderer

```text
alpha har den gyldige række [80, 15, 5].
beta har den gyldige række [10, 70, 20].
gamma har den gyldige række [25, 25, 50].
ved trin 0 er vægtene [60, 30, 10] af 100.
ved trin 1 er vægtene [5350, 3250, 1400] af 10000.
ved trin 2 er vægtene [495500, 342750, 161750] af 1000000.
ved trin 3 er vægtene [47111250, 35468750, 17420000] af 100000000.
alpha har den gyldige række [80, 15, 5].
gamma har den gyldige række [25, 25, 50].
ved trin 0 er vægtene [60, 30, 10] af 100.
```

## Hvad beviset viser

Resultatet **checked** bekræfter de tre opdateringer for den gyldige matrix. Med en ufuldstændig række fås kun startfordelingen.

## Prøv selv

```sh
node bin/eyemind.js examples/markov-chain-da.le
node bin/eyemind.js --check-proof examples/proof/markov-chain-da-le.jsonld examples/markov-chain-da.le
```
