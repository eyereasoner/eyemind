// Answers: each instance of a query() that holds.
reaches('amsterdam', 'amsterdam')
reaches('amsterdam', 'brussels')
reaches('amsterdam', 'lyon')
reaches('amsterdam', 'paris')
unreachable('london')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(unreachable('london'), clause(14), {City: 'london'}, [city('london'), not(reaches('amsterdam', 'london'))])
step(reaches('amsterdam', 'amsterdam'), clause(12), {From: 'amsterdam', To: 'amsterdam', Via: 'brussels'}, [reaches('amsterdam', 'brussels'), train('brussels', 'amsterdam')])
step(reaches('amsterdam', 'brussels'), clause(13), {From: 'amsterdam', To: 'brussels'}, [train('amsterdam', 'brussels')])
step(reaches('amsterdam', 'lyon'), clause(12), {From: 'amsterdam', To: 'lyon', Via: 'paris'}, [reaches('amsterdam', 'paris'), train('paris', 'lyon')])
step(reaches('amsterdam', 'paris'), clause(12), {From: 'amsterdam', To: 'paris', Via: 'brussels'}, [reaches('amsterdam', 'brussels'), train('brussels', 'paris')])

// Certificate: the derived facts and every answer of each call the questions make.
derived(unreachable(A), [unreachable('london')])
called(reaches('amsterdam', A), [reaches('amsterdam', 'amsterdam'), reaches('amsterdam', 'brussels'), reaches('amsterdam', 'lyon'), reaches('amsterdam', 'paris')])
called(unreachable(B), [unreachable('london')])
called(reaches('amsterdam', 'amsterdam'), [reaches('amsterdam', 'amsterdam')])
called(reaches('amsterdam', 'brussels'), [reaches('amsterdam', 'brussels')])
called(reaches('amsterdam', 'paris'), [reaches('amsterdam', 'paris')])
called(reaches('amsterdam', 'lyon'), [reaches('amsterdam', 'lyon')])
called(reaches('amsterdam', 'london'), [])
