# Προσπελάσιμοι αριθμοί

[Πρόγραμμα](https://github.com/eyereasoner/eyemind/blob/main/examples/reachable-number-el.le) · [Απαντήσεις](https://github.com/eyereasoner/eyemind/blob/main/examples/output/reachable-number-el.le) · [Απόδειξη](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/reachable-number-el-le.js) · [Έκθεση ελέγχου](https://github.com/eyereasoner/eyemind/blob/main/examples/check/reachable-number-el-le.js) · [Επεξεργαστής](https://eyereasoner.github.io/eyemind/playground/#example=reachable-number-el-le)

[Όλες οι γλωσσικές εκδόσεις](https://eyereasoner.github.io/eyemind/examples/deck/reachable-number-en-le)

## Το ερώτημα

Το μηδέν είναι προσπελάσιμο και ο επόμενος κάθε προσπελάσιμου αριθμού είναι επίσης προσπελάσιμος. Είναι προσπελάσιμος ο αριθμός 3;

## Ιστορικό πλαίσιο

Το 1986 οι Tamaki και Sato περιέγραψαν πώς αποθηκεύονται σε πίνακες οι απαντήσεις κατά την αναζήτηση. Το παράδειγμα χρησιμοποιεί τη μέθοδο σε ένα αναδρομικό ερώτημα για τους φυσικούς αριθμούς. [Taisuke Sato, Program Transformation and OLDT](https://dtai.cs.kuleuven.be/projects/ALP/newsletter/nov06/content/Historical/content.html)

## Τι λέμε στο eyemind

Ο κανόνας βρίσκει πρώτα έναν προσπελάσιμο αριθμό και προσθέτει ένα. Με την επιλογή `--tabling` η αναζήτηση τελειώνει μόλις απαντηθεί το ερώτημα για το 3.

## Τι συμπεραίνει το eyemind

```text
3 είναι προσπελάσιμος.
```

## Τι αποδεικνύει η απόδειξη

Το αποτέλεσμα **checked** επιβεβαιώνει την παραγωγή του 3 ξεκινώντας από το 0.

## Δοκιμάστε το

```sh
node bin/eyemind.js --tabling examples/reachable-number-el.le
node bin/eyemind.js --check-proof examples/proof/reachable-number-el-le.js --tabling examples/reachable-number-el.le
```
