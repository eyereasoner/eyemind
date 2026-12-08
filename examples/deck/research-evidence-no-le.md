# Forskningsbelegg i endring

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/research-evidence-no.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/research-evidence-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/research-evidence-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/research-evidence-no-le.js) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=research-evidence-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/research-evidence-en-le)

## Spørsmålet

Et fiktivt forskerteam spør om reflekterende tak senker de høyeste innetemperaturene. En pilotstudie oppgir avkjøling, en replikasjon en uklar effekt, og en rettelse av replikasjonen til slutt avkjøling. Hvordan endres konklusjonen, og hvilke rapporter støtter hver vurdering?

## Historisk bakgrunn

Uttrykket replikasjonskrise oppsto tidlig på 2010-tallet, da forskere ble klar over at mange publiserte resultater ikke holdt ved gjentakelse. I 2015 gjentok Reproducibility Project: Psychology, koordinert av Brian Nosek, 100 studier; av 97 opprinnelige studier med signifikante effekter ble 36 % replikert med hell. Eksempelet resonnerer på samme måte om en fiktiv studie. [Replication crisis, Wikipedia](https://en.wikipedia.org/wiki/Replication_crisis)

## Hva vi forteller eyemind

Hver rapport er et datert faktum. En vurdering bruker for hver studie den siste rapporten som er publisert innen datoen, valgt med negasjon. Vurderingspraksisen teller studiene med avkjøling og med uklar effekt.

## Hva eyemind konkluderer

```text
per 2026-01-31 lyder konklusjonen om hypotesen ingen-funn.
per 2026-02-10 lyder konklusjonen om hypotesen foreløpig-støtte.
per 2026-03-10 lyder konklusjonen om hypotesen blandede-funn.
per 2026-04-10 lyder konklusjonen om hypotesen replikert-støtte.
pilotrapport gir avkjøling for takpilot per 2026-02-10.
pilotrapport gir avkjøling for takpilot per 2026-03-10.
replikasjonsrapport gir uklar-effekt for takreplikasjon per 2026-03-10.
pilotrapport gir avkjøling for takpilot per 2026-04-10.
rettelsesrapport gir avkjøling for takreplikasjon per 2026-04-10.
```

## Hva beviset viser

Resultatet **checked** bekrefter at hver vurdering valgte de riktige rapportene fra publiseringsforløpet og anvendte vurderingspraksisen på dem.

## Prøv selv

```sh
node bin/eyemind.js examples/research-evidence-no.le
node bin/eyemind.js --check-proof examples/proof/research-evidence-no-le.js examples/research-evidence-no.le
```

Flytt rettelsen til `2026-04-11`: vurderingen 10. april blir da stående på blandede-funn, og utdataene viser avvikene.
