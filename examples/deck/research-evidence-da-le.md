# Forskningsbelæg i udvikling

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/research-evidence-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/research-evidence-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/research-evidence-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/research-evidence-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=research-evidence-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/research-evidence-en-le)

## Spørgsmålet

Et fiktivt forskerhold spørger, om reflekterende tage sænker de højeste indendørstemperaturer. Et pilotstudie angiver afkøling, en replikation en uklar effekt, og en rettelse af replikationen til sidst afkøling. Hvordan ændres konklusionen, og hvilke rapporter understøtter hver vurdering?

## Intuitivt svar

Fra “foreløbig støtte” til “blandede fund” og så til “gentaget støtte”. En vurdering hører til en dato. I marts kunne
man ikke vide noget om rettelsen i april. Hver vurdering ser altså kun på det, der var dengang. Rettelsen træder i
stedet for den gamle rapport, men visker den ikke ud. Man kan stadig se, hvorfor man tvivlede i marts.

## Historisk baggrund

Udtrykket replikationskrise opstod i begyndelsen af 2010'erne, da forskere blev opmærksomme på, at mange offentliggjorte resultater ikke holdt ved gentagelse. I 2015 gentog Reproducibility Project: Psychology, koordineret af Brian Nosek, 100 undersøgelser; af 97 oprindelige undersøgelser med signifikante effekter blev 36 % replikeret med held. Eksemplet ræsonnerer på samme måde om en fiktiv undersøgelse. [Replication crisis, Wikipedia](https://en.wikipedia.org/wiki/Replication_crisis)

## Hvad vi fortæller eyemind

Hver rapport er et dateret faktum. En vurdering bruger for hver undersøgelse den seneste rapport, der er udgivet til dens dato, valgt med negation. Vurderingspraksis tæller undersøgelserne med afkøling og med uklar effekt.

## Hvad eyemind konkluderer

```text
per 2026-01-31 lyder konklusionen om hypotesen ingen-fund.
per 2026-02-10 lyder konklusionen om hypotesen foreløbig-støtte.
per 2026-03-10 lyder konklusionen om hypotesen blandede-fund.
per 2026-04-10 lyder konklusionen om hypotesen replikeret-støtte.
pilotrapport giver afkøling for tagpilot per 2026-02-10.
pilotrapport giver afkøling for tagpilot per 2026-03-10.
replikationsrapport giver uklar-effekt for tagreplikation per 2026-03-10.
pilotrapport giver afkøling for tagpilot per 2026-04-10.
rettelsesrapport giver afkøling for tagreplikation per 2026-04-10.
```

## Hvad beviset viser

Resultatet **checked** bekræfter, at hver vurdering valgte de rigtige rapporter fra udgivelsesforløbet og anvendte vurderingspraksis på dem.

## Prøv selv

```sh
node bin/eyemind.js examples/research-evidence-da.le
node bin/eyemind.js --check-proof examples/proof/research-evidence-da-le.jsonld examples/research-evidence-da.le
```

Flyt rettelsen til `2026-04-11`: vurderingen den 10. april forbliver så blandede-fund, og outputtet viser afvigelserne.
