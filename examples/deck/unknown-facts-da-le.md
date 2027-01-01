# Ukendte fakta i Logisk dansk

*Et tomt felt og et bekræftet fravær har hver sin betydning.*

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/unknown-facts-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/unknown-facts-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/unknown-facts-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/unknown-facts-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=unknown-facts-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/unknown-facts-nl-le)

## Spørgsmålet

Forsøgsregistret bekræfter, at der ikke er nogen afgørelse. Ansøgerens
husleje og partnerens husleje er stadig ukendte. Hvilke udfald kan vi
allerede beregne?

## Intuitivt svar

To. “Falsk og noget ukendt” er falsk, hvad det ukendte end viser sig at være. “Sand eller noget ukendt” er sand. De
andre ti må vente på en husleje, og hvert af dem siger hvilken. Afgørelsen, der mangler, er ikke et hul: registret
bekræfter, at den ikke findes, og det ved vi altså.

## Historisk baggrund

Jan Łukasiewicz offentliggjorde i 1920 den første udtrykkelige treværdige
logik. I 1938 brugte Stephen Kleene en tredje værdi for det, som ingen
algoritme kan afgøre som sandt eller falsk. I hans stærke logik er sand
ELLER ukendt sand, og falsk OG ukendt falsk. SQL bruger en del af den logik
til sammenligninger med NULL. Dette eksempel afgør en konjunktion og en
disjunktion på samme måde, når huslejen er ukendt.
[Three-valued logic](https://en.wikipedia.org/wiki/Three-valued_logic) · [Many-valued logic](https://plato.stanford.edu/entries/logic-manyvalued/)

## Hvad vi fortæller eyemind

Et felt kan indeholde en værdi eller udtrykkeligt være registreret som
fraværende. Et felt uden nogen af de to registreringer er ukendt.
Huslejetesten sammenligner huslejen med 500. Fire kombinationer bruger
desuden en sammenligning af det kendte sagsnavn med sig selv eller dens
negation. I en konjunktion afgør en falsk højreværdi, i en disjunktion
afgør en sand højreværdi.

## Hvad eyemind konkluderer

Den åbne sag har to endelige logiske udfald. Konjunktionen med falsk
giver falsk, og disjunktionen med sand giver sand. De øvrige ti udfald
nævner de manglende oplysninger. Sammenligningen med partnerhuslejen
nævner begge huslejefelter. I den anden sag er begge huslejer 650, så
forhøjelsen giver 750, og sammenligningen af de to huslejer er sand.

```text
% forespørgsel registerstatus i scenariet åbne-felter
åben-sag har for afgørelse registerstatussen fraværende.
åben-sag har for partnerkode registerstatussen kendt.
åben-sag har for husleje registerstatussen ukendt.
åben-sag har for partnerhusleje registerstatussen ukendt.

% forespørgsel værdier i scenariet åbne-felter
åben-sag får for høj-og-falsk værdien falsk.
åben-sag får for høj-eller-sand værdien sand.

% forespørgsel værdier i scenariet udfyldte-felter
udfyldt-sag får for husleje-høj værdien sand.
udfyldt-sag får for forhøjet-husleje værdien 750.
```

## Hvad beviset viser

Kontrolrapporten slutter med `verdict('checked')`. Kontrollen efterprøver, hvilke felter sagen
indeholder, og hvilke beregninger der afhænger af dem. Den afgørende
værdi for konjunktionen og disjunktionen står i beviset, også mens
huslejen stadig er åben.

## Prøv selv

```sh
node bin/eyemind.js examples/unknown-facts-da.le
node bin/eyemind.js --check-proof examples/proof/unknown-facts-da-le.jsonld examples/unknown-facts-da.le
```

Giv den åbne sag et huslejebeløb. Så følger blandt andet
huslejeklassen og forhøjelsen. Sammenligningen med partneren kræver
stadig partnerhuslejen.
