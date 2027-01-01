# Steg i en Markovkedja

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/markov-chain-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/markov-chain-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/markov-chain-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/markov-chain-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=markov-chain-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/markov-chain-en-le)

## Frågan

Hur förändras fördelningen under tre steg? Vad händer om en rad bara summerar till 99 procent?

## Intuitivt svar

Alfa går från 60 till ungefär 47 procent, beta från 30 till 35 och gamma från 10 till 17. Tänk på tre vattentankar med
rör emellan. I varje steg rinner en fast del av varje tank över till de andra. Tillsammans är det fortfarande 100
procent. Summerar en rad bara till 99 finns en läcka någonstans. Då stämmer inte planen, och eyemind räknar inte
vidare.

## Historisk bakgrund

Markov undersökte 1913 beroendet mellan på varandra följande bokstäver i Eugen Onegin. I den här kedjan avgör det aktuella tillståndet sannolikheterna för nästa steg. [Andrei Markov (1913)](https://doi.org/10.1017/s0269889706001074)

## Vad vi berättar för eyemind

Vi börjar med vikterna 60, 30 och 10 av 100. I varje steg multipliceras vikterna med matrisen. En giltig rad har icke-negativa vikter med summan 100.

## Vad eyemind drar för slutsats

```text
alpha har den giltiga raden [80, 15, 5].
beta har den giltiga raden [10, 70, 20].
gamma har den giltiga raden [25, 25, 50].
i steg 0 är vikterna [60, 30, 10] av 100.
i steg 1 är vikterna [5350, 3250, 1400] av 10000.
i steg 2 är vikterna [495500, 342750, 161750] av 1000000.
i steg 3 är vikterna [47111250, 35468750, 17420000] av 100000000.
alpha har den giltiga raden [80, 15, 5].
gamma har den giltiga raden [25, 25, 50].
i steg 0 är vikterna [60, 30, 10] av 100.
```

## Vad beviset visar

Utlåtandet **checked** bekräftar de tre uppdateringarna med den giltiga matrisen. Med en ofullständig rad återstår bara startfördelningen.

## Prova själv

```sh
node bin/eyemind.js examples/markov-chain-sv.le
node bin/eyemind.js --check-proof examples/proof/markov-chain-sv-le.jsonld examples/markov-chain-sv.le
```
