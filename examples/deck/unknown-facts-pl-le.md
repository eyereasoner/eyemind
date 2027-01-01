# Nieznane fakty w Logicznym Polskim

*Puste pole i potwierdzony brak mają każde swoje własne znaczenie.*

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/unknown-facts-pl.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/unknown-facts-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/unknown-facts-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/unknown-facts-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=unknown-facts-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/unknown-facts-nl-le)

## Pytanie

Rejestr pilotażowy potwierdza, że nie ma decyzji. Czynsz wnioskodawcy
i czynsz partnera są wciąż nieznane. Jakie wyniki możemy już obliczyć?

## Intuicyjna odpowiedź

Dwa. „Fałsz i coś nieznanego” to fałsz, czymkolwiek okaże się to nieznane. „Prawda lub coś nieznanego” to prawda.
Pozostałe dziesięć musi czekać na czynsz, a przy każdym podano, na który. Brak decyzji nie jest luką: rejestr
potwierdza, że jej nie ma, a to już wiemy.

## Tło historyczne

Jan Łukasiewicz opublikował w 1920 roku pierwszą jawnie sformułowaną logikę
trójwartościową. W 1938 roku Stephen Kleene użył trzeciej wartości dla tego,
czego żaden algorytm nie może rozstrzygnąć jako prawdy lub fałszu. W jego
mocnej logice prawda LUB nieznane daje prawdę, a fałsz I nieznane daje
fałsz. SQL używa części tej logiki w porównaniach z NULL. Ten przykład
rozstrzyga koniunkcję i alternatywę w ten sam sposób, gdy czynsz jest
nieznany.
[Three-valued logic](https://en.wikipedia.org/wiki/Three-valued_logic) · [Many-valued logic](https://plato.stanford.edu/entries/logic-manyvalued/)

## Co mówimy eyemind

Pole może zawierać wartość albo być wyraźnie zarejestrowane jako
nieobecne. Pole bez żadnego z tych dwóch wpisów jest nieznane. Test
czynszu porównuje czynsz z liczbą 500. Cztery kombinacje używają
ponadto porównania znanej nazwy sprawy z nią samą lub jego zaprzeczenia.
W koniunkcji rozstrzyga fałszywa prawa wartość, w alternatywie
rozstrzyga prawdziwa prawa wartość.

## Co wnioskuje eyemind

Otwarta sprawa ma dwa ostateczne wyniki logiczne. Koniunkcja z fałszem
daje fałsz, a alternatywa z prawdą daje prawdę. Pozostałe dziesięć
wyników wskazuje brakujące dane. Porównanie z czynszem partnera wskazuje
oba pola czynszu. W drugiej sprawie oba czynsze wynoszą 650, więc
podwyżka daje 750, a porównanie obu czynszów jest prawdziwe.

```text
% zapytanie status-rejestru w scenariuszu pola-otwarte
sprawa-otwarta ma dla decyzja status rejestru nieobecne.
sprawa-otwarta ma dla kod-partnera status rejestru znane.
sprawa-otwarta ma dla czynsz status rejestru nieznane.
sprawa-otwarta ma dla czynsz-partnera status rejestru nieznane.

% zapytanie wartości w scenariuszu pola-otwarte
sprawa-otwarta otrzymuje dla wysoki-i-fałsz wartość fałsz.
sprawa-otwarta otrzymuje dla wysoki-lub-prawda wartość prawda.

% zapytanie wartości w scenariuszu pola-wypełnione
sprawa-wypełniona otrzymuje dla czynsz-wysoki wartość prawda.
sprawa-wypełniona otrzymuje dla czynsz-podwyższony wartość 750.
```

## Co ustala dowód

Raport sprawdzenia kończy się na `verdict('checked')`. Sprawdzający kontroluje, jakie pola
zawiera sprawa i które obliczenia od nich zależą. Rozstrzygająca
wartość koniunkcji i alternatywy znajduje się w dowodzie, nawet gdy
czynsz pozostaje otwarty.

## Wypróbuj

```sh
node bin/eyemind.js examples/unknown-facts-pl.le
node bin/eyemind.js --check-proof examples/proof/unknown-facts-pl-le.jsonld examples/unknown-facts-pl.le
```

Podaj otwartej sprawie kwotę czynszu. Wtedy wynikają z niej między
innymi klasa czynszu i podwyżka. Porównanie z partnerem nadal wymaga
czynszu partnera.
