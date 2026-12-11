// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'pontuações', 'dossier-Zoë', 'dossier-Zoë', 'distância de marcha', 3)
struct('le:answer', 'pontuações', 'dossier-Zoë', 'dossier-Zoë', 'deslocação autónoma', 2)
struct('le:answer', 'pontuações', 'dossier-Zoë', 'dossier-Zoë', 'uso de transportes', 1)
struct('le:answer', 'pontuações', 'dossier-Milan', 'dossier-Milan', 'distância de marcha', 4)
struct('le:answer', 'pontuações', 'dossier-Milan', 'dossier-Milan', 'deslocação autónoma', 3)
struct('le:answer', 'pontuações', 'dossier-Samira', 'dossier-Samira', 'distância de marcha', 1)
struct('le:answer', 'pontuações', 'dossier-Samira', 'dossier-Samira', 'deslocação autónoma', 2)
struct('le:answer', 'pontuações', 'dossier-Samira', 'dossier-Samira', 'uso de transportes', 3)
struct('le:answer', 'pontuações-em-falta', 'dossier-Milan', 'dossier-Milan', 'Cartão Europeu de Deficiência', 'uso de transportes')
struct('le:answer', 'avaliação', 'dossier-Zoë', 'dossier-Zoë', 'Cartão Europeu de Deficiência', 'não elegível')
struct('le:answer', 'avaliação', 'dossier-Zoë', 'dossier-Zoë', 'lugar de estacionamento reservado', 'elegível')
struct('le:answer', 'avaliação', 'dossier-Milan', 'dossier-Milan', 'Cartão Europeu de Deficiência', 'incompleto')
struct('le:answer', 'avaliação', 'dossier-Milan', 'dossier-Milan', 'lugar de estacionamento reservado', 'elegível')
struct('le:answer', 'avaliação', 'dossier-Samira', 'dossier-Samira', 'lugar de estacionamento reservado', 'não elegível')
struct('le:answer', 'avaliação', 'dossier-Samira', 'dossier-Samira', 'Cartão Europeu de Deficiência', 'elegível')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
