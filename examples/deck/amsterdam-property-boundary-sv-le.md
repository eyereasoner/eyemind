# Tomtgräns i Amsterdam på logisk svenska

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/amsterdam-property-boundary-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/amsterdam-property-boundary-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/amsterdam-property-boundary-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/amsterdam-property-boundary-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=amsterdam-property-boundary-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/amsterdam-property-boundary-nl-le)

## Frågan

Ett ärende gäller ett träd i postnummerområde 1012. Ett andra ärende ligger i 1019. Vilket minsta avstånd till tomtgränsen ger modellen, och vilka uppgifter behövs för följdfrågorna?

## Intuitivt svar

En meter för trädet i 1012 och två meter för det i 1019. Lagen säger två meter, om inte en lokal regel säger något
annat. Den lokala regeln i det här exemplet gäller bara i 1012. Fråga alltså först om den särskilda regeln gäller, och
gå annars tillbaka till den allmänna. För de övriga frågorna saknas ännu något, och varje ärende nämner det första.

## Historisk bakgrund

Nederländerna fick en egen civillagbok 1838, med starkt franskt inflytande.
Den nuvarande Bok 5 om sakrätter trädde i kraft den 1 januari 1992. Artikel
42 håller träd två meter från gränsen och låter en lokal regel tillåta
mindre. Därför börjar ett ärende om ett träd i Amsterdam med adressen.
Postnummerområdena och Amsterdamregeln i exemplet är påhittade.
[Burgerlijk Wetboek](https://nl.wikipedia.org/wiki/Burgerlijk_Wetboek_(Nederland)) · [Bok 5, artikel 42](https://wetten.overheid.nl/BWBR0005288/2024-01-01#Boek5_Titeldeel4_Artikel42)

## Vad vi berättar för eyemind

Den fiktiva regeln tillämpas från den 1 januari 2024 på träd i Amsterdams kommun med postnummer 1011 till och med 1018. Där regeln tillämpas ger den avståndet; annars använder eyemind det nationella avståndet. Följdfrågorna efterfrågar samtycke, höjden i förhållande till skiljemuren och datum för kravet.

## Vad eyemind drar för slutsats

I 1012 ger den fiktiva regeln **100 centimeter**. I 1019 ger artikel 42 **200 centimeter**. För de övriga bedömningarna nämner eyemind för varje ärende den första uppgiften som saknas.

```text
centrumträd får ett minsta avstånd på 100 centimeter med stöd av fictieve APV 2.75.
ytterträd får ett minsta avstånd på 200 centimeter med stöd av BW 5:42 lid 2.
centrumträd saknar för tillåtlighet uppgiften grannens-samtycke.
```

## Vad beviset visar

Utfallet **checked** bekräftar att den fiktiva regeln passar det första ärendets kommun, datum och postnummer, och att det andra ärendet ligger utanför regelns postnummerområde. De saknade uppgifterna följer av de fakta som angetts för varje ärende.

## Prova själv

```sh
node bin/eyemind.js examples/amsterdam-property-boundary-sv.le
node bin/eyemind.js --check-proof examples/proof/amsterdam-property-boundary-sv-le.jsonld examples/amsterdam-property-boundary-sv.le
```

Ändra postnumret för `ytterträd` från 1019 till 1018. Det lokala avståndet på en meter gäller då i båda ärendena.
