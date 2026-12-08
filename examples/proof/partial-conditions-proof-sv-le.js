// Answers: each instance of a query() that holds.
struct('le:answer', 'grunder', 'testansökningar', 'ansökan-Ada', 'Ada', 'äldre-än-65', 'födelsedatum')
struct('le:answer', 'grunder', 'testansökningar', 'ansökan-Ada', 'Ada', 'inkomst-under-gräns', 'inkomstuppgift')
struct('le:answer', 'grunder', 'testansökningar', 'ansökan-Bo', 'Bo', 'äldre-än-65', 'bevisbekräftelse')
struct('le:answer', 'grunder', 'testansökningar', 'ansökan-Bo', 'Bo', 'inkomst-under-gräns', 'bevisbekräftelse')
struct('le:answer', 'rabattkort', 'testansökningar', 'ansökan-Ada', 'Ada')
struct('le:answer', 'rabattkort', 'testansökningar', 'ansökan-Bo', 'Bo')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'grunder', A, B, C, D, E), [struct('le:answer', 'grunder', 'testansökningar', 'ansökan-Ada', 'Ada', 'äldre-än-65', 'födelsedatum'), struct('le:answer', 'grunder', 'testansökningar', 'ansökan-Ada', 'Ada', 'inkomst-under-gräns', 'inkomstuppgift'), struct('le:answer', 'grunder', 'testansökningar', 'ansökan-Bo', 'Bo', 'äldre-än-65', 'bevisbekräftelse'), struct('le:answer', 'grunder', 'testansökningar', 'ansökan-Bo', 'Bo', 'inkomst-under-gräns', 'bevisbekräftelse')])
called(struct('från_visar_genom', 'testansökningar', F, G, H, I), [struct('från_visar_genom', 'testansökningar', 'ansökan-Ada', 'Ada', 'äldre-än-65', 'födelsedatum'), struct('från_visar_genom', 'testansökningar', 'ansökan-Ada', 'Ada', 'inkomst-under-gräns', 'inkomstuppgift'), struct('från_visar_genom', 'testansökningar', 'ansökan-Bo', 'Bo', 'äldre-än-65', 'bevisbekräftelse'), struct('från_visar_genom', 'testansökningar', 'ansökan-Bo', 'Bo', 'inkomst-under-gräns', 'bevisbekräftelse')])
called(struct('le:answer', 'rabattkort', J, K, L), [struct('le:answer', 'rabattkort', 'testansökningar', 'ansökan-Ada', 'Ada'), struct('le:answer', 'rabattkort', 'testansökningar', 'ansökan-Bo', 'Bo')])
called(struct('från_uppfyller_villkoren_för_rabattkortet', 'testansökningar', M, N), [struct('från_uppfyller_villkoren_för_rabattkortet', 'testansökningar', 'ansökan-Ada', 'Ada'), struct('från_uppfyller_villkoren_för_rabattkortet', 'testansökningar', 'ansökan-Bo', 'Bo')])
called(struct('från_visar_genom', 'testansökningar', O, P, 'äldre-än-65', Q), [struct('från_visar_genom', 'testansökningar', 'ansökan-Ada', 'Ada', 'äldre-än-65', 'födelsedatum'), struct('från_visar_genom', 'testansökningar', 'ansökan-Bo', 'Bo', 'äldre-än-65', 'bevisbekräftelse')])
called(struct('från_visar_genom', 'testansökningar', 'ansökan-Ada', 'Ada', 'inkomst-under-gräns', R), [struct('från_visar_genom', 'testansökningar', 'ansökan-Ada', 'Ada', 'inkomst-under-gräns', 'inkomstuppgift')])
called(struct('från_visar_genom', 'testansökningar', 'ansökan-Bo', 'Bo', 'inkomst-under-gräns', R), [struct('från_visar_genom', 'testansökningar', 'ansökan-Bo', 'Bo', 'inkomst-under-gräns', 'bevisbekräftelse')])
