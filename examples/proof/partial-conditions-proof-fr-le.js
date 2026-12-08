// Answers: each instance of a query() that holds.
struct('le:answer', 'fondements', 'demandes fictives', 'demande-Ada', 'Ada', 'plus-de-65-ans', 'date-de-naissance')
struct('le:answer', 'fondements', 'demandes fictives', 'demande-Ada', 'Ada', 'revenu-sous-plafond', 'donnée-de-revenu')
struct('le:answer', 'fondements', 'demandes fictives', 'demande-Bo', 'Bo', 'plus-de-65-ans', 'confirmation-de-preuve')
struct('le:answer', 'fondements', 'demandes fictives', 'demande-Bo', 'Bo', 'revenu-sous-plafond', 'confirmation-de-preuve')
struct('le:answer', 'carte de réduction', 'demandes fictives', 'demande-Ada', 'Ada')
struct('le:answer', 'carte de réduction', 'demandes fictives', 'demande-Bo', 'Bo')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'fondements', A, B, C, D, E), [struct('le:answer', 'fondements', 'demandes fictives', 'demande-Ada', 'Ada', 'plus-de-65-ans', 'date-de-naissance'), struct('le:answer', 'fondements', 'demandes fictives', 'demande-Ada', 'Ada', 'revenu-sous-plafond', 'donnée-de-revenu'), struct('le:answer', 'fondements', 'demandes fictives', 'demande-Bo', 'Bo', 'plus-de-65-ans', 'confirmation-de-preuve'), struct('le:answer', 'fondements', 'demandes fictives', 'demande-Bo', 'Bo', 'revenu-sous-plafond', 'confirmation-de-preuve')])
called(struct('de_démontre_par', 'demandes fictives', F, G, H, I), [struct('de_démontre_par', 'demandes fictives', 'demande-Ada', 'Ada', 'plus-de-65-ans', 'date-de-naissance'), struct('de_démontre_par', 'demandes fictives', 'demande-Ada', 'Ada', 'revenu-sous-plafond', 'donnée-de-revenu'), struct('de_démontre_par', 'demandes fictives', 'demande-Bo', 'Bo', 'plus-de-65-ans', 'confirmation-de-preuve'), struct('de_démontre_par', 'demandes fictives', 'demande-Bo', 'Bo', 'revenu-sous-plafond', 'confirmation-de-preuve')])
called(struct('le:answer', 'carte de réduction', J, K, L), [struct('le:answer', 'carte de réduction', 'demandes fictives', 'demande-Ada', 'Ada'), struct('le:answer', 'carte de réduction', 'demandes fictives', 'demande-Bo', 'Bo')])
called(struct('de_remplit_les_conditions_de_la_carte_de_réduction', 'demandes fictives', M, N), [struct('de_remplit_les_conditions_de_la_carte_de_réduction', 'demandes fictives', 'demande-Ada', 'Ada'), struct('de_remplit_les_conditions_de_la_carte_de_réduction', 'demandes fictives', 'demande-Bo', 'Bo')])
called(struct('de_démontre_par', 'demandes fictives', O, P, 'plus-de-65-ans', Q), [struct('de_démontre_par', 'demandes fictives', 'demande-Ada', 'Ada', 'plus-de-65-ans', 'date-de-naissance'), struct('de_démontre_par', 'demandes fictives', 'demande-Bo', 'Bo', 'plus-de-65-ans', 'confirmation-de-preuve')])
called(struct('de_démontre_par', 'demandes fictives', 'demande-Ada', 'Ada', 'revenu-sous-plafond', R), [struct('de_démontre_par', 'demandes fictives', 'demande-Ada', 'Ada', 'revenu-sous-plafond', 'donnée-de-revenu')])
called(struct('de_démontre_par', 'demandes fictives', 'demande-Bo', 'Bo', 'revenu-sous-plafond', R), [struct('de_démontre_par', 'demandes fictives', 'demande-Bo', 'Bo', 'revenu-sous-plafond', 'confirmation-de-preuve')])
