# Ο Σκαραβαίος με διαδοχικές διακλαδώσεις

[Πρόγραμμα](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle12-el.le) · [Απαντήσεις](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle12-el.le) · [Απόδειξη](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle12-el-le.js) · [Έκθεση ελέγχου](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle12-el-le.js) · [Επεξεργαστής](https://eyereasoner.github.io/eyemind/playground/#example=beetle12-el-le)

[Όλες οι γλωσσικές εκδόσεις](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-en-le)

## Το ερώτημα

Είναι όμορφος ο Σκαραβαίος όταν ο πράσινος κλάδος διακλαδίζεται ξανά;

## Ιστορικό πλαίσιο

Ο Gentzen περιέγραψε πώς συνάγεται ένα συμπέρασμα από μια διάζευξη όταν αποδεικνύεται για καθεμία από τις περιπτώσεις της. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Τι λέμε στο eyemind

Η ιδιότητα πράσινος διακλαδίζεται σε συμπαθητικός και χαριτωμένος, με τέσσερα φύλλα το καθένα. Η ιδιότητα μπλε και τα οκτώ φύλλα συνεπάγονται ομορφιά.

## Τι συμπεραίνει το eyemind

```text
ο Σκαραβαίος είναι όμορφος.
```

## Τι αποδεικνύει η απόδειξη

Το αποτέλεσμα **checked** επιβεβαιώνει ότι κάθε κλάδος, μαζί με τον μπλε, στηρίζει το συμπέρασμα.

## Δοκιμάστε το

```sh
node bin/eyemind.js examples/beetle12-el.le
node bin/eyemind.js --check-proof examples/proof/beetle12-el-le.js examples/beetle12-el.le
```
