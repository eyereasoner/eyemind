// Answers: each instance of a query() that holds.
struct('le:answer', 'grunnlag', 'prøvesøknader', 'søknad-Ada', 'Ada', 'eldre-enn-65', 'fødselsdato')
struct('le:answer', 'grunnlag', 'prøvesøknader', 'søknad-Ada', 'Ada', 'inntekt-under-grense', 'inntektsopplysning')
struct('le:answer', 'grunnlag', 'prøvesøknader', 'søknad-Bo', 'Bo', 'eldre-enn-65', 'bevisbekreftelse')
struct('le:answer', 'grunnlag', 'prøvesøknader', 'søknad-Bo', 'Bo', 'inntekt-under-grense', 'bevisbekreftelse')
struct('le:answer', 'rabattkort', 'prøvesøknader', 'søknad-Ada', 'Ada')
struct('le:answer', 'rabattkort', 'prøvesøknader', 'søknad-Bo', 'Bo')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'grunnlag', A, B, C, D, E), [struct('le:answer', 'grunnlag', 'prøvesøknader', 'søknad-Ada', 'Ada', 'eldre-enn-65', 'fødselsdato'), struct('le:answer', 'grunnlag', 'prøvesøknader', 'søknad-Ada', 'Ada', 'inntekt-under-grense', 'inntektsopplysning'), struct('le:answer', 'grunnlag', 'prøvesøknader', 'søknad-Bo', 'Bo', 'eldre-enn-65', 'bevisbekreftelse'), struct('le:answer', 'grunnlag', 'prøvesøknader', 'søknad-Bo', 'Bo', 'inntekt-under-grense', 'bevisbekreftelse')])
called(struct('fra_påviser_gjennom', 'prøvesøknader', F, G, H, I), [struct('fra_påviser_gjennom', 'prøvesøknader', 'søknad-Ada', 'Ada', 'eldre-enn-65', 'fødselsdato'), struct('fra_påviser_gjennom', 'prøvesøknader', 'søknad-Ada', 'Ada', 'inntekt-under-grense', 'inntektsopplysning'), struct('fra_påviser_gjennom', 'prøvesøknader', 'søknad-Bo', 'Bo', 'eldre-enn-65', 'bevisbekreftelse'), struct('fra_påviser_gjennom', 'prøvesøknader', 'søknad-Bo', 'Bo', 'inntekt-under-grense', 'bevisbekreftelse')])
called(struct('le:answer', 'rabattkort', J, K, L), [struct('le:answer', 'rabattkort', 'prøvesøknader', 'søknad-Ada', 'Ada'), struct('le:answer', 'rabattkort', 'prøvesøknader', 'søknad-Bo', 'Bo')])
called(struct('fra_oppfyller_vilkårene_for_rabattkortet', 'prøvesøknader', M, N), [struct('fra_oppfyller_vilkårene_for_rabattkortet', 'prøvesøknader', 'søknad-Ada', 'Ada'), struct('fra_oppfyller_vilkårene_for_rabattkortet', 'prøvesøknader', 'søknad-Bo', 'Bo')])
called(struct('fra_påviser_gjennom', 'prøvesøknader', O, P, 'eldre-enn-65', Q), [struct('fra_påviser_gjennom', 'prøvesøknader', 'søknad-Ada', 'Ada', 'eldre-enn-65', 'fødselsdato'), struct('fra_påviser_gjennom', 'prøvesøknader', 'søknad-Bo', 'Bo', 'eldre-enn-65', 'bevisbekreftelse')])
called(struct('fra_påviser_gjennom', 'prøvesøknader', 'søknad-Ada', 'Ada', 'inntekt-under-grense', R), [struct('fra_påviser_gjennom', 'prøvesøknader', 'søknad-Ada', 'Ada', 'inntekt-under-grense', 'inntektsopplysning')])
called(struct('fra_påviser_gjennom', 'prøvesøknader', 'søknad-Bo', 'Bo', 'inntekt-under-grense', R), [struct('fra_påviser_gjennom', 'prøvesøknader', 'søknad-Bo', 'Bo', 'inntekt-under-grense', 'bevisbekreftelse')])
