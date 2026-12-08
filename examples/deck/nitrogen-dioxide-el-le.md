# Διοξείδιο του αζώτου ανά ώρα στα Λογικά Ελληνικά

*Ποιες ώρες ήταν πάνω από την ωριαία οριακή τιμή, και γιατί λείπει μια μέτρηση;*

[Πρόγραμμα](https://github.com/eyereasoner/eyemind/blob/main/examples/nitrogen-dioxide-el.le) · [Δεδομένα Turtle](https://github.com/eyereasoner/eyemind/blob/main/examples/data/nitrogen-dioxide-el.ttl) · [Απαντήσεις](https://github.com/eyereasoner/eyemind/blob/main/examples/output/nitrogen-dioxide-el.le) · [Απόδειξη](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/nitrogen-dioxide-el-le.js) · [Έκθεση ελέγχου](https://github.com/eyereasoner/eyemind/blob/main/examples/check/nitrogen-dioxide-el-le.js) · [Επεξεργαστής](https://eyereasoner.github.io/eyemind/playground/#example=nitrogen-dioxide-el-le)

[Όλες οι γλωσσικές εκδόσεις](https://eyereasoner.github.io/eyemind/examples/deck/nitrogen-dioxide-nl-le)

## Το ερώτημα

Τρεις φανταστικοί σταθμοί μέτρησης μετρούν το διοξείδιο του αζώτου κάθε ώρα,
από τις 7 έως τις 11. Κάθε σταθμός κρατά τις ωριαίες τιμές του ως ένα μόνο
RDF literal: έναν χάρτη SPARQL CDT από ώρα σε τιμή, με `null` για ώρα
χωρίς μέτρηση. Ποιες ώρες είναι πάνω από την ωριαία οριακή τιμή των
200 µg/m³, πόσες φορές συμβαίνει αυτό ανά σταθμό, ποια είναι η υψηλότερη
ωριαία τιμή, και συμπίπτει μια μέτρηση που λείπει με συντήρηση;

## Ιστορικό πλαίσιο

Η Οδηγία 2008/50/ΕΚ ορίζει για το διοξείδιο του αζώτου ωριαία οριακή τιμή
200 µg/m³, η οποία δεν επιτρέπεται να ξεπεραστεί περισσότερες από 18 φορές
ανά ημερολογιακό έτος. Το παράδειγμα μετρά μόνο τις υπερβάσεις ενός πρωινού.
[Οδηγία 2008/50/ΕΚ](https://eur-lex.europa.eu/eli/dir/2008/50/oj)

Ο Olaf Hartig και ο Gregory Todd Williams πρότειναν τα SPARQL CDTs: λίστες
και χάρτες ως RDF literals με τους τύπους δεδομένων `cdt:List` και
`cdt:Map`, με συναρτήσεις, τη συνάθροιση FOLD και τον τελεστή UNFOLD στη
SPARQL. Μια σειρά μετρήσεων μένει έτσι μία τιμή στον γράφο.
[SPARQL CDTs](https://awslabs.github.io/SPARQL-CDTs/spec/latest.html)

## Τι λέμε στο eyemind

Τα δεδομένα Turtle δίνουν σε κάθε σταθμό έναν χάρτη και μια λίστα:

```turtle
ex:stationsplein ex:uurwaarden "{7: 148, 8: 205, 9: 231, 10: null, 11: 187}"^^cdt:Map ;
    ex:onderhoudsuren "[10]"^^cdt:List .
```

Τα Λογικά Ελληνικά διαβάζουν μια `cdt:List` ως λίστα και έναν `cdt:Map`
ως λίστα ζευγών `[κλειδί, τιμή]`. Το `null` γίνεται το όνομα `null`.
Οι κανόνες χρησιμοποιούν επομένως συνηθισμένες συνθήκες λιστών:

```text
ένας σταθμός S μετρά στις μία ώρα T συγκέντρωση μία τιμή W µg ανά m3
    αν S έχει τις ωριαίες τιμές ένας πίνακας M
    και [T, W] περιέχεται σε M
    και W είναι διαφορετικό από null.
```

Μια ώρα με `[T, null]` στον πίνακα δεν έχει μέτρηση. Βρίσκεται στις ώρες
συντήρησης, ή η αιτία είναι άγνωστη.

## Τι συμπεραίνει το eyemind

```text
% ερώτημα υπερβάσεις
ex:stationsplein υπερβαίνει στις 8 την ωριαία οριακή τιμή κατά 5 µg ανά m3.
ex:stationsplein υπερβαίνει στις 9 την ωριαία οριακή τιμή κατά 31 µg ανά m3.
ex:havenkade υπερβαίνει στις 9 την ωριαία οριακή τιμή κατά 14 µg ανά m3.
ex:havenkade υπερβαίνει στις 10 την ωριαία οριακή τιμή κατά 2 µg ανά m3.

% ερώτημα πλήθη
ex:stationsplein υπερβαίνει την ωριαία οριακή τιμή 2 φορές.
ex:parkweg υπερβαίνει την ωριαία οριακή τιμή 0 φορές.
ex:havenkade υπερβαίνει την ωριαία οριακή τιμή 2 φορές.

% ερώτημα μέγιστα
ex:stationsplein μετρά το πολύ 231 µg ανά m3.
ex:parkweg μετρά το πολύ 81 µg ανά m3.
ex:havenkade μετρά το πολύ 214 µg ανά m3.

% ερώτημα ελλείψεις
ex:stationsplein δεν έχει μέτρηση στις 10 με αιτία συντήρηση.
ex:parkweg δεν έχει μέτρηση στις 9 με αιτία άγνωστη.
```

```js
struct('le:answer', 'πλήθη', iri('https://example.org/lucht/stationsplein'), 2)
struct('le:answer', 'ελλείψεις', iri('https://example.org/lucht/parkweg'), 9, 'άγνωστη')
```

## Τι αποδεικνύει η απόδειξη

Η έκθεση δίνει `verdict('checked')`. Κάθε απάντηση στηρίζεται στον χάρτη
όπως τον διαβάζει το eyemind από τα δεδομένα Turtle. Το πλήθος και το
μέγιστο συγκεντρώνουν όλες τις ώρες από πλήρεις πίνακες.

## Δοκιμάστε το

```sh
node bin/eyemind.js examples/nitrogen-dioxide-el.le examples/data/nitrogen-dioxide-el.ttl
node bin/eyemind.js --check-proof examples/proof/nitrogen-dioxide-el-le.js examples/nitrogen-dioxide-el.le examples/data/nitrogen-dioxide-el.ttl
node bin/eyemind.js --explain examples/nitrogen-dioxide-el.le examples/data/nitrogen-dioxide-el.ttl
```

Προσθέστε το `9` στις ώρες συντήρησης του `ex:parkweg`. Η μέτρηση που
λείπει στις 9 εξηγείται τότε από τη συντήρηση.
