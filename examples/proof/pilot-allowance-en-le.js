// Answers: each instance of a query() that holds.
struct('le:answer', 'verdicts', 'pilot cases', 'sample application', 'granted')
struct('le:answer', 'verdicts', 'pilot cases', 'threshold case', 'refused')
struct('le:answer', 'amounts', 'pilot cases', 'sample application', 1234568)
struct('le:answer', 'amounts', 'pilot cases', 'threshold case', 0)

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'verdicts', A, B, C), [struct('le:answer', 'verdicts', 'pilot cases', 'sample application', 'granted'), struct('le:answer', 'verdicts', 'pilot cases', 'threshold case', 'refused')])
called(receives_the_verdict('pilot cases', D, E), [receives_the_verdict('pilot cases', 'sample application', 'granted'), receives_the_verdict('pilot cases', 'threshold case', 'refused')])
called(struct('le:answer', 'amounts', F, G, H), [struct('le:answer', 'amounts', 'pilot cases', 'sample application', 1234568), struct('le:answer', 'amounts', 'pilot cases', 'threshold case', 0)])
called(receives_a_supplement_of_hundredths_of_a_euro_cent('pilot cases', I, J), [receives_a_supplement_of_hundredths_of_a_euro_cent('pilot cases', 'sample application', 1234568), receives_a_supplement_of_hundredths_of_a_euro_cent('pilot cases', 'threshold case', 0)])
