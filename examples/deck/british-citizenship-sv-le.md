# Brittiskt medborgarskap

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/british-citizenship-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/british-citizenship-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/british-citizenship-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/british-citizenship-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=british-citizenship-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/british-citizenship-en-le)

## Frågan

Avsnitt 1 i British Nationality Act 1981 gör den som föds i Storbritannien efter ikraftträdandet till brittisk medborgare, om en förälder då var medborgare eller bosatt där. Ett nyfött hittebarn behandlas likadant, om inte motsatsen visas. Vilka av de tio personerna är medborgare?

## Intuitivt svar

Anna, Ben och Eve genom de här reglerna, och Gwen var det redan. Medborgarskapet förs vidare som en fackla. Farid var
bosatt i landet, så Anna är medborgare, och då även hennes son Ben. Eve hittades som spädbarn och ingen har visat
motsatsen, så det räknas till hennes fördel. För Finn har man visat det. De andra saknar något: födda för tidigt,
födda utomlands, eller en förälder som bosatte sig för sent.

## Historisk bakgrund

Lagens huvudsakliga bestämmelser trädde i kraft den 1 januari 1983. År 1986 publicerade Sergot, Sadri, Kowalski, Kriwaczek, Hammond och Cory dess formalisering som logikprogram. Exemplet följer det arbetet i Logical English, utvecklat av Kowalski och hans kolleger. [Home Office, history of nationality law](https://www.gov.uk/government/publications/historical-background-information-on-nationality/historical-background-information-on-nationality-accessible) · [The British Nationality Act as a Logic Program](https://doi.org/10.1145/5689.5920)

## Vad vi berättar för eyemind

Varje stycke i avsnitt 1 är en regel. En förälder kvalificerar som medborgare, eller som bosatt senast vid födelsen; indraget grupperar alternativen. Gwen är medborgare enligt äldre lag, angivet som fakta.

## Vad eyemind drar för slutsats

```text
Eve är brittisk medborgare.
Gwen är brittisk medborgare.
Anna är brittisk medborgare.
Ben är brittisk medborgare.
Farid är kvalificerande förälder till Anna.
Gwen är kvalificerande förälder till Hugo.
Anna är kvalificerande förälder till Ben.
Anna är kvalificerande förälder till Jo.
```

## Vad beviset visar

Utlåtandet **checked** bekräftar att varje medborgarskap följer av en av de två reglerna, Bens genom Annas härledda medborgarskap, och att inget motbevis finns för Eve.

## Prova själv

```sh
node bin/eyemind.js examples/british-citizenship-sv.le
node bin/eyemind.js --check-proof examples/proof/british-citizenship-sv-le.jsonld examples/british-citizenship-sv.le
```

Ändra Ivans bosättningsdatum till `1999-01-01`: Dara blir då medborgare, och utdata visar en avvikelse från de förväntade svaren.
