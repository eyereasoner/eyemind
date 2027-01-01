# Delbetingelser med bevis på logisk dansk

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/partial-conditions-proof-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/partial-conditions-proof-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/partial-conditions-proof-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/partial-conditions-proof-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=partial-conditions-proof-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/partial-conditions-proof-nl-le)

## Spørgsmålet

For et fiktivt rabatkort skal man være ældre end 65 den 1. juli 2026 og have
tjent mindre end 20.000 € i 2025. Kan man påvise det og samtidig beskytte sit
privatliv?

## Intuitivt svar

Ja. Man kan påvise noget på to måder: lægge oplysningerne på bordet eller tage en bekræftelse med fra nogen, der har
set dem. Ada viser en fødselsdato og en indkomst. Bo viser kun to sedler: “ældre end 65” og “under grænsen”. Begge
opfylder betingelserne, og mere ved vi ikke om Bo. Sedlerne skal selvfølgelig gælde Bo og netop disse betingelser.

## Historisk baggrund

I 1982 spurgte Andrew Yao, hvordan to millionærer kan finde ud af, hvem der
er rigest, uden at fortælle hinanden, hvad de ejer. Af den gåde voksede
forskning i at regne med tal, der forbliver hemmelige. Bos spørgsmål har
samme form. Ligger en skjult indkomst under en grænse, og en skjult
fødselsdato før en bestemt dag?
[Yao's Millionaires' problem](https://en.wikipedia.org/wiki/Yao%27s_Millionaires%27_problem) · [W3C, predicate proofs](https://www.w3.org/TR/vc-imp-guide/#predicate-proofs)

## Hvad vi fortæller eyemind

Ada giver eyemind sin fødselsdato og sin indkomst. Bo giver to beviser til en
kontrollant. For Bo får eyemind kun de to bekræftelser. Demoen bruger
fiktive testfakta til dem.

Hver betingelse har et navn. Den samme kortregel spørger for Ada og for Bo,
om begge betingelser er påvist. For hver betingelse kan grundlaget være en
beregning eller en bekræftelse.

## Hvad eyemind konkluderer

Både Ada og Bo opfylder betingelserne. Svarene nævner de oplysninger, der blev
brugt for Ada, og de to bekræftelser for Bo.

```text
ansøgning-Ada fra Ada påviser ældre-end-65 gennem fødselsdato.
ansøgning-Ada fra Ada påviser indkomst-under-grænse gennem indkomstoplysning.
ansøgning-Bo fra Bo påviser ældre-end-65 gennem bevisbekræftelse.
ansøgning-Bo fra Bo påviser indkomst-under-grænse gennem bevisbekræftelse.
ansøgning-Ada fra Ada opfylder betingelserne for rabatkortet.
ansøgning-Bo fra Bo opfylder betingelserne for rabatkortet.
```

## Hvad beviset viser

Rapporten giver `verdict('checked')`. eyemind kontrollerer beregningerne for
Ada, og at bekræftelserne for Bo passer til hans ansøgning og de to tests.
Den kryptografiske kontrol hører til den eksterne kontrollant.

## Prøv selv

```sh
node bin/eyemind.js examples/partial-conditions-proof-da.le
node bin/eyemind.js --check-proof examples/proof/partial-conditions-proof-da-le.jsonld examples/partial-conditions-proof-da.le
```

Fjern indkomstbekræftelsen for Bo. Så opfylder kun Ada stadig betingelserne.
