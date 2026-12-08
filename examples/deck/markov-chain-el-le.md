# Βήματα αλυσίδας Μαρκόφ

[Πρόγραμμα](https://github.com/eyereasoner/eyemind/blob/main/examples/markov-chain-el.le) · [Απαντήσεις](https://github.com/eyereasoner/eyemind/blob/main/examples/output/markov-chain-el.le) · [Απόδειξη](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/markov-chain-el-le.js) · [Έκθεση ελέγχου](https://github.com/eyereasoner/eyemind/blob/main/examples/check/markov-chain-el-le.js) · [Επεξεργαστής](https://eyereasoner.github.io/eyemind/playground/#example=markov-chain-el-le)

[Όλες οι γλωσσικές εκδόσεις](https://eyereasoner.github.io/eyemind/examples/deck/markov-chain-en-le)

## Το ερώτημα

Πώς αλλάζει η κατανομή σε τρία βήματα; Τι συμβαίνει αν μια γραμμή αθροίζει μόνο σε 99 τοις εκατό;

## Ιστορικό πλαίσιο

Το 1913 ο Μαρκόφ μελέτησε την εξάρτηση διαδοχικών γραμμάτων στον Ευγένιο Ονέγκιν. Σε αυτή την αλυσίδα η τρέχουσα κατάσταση καθορίζει τις πιθανότητες του επόμενου βήματος. [Andrei Markov (1913)](https://doi.org/10.1017/s0269889706001074)

## Τι λέμε στο eyemind

Αρχίζουμε με βάρη 60, 30 και 10 στα 100. Σε κάθε βήμα πολλαπλασιάζουμε τα βάρη με τον πίνακα. Μια έγκυρη γραμμή έχει μη αρνητικά βάρη που αθροίζονται σε 100.

## Τι συμπεραίνει το eyemind

```text
alpha έχει έγκυρη γραμμή [80, 15, 5].
beta έχει έγκυρη γραμμή [10, 70, 20].
gamma έχει έγκυρη γραμμή [25, 25, 50].
στο βήμα 0 τα βάρη είναι [60, 30, 10] από 100.
στο βήμα 1 τα βάρη είναι [5350, 3250, 1400] από 10000.
στο βήμα 2 τα βάρη είναι [495500, 342750, 161750] από 1000000.
στο βήμα 3 τα βάρη είναι [47111250, 35468750, 17420000] από 100000000.
alpha έχει έγκυρη γραμμή [80, 15, 5].
gamma έχει έγκυρη γραμμή [25, 25, 50].
στο βήμα 0 τα βάρη είναι [60, 30, 10] από 100.
```

## Τι αποδεικνύει η απόδειξη

Το αποτέλεσμα **checked** επιβεβαιώνει τις τρεις ενημερώσεις για τον έγκυρο πίνακα. Με ελλιπή γραμμή προκύπτει μόνο η αρχική κατανομή.

## Δοκιμάστε το

```sh
node bin/eyemind.js examples/markov-chain-el.le
node bin/eyemind.js --check-proof examples/proof/markov-chain-el-le.js examples/markov-chain-el.le
```
