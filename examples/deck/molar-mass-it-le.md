# Masse molari

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/molar-mass-it.le) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/molar-mass-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/molar-mass-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/molar-mass-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=molar-mass-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/molar-mass-en-le)

## La domanda

Qual è la massa molare di ciascun composto? Quale parte della massa dell’acqua deriva dall’ossigeno?

## Risposta intuitiva

L’acqua ha 18,015 grammi per mole, il glucosio è il più pesante con 180,156, e l’89 per cento dell’acqua è ossigeno.
Una formula è una lista della spesa: H2O è due volte idrogeno e una volta ossigeno. Cercate quanto pesa ciascuno e
sommate. L’ossigeno è pesante. Perciò fa quasi tutto il peso, anche se è solo un atomo su tre.

## Contesto storico

Il BIPM documenta l’evoluzione della mole e della scala delle masse atomiche. L’esempio usa masse atomiche standard arrotondate in milligrammi per mole. [BIPM](https://www.bipm.org/en/history-si/mole)

## Che cosa diciamo a eyemind

Per ogni elemento moltiplichiamo il numero di atomi per la massa atomica e sommiamo i prodotti. La divisione intera dà la quota di ciascun elemento in millesimi.

## Che cosa conclude eyemind

```text
la massa molare di acqua è 18015 mg per mole.
la massa molare di anidride carbonica è 44009 mg per mole.
la massa molare di metano è 16043 mg per mole.
la massa molare di ammoniaca è 17031 mg per mole.
la massa molare di cloruro di sodio è 58443 mg per mole.
la massa molare di glucosio è 180156 mg per mole.
ossigeno rappresenta 888 per mille della massa di acqua.
ossigeno rappresenta 727 per mille della massa di anidride carbonica.
ossigeno rappresenta 532 per mille della massa di glucosio.
glucosio è il composto più pesante.
metano ha massa molare inferiore a acqua.
ammoniaca ha massa molare inferiore a acqua.
```

## Che cosa stabilisce la prova

Il verdetto **checked** conferma che l’acqua ha una massa molare di 18 015 mg per mole, con 888 millesimi di ossigeno. Il glucosio è il composto più pesante del campione.

## Provalo

```sh
node bin/eyemind.js examples/molar-mass-it.le
node bin/eyemind.js --check-proof examples/proof/molar-mass-it-le.jsonld examples/molar-mass-it.le
```
