# Ο Σωκράτης είναι θνητός

[Πρόγραμμα](https://github.com/eyereasoner/eyemind/blob/main/examples/socrates-el.le) · [Απαντήσεις](https://github.com/eyereasoner/eyemind/blob/main/examples/output/socrates-el.le) · [Απόδειξη](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/socrates-el-le.js) · [Αναφορά ελέγχου](https://github.com/eyereasoner/eyemind/blob/main/examples/check/socrates-el-le.js) · [Επεξεργαστής](https://eyereasoner.github.io/eyemind/playground/#example=socrates-el-le)

[Όλες οι γλωσσικές εκδόσεις](https://eyereasoner.github.io/eyemind/examples/deck/socrates-en-le)

## Το ερώτημα

Ο Σωκράτης είναι άνθρωπος, και η κλάση των ανθρώπων είναι υποκλάση των θνητών. Σε ποιες κλάσεις ανήκει ο Σωκράτης; Οι εκδοχές σε Logic Script, Notation3 και SPARQL 1.2 RL θέτουν το ίδιο ερώτημα με την ίδια δομή: ένας γενικός κανόνας ακολουθεί την ιεραρχία των κλάσεων.

## Ιστορικό πλαίσιο

Ο Αριστοτέλης ανέπτυξε μια συστηματική θεωρία των συλλογισμών. Το παράδειγμα του Σωκράτη εφαρμόζει έναν γενικό κανόνα σε ένα πρόσωπο. [Αριστοτέλης](https://plato.stanford.edu/entries/aristotle-logic/)

## Τι λέμε στο eyemind

Τα πρότυπα δίνουν δύο μορφές προτάσεων: ένα πράγμα είναι στιγμιότυπο της κλάσης μιας κλάσης, και μια κλάση είναι υποκλάση της κλάσης μιας κλάσης. Ο κανόνας λέει ότι ένα πράγμα X είναι στιγμιότυπο της κλάσης B αν το X είναι στιγμιότυπο της κλάσης A και η A είναι υποκλάση της κλάσης B. Τα αναγνωριστικά X, A και B ονομάζουν τις μεταβλητές.

## Τι συμπεραίνει το eyemind

Ο κανόνας ακολουθεί την ιεραρχία: ο Σωκράτης είναι στιγμιότυπο της κλάσης Άνθρωπος και επομένως και της κλάσης Θνητός.

```text
ο Σωκράτης είναι στιγμιότυπο της κλάσης Θνητός.
ο Σωκράτης είναι στιγμιότυπο της κλάσης Άνθρωπος.
```

## Τι αποδεικνύει η απόδειξη

Η απόδειξη εφαρμόζει τον κανόνα στα δύο γεγονότα, όπως στην εκδοχή σε Logic Script. Ο έλεγχος επιβεβαιώνει τις απαντήσεις σε σχέση με το πρόγραμμα με την ετυμηγορία **checked**.

## Δοκιμάστε το

Εκτελέστε το πρόγραμμα και ελέγξτε την αποθηκευμένη απόδειξη.

```sh
node bin/eyemind.js examples/socrates-el.le
node bin/eyemind.js --check-proof examples/proof/socrates-el-le.js examples/socrates-el.le
```
