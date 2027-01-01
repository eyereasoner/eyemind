# Wnioski o dostęp w strumieniu Jelly

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/badge-requests-pl.le) · [Dane](https://github.com/eyereasoner/eyemind/blob/main/examples/data/badge-requests-pl.ttl) · [Dane](https://github.com/eyereasoner/eyemind/blob/main/examples/data/badge-requests-pl.jelly) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/badge-requests-pl.le) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=badge-requests-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/badge-requests-en-le)

## Pytanie

Które wnioski dają dostęp do wskazanego działu?

## Intuicyjna odpowiedź

Pierwszy i trzeci. Każdy wniosek rozpatruje się osobno. Czy ta osoba ma co najmniej taki poziom, jakiego wymagają te
drzwi? Jeśli nie, drzwi pozostają zamknięte. To, czego wymagają drzwi, zapisano na liście na ścianie, a lista wisi tam
przy każdym wniosku.

## Tło historyczne

14 sierpnia 1973 roku Charles A. Walton otrzymał amerykański patent na
system, w którym detektor rozpoznaje pobliski przedmiot bez dotykania go.
Patent wymienia wśród zastosowań zamki i klucze. Czytnik identyfikatorów
przy drzwiach jest takim detektorem. Mówi tylko, kto przed nim stoi. O tym,
czy drzwi się otworzą, decydują reguły.
[US 3752960](https://patents.google.com/patent/US3752960A/en) · [Jelly](https://openreview.net/attachment?id=oxmGUVl0Zp&name=PDF_optional)

## Co mówimy eyemind

Wniosek zostaje przyjęty, jeżeli poziom karty osiąga minimum wymagane przez dział. Wymagania działu obowiązują w każdym komunikacie.

## Co wnioskuje eyemind

Wnioski Alice i Dave’a zostają przyjęte. Wnioski Boba i Erin zostają odrzucone.

```text
ex:request1 zostaje przyjęty.
ex:request2 zostaje odrzucony.
ex:request3 zostaje przyjęty.
ex:request4 zostaje odrzucony.
```

## Wypróbuj

```sh
node bin/eyemind.js --stream-messages examples/badge-requests-pl.le examples/data/badge-requests-pl.ttl examples/data/badge-requests-pl.jelly
```
