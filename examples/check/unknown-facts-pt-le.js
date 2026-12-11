// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'valores', 'campos-abertos', 'processo-aberto', 'alta-e-falsa', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valores', 'campos-abertos', 'processo-aberto', 'alta-ou-verdadeira', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valores', 'campos-preenchidos', 'processo-preenchido', 'renda-alta', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valores', 'campos-preenchidos', 'processo-preenchido', 'renda-aumentada', 750)
struct('le:answer', 'valores', 'campos-preenchidos', 'processo-preenchido', 'não-alta', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valores', 'campos-preenchidos', 'processo-preenchido', 'classe-renda', 'alta')
struct('le:answer', 'valores', 'campos-preenchidos', 'processo-preenchido', 'alta-e-falsa', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valores', 'campos-preenchidos', 'processo-preenchido', 'alta-ou-verdadeira', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valores', 'campos-preenchidos', 'processo-preenchido', 'alta-e-conhecida', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valores', 'campos-preenchidos', 'processo-preenchido', 'alta-ou-desconhecida', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valores', 'campos-preenchidos', 'processo-preenchido', 'renda-igual-parceiro', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valores', 'campos-preenchidos', 'processo-preenchido', 'listas-iguais', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valores', 'campos-preenchidos', 'processo-preenchido', 'lista-em-listas', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valores', 'campos-preenchidos', 'processo-preenchido', 'conjuntos-iguais', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'estado-registo', 'campos-abertos', 'processo-aberto', 'decisão', 'ausente')
struct('le:answer', 'estado-registo', 'campos-abertos', 'processo-aberto', 'código-parceiro', 'conhecido')
struct('le:answer', 'estado-registo', 'campos-abertos', 'processo-aberto', 'renda', 'desconhecido')
struct('le:answer', 'estado-registo', 'campos-abertos', 'processo-aberto', 'renda-parceiro', 'desconhecido')
struct('le:answer', 'estado-registo', 'campos-preenchidos', 'processo-preenchido', 'decisão', 'ausente')
struct('le:answer', 'estado-registo', 'campos-preenchidos', 'processo-preenchido', 'renda', 'conhecido')
struct('le:answer', 'estado-registo', 'campos-preenchidos', 'processo-preenchido', 'renda-parceiro', 'conhecido')
struct('le:answer', 'estado-registo', 'campos-preenchidos', 'processo-preenchido', 'código-parceiro', 'conhecido')
struct('le:answer', 'em-falta', 'campos-abertos', 'processo-aberto', 'listas-iguais', 'renda')
struct('le:answer', 'em-falta', 'campos-abertos', 'processo-aberto', 'lista-em-listas', 'renda')
struct('le:answer', 'em-falta', 'campos-abertos', 'processo-aberto', 'conjuntos-iguais', 'renda')
struct('le:answer', 'em-falta', 'campos-abertos', 'processo-aberto', 'renda-alta', 'renda')
struct('le:answer', 'em-falta', 'campos-abertos', 'processo-aberto', 'renda-aumentada', 'renda')
struct('le:answer', 'em-falta', 'campos-abertos', 'processo-aberto', 'não-alta', 'renda')
struct('le:answer', 'em-falta', 'campos-abertos', 'processo-aberto', 'classe-renda', 'renda')
struct('le:answer', 'em-falta', 'campos-abertos', 'processo-aberto', 'renda-igual-parceiro', 'renda')
struct('le:answer', 'em-falta', 'campos-abertos', 'processo-aberto', 'renda-igual-parceiro', 'renda-parceiro')
struct('le:answer', 'em-falta', 'campos-abertos', 'processo-aberto', 'alta-e-conhecida', 'renda')
struct('le:answer', 'em-falta', 'campos-abertos', 'processo-aberto', 'alta-ou-desconhecida', 'renda')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
