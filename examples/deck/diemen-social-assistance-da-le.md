# Kontanthjælp i Diemen på logisk dansk

*Den nationale norm giver udgangsbeløbet. Diemen fastsætter procentsatsen.*

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/diemen-social-assistance-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/diemen-social-assistance-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/diemen-social-assistance-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/diemen-social-assistance-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=diemen-social-assistance-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/diemen-social-assistance-nl-le)

## Spørgsmålet

En fiktiv enlig person på 35 år bor i Diemen. Sagen hører under
adfærdskategori 2. Hvor store er nedsættelsen og ydelsen i denne
model?

## Intuitivt svar

Nedsættelsen er 30 procent i en måned: 327,51 € mindre, og der er 764,20 € tilbage. Den nationale lov siger, at der
skal være en nedsættelse, og overlader størrelsen til kommunen. Find altså først kommunen, slå så kategorien op i dens
egen regel, og regn først derefter. En anden kategori giver en anden procentsats ad samme vej.

## Historisk baggrund

Den nederlandske deltagelseslov (Participatiewet) fastsætter i
artikel 21 en national norm og pålægger i artikel 8 kommunerne at
fastsætte regler om nedsættelser. Artikel 9 i Diemens forordning fra
2015 knytter den anden kategori til 30 procent i en måned.
[Participatiewet](https://wetten.overheid.nl/BWBR0015703/2022-04-01) · [Afstemmingsverordening Diemen 2015](https://lokaleregelgeving.overheid.nl/CVDR345917/1)

## Hvad vi fortæller eyemind

Skæringsdato, kommunekode og adfærdskategori står i sagen. Modellen
bruger en norm på 109171 eurocent. Nedsættelsen tæller hundrededele af
en eurocent, så normen gange procentsatsen straks er et helt tal i den
valgte enhed. Artikel 43 trækker nedsættelsen fra normen i samme
enhed.

## Hvad eyemind konkluderer

Kategori 2 giver **30 procent i en måned**. Beregningen giver en
nedsættelse på 32751,30 eurocent og en ydelse på 76419,70 eurocent.
Med kategori 1 bliver det 5 procent og en ydelse på 103712,45
eurocent. Begge afgørelser skal begrundes (Awb 3:46) og giver seks uger
til klage (Awb 6:7).

```text
dossier-Diemen opfylder i modellen artikel 21 i Participatiewet.
dossier-Diemen får efter artikel 8 via Diemen art. 9 en nedsættelse på 30 procent i 1 måned.
dossier-Diemen får efter artikel 43 en nedsættelse på 3275130 hundrededele af en eurocent.
dossier-Diemen får efter artikel 43 en ydelse på 7641970 hundrededele af en eurocent.
dossier-Diemen skal begrundes på grundlag af Awb 3:46.
dossier-Diemen har en klagefrist på 6 uger på grundlag af Awb 6:7.
dossier-lichter opfylder i modellen artikel 21 i Participatiewet.
dossier-lichter får efter artikel 8 via Diemen art. 9 en nedsættelse på 5 procent i 1 måned.
dossier-lichter får efter artikel 43 en nedsættelse på 545855 hundrededele af en eurocent.
dossier-lichter får efter artikel 43 en ydelse på 10371245 hundrededele af en eurocent.
dossier-lichter skal begrundes på grundlag af Awb 3:46.
dossier-lichter har en klagefrist på 6 uger på grundlag af Awb 6:7.
```

## Hvad beviset viser

Kontrolrapporten slutter med `verdict('checked')`. Beviset fører den
valgte kommunale regel tilbage til sted, dato og kategori og
kontrollerer derefter multiplikationen og subtraktionen med hele tal.

## Prøv selv

```sh
node bin/eyemind.js examples/diemen-social-assistance-da.le
node bin/eyemind.js --check-proof examples/proof/diemen-social-assistance-da-le.jsonld examples/diemen-social-assistance-da.le
```

Ændr i scenarie `Diemen` adfærdskategori 2 til 1. Ydelsen svarer så
til ydelsen i den anden sag.
