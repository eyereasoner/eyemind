# Σιδηροδρομικές συνδέσεις

[Πρόγραμμα](https://github.com/eyereasoner/eyemind/blob/main/examples/rail-connections-el.le) · [Απαντήσεις](https://github.com/eyereasoner/eyemind/blob/main/examples/output/rail-connections-el.le) · [Απόδειξη](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/rail-connections-el-le.js) · [Αναφορά ελέγχου](https://github.com/eyereasoner/eyemind/blob/main/examples/check/rail-connections-el-le.js) · [Επεξεργαστής](https://eyereasoner.github.io/eyemind/playground/#example=rail-connections-el-le)

[Όλες οι γλωσσικές εκδόσεις](https://eyereasoner.github.io/eyemind/examples/deck/rail-connections-pt-le)

## Το ερώτημα

Σε ποιους τόπους φτάνει κανείς από το Βόρειο;

## Ιστορικό πλαίσιο

Ο Euler περιέγραψε τις συνδέσεις ανάμεσα στις περιοχές στο πρόβλημα των γεφυρών του Καίνιξμπεργκ. Εδώ ένα δίκτυο απευθείας συνδέσεων δείχνει ποιοι τόποι είναι προσβάσιμοι. [Leonhard Euler (1741)](https://scholarlycommons.pacific.edu/euler-works/53/)

## Τι λέμε στο eyemind

Το φανταστικό δίκτυο συνδέει το Βόρειο με το Κέντρο, το Κέντρο με το Νότιο και το Δυτικό με το Νότιο. Μια απευθείας σύνδεση αρκεί, και μια ακόμη σύνδεση μπορεί να επεκτείνει μια διαδρομή.

## Τι συμπεραίνει το eyemind

Απευθείας συνδέσεις και ένας αναδρομικός κανόνας δείχνουν ότι από το Βόρειο φτάνει κανείς στο Κέντρο και στο Νότιο.

```text
Βόρειο φτάνει σε Κέντρο.
Βόρειο φτάνει σε Νότιο.
```

## Τι αποδεικνύει η απόδειξη

Η απόδειξη παίρνει την απευθείας σύνδεση προς το Κέντρο και επεκτείνει τη διαδρομή με τη σύνδεση προς το Νότιο. Ο έλεγχος επιβεβαιώνει τις απαντήσεις σε σχέση με το πρόγραμμα με την ετυμηγορία **checked**.

## Δοκιμάστε το

Εκτελέστε το πρόγραμμα και ελέγξτε την αποθηκευμένη απόδειξη.

```sh
node bin/eyemind.js examples/rail-connections-el.le
node bin/eyemind.js --check-proof examples/proof/rail-connections-el-le.js examples/rail-connections-el.le
```
