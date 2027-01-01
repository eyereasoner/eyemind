# Odstąpienie od zakupu w internecie

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/consumer-withdrawal-pl.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/consumer-withdrawal-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/consumer-withdrawal-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/consumer-withdrawal-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=consumer-withdrawal-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/consumer-withdrawal-en-le)

## Pytanie

Zgodnie z unijną dyrektywą w sprawie praw konsumentów ten, kto kupuje na odległość, może odstąpić od umowy w ciągu 14 dni bez podania przyczyny. Sklep internetowy otrzymuje siedem odstąpień. Kiedy kończy się każdy termin, które odstąpienia są skuteczne, które zamówienia nie mają prawa odstąpienia, i co sklep musi zwrócić i do kiedy?

## Intuicyjna odpowiedź

Trzy odstąpienia się liczą, kurtka jest o dwa dni spóźniona, a trzy zamówienia nie dają tego prawa wcale. Pomyśl o
minutniku na 14 dni. Przy rzeczach rusza, gdy dotrą do domu. Przy ekspresie do kawy chodził dłużej, bo sklep
powiedział o tym prawie dopiero w kwietniu. Pierścionka z grawerem, otwartego kremu i skończonej naprawy nie da się
sprzedać jeszcze raz. Tam minutnik nigdy nie rusza.

## Tło historyczne

Dyrektywa z 2011 roku połączyła w jednym akcie zasady sprzedaży na odległość i poza lokalem przedsiębiorstwa, uchylając dyrektywy 97/7/WE i 85/577/EWG. Jej przepisy o odstąpieniu dają przykładowi terminy, wyjątki i obowiązki zwrotu. [Directive 2011/83/EU](https://eur-lex.europa.eu/eli/dir/2011/83/oj)

## Co mówimy eyemind

Każda reguła to jeden przepis: początek terminu (art. 9 ust. 2), koniec 14 dni kalendarzowych później (art. 9 ust. 1), spóźniona informacja (art. 10 ust. 2), wyłączenia (art. 16), skuteczność (art. 11 ust. 2) i zwrot jako suma wszystkich kwot (art. 13).

## Co wnioskuje eyemind

```text
termin odstąpienia od zamówienie-słuchawek kończy się w dniu 2026-03-18.
termin odstąpienia od zamówienie-kurtki kończy się w dniu 2026-03-18.
termin odstąpienia od zamówienie-kursu-językowego kończy się w dniu 2026-03-16.
termin odstąpienia od zamówienie-ekspresu-do-kawy kończy się w dniu 2026-04-24.
prawo odstąpienia od naprawa-kotła jest wyłączone przez artykuł 16(a).
prawo odstąpienia od zamówienie-grawerowanego-pierścionka jest wyłączone przez artykuł 16(c).
prawo odstąpienia od zamówienie-kremu-do-twarzy jest wyłączone przez artykuł 16(e).
odstąpienie od zamówienie-słuchawek jest skuteczne.
odstąpienie od zamówienie-ekspresu-do-kawy jest skuteczne.
odstąpienie od zamówienie-kursu-językowego jest skuteczne.
odstąpienie od zamówienie-kurtki jest spóźnione.
przedsiębiorca musi zwrócić 125 za zamówienie-słuchawek najpóźniej w dniu 2026-03-29.
przedsiębiorca musi zwrócić 210 za zamówienie-ekspresu-do-kawy najpóźniej w dniu 2026-05-04.
przedsiębiorca musi zwrócić 300 za zamówienie-kursu-językowego najpóźniej w dniu 2026-03-24.
przedsiębiorca może wstrzymać zwrot za zamówienie-ekspresu-do-kawy.
```

## Co ustala dowód

Werdykt **checked** potwierdza każdy termin, wyłączenie i zwrot na podstawie podanych faktów oraz to, że nie odnotowano odesłania ekspresu do kawy.

## Wypróbuj

```sh
node bin/eyemind.js examples/consumer-withdrawal-pl.le
node bin/eyemind.js --check-proof examples/proof/consumer-withdrawal-pl-le.jsonld examples/consumer-withdrawal-pl.le
```

Dodaj, że towary z `zamówienie-ekspresu-do-kawy` odesłano w dniu `2026-04-25`: sklep nie może wtedy dłużej wstrzymywać zwrotu.
