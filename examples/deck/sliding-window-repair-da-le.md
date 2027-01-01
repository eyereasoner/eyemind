# Konfliktløsning i et glidende vindue

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/sliding-window-repair-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/sliding-window-repair-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/sliding-window-repair-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/sliding-window-repair-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=sliding-window-repair-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/sliding-window-repair-en-le)

## Spørgsmålet

Hvilke beskeder kommer ind i eller falder ud af vinduet? Hvornår er dørens tilstand afgjort?

## Intuitivt svar

Besked 5 og 6 kommer ind, 2 og 3 falder ud, og fra 5 er døren lukket. Vinduet viser tre beskeder. Når der kommer en
ny, falder den ældste ud. Modsiger de hinanden, vinder den med højest prioritet. Er de lige stærke, som ved 4, gætter
systemet ikke. Det siger, at det ikke ved det endnu.

## Historisk baggrund

Omkring 2003 opstod systemer som Aurora, der besvarer spørgsmål om data, som
bliver ved med at komme. Sådan en strøm har ingen ende, så systemet ser kun
på et stykke ad gangen. Et glidende vindue er sådan et stykke. Den nyeste
besked kommer ind, og den ældste falder ud. Denne dørovervågning husker på
den måde de seneste tre beskeder.
[Data stream management system](https://en.wikipedia.org/wiki/Data_stream_management_system)

## Hvad vi fortæller eyemind

Hvert vindue gemmer tre beskeder. Alle tilstande med højeste prioritet er kandidater. Lige prioritet giver et uafgjort resultat.

## Hvad eyemind konkluderer

```text
vindue 5 markerer besked 5 som tilføjet.
vindue 6 markerer besked 6 som tilføjet.
vindue 5 markerer besked 2 som udløbet.
vindue 6 markerer besked 3 som udløbet.
vindue 4 har modstridende målinger.
vindue 5 har modstridende målinger.
vindue 5 får vurderingen lukket.
vindue 6 får vurderingen lukket.
vindue 4 får vurderingen uafgjort.
```

## Hvad beviset viser

Resultatet **checked** bekræfter uafgjort i vindue 4, lukket dør fra vindue 5 og at den åbne måling udløber i vindue 6.

## Prøv selv

```sh
node bin/eyemind.js examples/sliding-window-repair-da.le
node bin/eyemind.js --check-proof examples/proof/sliding-window-repair-da-le.jsonld examples/sliding-window-repair-da.le
```
