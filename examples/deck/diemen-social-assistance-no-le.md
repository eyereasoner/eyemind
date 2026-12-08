# Sosialhjelp i Diemen på logisk norsk

*Den nasjonale normen gir utgangsbeløpet. Diemen fastsetter prosentsatsen.*

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/diemen-social-assistance-no.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/diemen-social-assistance-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/diemen-social-assistance-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/diemen-social-assistance-no-le.js) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=diemen-social-assistance-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/diemen-social-assistance-nl-le)

## Spørsmålet

En fiktiv enslig person på 35 år bor i Diemen. Saken hører under
atferdskategori 2. Hvor store er reduksjonen og ytelsen i denne
modellen?

## Historisk bakgrunn

Den nederlandske deltakelsesloven (Participatiewet) fastsetter i
artikkel 21 en nasjonal norm og pålegger i artikkel 8 kommunene å gi
regler om reduksjoner. Artikkel 9 i Diemens forskrift fra 2015 knytter
den andre kategorien til 30 prosent i én måned.
[Participatiewet](https://wetten.overheid.nl/BWBR0015703/2022-04-01) · [Afstemmingsverordening Diemen 2015](https://lokaleregelgeving.overheid.nl/CVDR345917/1)

## Hva vi forteller eyemind

Skjæringsdato, kommunekode og atferdskategori står i saken. Modellen
bruker en norm på 109171 eurocent. Reduksjonen teller hundredeler av en
eurocent, så normen ganger prosentsatsen straks er et helt tall i den
valgte enheten. Artikkel 43 trekker reduksjonen fra normen i samme
enhet.

## Hva eyemind konkluderer

Kategori 2 gir **30 prosent i én måned**. Beregningen gir en reduksjon
på 32751,30 eurocent og en ytelse på 76419,70 eurocent. Med kategori 1
blir det 5 prosent og en ytelse på 103712,45 eurocent. Begge vedtakene
skal begrunnes (Awb 3:46) og gir seks uker til klage (Awb 6:7).

```text
dossier-Diemen oppfyller i modellen artikkel 21 i Participatiewet.
dossier-Diemen får etter artikkel 8 via Diemen art. 9 en reduksjon på 30 prosent i 1 måned.
dossier-Diemen får etter artikkel 43 en reduksjon på 3275130 hundredeler av en eurocent.
dossier-Diemen får etter artikkel 43 en ytelse på 7641970 hundredeler av en eurocent.
dossier-Diemen skal begrunnes på grunnlag av Awb 3:46.
dossier-Diemen har en klagefrist på 6 uker på grunnlag av Awb 6:7.
dossier-lichter oppfyller i modellen artikkel 21 i Participatiewet.
dossier-lichter får etter artikkel 8 via Diemen art. 9 en reduksjon på 5 prosent i 1 måned.
dossier-lichter får etter artikkel 43 en reduksjon på 545855 hundredeler av en eurocent.
dossier-lichter får etter artikkel 43 en ytelse på 10371245 hundredeler av en eurocent.
dossier-lichter skal begrunnes på grunnlag av Awb 3:46.
dossier-lichter har en klagefrist på 6 uker på grunnlag av Awb 6:7.
```

## Hva beviset viser

Kontrollrapporten slutter med `verdict('checked')`. Beviset fører den
valgte kommunale regelen tilbake til sted, dato og kategori og
kontrollerer deretter multiplikasjonen og subtraksjonen med hele tall.

## Prøv selv

```sh
node bin/eyemind.js examples/diemen-social-assistance-no.le
node bin/eyemind.js --check-proof examples/proof/diemen-social-assistance-no-le.js examples/diemen-social-assistance-no.le
```

Endre i scenario `Diemen` atferdskategori 2 til 1. Ytelsen blir da den
samme som i den andre saken.
