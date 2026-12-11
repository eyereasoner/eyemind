// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'onderbouwing', 'proefaanvragen', 'aanvraag-Ada', 'Ada', 'ouder-dan-65', 'geboortedatum')
struct('le:answer', 'onderbouwing', 'proefaanvragen', 'aanvraag-Ada', 'Ada', 'inkomen-onder-grens', 'inkomensgegeven')
struct('le:answer', 'onderbouwing', 'proefaanvragen', 'aanvraag-Bo', 'Bo', 'ouder-dan-65', 'bewijsbevestiging')
struct('le:answer', 'onderbouwing', 'proefaanvragen', 'aanvraag-Bo', 'Bo', 'inkomen-onder-grens', 'bewijsbevestiging')
struct('le:answer', 'kortingspas', 'proefaanvragen', 'aanvraag-Ada', 'Ada')
struct('le:answer', 'kortingspas', 'proefaanvragen', 'aanvraag-Bo', 'Bo')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
