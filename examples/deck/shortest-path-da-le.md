# Hurtigste ruter

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/shortest-path-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/shortest-path-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/shortest-path-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/shortest-path-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=shortest-path-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/shortest-path-en-le)

## Spørgsmålet

Hvilke ruter fra atrium til havnen er hurtigst?

## Intuitivt svar

To er lige hurtige: gennem biblioteket og gennem haven, ti minutter hver. Den direkte vej ser kortere ud, men tager
femten. Sammenlign alle ruter, og behold dem, som ingen anden slår. Vejen tilbage betyder ikke noget, for at gå i ring
sparer aldrig tid.

## Historisk baggrund

Dijkstra undersøgte i 1959 korteste ruter i vægtede grafer. En lille øvre grænse gør det her muligt at opregne ruterne. [Edsger W. Dijkstra (1959)](https://www.cs.utexas.edu/~EWD/ewd08xx/EWD841a.PDF)

## Hvad vi fortæller eyemind

Hver rute bruger højst fire veje og vender ikke tilbage til starten. Den direkte vej tager femten minutter.

## Hvad eyemind konkluderer

```text
[atrium, biblioteket, havnen] er en af de hurtigste ruter fra atrium til havnen på 10 minutter.
[atrium, haven, havnen] er en af de hurtigste ruter fra atrium til havnen på 10 minutter.
```

## Hvad beviset viser

Resultatet **checked** bekræfter to ruter på ti minutter, via biblioteket og via haven.

## Prøv selv

```sh
node bin/eyemind.js examples/shortest-path-da.le
node bin/eyemind.js --check-proof examples/proof/shortest-path-da-le.jsonld examples/shortest-path-da.le
```
