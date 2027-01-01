# Pomoc społeczna w Diemen w Logicznym Polskim

*Norma krajowa daje kwotę wyjściową. Diemen ustala odsetek.*

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/diemen-social-assistance-pl.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/diemen-social-assistance-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/diemen-social-assistance-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/diemen-social-assistance-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=diemen-social-assistance-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/diemen-social-assistance-nl-le)

## Pytanie

Fikcyjna osoba samotna w wieku 35 lat mieszka w Diemen. Sprawa należy
do kategorii zachowania 2. Ile wynoszą obniżenie i świadczenie w tym
modelu?

## Intuicyjna odpowiedź

Obniżenie wynosi 30 procent przez jeden miesiąc: o 327,51 € mniej, a zostaje 764,20 €. Ustawa krajowa mówi, że
obniżenie musi być, a jego wysokość pozostawia gminie. Najpierw więc ustal gminę, potem znajdź kategorię w jej
przepisie, a dopiero na końcu licz. Inna kategoria tą samą drogą daje inny procent.

## Tło historyczne

Niderlandzka ustawa o partycypacji (Participatiewet) ustala w
artykule 21 normę krajową i zobowiązuje gminy w artykule 8 do
wydania przepisów o obniżeniach. Artykuł 9 regulaminu Diemen z 2015
roku wiąże drugą kategorię z 30 procentami na jeden miesiąc.
[Participatiewet](https://wetten.overheid.nl/BWBR0015703/2022-04-01) · [Afstemmingsverordening Diemen 2015](https://lokaleregelgeving.overheid.nl/CVDR345917/1)

## Co mówimy eyemind

Data oceny, kod gminy i kategoria zachowania znajdują się w sprawie.
Model używa normy 109171 eurocentów. Obniżenie liczy setne eurocenta,
więc norma razy odsetek od razu jest liczbą całkowitą w wybranej
jednostce. Artykuł 43 odejmuje obniżenie od normy w tej samej
jednostce.

## Co wnioskuje eyemind

Kategoria 2 daje **30 procent na jeden miesiąc**. Obliczenie daje
obniżenie o 32751,30 eurocenta i świadczenie 76419,70 eurocenta. Przy
kategorii 1 jest to 5 procent i świadczenie 103712,45 eurocenta. Obie
decyzje wymagają uzasadnienia (Awb 3:46) i dają sześć tygodni na
sprzeciw (Awb 6:7).

```text
dossier-Diemen spełnia w modelu artykuł 21 ustawy Participatiewet.
dossier-Diemen otrzymuje na mocy artykułu 8 poprzez Diemen art. 9 obniżenie o 30 procent na 1 miesiąc.
dossier-Diemen otrzymuje na mocy artykułu 43 obniżenie o 3275130 setnych eurocenta.
dossier-Diemen otrzymuje na mocy artykułu 43 świadczenie 7641970 setnych eurocenta.
dossier-Diemen musi zostać uzasadniona na podstawie Awb 3:46.
dossier-Diemen ma termin sprzeciwu 6 tygodni na podstawie Awb 6:7.
dossier-lichter spełnia w modelu artykuł 21 ustawy Participatiewet.
dossier-lichter otrzymuje na mocy artykułu 8 poprzez Diemen art. 9 obniżenie o 5 procent na 1 miesiąc.
dossier-lichter otrzymuje na mocy artykułu 43 obniżenie o 545855 setnych eurocenta.
dossier-lichter otrzymuje na mocy artykułu 43 świadczenie 10371245 setnych eurocenta.
dossier-lichter musi zostać uzasadniona na podstawie Awb 3:46.
dossier-lichter ma termin sprzeciwu 6 tygodni na podstawie Awb 6:7.
```

## Co ustala dowód

Raport sprawdzenia kończy się `verdict('checked')`. Dowód wywodzi
wybraną regułę gminną z miejsca, daty i kategorii, a następnie sprawdza
mnożenie i odejmowanie na liczbach całkowitych.

## Wypróbuj

```sh
node bin/eyemind.js examples/diemen-social-assistance-pl.le
node bin/eyemind.js --check-proof examples/proof/diemen-social-assistance-pl-le.jsonld examples/diemen-social-assistance-pl.le
```

W scenariuszu `Diemen` zmień kategorię zachowania 2 na 1. Świadczenie
jest wtedy takie samo jak w drugiej sprawie.
