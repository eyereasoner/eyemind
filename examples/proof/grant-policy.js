// Conclusions: the facts the program derives, in the order derived.
refused('bob', 'income above 2500')
grant('ann')
grant('cara')
grant('dan')
top_up('ann')
top_up('dan')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(grant('ann'), clause(17), {P: 'ann', I: 2100}, [applicant('ann'), income('ann', 2100), lt(2100, 2500), not(already_received('ann'))])
step(grant('cara'), clause(17), {P: 'cara', I: 1800}, [applicant('cara'), income('cara', 1800), lt(1800, 2500), not(already_received('cara'))])
step(grant('dan'), clause(17), {P: 'dan', I: 2400}, [applicant('dan'), income('dan', 2400), lt(2400, 2500), not(already_received('dan'))])
step(top_up('ann'), clause(18), {P: 'ann', N: 4}, [grant('ann'), household('ann', 4), ge(4, 3)])
step(top_up('dan'), clause(18), {P: 'dan', N: 3}, [grant('dan'), household('dan', 3), ge(3, 3)])
step(refused('bob', 'income above 2500'), clause(19), {P: 'bob', I: 2900}, [applicant('bob'), income('bob', 2900), ge(2900, 2500)])

// Certificate: the derived facts and every answer of each call the questions make.
derived(grant(A), [grant('ann'), grant('cara'), grant('dan')])
derived(top_up(A), [top_up('ann'), top_up('dan')])
derived(refused(A, B), [refused('bob', 'income above 2500')])
called(grant(A), [grant('ann'), grant('cara'), grant('dan')])
called(top_up(B), [top_up('ann'), top_up('dan')])
called(refused(C, 'income above 2500'), [refused('bob', 'income above 2500')])
