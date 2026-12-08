// Answers: each instance of a query() that holds.
struct('le:answer', 'Urteile', 'Testfälle', 'Testantrag', 'bewilligt')
struct('le:answer', 'Urteile', 'Testfälle', 'Grenzfall', 'abgelehnt')
struct('le:answer', 'Beträge', 'Testfälle', 'Testantrag', 1234568)
struct('le:answer', 'Beträge', 'Testfälle', 'Grenzfall', 0)

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'Urteile', A, B, C), [struct('le:answer', 'Urteile', 'Testfälle', 'Testantrag', 'bewilligt'), struct('le:answer', 'Urteile', 'Testfälle', 'Grenzfall', 'abgelehnt')])
called(struct('erhält_das_Urteil', 'Testfälle', D, E), [struct('erhält_das_Urteil', 'Testfälle', 'Testantrag', 'bewilligt'), struct('erhält_das_Urteil', 'Testfälle', 'Grenzfall', 'abgelehnt')])
called(struct('le:answer', 'Beträge', F, G, H), [struct('le:answer', 'Beträge', 'Testfälle', 'Testantrag', 1234568), struct('le:answer', 'Beträge', 'Testfälle', 'Grenzfall', 0)])
called(struct('erhält_einen_Zuschuss_von_Hundertstel_Eurocent', 'Testfälle', I, J), [struct('erhält_einen_Zuschuss_von_Hundertstel_Eurocent', 'Testfälle', 'Testantrag', 1234568), struct('erhält_einen_Zuschuss_von_Hundertstel_Eurocent', 'Testfälle', 'Grenzfall', 0)])
