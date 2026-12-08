// Answers: each instance of a query() that holds.
struct('le:answer', 'grounds', 'trial applications', 'application-Ada', 'Ada', 'older-than-65', 'birth-date')
struct('le:answer', 'grounds', 'trial applications', 'application-Ada', 'Ada', 'income-below-limit', 'income-data')
struct('le:answer', 'grounds', 'trial applications', 'application-Bo', 'Bo', 'older-than-65', 'proof-confirmation')
struct('le:answer', 'grounds', 'trial applications', 'application-Bo', 'Bo', 'income-below-limit', 'proof-confirmation')
struct('le:answer', 'discount pass', 'trial applications', 'application-Ada', 'Ada')
struct('le:answer', 'discount pass', 'trial applications', 'application-Bo', 'Bo')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'grounds', A, B, C, D, E), [struct('le:answer', 'grounds', 'trial applications', 'application-Ada', 'Ada', 'older-than-65', 'birth-date'), struct('le:answer', 'grounds', 'trial applications', 'application-Ada', 'Ada', 'income-below-limit', 'income-data'), struct('le:answer', 'grounds', 'trial applications', 'application-Bo', 'Bo', 'older-than-65', 'proof-confirmation'), struct('le:answer', 'grounds', 'trial applications', 'application-Bo', 'Bo', 'income-below-limit', 'proof-confirmation')])
called(of_demonstrates_through('trial applications', F, G, H, I), [of_demonstrates_through('trial applications', 'application-Ada', 'Ada', 'older-than-65', 'birth-date'), of_demonstrates_through('trial applications', 'application-Ada', 'Ada', 'income-below-limit', 'income-data'), of_demonstrates_through('trial applications', 'application-Bo', 'Bo', 'older-than-65', 'proof-confirmation'), of_demonstrates_through('trial applications', 'application-Bo', 'Bo', 'income-below-limit', 'proof-confirmation')])
called(struct('le:answer', 'discount pass', J, K, L), [struct('le:answer', 'discount pass', 'trial applications', 'application-Ada', 'Ada'), struct('le:answer', 'discount pass', 'trial applications', 'application-Bo', 'Bo')])
called(of_meets_the_conditions_for_the_discount_pass('trial applications', M, N), [of_meets_the_conditions_for_the_discount_pass('trial applications', 'application-Ada', 'Ada'), of_meets_the_conditions_for_the_discount_pass('trial applications', 'application-Bo', 'Bo')])
called(of_demonstrates_through('trial applications', O, P, 'older-than-65', Q), [of_demonstrates_through('trial applications', 'application-Ada', 'Ada', 'older-than-65', 'birth-date'), of_demonstrates_through('trial applications', 'application-Bo', 'Bo', 'older-than-65', 'proof-confirmation')])
called(of_demonstrates_through('trial applications', 'application-Ada', 'Ada', 'income-below-limit', R), [of_demonstrates_through('trial applications', 'application-Ada', 'Ada', 'income-below-limit', 'income-data')])
called(of_demonstrates_through('trial applications', 'application-Bo', 'Bo', 'income-below-limit', R), [of_demonstrates_through('trial applications', 'application-Bo', 'Bo', 'income-below-limit', 'proof-confirmation')])
