# Försök med inkomsttillägg

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/pilot-allowance-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/pilot-allowance-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/pilot-allowance-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/pilot-allowance-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=pilot-allowance-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/pilot-allowance-nl-le)

## Frågan

Hur stort är tillägget under inkomstgränsen? Vad händer vid själva gränsen?

## Intuitivt svar

Man får det som fattas upp till gränsen, här 12345,68 eurocent, och precis vid gränsen ingenting. Det är som att fylla
ett glas upp till ett streck: man häller i det som fattas. Är glaset redan fullt till strecket finns inget att hälla,
och ansökan avslås. eyemind räknar i hundradelar av en cent, så att inget går förlorat när man avrundar.

## Historisk bakgrund

Den nederländska deltagandelagen från 2015 ger tillskott upp till ett socialt minimum. Det fiktiva exemplet visar beräkningen med en fast gräns. [Participatiewet](https://nl.wikipedia.org/wiki/Participatiewet)

## Vad vi berättar för eyemind

Gränsen är 200000 eurocent. Inkomst och tillägg anges i hundradelar av en cent för att subtraktionen ska bli exakt.

## Vad eyemind drar för slutsats

```text
testansökan får beslutet beviljad.
gränsfall får beslutet avslagen.
testansökan får ett tillägg på 1234568 hundradelar av en eurocent.
gränsfall får ett tillägg på 0 hundradelar av en eurocent.
```

## Vad beviset visar

Utlåtandet **checked** bekräftar 12345,68 eurocent för testansökan och ett tillägg på noll vid gränsen.

## Prova själv

```sh
node bin/eyemind.js examples/pilot-allowance-sv.le
node bin/eyemind.js --check-proof examples/proof/pilot-allowance-sv-le.jsonld examples/pilot-allowance-sv.le
```
