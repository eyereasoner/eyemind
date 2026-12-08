# Eiendomsgrense i Amsterdam på logisk norsk

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/amsterdam-property-boundary-no.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/amsterdam-property-boundary-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/amsterdam-property-boundary-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/amsterdam-property-boundary-no-le.js) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=amsterdam-property-boundary-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/amsterdam-property-boundary-nl-le)

## Spørsmålet

En sak gjelder et tre i postnummerområde 1012. En annen sak ligger i 1019. Hvilken minsteavstand til eiendomsgrensen gir modellen, og hvilke opplysninger trenger oppfølgingsspørsmålene?

## Historisk bakgrunn

Artikkel 42 i bok 5 av den nederlandske sivillovboken angir to meter for trær og gir rom for en mindre lokal avstand. Postnummergrensene og Amsterdam-ordningen i eksemplet er fiktive testdata. [Den nederlandske sivillovboken, bok 5, artikkel 42](https://wetten.overheid.nl/BWBR0005288/2024-01-01#Boek5_Titeldeel4_Artikel42)

## Hva vi forteller eyemind

Den fiktive regelen er i kraft fra 1. januar 2024 for trær i Amsterdam kommune med postnummer 1011 til og med 1018. Der regelen gjelder, gir den avstanden; ellers bruker eyemind den nasjonale avstanden. Oppfølgingsspørsmålene ber om samtykke, høyden i forhold til skillemuren og datoen for påkravet.

## Hva eyemind konkluderer

I 1012 gir den fiktive regelen **100 centimeter**. I 1019 gir artikkel 42 **200 centimeter**. For de øvrige vurderingene nevner eyemind for hver sak den første manglende opplysningen.

```text
sentrumstre får en minsteavstand på 100 centimeter i medhold av fictieve APV 2.75.
yttertre får en minsteavstand på 200 centimeter i medhold av BW 5:42 lid 2.
sentrumstre får en minsteavstand på 1 meter.
yttertre får en minsteavstand på 2 meter.
sentrumstre mangler for lovlighet opplysningen naboens-samtykke.
sentrumstre mangler for innsigelsesrett opplysningen høyere-enn-skillemur.
sentrumstre mangler for erstatning opplysningen påkravsdato.
yttertre mangler for lovlighet opplysningen naboens-samtykke.
yttertre mangler for innsigelsesrett opplysningen høyere-enn-skillemur.
yttertre mangler for erstatning opplysningen påkravsdato.
```

## Hva beviset viser

Utfallet **checked** bekrefter at den fiktive regelen passer til den første sakens kommune, skjæringsdato og postnummer, og at den andre saken ligger utenfor regelens postnummerområde. De manglende opplysningene følger av faktaene som er gitt for hver sak.

## Prøv selv

```sh
node bin/eyemind.js examples/amsterdam-property-boundary-no.le
node bin/eyemind.js --check-proof examples/proof/amsterdam-property-boundary-no-le.js examples/amsterdam-property-boundary-no.le
```

Endre postnummeret for `yttertre` fra 1019 til 1018. Den lokale avstanden på én meter gjelder da i begge sakene.
