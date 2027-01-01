# Częściowe warunki z dowodem w logicznym polskim

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/partial-conditions-proof-pl.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/partial-conditions-proof-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/partial-conditions-proof-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/partial-conditions-proof-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=partial-conditions-proof-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/partial-conditions-proof-nl-le)

## Pytanie

Aby otrzymać fikcyjną kartę zniżkową, trzeba mieć ponad 65 lat w dniu
1 lipca 2026 i zarobić w 2025 roku mniej niż 20 000 €. Czy można to wykazać,
zachowując prywatność?

## Intuicyjna odpowiedź

Tak. Coś można wykazać na dwa sposoby: położyć dane na stole albo przynieść potwierdzenie od kogoś, kto je widział.
Ada pokazuje datę urodzenia i dochód. Bo pokazuje tylko dwie kartki: „ponad 65” i „poniżej granicy”. Oba wnioski
spełniają warunki, a o Bo nie wiemy nic więcej. Kartki muszą oczywiście dotyczyć Bo i właśnie tych warunków.

## Tło historyczne

W 1982 roku Andrew Yao zapytał, jak dwaj milionerzy mogą ustalić, który z
nich jest bogatszy, nie zdradzając sobie, ile mają. Z tej zagadki wyrosły
badania nad obliczeniami na liczbach, które pozostają tajne. Pytanie Bo ma
tę samą postać. Czy ukryty dochód jest poniżej granicy, a ukryta data
urodzenia przypada przed określonym dniem?
[Yao's Millionaires' problem](https://en.wikipedia.org/wiki/Yao%27s_Millionaires%27_problem) · [W3C, predicate proofs](https://www.w3.org/TR/vc-imp-guide/#predicate-proofs)

## Co mówimy eyemind

Ada przekazuje eyemind swoją datę urodzenia i dochód. Bo przekazuje dwa
dowody weryfikatorowi. Od Bo eyemind otrzymuje tylko dwa potwierdzenia.
Demonstracja używa do tego fikcyjnych faktów testowych.

Każdy warunek ma nazwę. Ta sama reguła karty pyta dla Ady i dla Bo, czy oba
warunki zostały wykazane. Dla każdego warunku podstawą może być obliczenie
lub potwierdzenie.

## Co wnioskuje eyemind

Zarówno Ada, jak i Bo spełniają warunki. Odpowiedzi wskazują dane użyte dla
Ady oraz dwa potwierdzenia dla Bo.

```text
wniosek-Ada od Ada wykazuje ponad-65 poprzez data-urodzenia.
wniosek-Ada od Ada wykazuje dochód-poniżej-granicy poprzez dane-o-dochodzie.
wniosek-Bo od Bo wykazuje ponad-65 poprzez potwierdzenie-dowodu.
wniosek-Bo od Bo wykazuje dochód-poniżej-granicy poprzez potwierdzenie-dowodu.
wniosek-Ada od Ada spełnia warunki karty zniżkowej.
wniosek-Bo od Bo spełnia warunki karty zniżkowej.
```

## Co ustala dowód

Raport podaje `verdict('checked')`. eyemind sprawdza obliczenia dla Ady oraz
to, czy potwierdzenia dla Bo pasują do jego wniosku i obu testów.
Kryptograficzne sprawdzenie należy do zewnętrznego weryfikatora.

## Wypróbuj

```sh
node bin/eyemind.js examples/partial-conditions-proof-pl.le
node bin/eyemind.js --check-proof examples/proof/partial-conditions-proof-pl-le.jsonld examples/partial-conditions-proof-pl.le
```

Usuń potwierdzenie dochodu dla Bo. Wtedy warunki spełnia już tylko Ada.
