// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'ενώσεις', 'ενωμένη διακλάδωση', 'κορυφή')
struct('le:answer', 'διαμάντια', 'ενωμένη διακλάδωση', 'αρχική', 'ισχύει')
struct('le:answer', 'διαμάντια', 'ενωμένη διακλάδωση', 'ανακλαστική κλειστότητα', 'ισχύει')
struct('le:answer', 'διαμάντια', 'μεμονωμένη ακμή', 'ανακλαστική κλειστότητα', 'ισχύει')
struct('le:answer', 'διαμάντια', 'μεμονωμένη ακμή', 'αρχική', 'αποτυγχάνει')
struct('le:answer', 'διαμάντια', 'ανοικτή διακλάδωση', 'αρχική', 'αποτυγχάνει')
struct('le:answer', 'διαμάντια', 'ανοικτή διακλάδωση', 'ανακλαστική κλειστότητα', 'αποτυγχάνει')

// Proof check (SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
