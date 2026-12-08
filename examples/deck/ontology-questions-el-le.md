# Ερωτήματα επάρκειας μιας οντολογίας

[Πρόγραμμα](https://github.com/eyereasoner/eyemind/blob/main/examples/ontology-questions-el.le) · [Δεδομένα](https://github.com/eyereasoner/eyemind/blob/main/examples/data/ontology-questions-el.ttl) · [Απαντήσεις](https://github.com/eyereasoner/eyemind/blob/main/examples/output/ontology-questions-el.le) · [Απόδειξη](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/ontology-questions-el-le.js) · [Έκθεση ελέγχου](https://github.com/eyereasoner/eyemind/blob/main/examples/check/ontology-questions-el-le.js) · [Επεξεργαστής](https://eyereasoner.github.io/eyemind/playground/#example=ontology-questions-el-le)

[Όλες οι γλωσσικές εκδόσεις](https://eyereasoner.github.io/eyemind/examples/deck/ontology-questions-en-le)

## Το ερώτημα

Ποια ερωτήματα μπορεί να απαντήσει ο ερευνητικός κατάλογος;

## Ιστορικό πλαίσιο

Οι Grüninger και Fox χρησιμοποίησαν ερωτήματα επάρκειας για να δηλώσουν τι πρέπει να απαντά μια οντολογία. Εδώ οι δηλώσεις RDF παράγουν σχετικά παραδείγματα. [Michael Grüninger & Mark S. Fox (1995)](https://eil.mie.utoronto.ca/wp-content/uploads/enterprise-modelling/papers/gruninger-ijcai95.pdf)

## Τι λέμε στο eyemind

Οι κλάσεις, οι υποκλάσεις, τα πεδία ορισμού και τιμών και οι αντίστροφες ιδιότητες συμπληρώνουν τα πεδία των ερωτημάτων.

## Τι συμπεραίνει το eyemind

```text
η οντολογία προτείνει ερώτημα [στιγμιότυπα της, ex:Study] με μορφή απάντησης άτομα.
η οντολογία προτείνει ερώτημα [στιγμιότυπα της, ex:Replication] με μορφή απάντησης άτομα.
η οντολογία προτείνει ερώτημα [στιγμιότυπα της, ex:Dataset] με μορφή απάντησης άτομα.
η οντολογία προτείνει ερώτημα [διάκριση, ex:Replication, ex:Study] με μορφή απάντησης ορισμός.
η οντολογία προτείνει ερώτημα [συνδεδεμένα ζεύγη, ex:Study, ex:uses, ex:Dataset] με μορφή απάντησης ζεύγη.
η οντολογία προτείνει ερώτημα [αντίστροφοι σύνδεσμοι, ex:uses, ex:usedBy] με μορφή απάντησης αντίστοιχα ζεύγη.
```

## Τι αποδεικνύει η απόδειξη

Το αποτέλεσμα **checked** επιβεβαιώνει έξι ερωτήματα με τις αναμενόμενες μορφές απάντησης.

## Δοκιμάστε το

```sh
node bin/eyemind.js examples/ontology-questions-el.le examples/data/ontology-questions-el.ttl
node bin/eyemind.js --check-proof examples/proof/ontology-questions-el-le.js examples/ontology-questions-el.le examples/data/ontology-questions-el.ttl
```
