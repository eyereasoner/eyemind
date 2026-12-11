// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'valori', 'campi-aperti', 'pratica-aperta', 'alto-e-falso', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valori', 'campi-aperti', 'pratica-aperta', 'alto-o-vero', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valori', 'campi-compilati', 'pratica-compilata', 'affitto-alto', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valori', 'campi-compilati', 'pratica-compilata', 'affitto-maggiorato', 750)
struct('le:answer', 'valori', 'campi-compilati', 'pratica-compilata', 'non-alto', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valori', 'campi-compilati', 'pratica-compilata', 'classe-affitto', 'alta')
struct('le:answer', 'valori', 'campi-compilati', 'pratica-compilata', 'alto-e-falso', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valori', 'campi-compilati', 'pratica-compilata', 'alto-o-vero', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valori', 'campi-compilati', 'pratica-compilata', 'alto-e-noto', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valori', 'campi-compilati', 'pratica-compilata', 'alto-o-sconosciuto', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valori', 'campi-compilati', 'pratica-compilata', 'affitto-uguale-partner', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valori', 'campi-compilati', 'pratica-compilata', 'liste-uguali', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valori', 'campi-compilati', 'pratica-compilata', 'lista-in-liste', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valori', 'campi-compilati', 'pratica-compilata', 'insiemi-uguali', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'stato-registro', 'campi-aperti', 'pratica-aperta', 'provvedimento', 'assente')
struct('le:answer', 'stato-registro', 'campi-aperti', 'pratica-aperta', 'codice-partner', 'noto')
struct('le:answer', 'stato-registro', 'campi-aperti', 'pratica-aperta', 'affitto', 'sconosciuto')
struct('le:answer', 'stato-registro', 'campi-aperti', 'pratica-aperta', 'affitto-partner', 'sconosciuto')
struct('le:answer', 'stato-registro', 'campi-compilati', 'pratica-compilata', 'provvedimento', 'assente')
struct('le:answer', 'stato-registro', 'campi-compilati', 'pratica-compilata', 'affitto', 'noto')
struct('le:answer', 'stato-registro', 'campi-compilati', 'pratica-compilata', 'affitto-partner', 'noto')
struct('le:answer', 'stato-registro', 'campi-compilati', 'pratica-compilata', 'codice-partner', 'noto')
struct('le:answer', 'mancanti', 'campi-aperti', 'pratica-aperta', 'liste-uguali', 'affitto')
struct('le:answer', 'mancanti', 'campi-aperti', 'pratica-aperta', 'lista-in-liste', 'affitto')
struct('le:answer', 'mancanti', 'campi-aperti', 'pratica-aperta', 'insiemi-uguali', 'affitto')
struct('le:answer', 'mancanti', 'campi-aperti', 'pratica-aperta', 'affitto-alto', 'affitto')
struct('le:answer', 'mancanti', 'campi-aperti', 'pratica-aperta', 'affitto-maggiorato', 'affitto')
struct('le:answer', 'mancanti', 'campi-aperti', 'pratica-aperta', 'non-alto', 'affitto')
struct('le:answer', 'mancanti', 'campi-aperti', 'pratica-aperta', 'classe-affitto', 'affitto')
struct('le:answer', 'mancanti', 'campi-aperti', 'pratica-aperta', 'affitto-uguale-partner', 'affitto')
struct('le:answer', 'mancanti', 'campi-aperti', 'pratica-aperta', 'affitto-uguale-partner', 'affitto-partner')
struct('le:answer', 'mancanti', 'campi-aperti', 'pratica-aperta', 'alto-e-noto', 'affitto')
struct('le:answer', 'mancanti', 'campi-aperti', 'pratica-aperta', 'alto-o-sconosciuto', 'affitto')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
