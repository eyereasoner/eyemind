// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'valeurs', 'champs-ouverts', 'dossier-ouvert', 'élevé-et-faux', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valeurs', 'champs-ouverts', 'dossier-ouvert', 'élevé-ou-vrai', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valeurs', 'champs-remplis', 'dossier-complet', 'loyer-élevé', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valeurs', 'champs-remplis', 'dossier-complet', 'loyer-majoré', 750)
struct('le:answer', 'valeurs', 'champs-remplis', 'dossier-complet', 'non-élevé', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valeurs', 'champs-remplis', 'dossier-complet', 'classe-loyer', 'élevée')
struct('le:answer', 'valeurs', 'champs-remplis', 'dossier-complet', 'élevé-et-faux', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valeurs', 'champs-remplis', 'dossier-complet', 'élevé-ou-vrai', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valeurs', 'champs-remplis', 'dossier-complet', 'élevé-et-connu', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valeurs', 'champs-remplis', 'dossier-complet', 'élevé-ou-inconnu', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valeurs', 'champs-remplis', 'dossier-complet', 'loyer-égal-partenaire', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valeurs', 'champs-remplis', 'dossier-complet', 'listes-égales', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valeurs', 'champs-remplis', 'dossier-complet', 'liste-dans-listes', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'valeurs', 'champs-remplis', 'dossier-complet', 'ensembles-égaux', literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'statut-registre', 'champs-ouverts', 'dossier-ouvert', 'décision', 'absent')
struct('le:answer', 'statut-registre', 'champs-ouverts', 'dossier-ouvert', 'code-partenaire', 'connu')
struct('le:answer', 'statut-registre', 'champs-ouverts', 'dossier-ouvert', 'loyer', 'inconnu')
struct('le:answer', 'statut-registre', 'champs-ouverts', 'dossier-ouvert', 'loyer-partenaire', 'inconnu')
struct('le:answer', 'statut-registre', 'champs-remplis', 'dossier-complet', 'décision', 'absent')
struct('le:answer', 'statut-registre', 'champs-remplis', 'dossier-complet', 'loyer', 'connu')
struct('le:answer', 'statut-registre', 'champs-remplis', 'dossier-complet', 'loyer-partenaire', 'connu')
struct('le:answer', 'statut-registre', 'champs-remplis', 'dossier-complet', 'code-partenaire', 'connu')
struct('le:answer', 'manquants', 'champs-ouverts', 'dossier-ouvert', 'listes-égales', 'loyer')
struct('le:answer', 'manquants', 'champs-ouverts', 'dossier-ouvert', 'liste-dans-listes', 'loyer')
struct('le:answer', 'manquants', 'champs-ouverts', 'dossier-ouvert', 'ensembles-égaux', 'loyer')
struct('le:answer', 'manquants', 'champs-ouverts', 'dossier-ouvert', 'loyer-élevé', 'loyer')
struct('le:answer', 'manquants', 'champs-ouverts', 'dossier-ouvert', 'loyer-majoré', 'loyer')
struct('le:answer', 'manquants', 'champs-ouverts', 'dossier-ouvert', 'non-élevé', 'loyer')
struct('le:answer', 'manquants', 'champs-ouverts', 'dossier-ouvert', 'classe-loyer', 'loyer')
struct('le:answer', 'manquants', 'champs-ouverts', 'dossier-ouvert', 'loyer-égal-partenaire', 'loyer')
struct('le:answer', 'manquants', 'champs-ouverts', 'dossier-ouvert', 'loyer-égal-partenaire', 'loyer-partenaire')
struct('le:answer', 'manquants', 'champs-ouverts', 'dossier-ouvert', 'élevé-et-connu', 'loyer')
struct('le:answer', 'manquants', 'champs-ouverts', 'dossier-ouvert', 'élevé-ou-inconnu', 'loyer')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
