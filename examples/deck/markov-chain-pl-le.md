# Kroki łańcucha Markowa

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/markov-chain-pl.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/markov-chain-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/markov-chain-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/markov-chain-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=markov-chain-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/markov-chain-en-le)

## Pytanie

Jak zmienia się rozkład po trzech krokach? Co się stanie, gdy jeden wiersz sumuje się do 99 procent?

## Intuicyjna odpowiedź

Alfa przechodzi z 60 do około 47 procent, beta z 30 do 35, a gamma z 10 do 17. Pomyśl o trzech zbiornikach z wodą
połączonych rurami. W każdym kroku stała część każdego zbiornika przepływa do pozostałych. Razem to wciąż 100 procent.
Jeśli wiersz daje tylko 99, gdzieś jest przeciek. Plan się wtedy nie zgadza i eyemind nie liczy dalej.

## Tło historyczne

W 1913 roku Markow badał zależność między kolejnymi literami w Eugeniuszu Onieginie. W tym łańcuchu aktualny stan wyznacza prawdopodobieństwa następnego kroku. [Andrei Markov (1913)](https://doi.org/10.1017/s0269889706001074)

## Co mówimy eyemind

Początkowe wagi to 60, 30 i 10 na 100. W każdym kroku mnożymy wagi przez macierz. Poprawny wiersz zawiera nieujemne wagi o sumie 100.

## Co wnioskuje eyemind

```text
alpha ma poprawny wiersz [80, 15, 5].
beta ma poprawny wiersz [10, 70, 20].
gamma ma poprawny wiersz [25, 25, 50].
w kroku 0 wagi wynoszą [60, 30, 10] na 100.
w kroku 1 wagi wynoszą [5350, 3250, 1400] na 10000.
w kroku 2 wagi wynoszą [495500, 342750, 161750] na 1000000.
w kroku 3 wagi wynoszą [47111250, 35468750, 17420000] na 100000000.
alpha ma poprawny wiersz [80, 15, 5].
gamma ma poprawny wiersz [25, 25, 50].
w kroku 0 wagi wynoszą [60, 30, 10] na 100.
```

## Co ustala dowód

Werdykt **checked** potwierdza trzy aktualizacje dla poprawnej macierzy. Z niepełnym wierszem pozostaje tylko rozkład początkowy.

## Wypróbuj

```sh
node bin/eyemind.js examples/markov-chain-pl.le
node bin/eyemind.js --check-proof examples/proof/markov-chain-pl-le.jsonld examples/markov-chain-pl.le
```
