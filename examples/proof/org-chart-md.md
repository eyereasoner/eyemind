# Proof in Logic Markdown

## Answers

### team(?name, ?number, ?names)

- team(Ada, 6, \[Alan, Barbara, Dennis, Grace, Ken, Linus\])
- team(Grace, 3, \[Alan, Barbara, Dennis\])
- team(Linus, 1, \[Ken\])
- team(Alan, 1, \[Dennis\])

### largest(?name)

- largest(Ada)

## Check results

### team(?name, ?number, ?names)

- [x] team(Ada, 6, \[Alan, Barbara, Dennis, Grace, Ken, Linus\])
- [x] team(Grace, 3, \[Alan, Barbara, Dennis\])
- [x] team(Linus, 1, \[Ken\])
- [x] team(Alan, 1, \[Dennis\])

### largest(?name)

- [x] largest(Ada)

## Steps

### question 1(Ada, 6, \[Alan, Barbara, Dennis, Grace, Ken, Linus\])

Clause 19, line 42:

?name = Ada, ?number = 6, ?names = \[Alan, Barbara, Dennis, Grace, Ken, Linus\]

- team(Ada, 6, \[Alan, Barbara, Dennis, Grace, Ken, Linus\])

### team(Ada, 6, \[Alan, Barbara, Dennis, Grace, Ken, Linus\])

Clause 17, line 28:

?manager = <https://example.org/org#ada>, ?name = Ada, ?person = ?A, `List0` = \[<https://example.org/org#alan>, <https://example.org/org#barbara>, <https://example.org/org#dennis>, <https://example.org/org#grace>, <https://example.org/org#ken>, <https://example.org/org#linus>\], ?number = 6, ?other = ?B, ?person_1 = ?C, `List1` = \[Alan, Barbara, Dennis, Grace, Ken, Linus\], ?names = \[Alan, Barbara, Dennis, Grace, Ken, Linus\]

