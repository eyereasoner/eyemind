# Boblen med indlejrede alternativer

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle12-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle12-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle12-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle12-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=beetle12-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-en-le)

## Spørgsmålet

Er Boblen smuk, når den grønne gren forgrener sig flere gange?

## Intuitivt svar

Ja. Forestil dig en sti, der deler sig igen og igen. Blå fører straks til “smuk”. Den grønne side deler sig tre gange
og ender otte steder, og de hedder alle “smuk”. Hvordan man end drejer, kommer man dertil. Man behøver altså ikke
kende vejen for at kende enden.

## Historisk baggrund

Gentzen beskrev, hvordan man kan slutte fra en disjunktion ved at bevise konklusionen for hvert tilfælde. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Hvad vi fortæller eyemind

Grøn forgrener sig i rar og nydelig med fire slutgrene hver. Blå og de otte slutgrene indebærer skønhed. `eller` i en konklusion siger, at mindst en af de to gælder, og `det er sikkert at` spørger, hvad der gælder i alle tilfælde.

## Hvad eyemind konkluderer

```text
% forespørgsel smuk
det er sikkert at Boblen er smuk.

% forespørgsel åbent tilfælde
det er åbent om Boblen er rar, som i [Boblen er grøn, Boblen er nydelig, Boblen er nydelig1, Boblen er nydelig11, Boblen er nydelig21, Boblen er smuk, det er aldrig tilfældet at Boblen er rar].
```

## Hvad beviset viser

Resultatet **checked** bekræfter, at hver gren, også blå, fører til konklusionen.

## Prøv selv

```sh
node bin/eyemind.js examples/beetle12-da.le
node bin/eyemind.js --check-proof examples/proof/beetle12-da-le.jsonld examples/beetle12-da.le
```
