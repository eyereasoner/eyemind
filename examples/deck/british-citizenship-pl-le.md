# Obywatelstwo brytyjskie

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/british-citizenship-pl.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/british-citizenship-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/british-citizenship-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/british-citizenship-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=british-citizenship-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/british-citizenship-en-le)

## Pytanie

Sekcja 1 British Nationality Act 1981 nadaje obywatelstwo brytyjskie osobie urodzonej w Zjednoczonym Królestwie po wejściu ustawy w życie, jeżeli rodzic był wtedy obywatelem lub miał tam stały pobyt. Podrzutek jest traktowany tak samo, chyba że przeprowadzono przeciwdowód. Które z dziesięciu osób mają obywatelstwo?

## Intuicyjna odpowiedź

Anna, Ben i Ewa na mocy tych reguł, a Gwen miała je już wcześniej. Obywatelstwo przekazuje się jak pochodnię. Farid
był osiedlony, więc Anna ma obywatelstwo, a zatem i jej syn Ben. Ewę znaleziono jako niemowlę i nikt nie wykazał, że
jest inaczej, więc wątpliwość przemawia na jej korzyść. W sprawie Finna to wykazano. Pozostałym czegoś brakuje:
urodzenie przed wejściem ustawy w życie, urodzenie za granicą albo rodzic, który osiedlił się za późno.

## Tło historyczne

Główne przepisy ustawy weszły w życie 1 stycznia 1983 roku. W 1986 roku Sergot, Sadri, Kowalski, Kriwaczek, Hammond i Cory opublikowali jej formalizację jako program logiczny. Przykład idzie za tą pracą w Logical English, rozwijanym przez Kowalskiego i jego współpracowników. [Home Office, history of nationality law](https://www.gov.uk/government/publications/historical-background-information-on-nationality/historical-background-information-on-nationality-accessible) · [The British Nationality Act as a Logic Program](https://doi.org/10.1145/5689.5920)

## Co mówimy eyemind

Każdy ustęp sekcji 1 jest jedną regułą. Rodzic kwalifikuje się jako obywatel albo jako osoba ze stałym pobytem najpóźniej w dniu urodzenia; wcięcie grupuje te alternatywy. Gwen ma obywatelstwo na podstawie wcześniejszego prawa, podane jako fakt.

## Co wnioskuje eyemind

```text
Ewa ma obywatelstwo brytyjskie.
Gwen ma obywatelstwo brytyjskie.
Anna ma obywatelstwo brytyjskie.
Ben ma obywatelstwo brytyjskie.
Farid jest kwalifikującym się rodzicem dla Anna.
Gwen jest kwalifikującym się rodzicem dla Hugo.
Anna jest kwalifikującym się rodzicem dla Ben.
Anna jest kwalifikującym się rodzicem dla Jo.
```

## Co ustala dowód

Werdykt **checked** potwierdza, że każde obywatelstwo wynika z jednej z dwóch reguł, Bena przez wyprowadzone obywatelstwo Anny, i że dla Ewy nie odnotowano przeciwdowodu.

## Wypróbuj

```sh
node bin/eyemind.js examples/british-citizenship-pl.le
node bin/eyemind.js --check-proof examples/proof/british-citizenship-pl-le.jsonld examples/british-citizenship-pl.le
```

Zmień datę pobytu Iwana na `1999-01-01`: Dara otrzymuje wtedy obywatelstwo, a wynik zgłasza niezgodność z oczekiwanymi odpowiedziami.
