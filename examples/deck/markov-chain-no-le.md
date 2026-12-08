# Trinn i en Markovkjede

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/markov-chain-no.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/markov-chain-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/markov-chain-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/markov-chain-no-le.js) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=markov-chain-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/markov-chain-en-le)

## Spørsmålet

Hvordan endres fordelingen over tre trinn? Hva skjer hvis én rad bare summerer seg til 99 prosent?

## Historisk bakgrunn

Markov undersøkte i 1913 avhengigheten mellom bokstaver som fulgte etter hverandre i Jevgenij Onegin. I denne kjeden bestemmer den gjeldende tilstanden sannsynlighetene for neste trinn. [Andrei Markov (1913)](https://doi.org/10.1017/s0269889706001074)

## Hva vi forteller eyemind

Startvektene er 60, 30 og 10 av 100. På hvert trinn multipliseres vektene med matrisen. En gyldig rad har ikke-negative vekter med sum 100.

## Hva eyemind konkluderer

```text
alpha har den gyldige raden [80, 15, 5].
beta har den gyldige raden [10, 70, 20].
gamma har den gyldige raden [25, 25, 50].
ved trinn 0 er vektene [60, 30, 10] av 100.
ved trinn 1 er vektene [5350, 3250, 1400] av 10000.
ved trinn 2 er vektene [495500, 342750, 161750] av 1000000.
ved trinn 3 er vektene [47111250, 35468750, 17420000] av 100000000.
alpha har den gyldige raden [80, 15, 5].
gamma har den gyldige raden [25, 25, 50].
ved trinn 0 er vektene [60, 30, 10] av 100.
```

## Hva beviset viser

Resultatet **checked** bekrefter tre oppdateringer med den gyldige matrisen. Med en ufullstendig rad får vi bare startfordelingen.

## Prøv selv

```sh
node bin/eyemind.js examples/markov-chain-no.le
node bin/eyemind.js --check-proof examples/proof/markov-chain-no-le.js examples/markov-chain-no.le
```
