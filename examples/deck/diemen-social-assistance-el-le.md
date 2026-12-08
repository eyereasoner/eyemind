# Κοινωνική βοήθεια στο Diemen σε Λογικά Ελληνικά

*Η εθνική νόρμα δίνει το αρχικό ποσό. Το Diemen ορίζει το ποσοστό.*

[Πρόγραμμα](https://github.com/eyereasoner/eyemind/blob/main/examples/diemen-social-assistance-el.le) · [Απαντήσεις](https://github.com/eyereasoner/eyemind/blob/main/examples/output/diemen-social-assistance-el.le) · [Απόδειξη](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/diemen-social-assistance-el-le.js) · [Έκθεση ελέγχου](https://github.com/eyereasoner/eyemind/blob/main/examples/check/diemen-social-assistance-el-le.js) · [Επεξεργαστής](https://eyereasoner.github.io/eyemind/playground/#example=diemen-social-assistance-el-le)

[Όλες οι γλωσσικές εκδόσεις](https://eyereasoner.github.io/eyemind/examples/deck/diemen-social-assistance-nl-le)

## Το ερώτημα

Ένα φανταστικό μεμονωμένο άτομο 35 ετών ζει στο Diemen. Ο φάκελος
ανήκει στην κατηγορία συμπεριφοράς 2. Πόση είναι η μείωση και πόση η
παροχή σε αυτό το μοντέλο;

## Ιστορικό πλαίσιο

Ο ολλανδικός νόμος για τη συμμετοχή (Participatiewet) ορίζει στο
άρθρο 21 μια εθνική νόρμα και υποχρεώνει τους δήμους, στο άρθρο 8, να
θεσπίζουν κανόνες για τις μειώσεις. Το άρθρο 9 του κανονισμού του
Diemen του 2015 συνδέει τη δεύτερη κατηγορία με 30 τοις εκατό για έναν
μήνα.
[Participatiewet](https://wetten.overheid.nl/BWBR0015703/2022-04-01) · [Afstemmingsverordening Diemen 2015](https://lokaleregelgeving.overheid.nl/CVDR345917/1)

## Τι λέμε στο eyemind

Η ημερομηνία αναφοράς, ο κωδικός του δήμου και η κατηγορία
συμπεριφοράς βρίσκονται στον φάκελο. Το μοντέλο χρησιμοποιεί νόρμα
109171 λεπτών του ευρώ. Η μείωση μετριέται σε εκατοστά του λεπτού του
ευρώ, οπότε η νόρμα επί το ποσοστό είναι αμέσως ακέραιος στη μονάδα
που επιλέχθηκε. Το άρθρο 43 αφαιρεί τη μείωση από τη νόρμα στην ίδια
μονάδα.

## Τι συμπεραίνει το eyemind

Η κατηγορία 2 δίνει **30 τοις εκατό για έναν μήνα**. Ο υπολογισμός
δίνει μείωση 32751,30 λεπτών του ευρώ και παροχή 76419,70 λεπτών του
ευρώ. Με την κατηγορία 1 γίνεται 5 τοις εκατό και παροχή 103712,45
λεπτών του ευρώ. Και οι δύο αποφάσεις απαιτούν αιτιολόγηση (Awb 3:46)
και αφήνουν έξι εβδομάδες για ένσταση (Awb 6:7).

```text
dossier-Diemen πληροί στο μοντέλο το άρθρο 21 του Participatiewet.
dossier-Diemen λαμβάνει βάσει του άρθρου 8 μέσω Diemen art. 9 μείωση 30 τοις εκατό για 1 μήνα.
dossier-Diemen λαμβάνει βάσει του άρθρου 43 μείωση 3275130 εκατοστά του λεπτού του ευρώ.
dossier-Diemen λαμβάνει βάσει του άρθρου 43 παροχή 7641970 εκατοστά του λεπτού του ευρώ.
dossier-Diemen πρέπει να αιτιολογηθεί βάσει Awb 3:46.
dossier-Diemen έχει προθεσμία ένστασης 6 εβδομάδων βάσει Awb 6:7.
dossier-lichter πληροί στο μοντέλο το άρθρο 21 του Participatiewet.
dossier-lichter λαμβάνει βάσει του άρθρου 8 μέσω Diemen art. 9 μείωση 5 τοις εκατό για 1 μήνα.
dossier-lichter λαμβάνει βάσει του άρθρου 43 μείωση 545855 εκατοστά του λεπτού του ευρώ.
dossier-lichter λαμβάνει βάσει του άρθρου 43 παροχή 10371245 εκατοστά του λεπτού του ευρώ.
dossier-lichter πρέπει να αιτιολογηθεί βάσει Awb 3:46.
dossier-lichter έχει προθεσμία ένστασης 6 εβδομάδων βάσει Awb 6:7.
```

## Τι αποδεικνύει η απόδειξη

Η έκθεση ελέγχου τελειώνει με `verdict('checked')`. Η απόδειξη
ανάγει τον επιλεγμένο δημοτικό κανόνα στον τόπο, την ημερομηνία και
την κατηγορία, και ελέγχει στη συνέχεια τον πολλαπλασιασμό και την
αφαίρεση με ακέραιους.

## Δοκιμάστε το

```sh
node bin/eyemind.js examples/diemen-social-assistance-el.le
node bin/eyemind.js --check-proof examples/proof/diemen-social-assistance-el-le.js examples/diemen-social-assistance-el.le
```

Στο σενάριο `Diemen`, αλλάξτε την κατηγορία συμπεριφοράς 2 σε 1. Η
παροχή συμπίπτει τότε με εκείνη του δεύτερου φακέλου.