- manager(<https://example.org/org#ada>)
- name(<https://example.org/org#ada>, Ada)
- every ?A for under(?A, <https://example.org/org#ada>): \[<https://example.org/org#alan>, <https://example.org/org#barbara>, <https://example.org/org#dennis>, <https://example.org/org#grace>, <https://example.org/org#ken>, <https://example.org/org#linus>\]
- 6 = count(\[<https://example.org/org#alan>, <https://example.org/org#barbara>, <https://example.org/org#dennis>, <https://example.org/org#grace>, <https://example.org/org#ken>, <https://example.org/org#linus>\])
- every ?B for under(?C, <https://example.org/org#ada>), name(?C, ?B): \[Alan, Barbara, Dennis, Grace, Ken, Linus\]
- \[Alan, Barbara, Dennis, Grace, Ken, Linus\] = list(\[Alan, Barbara, Dennis, Grace, Ken, Linus\])

### manager(<https://example.org/org#ada>)

Clause 16, line 24:

?other = <https://example.org/org#grace>, ?person = <https://example.org/org#ada>

- reports(<https://example.org/org#grace>, <https://example.org/org#ada>)

### question 1(Grace, 3, \[Alan, Barbara, Dennis\])

Clause 19, line 42:

?name = Grace, ?number = 3, ?names = \[Alan, Barbara, Dennis\]

- team(Grace, 3, \[Alan, Barbara, Dennis\])

### team(Grace, 3, \[Alan, Barbara, Dennis\])

Clause 17, line 28:

?manager = <https://example.org/org#grace>, ?name = Grace, ?person = ?A, `List0` = \[<https://example.org/org#alan>, <https://example.org/org#barbara>, <https://example.org/org#dennis>\], ?number = 3, ?other = ?B, ?person_1 = ?C, `List1` = \[Alan, Barbara, Dennis\], ?names = \[Alan, Barbara, Dennis\]

- manager(<https://example.org/org#grace>)
- name(<https://example.org/org#grace>, Grace)
- every ?A for under(?A, <https://example.org/org#grace>): \[<https://example.org/org#alan>, <https://example.org/org#barbara>, <https://example.org/org#dennis>\]
- 3 = count(\[<https://example.org/org#alan>, <https://example.org/org#barbara>, <https://example.org/org#dennis>\])
- every ?B for under(?C, <https://example.org/org#grace>), name(?C, ?B): \[Alan, Barbara, Dennis\]
- \[Alan, Barbara, Dennis\] = list(\[Alan, Barbara, Dennis\])

### manager(<https://example.org/org#grace>)

Clause 16, line 24:

?other = <https://example.org/org#alan>, ?person = <https://example.org/org#grace>

- reports(<https://example.org/org#alan>, <https://example.org/org#grace>)

### question 1(Linus, 1, \[Ken\])

Clause 19, line 42:

?name = Linus, ?number = 1, ?names = \[Ken\]

- team(Linus, 1, \[Ken\])

### team(Linus, 1, \[Ken\])

Clause 17, line 28:

?manager = <https://example.org/org#linus>, ?name = Linus, ?person = ?A, `List0` = \[<https://example.org/org#ken>\], ?number = 1, ?other = ?B, ?person_1 = ?C, `List1` = \[Ken\], ?names = \[Ken\]

- manager(<https://example.org/org#linus>)
- name(<https://example.org/org#linus>, Linus)
- every ?A for under(?A, <https://example.org/org#linus>): \[<https://example.org/org#ken>\]
- 1 = count(\[<https://example.org/org#ken>\])
- every ?B for under(?C, <https://example.org/org#linus>), name(?C, ?B): \[Ken\]
- \[Ken\] = list(\[Ken\])

### manager(<https://example.org/org#linus>)

Clause 16, line 24:

?other = <https://example.org/org#ken>, ?person = <https://example.org/org#linus>

- reports(<https://example.org/org#ken>, <https://example.org/org#linus>)

### question 1(Alan, 1, \[Dennis\])

Clause 19, line 42:

?name = Alan, ?number = 1, ?names = \[Dennis\]

- team(Alan, 1, \[Dennis\])

### team(Alan, 1, \[Dennis\])

Clause 17, line 28:

?manager = <https://example.org/org#alan>, ?name = Alan, ?person = ?A, `List0` = \[<https://example.org/org#dennis>\], ?number = 1, ?other = ?B, ?person_1 = ?C, `List1` = \[Dennis\], ?names = \[Dennis\]

- manager(<https://example.org/org#alan>)
- name(<https://example.org/org#alan>, Alan)
- every ?A for under(?A, <https://example.org/org#alan>): \[<https://example.org/org#dennis>\]
- 1 = count(\[<https://example.org/org#dennis>\])
- every ?B for under(?C, <https://example.org/org#alan>), name(?C, ?B): \[Dennis\]
- \[Dennis\] = list(\[Dennis\])

### manager(<https://example.org/org#alan>)

Clause 16, line 24:

?other = <https://example.org/org#dennis>, ?person = <https://example.org/org#alan>

- reports(<https://example.org/org#dennis>, <https://example.org/org#alan>)

### under(<https://example.org/org#grace>, <https://example.org/org#ada>)

Clause 14, line 15:

?person = <https://example.org/org#grace>, ?manager = <https://example.org/org#ada>

- reports(<https://example.org/org#grace>, <https://example.org/org#ada>)

### under(<https://example.org/org#linus>, <https://example.org/org#ada>)

Clause 14, line 15:

?person = <https://example.org/org#linus>, ?manager = <https://example.org/org#ada>

- reports(<https://example.org/org#linus>, <https://example.org/org#ada>)

### under(<https://example.org/org#alan>, <https://example.org/org#grace>)

Clause 14, line 15:

?person = <https://example.org/org#alan>, ?manager = <https://example.org/org#grace>

- reports(<https://example.org/org#alan>, <https://example.org/org#grace>)

### under(<https://example.org/org#barbara>, <https://example.org/org#grace>)

Clause 14, line 15:

?person = <https://example.org/org#barbara>, ?manager = <https://example.org/org#grace>

- reports(<https://example.org/org#barbara>, <https://example.org/org#grace>)

### under(<https://example.org/org#ken>, <https://example.org/org#linus>)

Clause 14, line 15:

?person = <https://example.org/org#ken>, ?manager = <https://example.org/org#linus>

- reports(<https://example.org/org#ken>, <https://example.org/org#linus>)

### under(<https://example.org/org#dennis>, <https://example.org/org#alan>)

Clause 14, line 15:

?person = <https://example.org/org#dennis>, ?manager = <https://example.org/org#alan>

- reports(<https://example.org/org#dennis>, <https://example.org/org#alan>)

### under(<https://example.org/org#alan>, <https://example.org/org#ada>)

Clause 15, line 19:

?person = <https://example.org/org#alan>, ?manager = <https://example.org/org#grace>, ?top = <https://example.org/org#ada>

- reports(<https://example.org/org#alan>, <https://example.org/org#grace>)
- under(<https://example.org/org#grace>, <https://example.org/org#ada>)

### under(<https://example.org/org#barbara>, <https://example.org/org#ada>)

Clause 15, line 19:

?person = <https://example.org/org#barbara>, ?manager = <https://example.org/org#grace>, ?top = <https://example.org/org#ada>

- reports(<https://example.org/org#barbara>, <https://example.org/org#grace>)
- under(<https://example.org/org#grace>, <https://example.org/org#ada>)

### under(<https://example.org/org#ken>, <https://example.org/org#ada>)

Clause 15, line 19:

?person = <https://example.org/org#ken>, ?manager = <https://example.org/org#linus>, ?top = <https://example.org/org#ada>

- reports(<https://example.org/org#ken>, <https://example.org/org#linus>)
- under(<https://example.org/org#linus>, <https://example.org/org#ada>)

### under(<https://example.org/org#dennis>, <https://example.org/org#grace>)

Clause 15, line 19:

?person = <https://example.org/org#dennis>, ?manager = <https://example.org/org#alan>, ?top = <https://example.org/org#grace>

- reports(<https://example.org/org#dennis>, <https://example.org/org#alan>)
- under(<https://example.org/org#alan>, <https://example.org/org#grace>)

### under(<https://example.org/org#dennis>, <https://example.org/org#ada>)

Clause 15, line 19:

?person = <https://example.org/org#dennis>, ?manager = <https://example.org/org#alan>, ?top = <https://example.org/org#ada>

- reports(<https://example.org/org#dennis>, <https://example.org/org#alan>)
- under(<https://example.org/org#alan>, <https://example.org/org#ada>)

### question 2(Ada)

Clause 21, line 43:

?name = Ada

- largest(Ada)

### largest(Ada)

Clause 18, line 35:

?name = Ada, ?number = 6, ?names = \[Alan, Barbara, Dennis, Grace, Ken, Linus\], ?n = ?D, ?any = ?E, ?others = ?F, `List0` = \[1, 1, 3, 6\], `Total0` = 6

- team(Ada, 6, \[Alan, Barbara, Dennis, Grace, Ken, Linus\])
- every ?D for team(?E, ?D, ?F), ?n must be a number or a date: \[1, 1, 3, 6\]
- 6 = max(\[1, 1, 3, 6\])
- ?number must be a number
- 6 = 6

### 6 = max(\[1, 1, 3, 6\])

Clause 218:

`A` = 1, `As` = \[1, 3, 6\], `V` = 6

- md:furthest(max, \[1, 3, 6\], 1, 6)

### check 1 holds(Ada, 6, \[Alan, Barbara, Dennis, Grace, Ken, Linus\])

Clause 23, line 49:

?name = Ada, ?number = 6, ?names = \[Alan, Barbara, Dennis, Grace, Ken, Linus\], `Length0` = 6

- team(Ada, 6, \[Alan, Barbara, Dennis, Grace, Ken, Linus\])
- 6 = length(\[Alan, Barbara, Dennis, Grace, Ken, Linus\])
- ?number must be a number
- 6 = 6
- Ada not in \[Alan, Barbara, Dennis, Grace, Ken, Linus\]

### check 1 holds(Grace, 3, \[Alan, Barbara, Dennis\])

Clause 23, line 49:

?name = Grace, ?number = 3, ?names = \[Alan, Barbara, Dennis\], `Length0` = 3

- team(Grace, 3, \[Alan, Barbara, Dennis\])
- 3 = length(\[Alan, Barbara, Dennis\])
- ?number must be a number
- 3 = 3
- Grace not in \[Alan, Barbara, Dennis\]

### check 1 holds(Linus, 1, \[Ken\])

Clause 23, line 49:

?name = Linus, ?number = 1, ?names = \[Ken\], `Length0` = 1

- team(Linus, 1, \[Ken\])
- 1 = length(\[Ken\])
- ?number must be a number
- 1 = 1
- Linus not in \[Ken\]

### check 1 holds(Alan, 1, \[Dennis\])

Clause 23, line 49:

?name = Alan, ?number = 1, ?names = \[Dennis\], `Length0` = 1

- team(Alan, 1, \[Dennis\])
- 1 = length(\[Dennis\])
- ?number must be a number
- 1 = 1
- Alan not in \[Dennis\]

### check 2 holds(Ada)

Clause 27, line 56:

?name = Ada, ?number = 6, ?names = \[Alan, Barbara, Dennis, Grace, Ken, Linus\], ?person = ?G, ?any = ?H, `List0` = \[\[<https://example.org/org#ada>, Ada\], \[<https://example.org/org#alan>, Alan\], \[<https://example.org/org#barbara>, Barbara\], \[<https://example.org/org#dennis>, Dennis\], \[<https://example.org/org#grace>, Grace\], \[<https://example.org/org#ken>, Ken\], \[<https://example.org/org#linus>, Linus\]\], `Total0` = 7

- largest(Ada)
- team(Ada, 6, \[Alan, Barbara, Dennis, Grace, Ken, Linus\])
- every \[?G, ?H\] for name(?G, ?H): \[\[<https://example.org/org#ada>, Ada\], \[<https://example.org/org#alan>, Alan\], \[<https://example.org/org#barbara>, Barbara\], \[<https://example.org/org#dennis>, Dennis\], \[<https://example.org/org#grace>, Grace\], \[<https://example.org/org#ken>, Ken\], \[<https://example.org/org#linus>, Linus\]\]
- 7 = count(\[\[<https://example.org/org#ada>, Ada\], \[<https://example.org/org#alan>, Alan\], \[<https://example.org/org#barbara>, Barbara\], \[<https://example.org/org#dennis>, Dennis\], \[<https://example.org/org#grace>, Grace\], \[<https://example.org/org#ken>, Ken\], \[<https://example.org/org#linus>, Linus\]\])
- ?number must be a number
- 6 = 7 - 1

## Derived facts

### question 1(?I, ?J, ?K)

- question 1(Ada, 6, \[Alan, Barbara, Dennis, Grace, Ken, Linus\])
- question 1(Grace, 3, \[Alan, Barbara, Dennis\])
- question 1(Linus, 1, \[Ken\])
- question 1(Alan, 1, \[Dennis\])

### team(?I, ?J, ?K)

- team(Ada, 6, \[Alan, Barbara, Dennis, Grace, Ken, Linus\])
- team(Grace, 3, \[Alan, Barbara, Dennis\])
- team(Linus, 1, \[Ken\])
- team(Alan, 1, \[Dennis\])

### manager(?I)

- manager(<https://example.org/org#ada>)
- manager(<https://example.org/org#grace>)
- manager(<https://example.org/org#linus>)
- manager(<https://example.org/org#alan>)

### under(?I, ?J)

- under(<https://example.org/org#grace>, <https://example.org/org#ada>)
- under(<https://example.org/org#linus>, <https://example.org/org#ada>)
- under(<https://example.org/org#alan>, <https://example.org/org#grace>)
- under(<https://example.org/org#barbara>, <https://example.org/org#grace>)
- under(<https://example.org/org#ken>, <https://example.org/org#linus>)
- under(<https://example.org/org#dennis>, <https://example.org/org#alan>)
- under(<https://example.org/org#alan>, <https://example.org/org#ada>)
- under(<https://example.org/org#barbara>, <https://example.org/org#ada>)
- under(<https://example.org/org#ken>, <https://example.org/org#ada>)
- under(<https://example.org/org#dennis>, <https://example.org/org#grace>)
- under(<https://example.org/org#dennis>, <https://example.org/org#ada>)

### question 2(?I)

- question 2(Ada)

### largest(?I)

- largest(Ada)

### check 1 holds(?I, ?J, ?K)

- check 1 holds(Ada, 6, \[Alan, Barbara, Dennis, Grace, Ken, Linus\])
- check 1 holds(Grace, 3, \[Alan, Barbara, Dennis\])
- check 1 holds(Linus, 1, \[Ken\])
- check 1 holds(Alan, 1, \[Dennis\])

### check 1 fails(?I, ?J, ?K)

No answers.

### check 2 holds(?I)

- check 2 holds(Ada)

### check 2 fails(?I)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(Ada, 6, \[Alan, Barbara, Dennis, Grace, Ken, Linus\])
- question 1(Grace, 3, \[Alan, Barbara, Dennis\])
- question 1(Linus, 1, \[Ken\])
- question 1(Alan, 1, \[Dennis\])

### team(?D, ?E, ?F)

- team(Ada, 6, \[Alan, Barbara, Dennis, Grace, Ken, Linus\])
- team(Grace, 3, \[Alan, Barbara, Dennis\])
- team(Linus, 1, \[Ken\])
- team(Alan, 1, \[Dennis\])

### manager(?G)

- manager(<https://example.org/org#ada>)
- manager(<https://example.org/org#grace>)
- manager(<https://example.org/org#linus>)
- manager(<https://example.org/org#alan>)

### under(?H, <https://example.org/org#ada>)

- under(<https://example.org/org#grace>, <https://example.org/org#ada>)
- under(<https://example.org/org#linus>, <https://example.org/org#ada>)
- under(<https://example.org/org#alan>, <https://example.org/org#ada>)
- under(<https://example.org/org#barbara>, <https://example.org/org#ada>)
- under(<https://example.org/org#ken>, <https://example.org/org#ada>)
- under(<https://example.org/org#dennis>, <https://example.org/org#ada>)

### md:count(\[<https://example.org/org#alan>, <https://example.org/org#barbara>, <https://example.org/org#dennis>, <https://example.org/org#grace>, <https://example.org/org#ken>, <https://example.org/org#linus>\], ?I)

- md:count(\[<https://example.org/org#alan>, <https://example.org/org#barbara>, <https://example.org/org#dennis>, <https://example.org/org#grace>, <https://example.org/org#ken>, <https://example.org/org#linus>\], 6)

### md:list(\[Alan, Barbara, Dennis, Grace, Ken, Linus\], ?J)

- md:list(\[Alan, Barbara, Dennis, Grace, Ken, Linus\], \[Alan, Barbara, Dennis, Grace, Ken, Linus\])

### under(?H, <https://example.org/org#grace>)

- under(<https://example.org/org#alan>, <https://example.org/org#grace>)
- under(<https://example.org/org#barbara>, <https://example.org/org#grace>)
- under(<https://example.org/org#dennis>, <https://example.org/org#grace>)

### md:count(\[<https://example.org/org#alan>, <https://example.org/org#barbara>, <https://example.org/org#dennis>\], ?I)

- md:count(\[<https://example.org/org#alan>, <https://example.org/org#barbara>, <https://example.org/org#dennis>\], 3)

### md:list(\[Alan, Barbara, Dennis\], ?J)

- md:list(\[Alan, Barbara, Dennis\], \[Alan, Barbara, Dennis\])

### under(?H, <https://example.org/org#linus>)

- under(<https://example.org/org#ken>, <https://example.org/org#linus>)

### md:count(\[<https://example.org/org#ken>\], ?I)

- md:count(\[<https://example.org/org#ken>\], 1)

### md:list(\[Ken\], ?J)

- md:list(\[Ken\], \[Ken\])

### under(?H, <https://example.org/org#alan>)

- under(<https://example.org/org#dennis>, <https://example.org/org#alan>)

### md:count(\[<https://example.org/org#dennis>\], ?I)

- md:count(\[<https://example.org/org#dennis>\], 1)

### md:list(\[Dennis\], ?J)

- md:list(\[Dennis\], \[Dennis\])

### under(<https://example.org/org#ada>, ?K)

No answers.

### under(<https://example.org/org#grace>, ?K)

- under(<https://example.org/org#grace>, <https://example.org/org#ada>)

### under(<https://example.org/org#linus>, ?K)

- under(<https://example.org/org#linus>, <https://example.org/org#ada>)

### under(<https://example.org/org#alan>, ?K)

- under(<https://example.org/org#alan>, <https://example.org/org#grace>)
- under(<https://example.org/org#alan>, <https://example.org/org#ada>)

### question 2(?L)

- question 2(Ada)

### largest(?M)

- largest(Ada)

### md:ordered(6)

Yes.

### md:number(6)

Yes.

### md:ordered(3)

Yes.

### md:number(3)

Yes.

### md:ordered(1)

Yes.

### md:number(1)

Yes.

### md:max(\[1, 1, 3, 6\], ?N)

- md:max(\[1, 1, 3, 6\], 6)

### md:compare(eq, 6, 6)

Yes.

### md:order(6, 6, ?O)

- md:order(6, 6, "=")

### md:srl\_compare(6, 6, ?P)

- md:srl\_compare(6, 6, "=")

### md:compare(eq, 3, 6)

No.

### md:order(3, 6, ?Q)

- md:order(3, 6, "\<")

### md:srl\_compare(3, 6, ?R)

- md:srl\_compare(3, 6, "\<")

### md:compare(eq, 1, 6)

No.

### md:order(1, 6, ?S)

- md:order(1, 6, "\<")

### md:srl\_compare(1, 6, ?T)

- md:srl\_compare(1, 6, "\<")

### md:furthest(max, \[1, 3, 6\], 1, ?U)

- md:furthest(max, \[1, 3, 6\], 1, 6)

### md:run(max, \[1, 3, 6\], ?V, ?W)

No answers.

### md:further(max, 1, 1, ?X)

- md:further(max, 1, 1, 1)

### md:apply(max, \[1, 1\], ?Y)

- md:apply(max, \[1, 1\], 1)

### md:calculate(max, \[1, 1\], ?Z)

- md:calculate(max, \[1, 1\], 1)

### md:order(1, 1, ?A1)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?B1)

- md:srl\_compare(1, 1, "=")

### md:furthest(max, \[3, 6\], 1, ?C1)

- md:furthest(max, \[3, 6\], 1, 6)

### md:run(max, \[3, 6\], ?D1, ?E1)

No answers.

### md:further(max, 3, 1, ?F1)

- md:further(max, 3, 1, 3)

### md:apply(max, \[3, 1\], ?G1)

- md:apply(max, \[3, 1\], 3)

### md:calculate(max, \[3, 1\], ?H1)

- md:calculate(max, \[3, 1\], 3)

### md:order(3, 1, ?I1)

- md:order(3, 1, "\>")

### md:srl\_compare(3, 1, ?J1)

- md:srl\_compare(3, 1, "\>")

### md:furthest(max, \[6\], 3, ?K1)

- md:furthest(max, \[6\], 3, 6)

### md:run(max, \[6\], ?L1, ?M1)

No answers.

### md:further(max, 6, 3, ?N1)

- md:further(max, 6, 3, 6)

### md:apply(max, \[6, 3\], ?O1)

- md:apply(max, \[6, 3\], 6)

### md:calculate(max, \[6, 3\], ?P1)

- md:calculate(max, \[6, 3\], 6)

### md:order(6, 3, ?Q1)

- md:order(6, 3, "\>")

### md:srl\_compare(6, 3, ?R1)

- md:srl\_compare(6, 3, "\>")

### md:furthest(max, "\[\]", 6, ?S1)

- md:furthest(max, "\[\]", 6, 6)

### check 1 holds(?T1, ?U1, ?V1)

- check 1 holds(Ada, 6, \[Alan, Barbara, Dennis, Grace, Ken, Linus\])
- check 1 holds(Grace, 3, \[Alan, Barbara, Dennis\])
- check 1 holds(Linus, 1, \[Ken\])
- check 1 holds(Alan, 1, \[Dennis\])

### md:length(\[Alan, Barbara, Dennis, Grace, Ken, Linus\], ?W1)

- md:length(\[Alan, Barbara, Dennis, Grace, Ken, Linus\], 6)

### md:list(\[Alan, Barbara, Dennis, Grace, Ken, Linus\])

Yes.

### md:in(Ada, \[Alan, Barbara, Dennis, Grace, Ken, Linus\])

No.

### md:member(Ada, \[Alan, Barbara, Dennis, Grace, Ken, Linus\])

No.

### md:member(Ada, \[Barbara, Dennis, Grace, Ken, Linus\])

No.

### md:member(Ada, \[Dennis, Grace, Ken, Linus\])

No.

### md:member(Ada, \[Grace, Ken, Linus\])

No.

### md:member(Ada, \[Ken, Linus\])

No.

### md:member(Ada, \[Linus\])

No.

### md:member(Ada, "\[\]")

No.

### md:length(\[Alan, Barbara, Dennis\], ?W1)

- md:length(\[Alan, Barbara, Dennis\], 3)

### md:list(\[Alan, Barbara, Dennis\])

Yes.

### md:compare(eq, 3, 3)

Yes.

### md:order(3, 3, ?X1)

- md:order(3, 3, "=")

### md:srl\_compare(3, 3, ?Y1)

- md:srl\_compare(3, 3, "=")

### md:in(Grace, \[Alan, Barbara, Dennis\])

No.

### md:member(Grace, \[Alan, Barbara, Dennis\])

No.

### md:member(Grace, \[Barbara, Dennis\])

No.

### md:member(Grace, \[Dennis\])

No.

### md:member(Grace, "\[\]")

No.

### md:length(\[Ken\], ?W1)

- md:length(\[Ken\], 1)

### md:list(\[Ken\])

Yes.

### md:compare(eq, 1, 1)

Yes.

### md:in(Linus, \[Ken\])

No.

### md:member(Linus, \[Ken\])

No.

### md:member(Linus, "\[\]")

No.

### md:length(\[Dennis\], ?W1)

- md:length(\[Dennis\], 1)

### md:list(\[Dennis\])

Yes.

### md:in(Alan, \[Dennis\])

No.

### md:member(Alan, \[Dennis\])

No.

### md:member(Alan, "\[\]")

No.

### check 1 fails(?Z1, ?A2, ?B2)

No answers.

### check 1 holds(Ada, 6, \[Alan, Barbara, Dennis, Grace, Ken, Linus\])

Yes.

### check 1 holds(Grace, 3, \[Alan, Barbara, Dennis\])

Yes.

### check 1 holds(Linus, 1, \[Ken\])

Yes.

### check 1 holds(Alan, 1, \[Dennis\])

Yes.

### check 2 holds(?C2)

- check 2 holds(Ada)

### team(Ada, ?D2, ?E2)

- team(Ada, 6, \[Alan, Barbara, Dennis, Grace, Ken, Linus\])

### md:count(\[\[<https://example.org/org#ada>, Ada\], \[<https://example.org/org#alan>, Alan\], \[<https://example.org/org#barbara>, Barbara\], \[<https://example.org/org#dennis>, Dennis\], \[<https://example.org/org#grace>, Grace\], \[<https://example.org/org#ken>, Ken\], \[<https://example.org/org#linus>, Linus\]\], ?F2)

- md:count(\[\[<https://example.org/org#ada>, Ada\], \[<https://example.org/org#alan>, Alan\], \[<https://example.org/org#barbara>, Barbara\], \[<https://example.org/org#dennis>, Dennis\], \[<https://example.org/org#grace>, Grace\], \[<https://example.org/org#ken>, Ken\], \[<https://example.org/org#linus>, Linus\]\], 7)

### md:compare(eq, 6, md:native(`sub(7, 1)`, \[7\]))

Yes.

### md:eval(md:native(`sub(7, 1)`, \[7\]), ?G2)

- md:eval(md:native(`sub(7, 1)`, \[7\]), 6)

### md:all\_native(\[7\])

Yes.

### check 2 fails(?H2)

No answers.

### check 2 holds(Ada)

Yes.

### team(Ken, 0, "\[\]")

No.

### team(Ada, 6, \[Alan, Barbara, Dennis, Grace, Ken, Linus\])

Yes.

### team(Grace, 3, \[Alan, Barbara, Dennis\])

Yes.

### team(Linus, 1, \[Ken\])

Yes.

### largest(Grace)

No.

### md:furthest(max, \[1, 3, 6\], 1, 6)

Yes.

### md:furthest(max, \[3, 6\], 1, 6)

Yes.

### md:furthest(max, \[6\], 3, 6)

Yes.

### md:furthest(max, "\[\]", 6, 6)

Yes.
