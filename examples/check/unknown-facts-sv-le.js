// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'värden', 'öppna-fält', 'öppet-ärende', 'hög-och-falskt', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'värden', 'öppna-fält', 'öppet-ärende', 'hög-eller-sant', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'värden', 'ifyllda-fält', 'ifyllt-ärende', 'hyra-hög', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'värden', 'ifyllda-fält', 'ifyllt-ärende', 'höjd-hyra', 750)
struct('le:answer', 'värden', 'ifyllda-fält', 'ifyllt-ärende', 'inte-hög', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'värden', 'ifyllda-fält', 'ifyllt-ärende', 'hyresklass', 'hög')
struct('le:answer', 'värden', 'ifyllda-fält', 'ifyllt-ärende', 'hög-och-falskt', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'värden', 'ifyllda-fält', 'ifyllt-ärende', 'hög-eller-sant', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'värden', 'ifyllda-fält', 'ifyllt-ärende', 'hög-och-känd', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'värden', 'ifyllda-fält', 'ifyllt-ärende', 'hög-eller-okänd', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'värden', 'ifyllda-fält', 'ifyllt-ärende', 'hyra-lika-partner', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'värden', 'ifyllda-fält', 'ifyllt-ärende', 'listor-lika', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'värden', 'ifyllda-fält', 'ifyllt-ärende', 'lista-i-listor', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'värden', 'ifyllda-fält', 'ifyllt-ärende', 'mängder-lika', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'registerstatus', 'öppna-fält', 'öppet-ärende', 'beslut', 'frånvarande')
struct('le:answer', 'registerstatus', 'öppna-fält', 'öppet-ärende', 'partnerkod', 'känd')
struct('le:answer', 'registerstatus', 'öppna-fält', 'öppet-ärende', 'hyra', 'okänd')
struct('le:answer', 'registerstatus', 'öppna-fält', 'öppet-ärende', 'partnerhyra', 'okänd')
struct('le:answer', 'registerstatus', 'ifyllda-fält', 'ifyllt-ärende', 'beslut', 'frånvarande')
struct('le:answer', 'registerstatus', 'ifyllda-fält', 'ifyllt-ärende', 'hyra', 'känd')
struct('le:answer', 'registerstatus', 'ifyllda-fält', 'ifyllt-ärende', 'partnerhyra', 'känd')
struct('le:answer', 'registerstatus', 'ifyllda-fält', 'ifyllt-ärende', 'partnerkod', 'känd')
struct('le:answer', 'saknade', 'öppna-fält', 'öppet-ärende', 'listor-lika', 'hyra')
struct('le:answer', 'saknade', 'öppna-fält', 'öppet-ärende', 'lista-i-listor', 'hyra')
struct('le:answer', 'saknade', 'öppna-fält', 'öppet-ärende', 'mängder-lika', 'hyra')
struct('le:answer', 'saknade', 'öppna-fält', 'öppet-ärende', 'hyra-hög', 'hyra')
struct('le:answer', 'saknade', 'öppna-fält', 'öppet-ärende', 'höjd-hyra', 'hyra')
struct('le:answer', 'saknade', 'öppna-fält', 'öppet-ärende', 'inte-hög', 'hyra')
struct('le:answer', 'saknade', 'öppna-fält', 'öppet-ärende', 'hyresklass', 'hyra')
struct('le:answer', 'saknade', 'öppna-fält', 'öppet-ärende', 'hyra-lika-partner', 'hyra')
struct('le:answer', 'saknade', 'öppna-fält', 'öppet-ärende', 'hyra-lika-partner', 'partnerhyra')
struct('le:answer', 'saknade', 'öppna-fält', 'öppet-ärende', 'hög-och-känd', 'hyra')
struct('le:answer', 'saknade', 'öppna-fält', 'öppet-ärende', 'hög-eller-okänd', 'hyra')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
