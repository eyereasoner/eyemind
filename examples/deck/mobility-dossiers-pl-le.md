# Teczki mobilności

*Jeden model oceny dla zastrzeżonego miejsca parkingowego i Europejskiej Karty Niepełnosprawności.*

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/mobility-dossiers-pl.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/mobility-dossiers-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/mobility-dossiers-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/mobility-dossiers-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=mobility-dossiers-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/mobility-dossiers-nl-le)

## Pytanie

Jakie wyniki mobilności zawiera każda teczka? Do jakiego świadczenia teczka
jest uprawniona według reguł demonstracyjnych? Którego wymaganego wyniku
brakuje?

## Intuicyjna odpowiedź

Każda teczka ma własne wyniki i to one decydują, które świadczenie pasuje. Świadczenie to lista wymagań, każde z
wartością minimalną. Połóż teczkę obok listy. Jeśli wynik jest za niski, odpowiedź brzmi „nie”. Jeśli wyniku
*brakuje*, nie jest to „nie”, lecz „niepełne”, i podano, który wynik jest jeszcze potrzebny.

## Tło historyczne

Zalecenie UE z 1998 roku położyło podstawy pod wzajemne uznawanie kart
parkingowych dla osób z niepełnosprawnościami. Dyrektywa (UE) 2024/2841
wprowadziła Europejską Kartę Niepełnosprawności i odnowioną Europejską Kartę
Parkingową. Demonstracja używa fikcyjnych wyników i progów, aby pokazać, jak
jeden model oceny może obsłużyć kilka świadczeń.
[Dyrektywa (UE) 2024/2841](https://eur-lex.europa.eu/eli/dir/2024/2841/oj/nld)

## Co mówimy eyemind

Każdy scenariusz zawiera jedną fikcyjną teczkę z co najwyżej jednym wynikiem
na obszar. Kryteria wiążą świadczenie z obszarem i minimalnym wynikiem.
Świadczenia i ich wymagania są faktami, więc te same reguły mogą ocenić inne
świadczenie, gdy tylko doda się dla niego kryteria. Teczki, wyniki i progi są
wymyślone na potrzeby demonstracji.

| Obszar | Zastrzeżone miejsce parkingowe | Europejska Karta Niepełnosprawności |
| --- | ---: | ---: |
| Dystans marszu | 3 | |
| Samodzielne przemieszczanie się | 2 | 2 |
| Korzystanie z transportu | | 2 |

Teczka jest niekompletna, gdy tylko brakuje wymaganego wyniku. W kompletnej
teczce wystarczy jeden wynik poniżej progu, by ocena brzmiała
`nieuprawniona`. Gdy wszystkie wymagane wyniki osiągają próg, ocena brzmi
`uprawniona`.

## Co wnioskuje eyemind

```text
% zapytanie wyniki w scenariuszu dossier-Milan
dossier-Milan ma w zakresie dystans marszu wynik 4.
dossier-Milan ma w zakresie samodzielne przemieszczanie się wynik 3.

% zapytanie ocena w scenariuszu dossier-Milan
dossier-Milan otrzymuje dla Europejska Karta Niepełnosprawności ocenę niekompletna.
dossier-Milan otrzymuje dla zastrzeżone miejsce parkingowe ocenę uprawniona.

% zapytanie brakujące-wyniki w scenariuszu dossier-Milan
dossier-Milan jest niekompletna dla Europejska Karta Niepełnosprawności w zakresie korzystanie z transportu.
```

## Co ustala dowód

Raport podaje **checked**. Dowód uzasadnia wyniki, oceny i brakujące dane,
które wynikają z podanych kryteriów demonstracyjnych i scenariuszy.

## Wypróbuj

```sh
node bin/eyemind.js examples/mobility-dossiers-pl.le
node bin/eyemind.js --check-proof examples/proof/mobility-dossiers-pl-le.jsonld examples/mobility-dossiers-pl.le
```
