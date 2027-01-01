# En pendulmodel med størrelser

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/pendulum-model-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/pendulum-model-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/pendulum-model-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/pendulum-model-da-le.jsonld) · [Legeplads](https://eyereasoner.github.io/eyemind/playground/#example=pendulum-model-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/pendulum-model-en-le)

## Spørgsmålet

Hvilken tolerance omkring to sekunder opfylder et pendul på 100 cm ved små udsving?

## Intuitivt svar

Den på en hundrededel sekund, men ikke den på en tusindedel. Pendulet er cirka seks tusindedele ved siden af. Lav
først 100 centimeter om til 1 meter, for formlen vil have meter. Sæt så længden og tyngdekraften ind. Om det er “godt
nok”, afhænger af, hvor streng man er, og ikke af pendulet.

## Historisk baggrund

I Horologium Oscillatorium (1673) beskrev Christiaan Huygens sit pendulur til astronomiske observationer. Han undersøgte en cykloidebane for at få ens perioder ved forskellige udsving.
[Horologium Oscillatorium](https://sourcelibrary.org/book/horologium-oscillatorium-1673-huygens/page/6953e59077f38f6761bf0ddc)

## Hvad vi fortæller eyemind

Den positive længde L og accelerationen g bestemmer perioden T. Forholdet L / g har dimensionen tid i anden potens.

```text
compute T : time = 2 * pi * sqrt(L / g)
```

## Hvad eyemind konkluderer

Perioden er cirka 2,00607 s. Den overholder tolerancen på 0,01 s og overskrider 0,001 s.

```text
størrelse T er 2,0060666807106475 s.
test 1 har status bestået.
test 2 har status fejlet.
```

## Hvad beviset viser

Resultatet **checked** bekræfter omregningen, beregningen og begge kontroller under modellens antagelser.

## Prøv selv

```sh
node bin/eyemind.js examples/pendulum-model-da.le
node bin/eyemind.js --check-proof examples/proof/pendulum-model-da-le.jsonld examples/pendulum-model-da.le
```
