// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'værdier', 'åbne-felter', 'åben-sag', 'høj-og-falsk', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'værdier', 'åbne-felter', 'åben-sag', 'høj-eller-sand', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'værdier', 'udfyldte-felter', 'udfyldt-sag', 'husleje-høj', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'værdier', 'udfyldte-felter', 'udfyldt-sag', 'forhøjet-husleje', 750)
struct('le:answer', 'værdier', 'udfyldte-felter', 'udfyldt-sag', 'ikke-høj', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'værdier', 'udfyldte-felter', 'udfyldt-sag', 'huslejeklasse', 'høj')
struct('le:answer', 'værdier', 'udfyldte-felter', 'udfyldt-sag', 'høj-og-falsk', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'værdier', 'udfyldte-felter', 'udfyldt-sag', 'høj-eller-sand', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'værdier', 'udfyldte-felter', 'udfyldt-sag', 'høj-og-kendt', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'værdier', 'udfyldte-felter', 'udfyldt-sag', 'høj-eller-ukendt', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'værdier', 'udfyldte-felter', 'udfyldt-sag', 'husleje-lig-partner', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'værdier', 'udfyldte-felter', 'udfyldt-sag', 'lister-ens', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'værdier', 'udfyldte-felter', 'udfyldt-sag', 'liste-i-lister', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'værdier', 'udfyldte-felter', 'udfyldt-sag', 'mængder-ens', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'registerstatus', 'åbne-felter', 'åben-sag', 'afgørelse', 'fraværende')
struct('le:answer', 'registerstatus', 'åbne-felter', 'åben-sag', 'partnerkode', 'kendt')
struct('le:answer', 'registerstatus', 'åbne-felter', 'åben-sag', 'husleje', 'ukendt')
struct('le:answer', 'registerstatus', 'åbne-felter', 'åben-sag', 'partnerhusleje', 'ukendt')
struct('le:answer', 'registerstatus', 'udfyldte-felter', 'udfyldt-sag', 'afgørelse', 'fraværende')
struct('le:answer', 'registerstatus', 'udfyldte-felter', 'udfyldt-sag', 'husleje', 'kendt')
struct('le:answer', 'registerstatus', 'udfyldte-felter', 'udfyldt-sag', 'partnerhusleje', 'kendt')
struct('le:answer', 'registerstatus', 'udfyldte-felter', 'udfyldt-sag', 'partnerkode', 'kendt')
struct('le:answer', 'manglende', 'åbne-felter', 'åben-sag', 'lister-ens', 'husleje')
struct('le:answer', 'manglende', 'åbne-felter', 'åben-sag', 'liste-i-lister', 'husleje')
struct('le:answer', 'manglende', 'åbne-felter', 'åben-sag', 'mængder-ens', 'husleje')
struct('le:answer', 'manglende', 'åbne-felter', 'åben-sag', 'husleje-høj', 'husleje')
struct('le:answer', 'manglende', 'åbne-felter', 'åben-sag', 'forhøjet-husleje', 'husleje')
struct('le:answer', 'manglende', 'åbne-felter', 'åben-sag', 'ikke-høj', 'husleje')
struct('le:answer', 'manglende', 'åbne-felter', 'åben-sag', 'huslejeklasse', 'husleje')
struct('le:answer', 'manglende', 'åbne-felter', 'åben-sag', 'husleje-lig-partner', 'husleje')
struct('le:answer', 'manglende', 'åbne-felter', 'åben-sag', 'husleje-lig-partner', 'partnerhusleje')
struct('le:answer', 'manglende', 'åbne-felter', 'åben-sag', 'høj-og-kendt', 'husleje')
struct('le:answer', 'manglende', 'åbne-felter', 'åben-sag', 'høj-eller-ukendt', 'husleje')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
