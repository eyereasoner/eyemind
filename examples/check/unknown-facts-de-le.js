// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'Werte', 'offene-Felder', 'offenes-Dossier', 'hoch-und-falsch', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'Werte', 'offene-Felder', 'offenes-Dossier', 'hoch-oder-wahr', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'Werte', 'ausgefüllte-Felder', 'ausgefülltes-Dossier', 'Miete-hoch', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'Werte', 'ausgefüllte-Felder', 'ausgefülltes-Dossier', 'erhöhte-Miete', 750)
struct('le:answer', 'Werte', 'ausgefüllte-Felder', 'ausgefülltes-Dossier', 'nicht-hoch', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'Werte', 'ausgefüllte-Felder', 'ausgefülltes-Dossier', 'Mietklasse', 'hoch')
struct('le:answer', 'Werte', 'ausgefüllte-Felder', 'ausgefülltes-Dossier', 'hoch-und-falsch', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'Werte', 'ausgefüllte-Felder', 'ausgefülltes-Dossier', 'hoch-oder-wahr', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'Werte', 'ausgefüllte-Felder', 'ausgefülltes-Dossier', 'hoch-und-bekannt', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'Werte', 'ausgefüllte-Felder', 'ausgefülltes-Dossier', 'hoch-oder-unbekannt', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'Werte', 'ausgefüllte-Felder', 'ausgefülltes-Dossier', 'Miete-gleich-Partner', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'Werte', 'ausgefüllte-Felder', 'ausgefülltes-Dossier', 'Listen-gleich', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'Werte', 'ausgefüllte-Felder', 'ausgefülltes-Dossier', 'Liste-in-Listen', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'Werte', 'ausgefüllte-Felder', 'ausgefülltes-Dossier', 'Mengen-gleich', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'Registerstatus', 'offene-Felder', 'offenes-Dossier', 'Bescheid', 'abwesend')
struct('le:answer', 'Registerstatus', 'offene-Felder', 'offenes-Dossier', 'Partnercode', 'bekannt')
struct('le:answer', 'Registerstatus', 'offene-Felder', 'offenes-Dossier', 'Miete', 'unbekannt')
struct('le:answer', 'Registerstatus', 'offene-Felder', 'offenes-Dossier', 'Partnermiete', 'unbekannt')
struct('le:answer', 'Registerstatus', 'ausgefüllte-Felder', 'ausgefülltes-Dossier', 'Bescheid', 'abwesend')
struct('le:answer', 'Registerstatus', 'ausgefüllte-Felder', 'ausgefülltes-Dossier', 'Miete', 'bekannt')
struct('le:answer', 'Registerstatus', 'ausgefüllte-Felder', 'ausgefülltes-Dossier', 'Partnermiete', 'bekannt')
struct('le:answer', 'Registerstatus', 'ausgefüllte-Felder', 'ausgefülltes-Dossier', 'Partnercode', 'bekannt')
struct('le:answer', 'fehlend', 'offene-Felder', 'offenes-Dossier', 'Listen-gleich', 'Miete')
struct('le:answer', 'fehlend', 'offene-Felder', 'offenes-Dossier', 'Liste-in-Listen', 'Miete')
struct('le:answer', 'fehlend', 'offene-Felder', 'offenes-Dossier', 'Mengen-gleich', 'Miete')
struct('le:answer', 'fehlend', 'offene-Felder', 'offenes-Dossier', 'Miete-hoch', 'Miete')
struct('le:answer', 'fehlend', 'offene-Felder', 'offenes-Dossier', 'erhöhte-Miete', 'Miete')
struct('le:answer', 'fehlend', 'offene-Felder', 'offenes-Dossier', 'nicht-hoch', 'Miete')
struct('le:answer', 'fehlend', 'offene-Felder', 'offenes-Dossier', 'Mietklasse', 'Miete')
struct('le:answer', 'fehlend', 'offene-Felder', 'offenes-Dossier', 'Miete-gleich-Partner', 'Miete')
struct('le:answer', 'fehlend', 'offene-Felder', 'offenes-Dossier', 'Miete-gleich-Partner', 'Partnermiete')
struct('le:answer', 'fehlend', 'offene-Felder', 'offenes-Dossier', 'hoch-und-bekannt', 'Miete')
struct('le:answer', 'fehlend', 'offene-Felder', 'offenes-Dossier', 'hoch-oder-unbekannt', 'Miete')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
