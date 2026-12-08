// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'verdier', 'åpne-felter', 'åpen-sak', 'høy-og-usann', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'verdier', 'åpne-felter', 'åpen-sak', 'høy-eller-sann', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'verdier', 'utfylte-felter', 'utfylt-sak', 'husleie-høy', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'verdier', 'utfylte-felter', 'utfylt-sak', 'forhøyet-husleie', 750)
struct('le:answer', 'verdier', 'utfylte-felter', 'utfylt-sak', 'ikke-høy', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'verdier', 'utfylte-felter', 'utfylt-sak', 'husleieklasse', 'høy')
struct('le:answer', 'verdier', 'utfylte-felter', 'utfylt-sak', 'høy-og-usann', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'verdier', 'utfylte-felter', 'utfylt-sak', 'høy-eller-sann', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'verdier', 'utfylte-felter', 'utfylt-sak', 'høy-og-kjent', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'verdier', 'utfylte-felter', 'utfylt-sak', 'høy-eller-ukjent', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'verdier', 'utfylte-felter', 'utfylt-sak', 'husleie-lik-partner', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'verdier', 'utfylte-felter', 'utfylt-sak', 'lister-like', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'verdier', 'utfylte-felter', 'utfylt-sak', 'liste-i-lister', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'verdier', 'utfylte-felter', 'utfylt-sak', 'mengder-like', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'registerstatus', 'åpne-felter', 'åpen-sak', 'vedtak', 'fraværende')
struct('le:answer', 'registerstatus', 'åpne-felter', 'åpen-sak', 'partnerkode', 'kjent')
struct('le:answer', 'registerstatus', 'åpne-felter', 'åpen-sak', 'husleie', 'ukjent')
struct('le:answer', 'registerstatus', 'åpne-felter', 'åpen-sak', 'partnerhusleie', 'ukjent')
struct('le:answer', 'registerstatus', 'utfylte-felter', 'utfylt-sak', 'vedtak', 'fraværende')
struct('le:answer', 'registerstatus', 'utfylte-felter', 'utfylt-sak', 'husleie', 'kjent')
struct('le:answer', 'registerstatus', 'utfylte-felter', 'utfylt-sak', 'partnerhusleie', 'kjent')
struct('le:answer', 'registerstatus', 'utfylte-felter', 'utfylt-sak', 'partnerkode', 'kjent')
struct('le:answer', 'manglende', 'åpne-felter', 'åpen-sak', 'lister-like', 'husleie')
struct('le:answer', 'manglende', 'åpne-felter', 'åpen-sak', 'liste-i-lister', 'husleie')
struct('le:answer', 'manglende', 'åpne-felter', 'åpen-sak', 'mengder-like', 'husleie')
struct('le:answer', 'manglende', 'åpne-felter', 'åpen-sak', 'husleie-høy', 'husleie')
struct('le:answer', 'manglende', 'åpne-felter', 'åpen-sak', 'forhøyet-husleie', 'husleie')
struct('le:answer', 'manglende', 'åpne-felter', 'åpen-sak', 'ikke-høy', 'husleie')
struct('le:answer', 'manglende', 'åpne-felter', 'åpen-sak', 'husleieklasse', 'husleie')
struct('le:answer', 'manglende', 'åpne-felter', 'åpen-sak', 'husleie-lik-partner', 'husleie')
struct('le:answer', 'manglende', 'åpne-felter', 'åpen-sak', 'husleie-lik-partner', 'partnerhusleie')
struct('le:answer', 'manglende', 'åpne-felter', 'åpen-sak', 'høy-og-kjent', 'husleie')
struct('le:answer', 'manglende', 'åpne-felter', 'åpen-sak', 'høy-eller-ukjent', 'husleie')

// Proof check (SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
