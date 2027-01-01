# Dwutlenek azotu godzina po godzinie w Logicznym Polskim

*Które godziny przekroczyły godzinową wartość dopuszczalną i dlaczego brakuje pomiaru?*

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/nitrogen-dioxide-pl.le) · [Dane Turtle](https://github.com/eyereasoner/eyemind/blob/main/examples/data/nitrogen-dioxide-pl.ttl) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/nitrogen-dioxide-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/nitrogen-dioxide-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/nitrogen-dioxide-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=nitrogen-dioxide-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/nitrogen-dioxide-nl-le)

## Pytanie

Trzy fikcyjne stacje pomiarowe mierzą dwutlenek azotu co godzinę, od 7 do
11. Każda stacja przechowuje swoje wartości godzinowe jako jeden literał
RDF: mapę SPARQL CDT z godziny na wartość, z `null` dla godziny bez
pomiaru. Które godziny są powyżej godzinowej wartości dopuszczalnej
200 µg/m³, jak często zdarza się to na każdej stacji, jaka jest najwyższa
wartość godzinowa i czy brakujący pomiar zbiega się z konserwacją?

## Intuicyjna odpowiedź

Stationsplein i Havenkade przekraczają granicę po dwa razy, a Parkweg nigdy. Najwyższa wartość to 231, na stacji
Stationsplein. Przejdź po kolei przez godziny i porównaj każdą wartość z 200. Puste miejsce to nie zero. Znaczy ono,
że nie wiemy. Przy każdej luce pyta się więc, dlaczego: na Stationsplein trwała konserwacja, a w przypadku Parkweg
nikt nie wie.

## Tło historyczne

Dyrektywa 2008/50/WE ustala dla dwutlenku azotu godzinową wartość
dopuszczalną 200 µg/m³, której nie wolno przekroczyć więcej niż 18 razy w
roku kalendarzowym. Przykład liczy tylko przekroczenia z jednego poranka.
[Dyrektywa 2008/50/WE](https://eur-lex.europa.eu/eli/dir/2008/50/oj)

Olaf Hartig i Gregory Todd Williams zaproponowali SPARQL CDTs: listy i mapy
jako literały RDF z typami danych `cdt:List` i `cdt:Map`, z funkcjami,
agregacją FOLD i operatorem UNFOLD w SPARQL. Seria pomiarów pozostaje w ten
sposób jedną wartością w grafie.
[SPARQL CDTs](https://awslabs.github.io/SPARQL-CDTs/spec/latest)

## Co mówimy eyemind

Dane Turtle dają każdej stacji mapę i listę:

```turtle
ex:stationsplein ex:uurwaarden "{7: 148, 8: 205, 9: 231, 10: null, 11: 187}"^^cdt:Map ;
    ex:onderhoudsuren "[10]"^^cdt:List .
```

Logiczny Polski czyta `cdt:List` jako listę, a `cdt:Map` jako listę par
`[klucz, wartość]`. `null` staje się nazwą `null`. Reguły używają więc
zwykłych warunków na listach:

```text
pewna stacja S mierzy o godzinie pewna pora T stężenie pewien poziom W µg na m3
    jeżeli S ma wartości godzinowe pewna tabela M
    i [T, W] jest w M
    i W jest różny od null.
```

Godzina z `[T, null]` w tabeli nie ma pomiaru. Należy do godzin
konserwacji albo przyczyna jest nieznana.

## Co wnioskuje eyemind

```text
% zapytanie przekroczenia
ex:stationsplein przekracza o godzinie 8 godzinową wartość dopuszczalną o 5 µg na m3.
ex:stationsplein przekracza o godzinie 9 godzinową wartość dopuszczalną o 31 µg na m3.
ex:havenkade przekracza o godzinie 9 godzinową wartość dopuszczalną o 14 µg na m3.
ex:havenkade przekracza o godzinie 10 godzinową wartość dopuszczalną o 2 µg na m3.

% zapytanie liczby
ex:stationsplein przekracza godzinową wartość dopuszczalną 2 razy.
ex:parkweg przekracza godzinową wartość dopuszczalną 0 razy.
ex:havenkade przekracza godzinową wartość dopuszczalną 2 razy.

% zapytanie maksima
ex:stationsplein mierzy najwyżej 231 µg na m3.
ex:parkweg mierzy najwyżej 81 µg na m3.
ex:havenkade mierzy najwyżej 214 µg na m3.

% zapytanie braki
ex:stationsplein nie ma pomiaru o godzinie 10 z przyczyny konserwacji.
ex:parkweg nie ma pomiaru o godzinie 9 z przyczyny nieznanej.
```

```js
struct('le:answer', 'liczby', iri('https://example.org/lucht/stationsplein'), 2)
struct('le:answer', 'braki', iri('https://example.org/lucht/parkweg'), 9, 'nieznanej')
```

## Co ustala dowód

Raport podaje `verdict('checked')`. Każda odpowiedź opiera się na mapie
tak, jak eyemind odczytuje ją z danych Turtle. Liczba i maksimum zbierają
wszystkie godziny z pełnych tabel.

## Wypróbuj

```sh
node bin/eyemind.js examples/nitrogen-dioxide-pl.le examples/data/nitrogen-dioxide-pl.ttl
node bin/eyemind.js --check-proof examples/proof/nitrogen-dioxide-pl-le.jsonld examples/nitrogen-dioxide-pl.le examples/data/nitrogen-dioxide-pl.ttl
node bin/eyemind.js --explain examples/nitrogen-dioxide-pl.le examples/data/nitrogen-dioxide-pl.ttl
```

Dodaj `9` do godzin konserwacji `ex:parkweg`. Brakujący pomiar o godzinie 9
jest wtedy wyjaśniony konserwacją.
