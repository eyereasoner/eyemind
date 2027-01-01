# Britisk statsborgerskab

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/british-citizenship-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/british-citizenship-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/british-citizenship-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/british-citizenship-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=british-citizenship-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/british-citizenship-en-le)

## Spørgsmålet

Afsnit 1 i British Nationality Act 1981 gør den, der fødes i Storbritannien efter ikrafttrædelsen, til britisk statsborger, hvis en forælder dengang var statsborger eller bosat der. Et nyfødt hittebarn behandles på samme måde, medmindre det modsatte godtgøres. Hvem af de ti personer er statsborgere?

## Intuitivt svar

Anna, Ben og Eve gennem disse regler, og Gwen var det i forvejen. Statsborgerskabet gives videre som en fakkel. Farid
var bosat i landet, så Anna er statsborger, og dermed også hendes søn Ben. Eve blev fundet som spæd, og ingen har vist
det modsatte, så tvivlen kommer hende til gode. For Finn er det vist. De andre mangler noget: født for tidligt, født i
udlandet eller en forælder, der bosatte sig for sent.

## Historisk baggrund

Lovens vigtigste bestemmelser trådte i kraft den 1. januar 1983. I 1986 offentliggjorde Sergot, Sadri, Kowalski, Kriwaczek, Hammond og Cory dens formalisering som logikprogram. Eksemplet følger dette arbejde i Logical English, udviklet af Kowalski og hans kolleger. [Home Office, history of nationality law](https://www.gov.uk/government/publications/historical-background-information-on-nationality/historical-background-information-on-nationality-accessible) · [The British Nationality Act as a Logic Program](https://doi.org/10.1145/5689.5920)

## Hvad vi fortæller eyemind

Hvert stykke i afsnit 1 er én regel. En forælder kvalificerer som statsborger eller som bosat senest ved fødslen; indrykningen grupperer alternativerne. Gwen er statsborger efter tidligere lov, angivet som faktum.

## Hvad eyemind konkluderer

```text
Eve er britisk statsborger.
Gwen er britisk statsborger.
Anna er britisk statsborger.
Ben er britisk statsborger.
Farid er kvalificerende forælder til Anna.
Gwen er kvalificerende forælder til Hugo.
Anna er kvalificerende forælder til Ben.
Anna er kvalificerende forælder til Jo.
```

## Hvad beviset viser

Resultatet **checked** bekræfter, at hvert statsborgerskab følger af en af de to regler, Bens gennem Annas afledte statsborgerskab, og at der ikke er modbevis for Eve.

## Prøv selv

```sh
node bin/eyemind.js examples/british-citizenship-da.le
node bin/eyemind.js --check-proof examples/proof/british-citizenship-da-le.jsonld examples/british-citizenship-da.le
```

Ændr Ivans bosættelsesdato til `1999-01-01`: Dara bliver da statsborger, og outputtet viser en afvigelse fra de forventede svar.
