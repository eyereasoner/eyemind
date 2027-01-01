# Forskningsbelägg som förändras

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/research-evidence-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/research-evidence-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/research-evidence-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/research-evidence-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=research-evidence-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/research-evidence-en-le)

## Frågan

Ett fiktivt forskarlag frågar om reflekterande tak sänker de högsta inomhustemperaturerna. En pilotstudie redovisar avkylning, en replikering en oklar effekt, och en rättelse av replikeringen till slut avkylning. Hur ändras bedömningen, och vilka rapporter stöder varje granskning?

## Intuitivt svar

Från ”preliminärt stöd” till ”blandade fynd”, och sedan till ”upprepat stöd”. Ett omdöme hör till ett datum. I mars
kunde man inte veta något om rättelsen i april. Varje bedömning ser alltså bara på det som fanns då. Rättelsen tar den
gamla rapportens plats men suddar inte ut den. Man kan fortfarande se varför man tvivlade i mars.

## Historisk bakgrund

Uttrycket replikeringskris myntades i början av 2010-talet, när forskare insåg att många publicerade resultat inte höll vid upprepning. År 2015 upprepade Reproducibility Project: Psychology, samordnat av Brian Nosek, 100 studier; av 97 ursprungliga studier med signifikanta effekter replikerades 36 % framgångsrikt. Exemplet resonerar på samma sätt om en fiktiv studie. [Replication crisis, Wikipedia](https://en.wikipedia.org/wiki/Replication_crisis)

## Vad vi berättar för eyemind

Varje rapport är ett daterat faktum. En granskning använder för varje studie den senaste rapporten som publicerats till dess datum, vald med negation. Granskningspolicyn räknar studierna med avkylning och med oklar effekt.

## Vad eyemind drar för slutsats

```text
per 2026-01-31 får hypotesen omdömet inga-fynd.
per 2026-02-10 får hypotesen omdömet preliminärt-stöd.
per 2026-03-10 får hypotesen omdömet blandade-fynd.
per 2026-04-10 får hypotesen omdömet replikerat-stöd.
pilotrapport ger avkylning för takpilot per 2026-02-10.
pilotrapport ger avkylning för takpilot per 2026-03-10.
replikeringsrapport ger oklar-effekt för takreplikering per 2026-03-10.
pilotrapport ger avkylning för takpilot per 2026-04-10.
rättelserapport ger avkylning för takreplikering per 2026-04-10.
```

## Vad beviset visar

Utlåtandet **checked** bekräftar att varje granskning valde rätt rapporter ur publiceringsförloppet och tillämpade granskningspolicyn på dem.

## Prova själv

```sh
node bin/eyemind.js examples/research-evidence-sv.le
node bin/eyemind.js --check-proof examples/proof/research-evidence-sv-le.jsonld examples/research-evidence-sv.le
```

Flytta rättelsen till `2026-04-11`: granskningen den 10 april stannar då vid blandade-fynd, och utdata visar avvikelserna.
