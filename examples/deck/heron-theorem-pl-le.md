# Wzór Herona

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/heron-theorem-pl.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/heron-theorem-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/heron-theorem-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/heron-theorem-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=heron-theorem-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/heron-theorem-en-le)

## Pytanie

Które trójki długości tworzą trójkąty i jakie są ich pola?

## Intuicyjna odpowiedź

Większość, a 3, 4, 5 ma pole 6. Weź trzy patyczki. Jeśli dwa krótkie razem są dłuższe od długiego, tworzą trójkąt.
Jeśli są dokładnie równe, leżą na nim płasko i pola nie ma. Jeśli są krótsze, nigdy się nie spotkają. Gdy to trójkąt,
same długości mówią, jak jest duży.

## Tło historyczne

W Metryce I.8 Heron oblicza pole z długości trzech boków. Przykład zawiera jego trójkąt o bokach 7, 8 i 9. [Metrica I.8](https://geometor.github.io/heron/metrica/book_01/prop_08/)

## Co mówimy eyemind

Długości podano w dziesiątych częściach jednostki. Znak iloczynu czterech czynników całkowitych rozróżnia przypadki poprawne, zdegenerowane i niepoprawne.

## Co wnioskuje eyemind

```text
prostokątny ma stan poprawny.
równoboczny ma stan poprawny.
równoramienny ma stan poprawny.
różnoboczny ma stan poprawny.
boki ułamkowe ma stan poprawny.
współliniowy ma stan zdegenerowany.
za długi ma stan niepoprawny.
bok zerowy ma stan niepoprawny.
prostokątny ma pole 6,0 jednostek kwadratowych.
równoboczny ma pole 0,4330127018922193 jednostek kwadratowych.
równoramienny ma pole 12,0 jednostek kwadratowych.
różnoboczny ma pole 26,832815729997478 jednostek kwadratowych.
współliniowy ma pole 0,0 jednostek kwadratowych.
boki ułamkowe ma pole 5,84605155211618 jednostek kwadratowych.
prostokątny spełnia tożsamość kwadratu pola.
równoboczny spełnia tożsamość kwadratu pola.
równoramienny spełnia tożsamość kwadratu pola.
różnoboczny spełnia tożsamość kwadratu pola.
współliniowy spełnia tożsamość kwadratu pola.
boki ułamkowe spełnia tożsamość kwadratu pola.
```

## Co ustala dowód

Werdykt **checked** potwierdza sześć pól, w tym zero dla przypadku zdegenerowanego, oraz sprawdza iloczyn za pomocą drugiego wzoru.

## Wypróbuj

```sh
node bin/eyemind.js examples/heron-theorem-pl.le
node bin/eyemind.js --check-proof examples/proof/heron-theorem-pl-le.jsonld examples/heron-theorem-pl.le
```
