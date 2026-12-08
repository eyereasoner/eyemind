// Answers: each instance of a query() that holds.
struct('le:answer', 'grundlag', 'prøveansøgninger', 'ansøgning-Ada', 'Ada', 'ældre-end-65', 'fødselsdato')
struct('le:answer', 'grundlag', 'prøveansøgninger', 'ansøgning-Ada', 'Ada', 'indkomst-under-grænse', 'indkomstoplysning')
struct('le:answer', 'grundlag', 'prøveansøgninger', 'ansøgning-Bo', 'Bo', 'ældre-end-65', 'bevisbekræftelse')
struct('le:answer', 'grundlag', 'prøveansøgninger', 'ansøgning-Bo', 'Bo', 'indkomst-under-grænse', 'bevisbekræftelse')
struct('le:answer', 'rabatkort', 'prøveansøgninger', 'ansøgning-Ada', 'Ada')
struct('le:answer', 'rabatkort', 'prøveansøgninger', 'ansøgning-Bo', 'Bo')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'grundlag', A, B, C, D, E), [struct('le:answer', 'grundlag', 'prøveansøgninger', 'ansøgning-Ada', 'Ada', 'ældre-end-65', 'fødselsdato'), struct('le:answer', 'grundlag', 'prøveansøgninger', 'ansøgning-Ada', 'Ada', 'indkomst-under-grænse', 'indkomstoplysning'), struct('le:answer', 'grundlag', 'prøveansøgninger', 'ansøgning-Bo', 'Bo', 'ældre-end-65', 'bevisbekræftelse'), struct('le:answer', 'grundlag', 'prøveansøgninger', 'ansøgning-Bo', 'Bo', 'indkomst-under-grænse', 'bevisbekræftelse')])
called(struct('fra_påviser_gennem', 'prøveansøgninger', F, G, H, I), [struct('fra_påviser_gennem', 'prøveansøgninger', 'ansøgning-Ada', 'Ada', 'ældre-end-65', 'fødselsdato'), struct('fra_påviser_gennem', 'prøveansøgninger', 'ansøgning-Ada', 'Ada', 'indkomst-under-grænse', 'indkomstoplysning'), struct('fra_påviser_gennem', 'prøveansøgninger', 'ansøgning-Bo', 'Bo', 'ældre-end-65', 'bevisbekræftelse'), struct('fra_påviser_gennem', 'prøveansøgninger', 'ansøgning-Bo', 'Bo', 'indkomst-under-grænse', 'bevisbekræftelse')])
called(struct('le:answer', 'rabatkort', J, K, L), [struct('le:answer', 'rabatkort', 'prøveansøgninger', 'ansøgning-Ada', 'Ada'), struct('le:answer', 'rabatkort', 'prøveansøgninger', 'ansøgning-Bo', 'Bo')])
called(fra_opfylder_betingelserne_for_rabatkortet('prøveansøgninger', M, N), [fra_opfylder_betingelserne_for_rabatkortet('prøveansøgninger', 'ansøgning-Ada', 'Ada'), fra_opfylder_betingelserne_for_rabatkortet('prøveansøgninger', 'ansøgning-Bo', 'Bo')])
called(struct('fra_påviser_gennem', 'prøveansøgninger', O, P, 'ældre-end-65', Q), [struct('fra_påviser_gennem', 'prøveansøgninger', 'ansøgning-Ada', 'Ada', 'ældre-end-65', 'fødselsdato'), struct('fra_påviser_gennem', 'prøveansøgninger', 'ansøgning-Bo', 'Bo', 'ældre-end-65', 'bevisbekræftelse')])
called(struct('fra_påviser_gennem', 'prøveansøgninger', 'ansøgning-Ada', 'Ada', 'indkomst-under-grænse', R), [struct('fra_påviser_gennem', 'prøveansøgninger', 'ansøgning-Ada', 'Ada', 'indkomst-under-grænse', 'indkomstoplysning')])
called(struct('fra_påviser_gennem', 'prøveansøgninger', 'ansøgning-Bo', 'Bo', 'indkomst-under-grænse', R), [struct('fra_påviser_gennem', 'prøveansøgninger', 'ansøgning-Bo', 'Bo', 'indkomst-under-grænse', 'bevisbekræftelse')])
