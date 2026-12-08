# Mobilitetssaker

*Én vurderingsmodell for en reservert parkeringsplass og et EU-funksjonshemmingskort.*

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/mobility-dossiers-no.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/mobility-dossiers-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/mobility-dossiers-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/mobility-dossiers-no-le.js) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=mobility-dossiers-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/mobility-dossiers-nl-le)

## Spørsmålet

Hvilke mobilitetspoeng inneholder hver sak? For hvilken ytelse er saken
berettiget etter demoreglene? Hvilken påkrevd poengsum mangler?

## Historisk bakgrunn

En EU-rekommandasjon fra 1998 la grunnlaget for gjensidig anerkjennelse av
parkeringskort for personer med funksjonsnedsettelse. Direktiv (EU) 2024/2841
innførte et europeisk funksjonshemmingskort og et fornyet europeisk
parkeringskort. Demoen bruker fiktive poengsummer og grenser for å vise
hvordan én vurderingsmodell kan håndtere flere ytelser.
[Direktiv (EU) 2024/2841](https://eur-lex.europa.eu/eli/dir/2024/2841/oj/nld)

## Hva vi forteller eyemind

Hvert scenario inneholder én fiktiv sak med høyst én poengsum per punkt.
Kriteriene knytter en ytelse til et punkt og en minste poengsum. Ytelsene og
kravene deres er fakta, så de samme reglene kan vurdere en annen ytelse så
snart du legger til kriterier for den. Sakene, poengsummene og grensene er
oppdiktet for demoen.

| Punkt | Reservert parkeringsplass | EU-funksjonshemmingskort |
| --- | ---: | ---: |
| Gangavstand | 3 | |
| Selvstendig forflytning | 2 | 2 |
| Bruk av transportmidler | | 2 |

En sak er ufullstendig så snart en påkrevd poengsum mangler. For en fullstendig
sak er én poengsum under grensen nok til vedtaket `ikke berettiget`. Når alle
påkrevde poengsummer når grensen, blir vedtaket `berettiget`.

## Hva eyemind konkluderer

```text
% spørring poeng i scenario dossier-Milan
dossier-Milan har for gangavstand poengsummen 4.
dossier-Milan har for selvstendig forflytning poengsummen 3.

% spørring vurdering i scenario dossier-Milan
dossier-Milan får for EU-funksjonshemmingskort vedtaket ufullstendig.
dossier-Milan får for reservert parkeringsplass vedtaket berettiget.

% spørring manglende-poeng i scenario dossier-Milan
dossier-Milan mangler for EU-funksjonshemmingskort poengsummen for bruk av transportmidler.
```

## Hva beviset viser

Rapporten sier **checked**. Beviset gjør rede for poengsummene, vedtakene og
de manglende opplysningene som følger av de gitte demokriteriene og
scenarioene.

## Prøv selv

```sh
node bin/eyemind.js examples/mobility-dossiers-no.le
node bin/eyemind.js --check-proof examples/proof/mobility-dossiers-no-le.js examples/mobility-dossiers-no.le
```
