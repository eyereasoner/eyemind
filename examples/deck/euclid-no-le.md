# Euklids algoritme

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/euclid-no.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/euclid-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/euclid-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/euclid-no-le.js) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=euclid-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/euclid-en-le)

## Spørsmålet

Hva er den største felles divisoren for 1071 og 462? Hvordan forkortes 84/126?

## Historisk bakgrunn

I bok VII av Elementer finner Euklid det største felles målet ved å trekke fra gjentatte ganger. Her erstatter resten ved heltallsdivisjon de gjentatte subtraksjonene. [Elements VII.2](https://mathcs.clarku.edu/~djoyce/elements/bookVII/propVII2.html)

## Hva vi forteller eyemind

Når B er positivt, erstatter regelen A og B med B og resten av A delt på B. Når B er null, blir resultatet A.

## Hva eyemind konkluderer

```text
paret 1071 og 462 har største felles divisor 21 og minste felles multiplum 23562.
paret 35 og 64 har største felles divisor 1 og minste felles multiplum 2240.
paret 48 og 180 har største felles divisor 12 og minste felles multiplum 720.
35 og 64 er relativt primiske.
84 over 126 forkortes til 2 over 3.
1071 over 462 forkortes til 51 over 22.
17 over 51 forkortes til 1 over 3.
10 over 7 forkortes til 10 over 7.
```

## Hva beviset viser

Resultatet **checked** bekrefter divisorer, multipler og forkortede brøker. Største felles divisor for 1071 og 462 er 21, og 84/126 forkortes til 2/3.

## Prøv selv

```sh
node bin/eyemind.js examples/euclid-no.le
node bin/eyemind.js --check-proof examples/proof/euclid-no-le.js examples/euclid-no.le
```
