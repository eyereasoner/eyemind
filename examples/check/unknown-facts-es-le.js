// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'valores', 'campos-abiertos', 'expediente-abierto', 'alto-y-falso', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valores', 'campos-abiertos', 'expediente-abierto', 'alto-o-verdadero', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valores', 'campos-completos', 'expediente-completo', 'alquiler-alto', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valores', 'campos-completos', 'expediente-completo', 'alquiler-aumentado', 750)
struct('le:answer', 'valores', 'campos-completos', 'expediente-completo', 'no-alto', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valores', 'campos-completos', 'expediente-completo', 'clase-alquiler', 'alta')
struct('le:answer', 'valores', 'campos-completos', 'expediente-completo', 'alto-y-falso', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valores', 'campos-completos', 'expediente-completo', 'alto-o-verdadero', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valores', 'campos-completos', 'expediente-completo', 'alto-y-conocido', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valores', 'campos-completos', 'expediente-completo', 'alto-o-desconocido', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valores', 'campos-completos', 'expediente-completo', 'alquiler-igual-pareja', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valores', 'campos-completos', 'expediente-completo', 'listas-iguales', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valores', 'campos-completos', 'expediente-completo', 'lista-en-listas', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valores', 'campos-completos', 'expediente-completo', 'conjuntos-iguales', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'estado-registro', 'campos-abiertos', 'expediente-abierto', 'resolución', 'ausente')
struct('le:answer', 'estado-registro', 'campos-abiertos', 'expediente-abierto', 'código-pareja', 'conocido')
struct('le:answer', 'estado-registro', 'campos-abiertos', 'expediente-abierto', 'alquiler', 'desconocido')
struct('le:answer', 'estado-registro', 'campos-abiertos', 'expediente-abierto', 'alquiler-pareja', 'desconocido')
struct('le:answer', 'estado-registro', 'campos-completos', 'expediente-completo', 'resolución', 'ausente')
struct('le:answer', 'estado-registro', 'campos-completos', 'expediente-completo', 'alquiler', 'conocido')
struct('le:answer', 'estado-registro', 'campos-completos', 'expediente-completo', 'alquiler-pareja', 'conocido')
struct('le:answer', 'estado-registro', 'campos-completos', 'expediente-completo', 'código-pareja', 'conocido')
struct('le:answer', 'faltantes', 'campos-abiertos', 'expediente-abierto', 'listas-iguales', 'alquiler')
struct('le:answer', 'faltantes', 'campos-abiertos', 'expediente-abierto', 'lista-en-listas', 'alquiler')
struct('le:answer', 'faltantes', 'campos-abiertos', 'expediente-abierto', 'conjuntos-iguales', 'alquiler')
struct('le:answer', 'faltantes', 'campos-abiertos', 'expediente-abierto', 'alquiler-alto', 'alquiler')
struct('le:answer', 'faltantes', 'campos-abiertos', 'expediente-abierto', 'alquiler-aumentado', 'alquiler')
struct('le:answer', 'faltantes', 'campos-abiertos', 'expediente-abierto', 'no-alto', 'alquiler')
struct('le:answer', 'faltantes', 'campos-abiertos', 'expediente-abierto', 'clase-alquiler', 'alquiler')
struct('le:answer', 'faltantes', 'campos-abiertos', 'expediente-abierto', 'alquiler-igual-pareja', 'alquiler')
struct('le:answer', 'faltantes', 'campos-abiertos', 'expediente-abierto', 'alquiler-igual-pareja', 'alquiler-pareja')
struct('le:answer', 'faltantes', 'campos-abiertos', 'expediente-abierto', 'alto-y-conocido', 'alquiler')
struct('le:answer', 'faltantes', 'campos-abiertos', 'expediente-abierto', 'alto-o-desconocido', 'alquiler')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
