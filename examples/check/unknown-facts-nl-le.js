// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'waarden', 'open-velden', 'open-dossier', 'hoog-en-onwaar', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'waarden', 'open-velden', 'open-dossier', 'hoog-of-waar', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'waarden', 'ingevulde-velden', 'ingevuld-dossier', 'huur-hoog', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'waarden', 'ingevulde-velden', 'ingevuld-dossier', 'verhoogde-huur', 750)
struct('le:answer', 'waarden', 'ingevulde-velden', 'ingevuld-dossier', 'niet-hoog', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'waarden', 'ingevulde-velden', 'ingevuld-dossier', 'huurklasse', 'hoog')
struct('le:answer', 'waarden', 'ingevulde-velden', 'ingevuld-dossier', 'hoog-en-onwaar', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'waarden', 'ingevulde-velden', 'ingevuld-dossier', 'hoog-of-waar', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'waarden', 'ingevulde-velden', 'ingevuld-dossier', 'hoog-en-bekend', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'waarden', 'ingevulde-velden', 'ingevuld-dossier', 'hoog-of-onbekend', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'waarden', 'ingevulde-velden', 'ingevuld-dossier', 'huur-gelijk-aan-partner', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'waarden', 'ingevulde-velden', 'ingevuld-dossier', 'lijsten-gelijk', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'waarden', 'ingevulde-velden', 'ingevuld-dossier', 'lijst-in-lijsten', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'waarden', 'ingevulde-velden', 'ingevuld-dossier', 'verzamelingen-gelijk', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'registerstatus', 'open-velden', 'open-dossier', 'beschikking', 'afwezig')
struct('le:answer', 'registerstatus', 'open-velden', 'open-dossier', 'partnercode', 'bekend')
struct('le:answer', 'registerstatus', 'open-velden', 'open-dossier', 'huur', 'onbekend')
struct('le:answer', 'registerstatus', 'open-velden', 'open-dossier', 'partnerhuur', 'onbekend')
struct('le:answer', 'registerstatus', 'ingevulde-velden', 'ingevuld-dossier', 'beschikking', 'afwezig')
struct('le:answer', 'registerstatus', 'ingevulde-velden', 'ingevuld-dossier', 'huur', 'bekend')
struct('le:answer', 'registerstatus', 'ingevulde-velden', 'ingevuld-dossier', 'partnerhuur', 'bekend')
struct('le:answer', 'registerstatus', 'ingevulde-velden', 'ingevuld-dossier', 'partnercode', 'bekend')
struct('le:answer', 'ontbrekend', 'open-velden', 'open-dossier', 'lijsten-gelijk', 'huur')
struct('le:answer', 'ontbrekend', 'open-velden', 'open-dossier', 'lijst-in-lijsten', 'huur')
struct('le:answer', 'ontbrekend', 'open-velden', 'open-dossier', 'verzamelingen-gelijk', 'huur')
struct('le:answer', 'ontbrekend', 'open-velden', 'open-dossier', 'huur-hoog', 'huur')
struct('le:answer', 'ontbrekend', 'open-velden', 'open-dossier', 'verhoogde-huur', 'huur')
struct('le:answer', 'ontbrekend', 'open-velden', 'open-dossier', 'niet-hoog', 'huur')
struct('le:answer', 'ontbrekend', 'open-velden', 'open-dossier', 'huurklasse', 'huur')
struct('le:answer', 'ontbrekend', 'open-velden', 'open-dossier', 'huur-gelijk-aan-partner', 'huur')
struct('le:answer', 'ontbrekend', 'open-velden', 'open-dossier', 'huur-gelijk-aan-partner', 'partnerhuur')
struct('le:answer', 'ontbrekend', 'open-velden', 'open-dossier', 'hoog-en-bekend', 'huur')
struct('le:answer', 'ontbrekend', 'open-velden', 'open-dossier', 'hoog-of-onbekend', 'huur')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
