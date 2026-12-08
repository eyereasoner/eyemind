// Answers: each instance of a query() that holds.
struct('le:answer', 'verdicts', 'cas de test', 'dossier de test', 'accordé')
struct('le:answer', 'verdicts', 'cas de test', 'dossier au seuil', 'refusé')
struct('le:answer', 'montants', 'cas de test', 'dossier de test', 1234568)
struct('le:answer', 'montants', 'cas de test', 'dossier au seuil', 0)

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'verdicts', A, B, C), [struct('le:answer', 'verdicts', 'cas de test', 'dossier de test', 'accordé'), struct('le:answer', 'verdicts', 'cas de test', 'dossier au seuil', 'refusé')])
called(struct('reçoit_le_verdict', 'cas de test', D, E), [struct('reçoit_le_verdict', 'cas de test', 'dossier de test', 'accordé'), struct('reçoit_le_verdict', 'cas de test', 'dossier au seuil', 'refusé')])
called(struct('le:answer', 'montants', F, G, H), [struct('le:answer', 'montants', 'cas de test', 'dossier de test', 1234568), struct('le:answer', 'montants', 'cas de test', 'dossier au seuil', 0)])
called(struct('reçoit_un_complément_de_centièmes_de_centime_d’_euro', 'cas de test', I, J), [struct('reçoit_un_complément_de_centièmes_de_centime_d’_euro', 'cas de test', 'dossier de test', 1234568), struct('reçoit_un_complément_de_centièmes_de_centime_d’_euro', 'cas de test', 'dossier au seuil', 0)])
