// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'wartości', 'pola-otwarte', 'sprawa-otwarta', 'wysoki-i-fałsz', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'wartości', 'pola-otwarte', 'sprawa-otwarta', 'wysoki-lub-prawda', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'wartości', 'pola-wypełnione', 'sprawa-wypełniona', 'czynsz-wysoki', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'wartości', 'pola-wypełnione', 'sprawa-wypełniona', 'czynsz-podwyższony', 750)
struct('le:answer', 'wartości', 'pola-wypełnione', 'sprawa-wypełniona', 'nie-wysoki', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'wartości', 'pola-wypełnione', 'sprawa-wypełniona', 'klasa-czynszu', 'wysoka')
struct('le:answer', 'wartości', 'pola-wypełnione', 'sprawa-wypełniona', 'wysoki-i-fałsz', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'wartości', 'pola-wypełnione', 'sprawa-wypełniona', 'wysoki-lub-prawda', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'wartości', 'pola-wypełnione', 'sprawa-wypełniona', 'wysoki-i-znany', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'wartości', 'pola-wypełnione', 'sprawa-wypełniona', 'wysoki-lub-nieznany', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'wartości', 'pola-wypełnione', 'sprawa-wypełniona', 'czynsz-równy-partnerowi', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'wartości', 'pola-wypełnione', 'sprawa-wypełniona', 'listy-równe', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'wartości', 'pola-wypełnione', 'sprawa-wypełniona', 'lista-w-listach', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'wartości', 'pola-wypełnione', 'sprawa-wypełniona', 'zbiory-równe', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'status-rejestru', 'pola-otwarte', 'sprawa-otwarta', 'decyzja', 'nieobecne')
struct('le:answer', 'status-rejestru', 'pola-otwarte', 'sprawa-otwarta', 'kod-partnera', 'znane')
struct('le:answer', 'status-rejestru', 'pola-otwarte', 'sprawa-otwarta', 'czynsz', 'nieznane')
struct('le:answer', 'status-rejestru', 'pola-otwarte', 'sprawa-otwarta', 'czynsz-partnera', 'nieznane')
struct('le:answer', 'status-rejestru', 'pola-wypełnione', 'sprawa-wypełniona', 'decyzja', 'nieobecne')
struct('le:answer', 'status-rejestru', 'pola-wypełnione', 'sprawa-wypełniona', 'czynsz', 'znane')
struct('le:answer', 'status-rejestru', 'pola-wypełnione', 'sprawa-wypełniona', 'czynsz-partnera', 'znane')
struct('le:answer', 'status-rejestru', 'pola-wypełnione', 'sprawa-wypełniona', 'kod-partnera', 'znane')
struct('le:answer', 'braki', 'pola-otwarte', 'sprawa-otwarta', 'listy-równe', 'czynsz')
struct('le:answer', 'braki', 'pola-otwarte', 'sprawa-otwarta', 'lista-w-listach', 'czynsz')
struct('le:answer', 'braki', 'pola-otwarte', 'sprawa-otwarta', 'zbiory-równe', 'czynsz')
struct('le:answer', 'braki', 'pola-otwarte', 'sprawa-otwarta', 'czynsz-wysoki', 'czynsz')
struct('le:answer', 'braki', 'pola-otwarte', 'sprawa-otwarta', 'czynsz-podwyższony', 'czynsz')
struct('le:answer', 'braki', 'pola-otwarte', 'sprawa-otwarta', 'nie-wysoki', 'czynsz')
struct('le:answer', 'braki', 'pola-otwarte', 'sprawa-otwarta', 'klasa-czynszu', 'czynsz')
struct('le:answer', 'braki', 'pola-otwarte', 'sprawa-otwarta', 'czynsz-równy-partnerowi', 'czynsz')
struct('le:answer', 'braki', 'pola-otwarte', 'sprawa-otwarta', 'czynsz-równy-partnerowi', 'czynsz-partnera')
struct('le:answer', 'braki', 'pola-otwarte', 'sprawa-otwarta', 'wysoki-i-znany', 'czynsz')
struct('le:answer', 'braki', 'pola-otwarte', 'sprawa-otwarta', 'wysoki-lub-nieznany', 'czynsz')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
