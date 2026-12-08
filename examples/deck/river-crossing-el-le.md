# Ο λύκος, η κατσίκα και το λάχανο

[Πρόγραμμα](https://github.com/eyereasoner/eyemind/blob/main/examples/river-crossing-el.le) · [Απαντήσεις](https://github.com/eyereasoner/eyemind/blob/main/examples/output/river-crossing-el.le) · [Απόδειξη](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/river-crossing-el-le.js) · [Έκθεση ελέγχου](https://github.com/eyereasoner/eyemind/blob/main/examples/check/river-crossing-el-le.js) · [Επεξεργαστής](https://eyereasoner.github.io/eyemind/playground/#example=river-crossing-el-le)

[Όλες οι γλωσσικές εκδόσεις](https://eyereasoner.github.io/eyemind/examples/deck/river-crossing-en-le)

## Το ερώτημα

Πώς μεταφέρει ο γεωργός τον λύκο, την κατσίκα και το λάχανο στην αριστερή όχθη σε επτά διαβάσεις;

## Ιστορικό πλαίσιο

Το πρόβλημα 18 της μεσαιωνικής συλλογής Propositiones ad acuendos iuvenes περιέχει τον γρίφο του λύκου, της κατσίκας και του λάχανου. [Propositiones, 18](https://la.wikisource.org/wiki/Propositiones_ad_juvenes_acuendos)

## Τι λέμε στο eyemind

Μια κατάσταση δείχνει την όχθη κάθε ταξιδιώτη. Η βάρκα χωρά το πολύ ένα φορτίο μαζί με τον γεωργό. Χωρίς αυτόν η κατσίκα μένει μακριά από τον λύκο και το λάχανο.

## Τι συμπεραίνει το eyemind

```text
[κατσίκα, τίποτα, λύκος, κατσίκα, λάχανο, τίποτα, κατσίκα] μεταφέρει τους πάντες από [δεξιά, δεξιά, δεξιά, δεξιά] στην αριστερή όχθη σε το πολύ 7 διαβάσεις.
[κατσίκα, τίποτα, λάχανο, κατσίκα, λύκος, τίποτα, κατσίκα] μεταφέρει τους πάντες από [δεξιά, δεξιά, δεξιά, δεξιά] στην αριστερή όχθη σε το πολύ 7 διαβάσεις.
```

## Τι αποδεικνύει η απόδειξη

Το αποτέλεσμα **checked** επιβεβαιώνει δύο σχέδια επτά διαβάσεων. Η κατσίκα ταξιδεύει πρώτη και τελευταία και στα δύο.

## Δοκιμάστε το

```sh
node bin/eyemind.js examples/river-crossing-el.le
node bin/eyemind.js --check-proof examples/proof/river-crossing-el-le.js examples/river-crossing-el.le
```
