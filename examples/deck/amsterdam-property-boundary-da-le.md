# Skel i Amsterdam på logisk dansk

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/amsterdam-property-boundary-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/amsterdam-property-boundary-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/amsterdam-property-boundary-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/amsterdam-property-boundary-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=amsterdam-property-boundary-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/amsterdam-property-boundary-nl-le)

## Spørgsmålet

En sag angår et træ i postnummerområde 1012. En anden sag ligger i 1019. Hvilken mindsteafstand til skellet giver modellen, og hvilke oplysninger skal de opfølgende spørgsmål bruge?

## Intuitivt svar

En meter for træet i 1012 og to meter for det i 1019. Loven siger to meter, medmindre en lokal regel siger noget
andet. Den lokale regel i dette eksempel gælder kun i 1012. Spørg altså først, om den særlige regel gælder, og gå
ellers tilbage til den almindelige. Til de øvrige spørgsmål mangler der stadig noget, og hver sag nævner det første.

## Historisk baggrund

Nederlandene fik deres egen borgerlige lovbog i 1838 med stærk fransk
indflydelse. Den nuværende Bog 5 om tingsrettigheder trådte i kraft den 1.
januar 1992. Artikel 42 holder træer to meter fra skellet og lader en lokal
regel tillade mindre. Derfor begynder en sag om et træ i Amsterdam med
adressen. Postnummerområderne og Amsterdam-reglen i eksemplet er opdigtede.
[Burgerlijk Wetboek](https://nl.wikipedia.org/wiki/Burgerlijk_Wetboek_(Nederland)) · [Bog 5, artikel 42](https://wetten.overheid.nl/BWBR0005288/2024-01-01#Boek5_Titeldeel4_Artikel42)

## Hvad vi fortæller eyemind

Den fiktive regel gælder fra 1. januar 2024 for træer i Amsterdam kommune med postnummer 1011 til og med 1018. Hvor reglen gælder, giver den afstanden; ellers bruger eyemind den nationale afstand. De opfølgende spørgsmål beder om samtykke, højden i forhold til skillemuren og datoen for påkravet.

## Hvad eyemind konkluderer

I 1012 giver den fiktive regel **100 centimeter**. I 1019 giver artikel 42 **200 centimeter**. For de øvrige vurderinger nævner eyemind for hver sag den første manglende oplysning.

```text
centertræ får en mindsteafstand på 100 centimeter i medfør af fictieve APV 2.75.
ydertræ får en mindsteafstand på 200 centimeter i medfør af BW 5:42 lid 2.
centertræ mangler for lovlighed oplysningen naboens-samtykke.
```

## Hvad beviset viser

Udfaldet **checked** bekræfter, at den fiktive regel passer til den første sags kommune, skæringsdato og postnummer, og at den anden sag ligger uden for reglens postnummerområde. De manglende oplysninger følger af de fakta, der er givet for hver sag.

## Prøv selv

```sh
node bin/eyemind.js examples/amsterdam-property-boundary-da.le
node bin/eyemind.js --check-proof examples/proof/amsterdam-property-boundary-da-le.jsonld examples/amsterdam-property-boundary-da.le
```

Ændr postnummeret for `ydertræ` fra 1019 til 1018. Den lokale afstand på en meter gælder så i begge sager.
