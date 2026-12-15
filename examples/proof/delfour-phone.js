// Answers: each instance of a query() that holds.
derived_need('sugar_insight', 'low_sugar')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(derived_need('sugar_insight', 'low_sugar'), clause(5), {Case: 'delfour', Insight: 'sugar_insight'}, [low_sugar_case('delfour'), shares('delfour', 'sugar_insight')])
step(low_sugar_case('delfour'), clause(4), {Case: 'delfour', Household: 'household_profile'}, [household('delfour', 'household_profile'), condition('household_profile', 'Diabetes')])

// Certificate: the derived facts and every answer of each call the questions make.
derived(derived_need(A, B), [derived_need('sugar_insight', 'low_sugar')])
derived(low_sugar_case(A), [low_sugar_case('delfour')])
called(derived_need(A, B), [derived_need('sugar_insight', 'low_sugar')])
called(low_sugar_case(C), [low_sugar_case('delfour')])
