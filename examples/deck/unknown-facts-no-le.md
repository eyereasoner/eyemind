# Ukjente fakta i Logisk norsk

*Et tomt felt og et bekreftet fravær har hver sin betydning.*

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/unknown-facts-no.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/unknown-facts-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/unknown-facts-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/unknown-facts-no-le.js) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=unknown-facts-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/unknown-facts-nl-le)

## Spørsmålet

Prøveregisteret bekrefter at det ikke finnes noe vedtak. Søkerens
husleie og partnerens husleie er fortsatt ukjente. Hvilke utfall kan vi
allerede beregne?

## Historisk bakgrunn

Jan Łukasiewicz og Clarence Irving Lewis la grunnlaget for den
treverdige logikken; Łukasiewicz utviklet den for problemet om fremtidige
kontingente utsagn. Kleene brukte en tredje verdi for det ingen
algoritme kan avgjøre som sant eller usant. I hans sterke logikk er sann
ELLER ukjent sann, og usann OG ukjent usann. SQL bruker en del av denne
logikken for sammenligninger med NULL. Dette eksemplet avgjør en
konjunksjon og en disjunksjon på samme måte når husleien er ukjent.
[Three-valued logic](https://en.wikipedia.org/wiki/Three-valued_logic)

## Hva vi forteller eyemind

Et felt kan inneholde en verdi eller uttrykkelig være registrert som
fraværende. Et felt uten noen av de to registreringene er ukjent.
Husleietesten sammenligner husleien med 500. Fire kombinasjoner bruker
dessuten en sammenligning av det kjente saksnavnet med seg selv eller
dens negasjon. I en konjunksjon avgjør en usann høyreverdi, i en
disjunksjon avgjør en sann høyreverdi.

## Hva eyemind konkluderer

Den åpne saken har to endelige logiske utfall. Konjunksjonen med usann
gir usann, og disjunksjonen med sann gir sann. De øvrige ti utfallene
nevner opplysningene som mangler. Sammenligningen med partnerhusleien
nevner begge husleiefeltene. I den andre saken er begge husleiene 650,
så økningen gir 750, og sammenligningen av husleiene er sann.

```text
% spørring registerstatus i scenario åpne-felter
åpen-sak har for vedtak registerstatusen fraværende.
åpen-sak har for partnerkode registerstatusen kjent.
åpen-sak har for husleie registerstatusen ukjent.
åpen-sak har for partnerhusleie registerstatusen ukjent.

% spørring verdier i scenario åpne-felter
åpen-sak får for høy-og-usann verdien usann.
åpen-sak får for høy-eller-sann verdien sann.

% spørring verdier i scenario utfylte-felter
utfylt-sak får for husleie-høy verdien sann.
utfylt-sak får for forhøyet-husleie verdien 750.
```

## Hva beviset viser

Kontrollrapporten slutter med `verdict('checked')`. Kontrollen etterprøver hvilke felter saken
inneholder, og hvilke beregninger som avhenger av dem. Den avgjørende
verdien for konjunksjonen og disjunksjonen står i beviset, også mens
husleien fortsatt er åpen.

## Prøv selv

```sh
node bin/eyemind.js examples/unknown-facts-no.le
node bin/eyemind.js --check-proof examples/proof/unknown-facts-no-le.js examples/unknown-facts-no.le
```

Gi den åpne saken et husleiebeløp. Da følger blant annet
husleieklassen og økningen. Sammenligningen med partneren trenger
fortsatt partnerhusleien.
