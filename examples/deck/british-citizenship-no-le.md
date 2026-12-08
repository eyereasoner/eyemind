# Britisk statsborgerskap

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/british-citizenship-no.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/british-citizenship-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/british-citizenship-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/british-citizenship-no-le.js) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=british-citizenship-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/british-citizenship-en-le)

## Spørsmålet

Avsnitt 1 i British Nationality Act 1981 gjør den som fødes i Storbritannia etter ikrafttredelsen til britisk statsborger, hvis en forelder da var statsborger eller bosatt der. Et nyfødt hittebarn behandles likt, med mindre det motsatte godtgjøres. Hvem av de ti personene er statsborgere?

## Historisk bakgrunn

Lovens viktigste bestemmelser trådte i kraft 1. januar 1983. I 1986 publiserte Sergot, Sadri, Kowalski, Kriwaczek, Hammond og Cory formaliseringen av loven som logikkprogram. Eksempelet følger det arbeidet i Logical English, utviklet av Kowalski og kollegene hans. [Home Office, history of nationality law](https://www.gov.uk/government/publications/historical-background-information-on-nationality/historical-background-information-on-nationality-accessible) · [The British Nationality Act as a Logic Program](https://doi.org/10.1145/5689.5920)

## Hva vi forteller eyemind

Hvert ledd i avsnitt 1 er én regel. En forelder kvalifiserer som statsborger eller som bosatt senest ved fødselen; innrykket grupperer alternativene. Gwen er statsborger etter tidligere lov, oppgitt som faktum.

## Hva eyemind konkluderer

```text
Eve er britisk statsborger.
Gwen er britisk statsborger.
Anna er britisk statsborger.
Ben er britisk statsborger.
Farid er kvalifiserende forelder til Anna.
Gwen er kvalifiserende forelder til Hugo.
Anna er kvalifiserende forelder til Ben.
Anna er kvalifiserende forelder til Jo.
```

## Hva beviset viser

Resultatet **checked** bekrefter at hvert statsborgerskap følger av en av de to reglene, Bens gjennom Annas avledede statsborgerskap, og at det ikke finnes motbevis for Eve.

## Prøv selv

```sh
node bin/eyemind.js examples/british-citizenship-no.le
node bin/eyemind.js --check-proof examples/proof/british-citizenship-no-le.js examples/british-citizenship-no.le
```

Endre Ivans bosettingsdato til `1999-01-01`: Dara blir da statsborger, og utdataene viser et avvik fra de forventede svarene.
