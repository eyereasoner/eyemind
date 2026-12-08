// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'ελλείψεις', 'δέντρα', 'δέντρο-κέντρου', 'νομιμότητα', 'συναίνεση-γείτονα')
struct('le:answer', 'ελλείψεις', 'δέντρα', 'δέντρο-κέντρου', 'δικαίωμα-αντίρρησης', 'ψηλότερο-από-μεσότοιχο')
struct('le:answer', 'ελλείψεις', 'δέντρα', 'δέντρο-κέντρου', 'αποζημίωση', 'ημερομηνία-όχλησης')
struct('le:answer', 'ελλείψεις', 'δέντρα', 'εξωτερικό-δέντρο', 'νομιμότητα', 'συναίνεση-γείτονα')
struct('le:answer', 'ελλείψεις', 'δέντρα', 'εξωτερικό-δέντρο', 'δικαίωμα-αντίρρησης', 'ψηλότερο-από-μεσότοιχο')
struct('le:answer', 'ελλείψεις', 'δέντρα', 'εξωτερικό-δέντρο', 'αποζημίωση', 'ημερομηνία-όχλησης')
struct('le:answer', 'εκατοστά', 'δέντρα', 'δέντρο-κέντρου', 100, 'fictieve APV 2.75')
struct('le:answer', 'εκατοστά', 'δέντρα', 'εξωτερικό-δέντρο', 200, 'BW 5:42 lid 2')
struct('le:answer', 'μέτρα', 'δέντρα', 'δέντρο-κέντρου', 1)
struct('le:answer', 'μέτρα', 'δέντρα', 'εξωτερικό-δέντρο', 2)

// Proof check (SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
