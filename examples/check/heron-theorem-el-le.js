// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'εμβαδά', 'πλευρές', 'ορθογώνιο', 6.0)
struct('le:answer', 'εμβαδά', 'πλευρές', 'ισόπλευρο', 0.4330127018922193)
struct('le:answer', 'εμβαδά', 'πλευρές', 'ισοσκελές', 12.0)
struct('le:answer', 'εμβαδά', 'πλευρές', 'σκαληνό', 26.832815729997478)
struct('le:answer', 'εμβαδά', 'πλευρές', 'συνευθειακό', 0.0)
struct('le:answer', 'εμβαδά', 'πλευρές', 'κλασματικές πλευρές', 5.84605155211618)
struct('le:answer', 'έλεγχοι', 'πλευρές', 'ορθογώνιο')
struct('le:answer', 'έλεγχοι', 'πλευρές', 'ισόπλευρο')
struct('le:answer', 'έλεγχοι', 'πλευρές', 'ισοσκελές')
struct('le:answer', 'έλεγχοι', 'πλευρές', 'σκαληνό')
struct('le:answer', 'έλεγχοι', 'πλευρές', 'συνευθειακό')
struct('le:answer', 'έλεγχοι', 'πλευρές', 'κλασματικές πλευρές')
struct('le:answer', 'καταστάσεις', 'πλευρές', 'ορθογώνιο', 'έγκυρο')
struct('le:answer', 'καταστάσεις', 'πλευρές', 'ισόπλευρο', 'έγκυρο')
struct('le:answer', 'καταστάσεις', 'πλευρές', 'ισοσκελές', 'έγκυρο')
struct('le:answer', 'καταστάσεις', 'πλευρές', 'σκαληνό', 'έγκυρο')
struct('le:answer', 'καταστάσεις', 'πλευρές', 'κλασματικές πλευρές', 'έγκυρο')
struct('le:answer', 'καταστάσεις', 'πλευρές', 'συνευθειακό', 'εκφυλισμένο')
struct('le:answer', 'καταστάσεις', 'πλευρές', 'υπερβολικό μήκος', 'άκυρο')
struct('le:answer', 'καταστάσεις', 'πλευρές', 'μηδενική πλευρά', 'άκυρο')

// Proof check (SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
