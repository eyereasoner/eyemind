# Μετρητής κώδικα Gray

[Πρόγραμμα](https://github.com/eyereasoner/eyemind/blob/main/examples/gray-code-counter-el.le) · [Απαντήσεις](https://github.com/eyereasoner/eyemind/blob/main/examples/output/gray-code-counter-el.le) · [Απόδειξη](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/gray-code-counter-el-le.js) · [Έκθεση ελέγχου](https://github.com/eyereasoner/eyemind/blob/main/examples/check/gray-code-counter-el-le.js) · [Επεξεργαστής](https://eyereasoner.github.io/eyemind/playground/#example=gray-code-counter-el-le)

[Όλες οι γλωσσικές εκδόσεις](https://eyereasoner.github.io/eyemind/examples/deck/gray-code-counter-en-le)

## Το ερώτημα

Ποιες καταστάσεις επισκέπτεται ένας μετρητής Gray τριών μπιτ; Τι συμβαίνει όταν το σήμα χρονισμού είναι μηδέν;

## Ιστορικό πλαίσιο

Ο Frank Gray περιέγραψε έναν ανακλώμενο δυαδικό κώδικα που αλλάζει ένα μπιτ σε κάθε μετάβαση. Το κύκλωμα του παραδείγματος ακολουθεί τη σχεδίαση του William F. Clocksin. [Frank Gray, US 2632058](https://patents.google.com/patent/US2632058A/en)

## Τι λέμε στο eyemind

Το σήμα 1 ενημερώνει τα τρία μπιτ σύμφωνα με τις εξισώσεις των πυλών. Το σήμα 0 διατηρεί την κατάσταση. Ο κανόνας επεξεργάζεται τα σήματα με τη σειρά της λίστας.

## Τι συμπεραίνει το eyemind

```text
πλήρης κύκλος δίνει την ακολουθία [[0, 0, 1], [0, 1, 1], [0, 1, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1], [1, 0, 0], [0, 0, 0], [0, 0, 1]].
διακεκομμένος χρονισμός δίνει την ακολουθία [[0, 0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 1], [0, 1, 0]].
πλήρης κύκλος αλλάζει ένα μπιτ ανά βήμα.
```

## Τι αποδεικνύει η απόδειξη

Το αποτέλεσμα **checked** επιβεβαιώνει οκτώ καταστάσεις ανά κύκλο και αλλαγή ενός μπιτ ανά βήμα. Στον διακεκομμένο χρονισμό, κάθε μηδέν επαναλαμβάνει την τρέχουσα κατάσταση.

## Δοκιμάστε το

```sh
node bin/eyemind.js examples/gray-code-counter-el.le
node bin/eyemind.js --check-proof examples/proof/gray-code-counter-el-le.js examples/gray-code-counter-el.le
```
