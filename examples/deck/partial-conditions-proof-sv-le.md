# Delvillkor med bevis på logisk svenska

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/partial-conditions-proof-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/partial-conditions-proof-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/partial-conditions-proof-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/partial-conditions-proof-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=partial-conditions-proof-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/partial-conditions-proof-nl-le)

## Frågan

För ett fiktivt rabattkort måste man vara äldre än 65 den 1 juli 2026 och ha
tjänat mindre än 20 000 € under 2025. Kan man visa det och samtidigt skydda
sin integritet?

## Intuitivt svar

Ja. Man kan visa något på två sätt: lägga uppgifterna på bordet, eller ta med en bekräftelse från någon som har sett
dem. Ada visar ett födelsedatum och en inkomst. Bo visar bara två lappar: ”äldre än 65” och ”under gränsen”. Båda
uppfyller villkoren, och mer vet vi inte om Bo. Lapparna måste förstås gälla Bo och just de här villkoren.

## Historisk bakgrund

År 1982 frågade Andrew Yao hur två miljonärer kan ta reda på vem som är
rikast utan att berätta för varandra vad de äger. Ur gåtan växte forskning
om att räkna med tal som förblir hemliga. Bos fråga har samma form. Ligger
en dold inkomst under en gräns, och ett dolt födelsedatum före en viss dag?
[Yao's Millionaires' problem](https://en.wikipedia.org/wiki/Yao%27s_Millionaires%27_problem) · [W3C, predicate proofs](https://www.w3.org/TR/vc-imp-guide/#predicate-proofs)

## Vad vi berättar för eyemind

Ada ger eyemind sitt födelsedatum och sin inkomst. Bo ger två bevis till en
kontrollant. För Bo får eyemind bara de två bekräftelserna. Demon använder
fiktiva testfakta för dem.

Varje villkor har ett namn. Samma kortregel frågar för Ada och för Bo om båda
villkoren är visade. För varje villkor kan grunden vara en beräkning eller en
bekräftelse.

## Vad eyemind drar för slutsats

Både Ada och Bo uppfyller villkoren. Svaren nämner uppgifterna som användes
för Ada och de två bekräftelserna för Bo.

```text
ansökan-Ada från Ada visar äldre-än-65 genom födelsedatum.
ansökan-Ada från Ada visar inkomst-under-gräns genom inkomstuppgift.
ansökan-Bo från Bo visar äldre-än-65 genom bevisbekräftelse.
ansökan-Bo från Bo visar inkomst-under-gräns genom bevisbekräftelse.
ansökan-Ada från Ada uppfyller villkoren för rabattkortet.
ansökan-Bo från Bo uppfyller villkoren för rabattkortet.
```

## Vad beviset visar

Rapporten ger `verdict('checked')`. eyemind kontrollerar beräkningarna för
Ada, och att bekräftelserna för Bo passar hans ansökan och de två
kontrollerna. Den kryptografiska kontrollen hör till den externa
kontrollanten.

## Prova själv

```sh
node bin/eyemind.js examples/partial-conditions-proof-sv.le
node bin/eyemind.js --check-proof examples/proof/partial-conditions-proof-sv-le.jsonld examples/partial-conditions-proof-sv.le
```

Ta bort inkomstbekräftelsen för Bo. Då uppfyller bara Ada villkoren.
