# Rozstrzyganie konfliktu w oknie przesuwnym

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/sliding-window-repair-pl.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/sliding-window-repair-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/sliding-window-repair-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/sliding-window-repair-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=sliding-window-repair-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/sliding-window-repair-en-le)

## Pytanie

Które komunikaty wchodzą do okna lub z niego wypadają i kiedy stan drzwi staje się jednoznaczny?

## Intuicyjna odpowiedź

Komunikaty 5 i 6 wchodzą, 2 i 3 wypadają, a od 5 drzwi są zamknięte. Okno pokazuje trzy komunikaty. Gdy przychodzi
nowy, najstarszy wypada. Jeśli sobie przeczą, wygrywa ten o najwyższym priorytecie. Jeśli są równie ważne, jak przy 4,
system nie zgaduje. Mówi, że jeszcze nie wie.

## Tło historyczne

Około 2003 roku pojawiły się systemy takie jak Aurora, które odpowiadają na
pytania o dane wciąż napływające. Taki strumień nie ma końca, więc system
patrzy za każdym razem tylko na jego część. Okno przesuwne jest taką
częścią. Najnowszy komunikat wchodzi, a najstarszy wypada. Ten nadzór drzwi
pamięta w ten sposób trzy ostatnie komunikaty.
[Data stream management system](https://en.wikipedia.org/wiki/Data_stream_management_system)

## Co mówimy eyemind

Okno przechowuje trzy komunikaty. Wszystkie stany o najwyższym priorytecie pozostają kandydatami. Remis pozostawia werdykt nierozstrzygnięty.

## Co wnioskuje eyemind

```text
okno 5 oznacza komunikat 5 jako dodany.
okno 6 oznacza komunikat 6 jako dodany.
okno 5 oznacza komunikat 2 jako wygasł.
okno 6 oznacza komunikat 3 jako wygasł.
okno 4 ma sprzeczne odczyty.
okno 5 ma sprzeczne odczyty.
okno 5 ma werdykt zamknięte.
okno 6 ma werdykt zamknięte.
okno 4 ma werdykt nierozstrzygnięte.
```

## Co ustala dowód

Werdykt **checked** potwierdza remis w oknie 4, stan zamknięty od okna 5 i wygaśnięcie otwartego odczytu w oknie 6.

## Wypróbuj

```sh
node bin/eyemind.js examples/sliding-window-repair-pl.le
node bin/eyemind.js --check-proof examples/proof/sliding-window-repair-pl-le.jsonld examples/sliding-window-repair-pl.le
```
