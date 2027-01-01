# Najszybsze trasy

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/shortest-path-pl.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/shortest-path-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/shortest-path-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/shortest-path-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=shortest-path-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/shortest-path-en-le)

## Pytanie

Które trasy z atrium do portu są najszybsze?

## Intuicyjna odpowiedź

Dwie są równie szybkie: przez bibliotekę i przez ogród, każda po dziesięć minut. Droga bezpośrednia wygląda na
krótszą, ale zajmuje piętnaście. Porównaj wszystkie trasy i zostaw te, których żadna inna nie pokonuje. Droga powrotna
nie ma znaczenia, bo chodzenie w kółko nigdy nie oszczędza czasu.

## Tło historyczne

W 1959 roku Dijkstra badał najkrótsze trasy w grafach ważonych. Niewielki limit pozwala tu wyliczyć wszystkie dopuszczalne trasy. [Edsger W. Dijkstra (1959)](https://www.cs.utexas.edu/~EWD/ewd08xx/EWD841a.PDF)

## Co mówimy eyemind

Każda trasa używa najwyżej czterech dróg i nie wraca do punktu początkowego. Droga bezpośrednia zajmuje piętnaście minut.

## Co wnioskuje eyemind

```text
[atrium, biblioteka, port] jest najszybszą trasą od atrium do port w 10 minut.
[atrium, ogród, port] jest najszybszą trasą od atrium do port w 10 minut.
```

## Co ustala dowód

Werdykt **checked** potwierdza dwie dziesięciominutowe trasy, przez bibliotekę i przez ogród.

## Wypróbuj

```sh
node bin/eyemind.js examples/shortest-path-pl.le
node bin/eyemind.js --check-proof examples/proof/shortest-path-pl-le.jsonld examples/shortest-path-pl.le
```
