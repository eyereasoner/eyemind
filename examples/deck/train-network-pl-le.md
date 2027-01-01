# Sieć kolejowa z cyklami

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/train-network-pl.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/train-network-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/train-network-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/train-network-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=train-network-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/train-network-nl-le)

## Pytanie

Do których miast można dojechać pociągiem z Amsterdamu? Czy można wrócić do miasta początkowego?

## Intuicyjna odpowiedź

Do Brukseli, Paryża i Lyonu, i tak, można też wrócić do Amsterdamu. Idź śladem pociągów i odhaczaj każde miasto, do
którego docierasz. Gdy żaden pociąg nie prowadzi już do nowego miasta, to koniec. Londyn nie jest odhaczony, więc tam
się nie dojedzie.

## Tło historyczne

Pierwszą kolej w Niderlandach otwarto w 1839 roku na krótkim odcinku między
Amsterdamem a Haarlemem. W 1847 roku docierała do Hagi i Rotterdamu. Od
tamtej pory podróżny może pytać, do jakich miast prowadzi łańcuch pociągów.
W matematyce jest to domknięcie przechodnie połączeń bezpośrednich, a
obliczają je tutaj reguły.
[Rail transport in the Netherlands](https://en.wikipedia.org/wiki/Rail_transport_in_the_Netherlands) · [Transitive closure](https://en.wikipedia.org/wiki/Transitive_closure)

## Co mówimy eyemind

Pociągi kursują w obie strony między Amsterdamem a Brukselą oraz między Brukselą a Paryżem. Jest też pociąg z Paryża do Lyonu oraz z Londynu do Paryża.

## Co wnioskuje eyemind

```text
Amsterdam ma połączenie z Bruksela.
Amsterdam ma połączenie z Amsterdam.
Amsterdam ma połączenie z Paryż.
Amsterdam ma połączenie z Lyon.
Londyn jest niedostępne z Amsterdamu.
```

## Co ustala dowód

Werdykt **checked** potwierdza domknięcie połączeń, w tym powrót do Amsterdamu. Tylko Londyn pozostaje niedostępny.

## Wypróbuj

```sh
node bin/eyemind.js examples/train-network-pl.le
node bin/eyemind.js --check-proof examples/proof/train-network-pl-le.jsonld examples/train-network-pl.le
```
