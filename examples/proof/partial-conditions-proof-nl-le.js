// Answers: each instance of a query() that holds.
struct('le:answer', 'onderbouwing', 'proefaanvragen', 'aanvraag-Ada', 'Ada', 'ouder-dan-65', 'geboortedatum')
struct('le:answer', 'onderbouwing', 'proefaanvragen', 'aanvraag-Ada', 'Ada', 'inkomen-onder-grens', 'inkomensgegeven')
struct('le:answer', 'onderbouwing', 'proefaanvragen', 'aanvraag-Bo', 'Bo', 'ouder-dan-65', 'bewijsbevestiging')
struct('le:answer', 'onderbouwing', 'proefaanvragen', 'aanvraag-Bo', 'Bo', 'inkomen-onder-grens', 'bewijsbevestiging')
struct('le:answer', 'kortingspas', 'proefaanvragen', 'aanvraag-Ada', 'Ada')
struct('le:answer', 'kortingspas', 'proefaanvragen', 'aanvraag-Bo', 'Bo')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'onderbouwing', A, B, C, D, E), [struct('le:answer', 'onderbouwing', 'proefaanvragen', 'aanvraag-Ada', 'Ada', 'ouder-dan-65', 'geboortedatum'), struct('le:answer', 'onderbouwing', 'proefaanvragen', 'aanvraag-Ada', 'Ada', 'inkomen-onder-grens', 'inkomensgegeven'), struct('le:answer', 'onderbouwing', 'proefaanvragen', 'aanvraag-Bo', 'Bo', 'ouder-dan-65', 'bewijsbevestiging'), struct('le:answer', 'onderbouwing', 'proefaanvragen', 'aanvraag-Bo', 'Bo', 'inkomen-onder-grens', 'bewijsbevestiging')])
called(van_toont_aan_via('proefaanvragen', F, G, H, I), [van_toont_aan_via('proefaanvragen', 'aanvraag-Ada', 'Ada', 'ouder-dan-65', 'geboortedatum'), van_toont_aan_via('proefaanvragen', 'aanvraag-Ada', 'Ada', 'inkomen-onder-grens', 'inkomensgegeven'), van_toont_aan_via('proefaanvragen', 'aanvraag-Bo', 'Bo', 'ouder-dan-65', 'bewijsbevestiging'), van_toont_aan_via('proefaanvragen', 'aanvraag-Bo', 'Bo', 'inkomen-onder-grens', 'bewijsbevestiging')])
called(struct('le:answer', 'kortingspas', J, K, L), [struct('le:answer', 'kortingspas', 'proefaanvragen', 'aanvraag-Ada', 'Ada'), struct('le:answer', 'kortingspas', 'proefaanvragen', 'aanvraag-Bo', 'Bo')])
called(van_voldoet_aan_de_voorwaarden_voor_de_kortingspas('proefaanvragen', M, N), [van_voldoet_aan_de_voorwaarden_voor_de_kortingspas('proefaanvragen', 'aanvraag-Ada', 'Ada'), van_voldoet_aan_de_voorwaarden_voor_de_kortingspas('proefaanvragen', 'aanvraag-Bo', 'Bo')])
called(van_toont_aan_via('proefaanvragen', O, P, 'ouder-dan-65', Q), [van_toont_aan_via('proefaanvragen', 'aanvraag-Ada', 'Ada', 'ouder-dan-65', 'geboortedatum'), van_toont_aan_via('proefaanvragen', 'aanvraag-Bo', 'Bo', 'ouder-dan-65', 'bewijsbevestiging')])
called(van_toont_aan_via('proefaanvragen', 'aanvraag-Ada', 'Ada', 'inkomen-onder-grens', R), [van_toont_aan_via('proefaanvragen', 'aanvraag-Ada', 'Ada', 'inkomen-onder-grens', 'inkomensgegeven')])
called(van_toont_aan_via('proefaanvragen', 'aanvraag-Bo', 'Bo', 'inkomen-onder-grens', R), [van_toont_aan_via('proefaanvragen', 'aanvraag-Bo', 'Bo', 'inkomen-onder-grens', 'bewijsbevestiging')])
