# Passerkort i en Jelly-ström

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/badge-requests-sv.le) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/badge-requests-sv.ttl) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/badge-requests-sv.jelly) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/badge-requests-sv.le) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=badge-requests-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/badge-requests-en-le)

## Frågan

Vilka begäranden ger tillträde till den önskade avdelningen?

## Intuitivt svar

Den första och den tredje. Varje begäran ses för sig. Har den här personen minst den nivå som den här dörren kräver?
Om inte förblir dörren stängd. Vad en dörr kräver står på en lista på väggen, och den hänger kvar för varje begäran.

## Historisk bakgrund

Den 14 augusti 1973 fick Charles A. Walton ett amerikanskt patent på ett
system där en detektor känner igen ett föremål i närheten utan att röra det.
Patentet nämner lås och nycklar bland användningarna. En kortläsare vid en
dörr är en sådan detektor. Den säger bara vem som står där. Om dörren öppnas
avgör reglerna.
[US 3752960](https://patents.google.com/patent/US3752960A/en) · [Jelly](https://openreview.net/attachment?id=oxmGUVl0Zp&name=PDF_optional)

## Vad vi berättar för eyemind

En begäran godkänns om passerkortets nivå når avdelningens miniminivå. Kraven gäller för varje meddelande.

## Vad eyemind drar för slutsats

Alice och Dave får tillträde. Bob och Erin får avslag.

```text
ex:request1 godkänns.
ex:request2 avslås.
ex:request3 godkänns.
ex:request4 avslås.
```

## Prova själv

```sh
node bin/eyemind.js --stream-messages examples/badge-requests-sv.le examples/data/badge-requests-sv.ttl examples/data/badge-requests-sv.jelly
```
