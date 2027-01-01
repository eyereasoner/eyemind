# Zmieniające się dowody naukowe

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/research-evidence-pl.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/research-evidence-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/research-evidence-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/research-evidence-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=research-evidence-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/research-evidence-en-le)

## Pytanie

Fikcyjny zespół badawczy pyta, czy odblaskowe dachy obniżają najwyższe temperatury wewnątrz budynków. Badanie pilotażowe odnotowuje chłodzenie, replikacja niejasny efekt, a korekta replikacji ostatecznie chłodzenie. Jak zmienia się ocena i które raporty wspierają każdy przegląd?

## Intuicyjna odpowiedź

Od „wstępnego poparcia” przez „mieszane wyniki” do „powtórzonego poparcia”. Ocena należy do daty. W marcu nie można
było nic wiedzieć o kwietniowej poprawce. Każda ocena patrzy więc tylko na to, co było wtedy. Poprawka zajmuje miejsce
starego raportu, ale go nie wymazuje. Nadal widać, skąd brały się wątpliwości w marcu.

## Tło historyczne

Określenie kryzys replikacji pojawiło się na początku lat 2010, gdy badacze zauważyli, że wiele opublikowanych wyników nie potwierdza się przy powtórzeniu. W 2015 roku Reproducibility Project: Psychology, koordynowany przez Briana Noska, powtórzył 100 badań; spośród 97 oryginalnych badań z istotnymi efektami 36% udało się powtórzyć. Przykład rozumuje tak samo o fikcyjnym badaniu. [Replication crisis, Wikipedia](https://en.wikipedia.org/wiki/Replication_crisis)

## Co mówimy eyemind

Każdy raport jest datowanym faktem. Przegląd używa dla każdego badania najnowszego raportu opublikowanego do jego daty, wybranego za pomocą negacji. Zasady przeglądu liczą badania z chłodzeniem i z niejasnym efektem.

## Co wnioskuje eyemind

```text
na dzień 2026-01-31 hipoteza otrzymuje ocenę brak-wyników.
na dzień 2026-02-10 hipoteza otrzymuje ocenę wstępne-poparcie.
na dzień 2026-03-10 hipoteza otrzymuje ocenę mieszane-wyniki.
na dzień 2026-04-10 hipoteza otrzymuje ocenę powtórzone-poparcie.
raport-pilotażowy dostarcza chłodzenie dla pilotaż-dachu na dzień 2026-02-10.
raport-pilotażowy dostarcza chłodzenie dla pilotaż-dachu na dzień 2026-03-10.
raport-replikacji dostarcza niejasny-efekt dla replikacja-dachu na dzień 2026-03-10.
raport-pilotażowy dostarcza chłodzenie dla pilotaż-dachu na dzień 2026-04-10.
raport-skorygowany dostarcza chłodzenie dla replikacja-dachu na dzień 2026-04-10.
```

## Co ustala dowód

Werdykt **checked** potwierdza, że każdy przegląd wybrał właściwe raporty z historii publikacji i zastosował do nich zasady przeglądu.

## Wypróbuj

```sh
node bin/eyemind.js examples/research-evidence-pl.le
node bin/eyemind.js --check-proof examples/proof/research-evidence-pl-le.jsonld examples/research-evidence-pl.le
```

Przesuń korektę na `2026-04-11`: przegląd z 10 kwietnia pozostaje wtedy przy mieszane-wyniki, a wynik zgłasza niezgodności.
