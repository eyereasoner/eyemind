# Połączenia kolejowe

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/polaczenia-kolejowe-le.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/polaczenia-kolejowe-le.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/polaczenia-kolejowe-le.js) · [Raport kontroli](https://github.com/eyereasoner/eyemind/blob/main/examples/check/polaczenia-kolejowe-le.js) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=polaczenia-kolejowe-le)

## Pytanie

Do jakich stacji można dojechać z Północy?

## Tło historyczne

Euler opisał połączenia między obszarami w problemie mostów królewieckich. Tutaj sieć połączeń bezpośrednich pozwala ustalić, do których stacji można dotrzeć. [Leonhard Euler (1741)](https://scholarlycommons.pacific.edu/euler-works/53/)

## Co mówimy eyemind

Fikcyjna sieć łączy Północ z Centrum, Centrum z Południem i Zachód z Południem. Wystarczy połączenie bezpośrednie, a kolejne połączenie może przedłużyć trasę.

## Co wnioskuje eyemind

Połączenia bezpośrednie i reguła rekurencyjna pokazują, że z Północy można dojechać do Centrum i na Południe.

```text
Północ ma połączenie do stacji Centrum.
Północ ma połączenie do stacji Południe.
```

## Co ustala dowód

Dowód bierze połączenie bezpośrednie do Centrum i przedłuża trasę połączeniem na Południe. Kontrola potwierdza odpowiedzi względem programu z werdyktem **checked**.

## Wypróbuj

Uruchom program i sprawdź zapisany dowód.

```sh
node bin/eyemind.js examples/polaczenia-kolejowe-le.le
node bin/eyemind.js --check-proof examples/proof/polaczenia-kolejowe-le.js examples/polaczenia-kolejowe-le.le
```
