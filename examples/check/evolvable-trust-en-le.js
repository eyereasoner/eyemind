// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'justified', 'evolvable relationship', 'the genre preference', 'song selection', 2, 'legitimate interest')
struct('le:answer', 'justified', 'evolvable relationship', 'the email address', 'account login', 3, 'contract')
struct('le:answer', 'justified', 'evolvable relationship', 'the password', 'account login', 3, 'contract')
struct('le:answer', 'justified', 'evolvable relationship', 'the card number', 'payment', 5, 'contract')
struct('le:answer', 'justified', 'evolvable relationship', 'the billing address', 'invoicing', 5, 'legal obligation')
struct('le:answer', 'justified', 'evolvable relationship', 'the card number', 'card storage', 5, 'consent')
struct('le:answer', 'refused', 'evolvable relationship', 'the genre preference', 'marketing', 6, 'no service needs it')
struct('le:answer', 'refused', 'first visit dialog', 'the genre preference', 'song selection', 1, 'it comes before a requested service needs it')
struct('le:answer', 'refused', 'first visit dialog', 'the email address', 'account login', 1, 'it comes before a requested service needs it')
struct('le:answer', 'refused', 'first visit dialog', 'the password', 'account login', 1, 'it comes before a requested service needs it')
struct('le:answer', 'refused', 'first visit dialog', 'the card number', 'payment', 1, 'it comes before a requested service needs it')
struct('le:answer', 'refused', 'first visit dialog', 'the billing address', 'invoicing', 1, 'it comes before a requested service needs it')
struct('le:answer', 'refused', 'first visit dialog', 'the card number', 'card storage', 1, 'it comes before a requested service needs it')
struct('le:answer', 'refused', 'first visit dialog', 'the genre preference', 'marketing', 1, 'no service needs it')
struct('le:answer', 'refused', 'first visit dialog', 'the location', 'advertising', 1, 'no service needs it')
struct('le:answer', 'decided', 'evolvable relationship', 'the genre preference', 'song selection', 2, 'by an agent under human oversight')
struct('le:answer', 'decided', 'evolvable relationship', 'the email address', 'account login', 3, 'automatically by an agent')
struct('le:answer', 'decided', 'evolvable relationship', 'the password', 'account login', 3, 'automatically by an agent')
struct('le:answer', 'decided', 'evolvable relationship', 'the card number', 'payment', 5, 'automatically by an agent')
struct('le:answer', 'decided', 'evolvable relationship', 'the billing address', 'invoicing', 5, 'automatically by an agent')
struct('le:answer', 'decided', 'evolvable relationship', 'the card number', 'card storage', 5, 'by the person in a dialog')
struct('le:answer', 'use', 'evolvable relationship', 'the email address', 'account login')
struct('le:answer', 'use', 'evolvable relationship', 'the password', 'account login')
struct('le:answer', 'use', 'evolvable relationship', 'the billing address', 'invoicing')
struct('le:answer', 'summary', 'evolvable relationship', 6, 1, 3)
struct('le:answer', 'summary', 'first visit dialog', 0, 8, 0)

// Proof check (SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
