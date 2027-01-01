# Mobilitetsärenden

*En bedömningsmodell för en reserverad parkeringsplats och ett EU-funktionshinderkort.*

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/mobility-dossiers-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/mobility-dossiers-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/mobility-dossiers-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/mobility-dossiers-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=mobility-dossiers-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/mobility-dossiers-nl-le)

## Frågan

Vilka mobilitetspoäng innehåller varje ärende? För vilken förmån är ärendet
berättigat enligt demoreglerna? Vilken krävd poäng saknas?

## Intuitivt svar

Varje ärende har sina egna poäng, och de avgör vilken förmån som passar. En förmån är en lista med krav, vart och ett
med ett minimum. Lägg ärendet bredvid listan. Är en poäng för låg blir svaret nej. *Saknas* en poäng är det inget nej
utan ”ofullständigt”, och det står vilken poäng som behövs.

## Historisk bakgrund

En EU-rekommendation från 1998 lade grunden för ömsesidigt erkännande av
parkeringstillstånd för personer med funktionsnedsättning. Direktiv (EU)
2024/2841 införde ett europeiskt funktionshinderkort och ett förnyat
europeiskt parkeringskort. Demon använder fiktiva poäng och gränser för att
visa hur en enda bedömningsmodell kan hantera flera förmåner.
[Direktiv (EU) 2024/2841](https://eur-lex.europa.eu/eli/dir/2024/2841/oj/nld)

## Vad vi berättar för eyemind

Varje scenario innehåller ett fiktivt ärende med högst en poäng per moment.
Kriterierna kopplar en förmån till ett moment och en minimipoäng. Förmånerna
och deras krav är fakta, så samma regler kan bedöma en annan förmån så snart
du lägger till kriterier för den. Ärendena, poängen och gränserna är påhittade
för demon.

| Moment | Reserverad parkeringsplats | EU-funktionshinderkort |
| --- | ---: | ---: |
| Gångavstånd | 3 | |
| Självständig förflyttning | 2 | 2 |
| Användning av transportmedel | | 2 |

Ett ärende är ofullständigt så snart en krävd poäng saknas. För ett
fullständigt ärende räcker en poäng under gränsen för beslutet
`inte berättigad`. När alla krävda poäng når gränsen blir beslutet
`berättigad`.

## Vad eyemind drar för slutsats

```text
% fråga poäng i scenariot dossier-Milan
dossier-Milan har för gångavstånd poängen 4.
dossier-Milan har för självständig förflyttning poängen 3.

% fråga bedömning i scenariot dossier-Milan
dossier-Milan får för EU-funktionshinderkort beslutet ofullständig.
dossier-Milan får för reserverad parkeringsplats beslutet berättigad.

% fråga saknade-poäng i scenariot dossier-Milan
dossier-Milan saknar för EU-funktionshinderkort poängen för användning av transportmedel.
```

## Vad beviset visar

Rapporten anger **checked**. Beviset redovisar poängen, besluten och de
saknade uppgifterna som följer av de givna demokriterierna och scenarierna.

## Prova själv

```sh
node bin/eyemind.js examples/mobility-dossiers-sv.le
node bin/eyemind.js --check-proof examples/proof/mobility-dossiers-sv-le.jsonld examples/mobility-dossiers-sv.le
```
