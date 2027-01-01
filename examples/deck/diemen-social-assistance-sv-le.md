# Försörjningsstöd i Diemen på logisk svenska

*Den nationella normen ger utgångsbeloppet. Diemen fastställer procentsatsen.*

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/diemen-social-assistance-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/diemen-social-assistance-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/diemen-social-assistance-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/diemen-social-assistance-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=diemen-social-assistance-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/diemen-social-assistance-nl-le)

## Frågan

En fiktiv ensamstående person på 35 år bor i Diemen. Ärendet hör till
beteendekategori 2. Hur stora är sänkningen och bidraget i den här
modellen?

## Intuitivt svar

Sänkningen är 30 procent under en månad: 327,51 € mindre, och 764,20 € blir kvar. Den nationella lagen säger att det
ska bli en sänkning och överlåter storleken åt kommunen. Ta alltså först reda på vilken kommun det är, slå sedan upp
kategorin i dess egen regel, och räkna först därefter. En annan kategori ger en annan procentsats på samma väg.

## Historisk bakgrund

Den nederländska deltagandelagen (Participatiewet) fastställer i
artikel 21 en nationell norm och ålägger i artikel 8 kommunerna att
meddela regler om sänkningar. Artikel 9 i Diemens förordning från 2015
kopplar den andra kategorin till 30 procent under en månad.
[Participatiewet](https://wetten.overheid.nl/BWBR0015703/2022-04-01) · [Afstemmingsverordening Diemen 2015](https://lokaleregelgeving.overheid.nl/CVDR345917/1)

## Vad vi berättar för eyemind

Prövningsdatum, kommunkod och beteendekategori finns i ärendet.
Modellen använder en norm på 109171 eurocent. Sänkningen räknas i
hundradelar av en eurocent, så normen gånger procentsatsen blir direkt
ett heltal i den valda enheten. Artikel 43 drar av sänkningen från
normen i samma enhet.

## Vad eyemind drar för slutsats

Kategori 2 ger **30 procent under en månad**. Beräkningen ger en
sänkning med 32751,30 eurocent och ett bidrag på 76419,70 eurocent. Med
kategori 1 blir det 5 procent och ett bidrag på 103712,45 eurocent.
Båda besluten ska motiveras (Awb 3:46) och ger sex veckor för
överklagande (Awb 6:7).

```text
dossier-Diemen uppfyller i modellen artikel 21 i Participatiewet.
dossier-Diemen får med stöd av artikel 8 via Diemen art. 9 en sänkning med 30 procent under 1 månad.
dossier-Diemen får med stöd av artikel 43 en sänkning med 3275130 hundradelar av en eurocent.
dossier-Diemen får med stöd av artikel 43 ett bidrag på 7641970 hundradelar av en eurocent.
dossier-Diemen ska motiveras med stöd av Awb 3:46.
dossier-Diemen har en överklagandefrist på 6 veckor med stöd av Awb 6:7.
dossier-lichter uppfyller i modellen artikel 21 i Participatiewet.
dossier-lichter får med stöd av artikel 8 via Diemen art. 9 en sänkning med 5 procent under 1 månad.
dossier-lichter får med stöd av artikel 43 en sänkning med 545855 hundradelar av en eurocent.
dossier-lichter får med stöd av artikel 43 ett bidrag på 10371245 hundradelar av en eurocent.
dossier-lichter ska motiveras med stöd av Awb 3:46.
dossier-lichter har en överklagandefrist på 6 veckor med stöd av Awb 6:7.
```

## Vad beviset visar

Kontrollrapporten slutar med `verdict('checked')`. Beviset för
tillbaka den valda kommunala regeln på plats, datum och kategori och
kontrollerar sedan multiplikationen och subtraktionen med heltal.

## Prova själv

```sh
node bin/eyemind.js examples/diemen-social-assistance-sv.le
node bin/eyemind.js --check-proof examples/proof/diemen-social-assistance-sv-le.jsonld examples/diemen-social-assistance-sv.le
```

Ändra i scenario `Diemen` beteendekategori 2 till 1. Bidraget blir då
detsamma som för det andra ärendet.
