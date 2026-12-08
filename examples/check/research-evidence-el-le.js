// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'εκθέσεις', 'ιστορικό-δημοσιεύσεων', 'πιλοτική-έκθεση', 'ψύξη', 'πιλοτική-στέγη', date(2026, 2, 10))
struct('le:answer', 'εκθέσεις', 'ιστορικό-δημοσιεύσεων', 'πιλοτική-έκθεση', 'ψύξη', 'πιλοτική-στέγη', date(2026, 3, 10))
struct('le:answer', 'εκθέσεις', 'ιστορικό-δημοσιεύσεων', 'έκθεση-επανάληψης', 'ασαφές-αποτέλεσμα', 'επανάληψη-στέγης', date(2026, 3, 10))
struct('le:answer', 'εκθέσεις', 'ιστορικό-δημοσιεύσεων', 'πιλοτική-έκθεση', 'ψύξη', 'πιλοτική-στέγη', date(2026, 4, 10))
struct('le:answer', 'εκθέσεις', 'ιστορικό-δημοσιεύσεων', 'διορθωμένη-έκθεση', 'ψύξη', 'επανάληψη-στέγης', date(2026, 4, 10))
struct('le:answer', 'αξιολογήσεις', 'ιστορικό-δημοσιεύσεων', date(2026, 1, 31), 'κανένα-εύρημα')
struct('le:answer', 'αξιολογήσεις', 'ιστορικό-δημοσιεύσεων', date(2026, 2, 10), 'προκαταρκτική-στήριξη')
struct('le:answer', 'αξιολογήσεις', 'ιστορικό-δημοσιεύσεων', date(2026, 3, 10), 'μικτά-ευρήματα')
struct('le:answer', 'αξιολογήσεις', 'ιστορικό-δημοσιεύσεων', date(2026, 4, 10), 'επαναληπτική-στήριξη')

// Proof check (SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
