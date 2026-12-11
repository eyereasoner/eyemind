// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'values', 'open-fields', 'open-file', 'high-and-false', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'values', 'open-fields', 'open-file', 'high-or-true', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'values', 'completed-fields', 'completed-file', 'rent-high', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'values', 'completed-fields', 'completed-file', 'raised-rent', 750)
struct('le:answer', 'values', 'completed-fields', 'completed-file', 'not-high', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'values', 'completed-fields', 'completed-file', 'rent-class', 'high')
struct('le:answer', 'values', 'completed-fields', 'completed-file', 'high-and-false', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'values', 'completed-fields', 'completed-file', 'high-or-true', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'values', 'completed-fields', 'completed-file', 'high-and-known', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'values', 'completed-fields', 'completed-file', 'high-or-unknown', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'values', 'completed-fields', 'completed-file', 'rent-equals-partner', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'values', 'completed-fields', 'completed-file', 'lists-equal', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'values', 'completed-fields', 'completed-file', 'list-in-lists', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'values', 'completed-fields', 'completed-file', 'sets-equal', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'register-status', 'open-fields', 'open-file', 'decision', 'absent')
struct('le:answer', 'register-status', 'open-fields', 'open-file', 'partner-code', 'known')
struct('le:answer', 'register-status', 'open-fields', 'open-file', 'rent', 'unknown')
struct('le:answer', 'register-status', 'open-fields', 'open-file', 'partner-rent', 'unknown')
struct('le:answer', 'register-status', 'completed-fields', 'completed-file', 'decision', 'absent')
struct('le:answer', 'register-status', 'completed-fields', 'completed-file', 'rent', 'known')
struct('le:answer', 'register-status', 'completed-fields', 'completed-file', 'partner-rent', 'known')
struct('le:answer', 'register-status', 'completed-fields', 'completed-file', 'partner-code', 'known')
struct('le:answer', 'missing', 'open-fields', 'open-file', 'lists-equal', 'rent')
struct('le:answer', 'missing', 'open-fields', 'open-file', 'list-in-lists', 'rent')
struct('le:answer', 'missing', 'open-fields', 'open-file', 'sets-equal', 'rent')
struct('le:answer', 'missing', 'open-fields', 'open-file', 'rent-high', 'rent')
struct('le:answer', 'missing', 'open-fields', 'open-file', 'raised-rent', 'rent')
struct('le:answer', 'missing', 'open-fields', 'open-file', 'not-high', 'rent')
struct('le:answer', 'missing', 'open-fields', 'open-file', 'rent-class', 'rent')
struct('le:answer', 'missing', 'open-fields', 'open-file', 'rent-equals-partner', 'rent')
struct('le:answer', 'missing', 'open-fields', 'open-file', 'rent-equals-partner', 'partner-rent')
struct('le:answer', 'missing', 'open-fields', 'open-file', 'high-and-known', 'rent')
struct('le:answer', 'missing', 'open-fields', 'open-file', 'high-or-unknown', 'rent')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
