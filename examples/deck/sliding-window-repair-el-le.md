# Επίλυση σε ολισθαίνον παράθυρο

[Πρόγραμμα](https://github.com/eyereasoner/eyemind/blob/main/examples/sliding-window-repair-el.le) · [Απαντήσεις](https://github.com/eyereasoner/eyemind/blob/main/examples/output/sliding-window-repair-el.le) · [Απόδειξη](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/sliding-window-repair-el-le.js) · [Έκθεση ελέγχου](https://github.com/eyereasoner/eyemind/blob/main/examples/check/sliding-window-repair-el-le.js) · [Επεξεργαστής](https://eyereasoner.github.io/eyemind/playground/#example=sliding-window-repair-el-le)

[Όλες οι γλωσσικές εκδόσεις](https://eyereasoner.github.io/eyemind/examples/deck/sliding-window-repair-en-le)

## Το ερώτημα

Ποια μηνύματα μπαίνουν ή βγαίνουν από το παράθυρο και πότε ξεκαθαρίζει η κατάσταση της πόρτας;

## Ιστορικό πλαίσιο

Η επεξεργασία ροών χρησιμοποιεί παράθυρα για τη διατήρηση πρόσφατων δεδομένων. Εδώ το μέγεθος μετριέται σε μηνύματα. [Ιστορική πηγή](https://en.wikipedia.org/wiki/Data_stream_management_system)

## Τι λέμε στο eyemind

Ένα παράθυρο κρατά τρία μηνύματα. Όλες οι καταστάσεις με μέγιστη προτεραιότητα παραμένουν υποψήφιες. Με ίση προτεραιότητα η κρίση μένει αδιευκρίνιστη.

## Τι συμπεραίνει το eyemind

```text
το παράθυρο 5 χαρακτηρίζει το μήνυμα 5 ως εισήλθε.
το παράθυρο 6 χαρακτηρίζει το μήνυμα 6 ως εισήλθε.
το παράθυρο 5 χαρακτηρίζει το μήνυμα 2 ως έληξε.
το παράθυρο 6 χαρακτηρίζει το μήνυμα 3 ως έληξε.
το παράθυρο 4 έχει αντικρουόμενες ενδείξεις.
το παράθυρο 5 έχει αντικρουόμενες ενδείξεις.
το παράθυρο 5 έχει κρίση κλειστή.
το παράθυρο 6 έχει κρίση κλειστή.
το παράθυρο 4 έχει κρίση αδιευκρίνιστο.
```

## Τι αποδεικνύει η απόδειξη

Το αποτέλεσμα **checked** επιβεβαιώνει ισοπαλία στο παράθυρο 4, κλειστή πόρτα από το 5 και λήξη της ανοιχτής ένδειξης στο 6.

## Δοκιμάστε το

```sh
node bin/eyemind.js examples/sliding-window-repair-el.le
node bin/eyemind.js --check-proof examples/proof/sliding-window-repair-el-le.js examples/sliding-window-repair-el.le
```
