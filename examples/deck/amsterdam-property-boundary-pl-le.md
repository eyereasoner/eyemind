# Granica działki w Amsterdamie w Logicznym Polskim

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/amsterdam-property-boundary-pl.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/amsterdam-property-boundary-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/amsterdam-property-boundary-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/amsterdam-property-boundary-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=amsterdam-property-boundary-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/amsterdam-property-boundary-nl-le)

## Pytanie

Jedna sprawa dotyczy drzewa w strefie pocztowej 1012. Druga sprawa leży w 1019. Jaką minimalną odległość od granicy działki daje model i jakie informacje są potrzebne do dalszych pytań?

## Intuicyjna odpowiedź

Jeden metr dla drzewa w 1012 i dwa metry dla drzewa w 1019. Ustawa mówi o dwóch metrach, chyba że przepis miejscowy
stanowi inaczej. Przepis miejscowy w tym przykładzie obowiązuje tylko w 1012. Najpierw więc zapytaj, czy działa
przepis szczególny, a jeśli nie, wróć do ogólnego. Do dalszych pytań czegoś jeszcze brakuje i przy każdej sprawie
podano, czego najpierw.

## Tło historyczne

Niderlandy otrzymały własny kodeks cywilny w 1838 roku, z silnym wpływem
francuskim. Obecna Księga 5, o prawach rzeczowych, obowiązuje od 1 stycznia
1992 roku. Artykuł 42 wymaga, by drzewa rosły dwa metry od granicy, i
pozwala lokalnym przepisom zmniejszyć tę odległość. Dlatego sprawa drzewa w
Amsterdamie zaczyna się od adresu. Obszary kodów pocztowych i przepis
amsterdamski w przykładzie są fikcyjne.
[Burgerlijk Wetboek](https://nl.wikipedia.org/wiki/Burgerlijk_Wetboek_(Nederland)) · [Księga 5, artykuł 42](https://wetten.overheid.nl/BWBR0005288/2024-01-01#Boek5_Titeldeel4_Artikel42)

## Co mówimy eyemind

Fikcyjna reguła obowiązuje od 1 stycznia 2024 r. dla drzew w gminie Amsterdam z kodem pocztowym od 1011 do 1018 włącznie. Tam, gdzie ta reguła obowiązuje, ona wyznacza odległość; w przeciwnym razie eyemind stosuje odległość krajową. Dalsze pytania wymagają zgody, wysokości względem muru granicznego i daty wezwania.

## Co wnioskuje eyemind

W 1012 fikcyjna reguła daje **100 centymetrów**. W 1019 artykuł 42 daje **200 centymetrów**. Dla pozostałych ocen eyemind podaje w każdej sprawie pierwszą brakującą informację.

```text
drzewo-centrum otrzymuje minimalną odległość 100 centymetrów na podstawie fictieve APV 2.75.
drzewo-zewnętrzne otrzymuje minimalną odległość 200 centymetrów na podstawie BW 5:42 lid 2.
drzewo-centrum otrzymuje minimalną odległość w metrach 1.
drzewo-zewnętrzne otrzymuje minimalną odległość w metrach 2.
drzewo-centrum wymaga dla dopuszczalność jeszcze informacji zgoda-sąsiada.
drzewo-centrum wymaga dla prawo-sprzeciwu jeszcze informacji wyższe-niż-mur-graniczny.
drzewo-centrum wymaga dla odszkodowanie jeszcze informacji data-wezwania.
drzewo-zewnętrzne wymaga dla dopuszczalność jeszcze informacji zgoda-sąsiada.
drzewo-zewnętrzne wymaga dla prawo-sprzeciwu jeszcze informacji wyższe-niż-mur-graniczny.
drzewo-zewnętrzne wymaga dla odszkodowanie jeszcze informacji data-wezwania.
```

## Co ustala dowód

Werdykt **checked** potwierdza, że fikcyjna reguła pasuje do gminy, daty i kodu pocztowego pierwszej sprawy, a druga sprawa leży poza jej strefą pocztową. Brakujące informacje wynikają z faktów podanych dla każdej sprawy.

## Wypróbuj

```sh
node bin/eyemind.js examples/amsterdam-property-boundary-pl.le
node bin/eyemind.js --check-proof examples/proof/amsterdam-property-boundary-pl-le.jsonld examples/amsterdam-property-boundary-pl.le
```

Zmień kod pocztowy `drzewo-zewnętrzne` z 1019 na 1018. Lokalna odległość jednego metra obowiązuje wtedy w obu sprawach.
