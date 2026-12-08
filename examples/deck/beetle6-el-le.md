# Ο Σκαραβαίος με αδύνατες εναλλακτικές

[Πρόγραμμα](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle6-el.le) · [Απαντήσεις](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle6-el.le) · [Απόδειξη](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle6-el-le.js) · [Έκθεση ελέγχου](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle6-el-le.js) · [Επεξεργαστής](https://eyereasoner.github.io/eyemind/playground/#example=beetle6-el-le)

[Όλες οι γλωσσικές εκδόσεις](https://eyereasoner.github.io/eyemind/examples/deck/beetle6-en-le)

## Το ερώτημα

Ποιες ιδιότητες έχει ο Σκαραβαίος αν ένα αυτοκίνητο δεν μπορεί να είναι όμορφο;

## Ιστορικό πλαίσιο

Ο Gentzen περιέγραψε πώς συνάγεται ένα συμπέρασμα από μια διάζευξη όταν αποδεικνύεται για καθεμία από τις περιπτώσεις της. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Τι λέμε στο eyemind

Η ιδιότητα πράσινος συνεπάγεται συμπαθητικός ή χαριτωμένος. Οι ιδιότητες μπλε και χαριτωμένος συνεπάγονται όμορφος, που αποκλείεται για τα αυτοκίνητα.

## Τι συμπεραίνει το eyemind

```text
ο Σκαραβαίος είναι συμπαθητικός.
ο Σκαραβαίος έχει την ιδιότητα πράσινος.
ο Σκαραβαίος έχει την ιδιότητα συμπαθητικός.
```

## Τι αποδεικνύει η απόδειξη

Το αποτέλεσμα **checked** επιβεβαιώνει ότι αποκλείονται πρώτα το μπλε και έπειτα το χαριτωμένος. Μένουν το πράσινος και το συμπαθητικός.

## Δοκιμάστε το

```sh
node bin/eyemind.js examples/beetle6-el.le
node bin/eyemind.js --check-proof examples/proof/beetle6-el-le.js examples/beetle6-el.le
```
