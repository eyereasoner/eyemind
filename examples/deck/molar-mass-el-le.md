# Μοριακές μάζες

[Πρόγραμμα](https://github.com/eyereasoner/eyemind/blob/main/examples/molar-mass-el.le) · [Απαντήσεις](https://github.com/eyereasoner/eyemind/blob/main/examples/output/molar-mass-el.le) · [Απόδειξη](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/molar-mass-el-le.js) · [Έκθεση ελέγχου](https://github.com/eyereasoner/eyemind/blob/main/examples/check/molar-mass-el-le.js) · [Επεξεργαστής](https://eyereasoner.github.io/eyemind/playground/#example=molar-mass-el-le)

[Όλες οι γλωσσικές εκδόσεις](https://eyereasoner.github.io/eyemind/examples/deck/molar-mass-en-le)

## Το ερώτημα

Ποια είναι η γραμμομοριακή μάζα κάθε ένωσης; Ποιο μέρος της μάζας του νερού οφείλεται στο οξυγόνο;

## Ιστορικό πλαίσιο

Το BIPM παρουσιάζει την ιστορία του mol και της κλίμακας των ατομικών μαζών. Το παράδειγμα χρησιμοποιεί στρογγυλοποιημένες πρότυπες τιμές σε χιλιοστόγραμμα ανά mol. [BIPM](https://www.bipm.org/en/history-si/mole)

## Τι λέμε στο eyemind

Πολλαπλασιάζουμε την ατομική μάζα κάθε στοιχείου με το πλήθος των ατόμων του και προσθέτουμε τα γινόμενα. Η ακέραια διαίρεση δίνει την αναλογία κάθε στοιχείου σε χιλιοστά.

## Τι συμπεραίνει το eyemind

```text
η γραμμομοριακή μάζα για νερό είναι 18015 mg ανά mol.
η γραμμομοριακή μάζα για διοξείδιο του άνθρακα είναι 44009 mg ανά mol.
η γραμμομοριακή μάζα για μεθάνιο είναι 16043 mg ανά mol.
η γραμμομοριακή μάζα για αμμωνία είναι 17031 mg ανά mol.
η γραμμομοριακή μάζα για χλωριούχο νάτριο είναι 58443 mg ανά mol.
η γραμμομοριακή μάζα για γλυκόζη είναι 180156 mg ανά mol.
οξυγόνο αποτελεί 888 τοις χιλίοις της μάζας για νερό.
οξυγόνο αποτελεί 727 τοις χιλίοις της μάζας για διοξείδιο του άνθρακα.
οξυγόνο αποτελεί 532 τοις χιλίοις της μάζας για γλυκόζη.
γλυκόζη είναι η βαρύτερη ένωση.
μεθάνιο έχει μικρότερη γραμμομοριακή μάζα από νερό.
αμμωνία έχει μικρότερη γραμμομοριακή μάζα από νερό.
```

## Τι αποδεικνύει η απόδειξη

Το αποτέλεσμα **checked** επιβεβαιώνει 18 015 mg ανά mol για το νερό και αναλογία οξυγόνου 888 τοις χιλίοις. Η γλυκόζη είναι η βαρύτερη ένωση του δείγματος.

## Δοκιμάστε το

```sh
node bin/eyemind.js examples/molar-mass-el.le
node bin/eyemind.js --check-proof examples/proof/molar-mass-el-le.js examples/molar-mass-el.le
```
