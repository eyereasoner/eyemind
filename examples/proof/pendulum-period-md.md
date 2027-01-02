# Proof in Logic Markdown

## Answers

### period(?seconds)

- period(2)

### error(?seconds)

- error(0)

### accurate(?answer)

- accurate(yes)

## Check results

### period(?seconds)

- [x] period(2)

### accurate(?answer)

- [x] accurate(yes)

## Steps

### question 1(2)

Clause 8, line 38:

?seconds = 2

- period(2)

### period(2)

Clause 5, line 18:

?meters = 1, ?g = 9.869604401089358, ?seconds = 2

- pendulum(1)
- gravity(9.869604401089358)
- ?meters must be a number
- ?g must be a number
- 2 = round(2 \* pi \* sqrt(1 / 9.869604401089358) \* 1000000) / 1000000

### question 2(0)

Clause 10, line 39:

?seconds = 0

- error(0)

### error(0)

Clause 6, line 24:

?period = 2, ?target = 2, ?seconds = 0

- period(2)
- target(2)
- ?period must be a number
- ?target must be a number
- 0 = abs(2 - 2)

### question 3(yes)

Clause 12, line 40:

?answer = yes

- accurate(yes)

### accurate(yes)

Clause 7, line 30:

?seconds = 0, ?most = 0.01

- error(0)
- tolerance(0.01)
- ?seconds must be a number or a date
- ?most must be a number or a date
- 0 \< 0.01

### check 1 holds(2)

Clause 14, line 46:

?seconds = 2, ?meters = 1, ?g = 9.869604401089358

- period(2)
- pendulum(1)
- gravity(9.869604401089358)
- ?g must be a number
- ?seconds must be a number
- ?meters must be a number
- abs(9.869604401089358 \* 2 ^ 2 / (4 \* pi ^ 2) - 1) \< 0.00001

### check 2 holds(yes)

Clause 18, line 52:

?answer = yes, ?seconds = 2

- accurate(yes)
- period(2)
- ?seconds must be a number or a date
- 2 \> 1.99
- ?seconds must be a number or a date
- 2 \< 2.01

## Derived facts

### question 1(?A)

- question 1(2)

### period(?A)

- period(2)

### question 2(?A)

- question 2(0)

### error(?A)

- error(0)

### question 3(?A)

- question 3(yes)

### accurate(?A)

- accurate(yes)

### check 1 holds(?A)

- check 1 holds(2)

### check 1 fails(?A)

No answers.

### check 2 holds(?A)

- check 2 holds(yes)

### check 2 fails(?A)

No answers.

## Calls

### question 1(?A)

- question 1(2)

### period(?B)

- period(2)

### md:number(1)

Yes.

### md:number(9.869604401089358)

Yes.

### md:is(?C, `div(round(mul(mul(struct('md:native', mul(2, 'pi'), []), sqrt(div(1, decimal(9869604401089358, 15)))), 1000000)), 1000000)`)

- md:is(2, `div(round(mul(mul(struct('md:native', mul(2, 'pi'), []), sqrt(div(1, decimal(9869604401089358, 15)))), 1000000)), 1000000)`)

### md:eval(`div(round(mul(mul(struct('md:native', mul(2, 'pi'), []), sqrt(div(1, decimal(9869604401089358, 15)))), 1000000)), 1000000)`, ?D)

- md:eval(`div(round(mul(mul(struct('md:native', mul(2, 'pi'), []), sqrt(div(1, decimal(9869604401089358, 15)))), 1000000)), 1000000)`, 2)

### md:eval\_args(\[`round(mul(mul(struct('md:native', mul(2, 'pi'), []), sqrt(div(1, decimal(9869604401089358, 15)))), 1000000))`, 1000000\], ?E)

- md:eval\_args(\[`round(mul(mul(struct('md:native', mul(2, 'pi'), []), sqrt(div(1, decimal(9869604401089358, 15)))), 1000000))`, 1000000\], \[2000000, 1000000\])

### md:eval(`round(mul(mul(struct('md:native', mul(2, 'pi'), []), sqrt(div(1, decimal(9869604401089358, 15)))), 1000000))`, ?F)

- md:eval(`round(mul(mul(struct('md:native', mul(2, 'pi'), []), sqrt(div(1, decimal(9869604401089358, 15)))), 1000000))`, 2000000)

### md:eval\_args(\[`mul(mul(struct('md:native', mul(2, 'pi'), []), sqrt(div(1, decimal(9869604401089358, 15)))), 1000000)`\], ?G)

- md:eval\_args(\[`mul(mul(struct('md:native', mul(2, 'pi'), []), sqrt(div(1, decimal(9869604401089358, 15)))), 1000000)`\], \[2000000.0e0\])

### md:eval(`mul(mul(struct('md:native', mul(2, 'pi'), []), sqrt(div(1, decimal(9869604401089358, 15)))), 1000000)`, ?H)

- md:eval(`mul(mul(struct('md:native', mul(2, 'pi'), []), sqrt(div(1, decimal(9869604401089358, 15)))), 1000000)`, 2000000.0e0)

### md:eval\_args(\[`mul(struct('md:native', mul(2, 'pi'), []), sqrt(div(1, decimal(9869604401089358, 15))))`, 1000000\], ?I)

- md:eval\_args(\[`mul(struct('md:native', mul(2, 'pi'), []), sqrt(div(1, decimal(9869604401089358, 15))))`, 1000000\], \[2.0e0, 1000000\])

### md:eval(`mul(struct('md:native', mul(2, 'pi'), []), sqrt(div(1, decimal(9869604401089358, 15))))`, ?J)

- md:eval(`mul(struct('md:native', mul(2, 'pi'), []), sqrt(div(1, decimal(9869604401089358, 15))))`, 2.0e0)

### md:eval\_args(\[md:native(`mul(2, 'pi')`, "\[\]"), `sqrt(div(1, decimal(9869604401089358, 15)))`\], ?K)

- md:eval\_args(\[md:native(`mul(2, 'pi')`, "\[\]"), `sqrt(div(1, decimal(9869604401089358, 15)))`\], \[6.283185307179586e0, 0.3183098861837907e0\])

### md:eval(md:native(`mul(2, 'pi')`, "\[\]"), ?L)

- md:eval(md:native(`mul(2, 'pi')`, "\[\]"), 6.283185307179586e0)

### md:all\_native("\[\]")

Yes.

### md:eval(`sqrt(div(1, decimal(9869604401089358, 15)))`, ?M)

- md:eval(`sqrt(div(1, decimal(9869604401089358, 15)))`, 0.3183098861837907e0)

### md:eval\_args(\[`div(1, decimal(9869604401089358, 15))`\], ?N)

- md:eval\_args(\[`div(1, decimal(9869604401089358, 15))`\], \[0.10132118364233777779682336640106954\])

### md:eval(`div(1, decimal(9869604401089358, 15))`, ?O)

- md:eval(`div(1, decimal(9869604401089358, 15))`, 0.10132118364233777779682336640106954)

### md:eval\_args(\[1, 9.869604401089358\], ?P)

- md:eval\_args(\[1, 9.869604401089358\], \[1, 9.869604401089358\])

### md:apply(div, \[1, 9.869604401089358\], ?Q)

- md:apply(div, \[1, 9.869604401089358\], 0.10132118364233777779682336640106954)

### md:calculate(div, \[1, 9.869604401089358\], ?R)

- md:calculate(div, \[1, 9.869604401089358\], 0.10132118364233777779682336640106954)

### md:srl\_calculate(div, `decimal(1, 0)`, 9.869604401089358, `decimal(S, T)`)

- md:srl\_calculate(div, `decimal(1, 0)`, 9.869604401089358, 0.10132118364233777779682336640106954)

### md:srl\_decimal\_places(4934802200544679, 500000000000000, ?U)

- md:srl\_decimal\_places(4934802200544679, 500000000000000, 35)

### md:srl\_decimal\_factors(4934802200544679, 2, 0, ?V, ?W)

- md:srl\_decimal\_factors(4934802200544679, 2, 0, 4934802200544679, 0)

### md:srl\_decimal\_factors\_(4934802200544679, 2, 0, ?X, ?Y)

- md:srl\_decimal\_factors\_(4934802200544679, 2, 0, 4934802200544679, 0)

### md:srl\_decimal\_factors(4934802200544679, 5, 0, ?Z, ?A1)

- md:srl\_decimal\_factors(4934802200544679, 5, 0, 4934802200544679, 0)

### md:srl\_decimal\_factors\_(4934802200544679, 5, 0, ?B1, ?C1)

- md:srl\_decimal\_factors\_(4934802200544679, 5, 0, 4934802200544679, 0)

### md:srl\_decimal\_precision(4934802200544679, 500000000000000, 4934802200544679, 0, 0, ?D1)

- md:srl\_decimal\_precision(4934802200544679, 500000000000000, 4934802200544679, 0, 0, 35)

### md:srl\_length(\["5", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0"\], ?E1)

- md:srl\_length(\["5", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0"\], 15)

### md:srl\_length\_(\["5", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0"\], 0, ?F1)

- md:srl\_length\_(\["5", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0"\], 0, 15)

### md:srl\_length\_(\["0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0"\], 1, ?G1)

- md:srl\_length\_(\["0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0"\], 1, 15)

### md:srl\_length\_(\["0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0"\], 2, ?H1)

- md:srl\_length\_(\["0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0"\], 2, 15)

### md:srl\_length\_(\["0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0"\], 3, ?I1)

- md:srl\_length\_(\["0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0"\], 3, 15)

### md:srl\_length\_(\["0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0"\], 4, ?J1)

- md:srl\_length\_(\["0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0"\], 4, 15)

### md:srl\_length\_(\["0", "0", "0", "0", "0", "0", "0", "0", "0", "0"\], 5, ?K1)

- md:srl\_length\_(\["0", "0", "0", "0", "0", "0", "0", "0", "0", "0"\], 5, 15)

### md:srl\_length\_(\["0", "0", "0", "0", "0", "0", "0", "0", "0"\], 6, ?L1)

- md:srl\_length\_(\["0", "0", "0", "0", "0", "0", "0", "0", "0"\], 6, 15)

### md:srl\_length\_(\["0", "0", "0", "0", "0", "0", "0", "0"\], 7, ?M1)

- md:srl\_length\_(\["0", "0", "0", "0", "0", "0", "0", "0"\], 7, 15)

### md:srl\_length\_(\["0", "0", "0", "0", "0", "0", "0"\], 8, ?N1)

- md:srl\_length\_(\["0", "0", "0", "0", "0", "0", "0"\], 8, 15)

### md:srl\_length\_(\["0", "0", "0", "0", "0", "0"\], 9, ?O1)

- md:srl\_length\_(\["0", "0", "0", "0", "0", "0"\], 9, 15)

### md:srl\_length\_(\["0", "0", "0", "0", "0"\], 10, ?P1)

- md:srl\_length\_(\["0", "0", "0", "0", "0"\], 10, 15)

### md:srl\_length\_(\["0", "0", "0", "0"\], 11, ?Q1)

- md:srl\_length\_(\["0", "0", "0", "0"\], 11, 15)

### md:srl\_length\_(\["0", "0", "0"\], 12, ?R1)

- md:srl\_length\_(\["0", "0", "0"\], 12, 15)

### md:srl\_length\_(\["0", "0"\], 13, ?S1)

- md:srl\_length\_(\["0", "0"\], 13, 15)

### md:srl\_length\_(\["0"\], 14, ?T1)

- md:srl\_length\_(\["0"\], 14, 15)

### md:srl\_length\_("\[\]", 15, ?U1)

- md:srl\_length\_("\[\]", 15, 15)

### md:srl\_length(\["4", "9", "3", "4", "8", "0", "2", "2", "0", "0", "5", "4", "4", "6", "7", "9"\], ?V1)

- md:srl\_length(\["4", "9", "3", "4", "8", "0", "2", "2", "0", "0", "5", "4", "4", "6", "7", "9"\], 16)

### md:srl\_length\_(\["4", "9", "3", "4", "8", "0", "2", "2", "0", "0", "5", "4", "4", "6", "7", "9"\], 0, ?W1)

- md:srl\_length\_(\["4", "9", "3", "4", "8", "0", "2", "2", "0", "0", "5", "4", "4", "6", "7", "9"\], 0, 16)

### md:srl\_length\_(\["9", "3", "4", "8", "0", "2", "2", "0", "0", "5", "4", "4", "6", "7", "9"\], 1, ?X1)

- md:srl\_length\_(\["9", "3", "4", "8", "0", "2", "2", "0", "0", "5", "4", "4", "6", "7", "9"\], 1, 16)

### md:srl\_length\_(\["3", "4", "8", "0", "2", "2", "0", "0", "5", "4", "4", "6", "7", "9"\], 2, ?Y1)

- md:srl\_length\_(\["3", "4", "8", "0", "2", "2", "0", "0", "5", "4", "4", "6", "7", "9"\], 2, 16)

### md:srl\_length\_(\["4", "8", "0", "2", "2", "0", "0", "5", "4", "4", "6", "7", "9"\], 3, ?Z1)

- md:srl\_length\_(\["4", "8", "0", "2", "2", "0", "0", "5", "4", "4", "6", "7", "9"\], 3, 16)

### md:srl\_length\_(\["8", "0", "2", "2", "0", "0", "5", "4", "4", "6", "7", "9"\], 4, ?A2)

- md:srl\_length\_(\["8", "0", "2", "2", "0", "0", "5", "4", "4", "6", "7", "9"\], 4, 16)

### md:srl\_length\_(\["0", "2", "2", "0", "0", "5", "4", "4", "6", "7", "9"\], 5, ?B2)

- md:srl\_length\_(\["0", "2", "2", "0", "0", "5", "4", "4", "6", "7", "9"\], 5, 16)

### md:srl\_length\_(\["2", "2", "0", "0", "5", "4", "4", "6", "7", "9"\], 6, ?C2)

- md:srl\_length\_(\["2", "2", "0", "0", "5", "4", "4", "6", "7", "9"\], 6, 16)

### md:srl\_length\_(\["2", "0", "0", "5", "4", "4", "6", "7", "9"\], 7, ?D2)

- md:srl\_length\_(\["2", "0", "0", "5", "4", "4", "6", "7", "9"\], 7, 16)

### md:srl\_length\_(\["0", "0", "5", "4", "4", "6", "7", "9"\], 8, ?E2)

- md:srl\_length\_(\["0", "0", "5", "4", "4", "6", "7", "9"\], 8, 16)

### md:srl\_length\_(\["0", "5", "4", "4", "6", "7", "9"\], 9, ?F2)

- md:srl\_length\_(\["0", "5", "4", "4", "6", "7", "9"\], 9, 16)

### md:srl\_length\_(\["5", "4", "4", "6", "7", "9"\], 10, ?G2)

- md:srl\_length\_(\["5", "4", "4", "6", "7", "9"\], 10, 16)

### md:srl\_length\_(\["4", "4", "6", "7", "9"\], 11, ?H2)

- md:srl\_length\_(\["4", "4", "6", "7", "9"\], 11, 16)

### md:srl\_length\_(\["4", "6", "7", "9"\], 12, ?I2)

- md:srl\_length\_(\["4", "6", "7", "9"\], 12, 16)

### md:srl\_length\_(\["6", "7", "9"\], 13, ?J2)

- md:srl\_length\_(\["6", "7", "9"\], 13, 16)

### md:srl\_length\_(\["7", "9"\], 14, ?K2)

- md:srl\_length\_(\["7", "9"\], 14, 16)

### md:srl\_length\_(\["9"\], 15, ?L2)

- md:srl\_length\_(\["9"\], 15, 16)

### md:srl\_length\_("\[\]", 16, ?M2)

- md:srl\_length\_("\[\]", 16, 16)

### md:srl\_decimal\_round(10132118364233777779682336640106953, 4661506584946913, 4934802200544679, ?N2)

- md:srl\_decimal\_round(10132118364233777779682336640106953, 4661506584946913, 4934802200544679, 10132118364233777779682336640106954)

### md:srl\_decimal\_round\_(4388210969349147, 10132118364233777779682336640106953, ?O2)

- md:srl\_decimal\_round\_(4388210969349147, 10132118364233777779682336640106953, 10132118364233777779682336640106954)

### md:srl\_decimal\_quotient\_sign(1000000000000000, 9869604401089358, 10132118364233777779682336640106954, ?P2)

- md:srl\_decimal\_quotient\_sign(1000000000000000, 9869604401089358, 10132118364233777779682336640106954, 10132118364233777779682336640106954)

### md:srl\_float\_operand(`decimal(1, 0)`)

No.

### md:shortest(10132118364233777779682336640106954, 35, ?Q2)

- md:shortest(10132118364233777779682336640106954, 35, 0.10132118364233777779682336640106954)

### md:apply(sqrt, \[0.10132118364233777779682336640106954\], ?R2)

- md:apply(sqrt, \[0.10132118364233777779682336640106954\], 0.3183098861837907e0)

### md:floats(\[0.10132118364233777779682336640106954\], \[?S2\])

- md:floats(\[0.10132118364233777779682336640106954\], \[0.10132118364233778e0\])

### md:float(0.10132118364233777779682336640106954, ?T2)

- md:float(0.10132118364233777779682336640106954, 0.10132118364233778e0)

### md:srl\_float\_value(0.10132118364233777779682336640106954, ?U2)

- md:srl\_float\_value(0.10132118364233777779682336640106954, 0.10132118364233778e0)

### md:srl\_float\_operand(0.10132118364233777779682336640106954)

No.

### md:srl\_decimal\_lexical(0.10132118364233777779682336640106954, ?V2)

- md:srl\_decimal\_lexical(0.10132118364233777779682336640106954, "0.10132118364233777779682336640106954")

### md:srl\_decimal\_normal(0.10132118364233777779682336640106954, `decimal(W2, X2)`)

- md:srl\_decimal\_normal(0.10132118364233777779682336640106954, 0.10132118364233777779682336640106954)

### md:srl\_decimal\_normal\_(10132118364233777779682336640106954, 35, ?Y2, ?Z2)

- md:srl\_decimal\_normal\_(10132118364233777779682336640106954, 35, 10132118364233777779682336640106954, 35)

### md:srl\_point("10132118364233777779682336640106954", 35, 0, ?A3)

- md:srl\_point("10132118364233777779682336640106954", 35, 0, "0.10132118364233777779682336640106954")

### md:srl\_zeros(0, ?B3)

- md:srl\_zeros(0, "")

### md:srl\_decimal\_prefix(10132118364233777779682336640106954, ?C3)

- md:srl\_decimal\_prefix(10132118364233777779682336640106954, "")

### md:floats("\[\]", "\[\]")

Yes.

### md:apply(mul, \[6.283185307179586e0, 0.3183098861837907e0\], ?D3)

- md:apply(mul, \[6.283185307179586e0, 0.3183098861837907e0\], 2.0e0)

### md:floats(\[6.283185307179586e0, 0.3183098861837907e0\], \[?E3, ?F3\])

- md:floats(\[6.283185307179586e0, 0.3183098861837907e0\], \[6.283185307179586e0, 0.3183098861837907e0\])

### md:floats(\[0.3183098861837907e0\], \[?G3\])

- md:floats(\[0.3183098861837907e0\], \[0.3183098861837907e0\])

### md:apply(mul, \[2.0e0, 1000000\], ?H3)

- md:apply(mul, \[2.0e0, 1000000\], 2000000.0e0)

### md:floats(\[2.0e0, 1000000\], \[?I3, ?J3\])

- md:floats(\[2.0e0, 1000000\], \[2.0e0, 1000000.0e0\])

### md:floats(\[1000000\], \[?K3\])

- md:floats(\[1000000\], \[1000000.0e0\])

### md:float(1000000, ?L3)

- md:float(1000000, 1000000.0e0)

### md:apply(round, \[2000000.0e0\], ?M3)

- md:apply(round, \[2000000.0e0\], 2000000)

### md:apply(div, \[2000000, 1000000\], ?N3)

- md:apply(div, \[2000000, 1000000\], 2)

### md:calculate(div, \[2000000, 1000000\], ?O3)

- md:calculate(div, \[2000000, 1000000\], 2)

### md:srl\_calculate(div, `decimal(2000000, 0)`, `decimal(1000000, 0)`, `decimal(P3, Q3)`)

- md:srl\_calculate(div, `decimal(2000000, 0)`, `decimal(1000000, 0)`, `decimal(2, 0)`)

### md:srl\_decimal\_places(1, 2, ?R3)

- md:srl\_decimal\_places(1, 2, 0)

### md:srl\_decimal\_factors(1, 2, 0, ?S3, ?T3)

- md:srl\_decimal\_factors(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 2, 0, ?U3, ?V3)

- md:srl\_decimal\_factors\_(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors(1, 5, 0, ?W3, ?X3)

- md:srl\_decimal\_factors(1, 5, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 5, 0, ?Y3, ?Z3)

- md:srl\_decimal\_factors\_(1, 5, 0, 1, 0)

### md:srl\_decimal\_precision(1, 2, 1, 0, 0, ?A4)

- md:srl\_decimal\_precision(1, 2, 1, 0, 0, 0)

### md:srl\_decimal\_round(2, 0, 1, ?B4)

- md:srl\_decimal\_round(2, 0, 1, 2)

### md:srl\_decimal\_round\_(-1, 2, ?C4)

- md:srl\_decimal\_round\_(-1, 2, 2)

### md:srl\_decimal\_quotient\_sign(2000000, 1000000, 2, ?D4)

- md:srl\_decimal\_quotient\_sign(2000000, 1000000, 2, 2)

### md:srl\_float\_operand(`decimal(2000000, 0)`)

No.

### md:shortest(2, 0, ?E4)

- md:shortest(2, 0, 2)

### question 2(?F4)

- question 2(0)

### error(?G4)

- error(0)

### md:number(2)

Yes.

### md:is(?H4, md:native(`abs(sub(2, 2))`, \[2, 2\]))

- md:is(0, md:native(`abs(sub(2, 2))`, \[2, 2\]))

### md:eval(md:native(`abs(sub(2, 2))`, \[2, 2\]), ?I4)

- md:eval(md:native(`abs(sub(2, 2))`, \[2, 2\]), 0)

### md:all\_native(\[2, 2\])

Yes.

### question 3(?J4)

- question 3(yes)

### accurate(?K4)

- accurate(yes)

### md:ordered(0)

Yes.

### md:number(0)

Yes.

### md:ordered(0.01)

Yes.

### md:number(0.01)

Yes.

### md:compare(lt, 0, 0.01)

Yes.

### md:order(0, 0.01, ?L4)

- md:order(0, 0.01, "\<")

### md:srl\_compare(0, 1, ?M4)

- md:srl\_compare(0, 1, "\<")

### check 1 holds(?N4)

- check 1 holds(2)

### md:compare(lt, `abs(sub(div(struct('md:native', mul(decimal(9869604401089358, 15), pow(2, 2)), [decimal(9869604401089358, 15), 2]), struct('md:native', mul(4, pow('pi', 2)), [])), 1))`, 0.00001)

Yes.

### md:eval(`abs(sub(div(struct('md:native', mul(decimal(9869604401089358, 15), pow(2, 2)), [decimal(9869604401089358, 15), 2]), struct('md:native', mul(4, pow('pi', 2)), [])), 1))`, ?O4)

- md:eval(`abs(sub(div(struct('md:native', mul(decimal(9869604401089358, 15), pow(2, 2)), [decimal(9869604401089358, 15), 2]), struct('md:native', mul(4, pow('pi', 2)), [])), 1))`, 0.0e0)

### md:eval\_args(\[`sub(div(struct('md:native', mul(decimal(9869604401089358, 15), pow(2, 2)), [decimal(9869604401089358, 15), 2]), struct('md:native', mul(4, pow('pi', 2)), [])), 1)`\], ?P4)

- md:eval\_args(\[`sub(div(struct('md:native', mul(decimal(9869604401089358, 15), pow(2, 2)), [decimal(9869604401089358, 15), 2]), struct('md:native', mul(4, pow('pi', 2)), [])), 1)`\], \[0.0e0\])

### md:eval(`sub(div(struct('md:native', mul(decimal(9869604401089358, 15), pow(2, 2)), [decimal(9869604401089358, 15), 2]), struct('md:native', mul(4, pow('pi', 2)), [])), 1)`, ?Q4)

- md:eval(`sub(div(struct('md:native', mul(decimal(9869604401089358, 15), pow(2, 2)), [decimal(9869604401089358, 15), 2]), struct('md:native', mul(4, pow('pi', 2)), [])), 1)`, 0.0e0)

### md:eval\_args(\[`div(struct('md:native', mul(decimal(9869604401089358, 15), pow(2, 2)), [decimal(9869604401089358, 15), 2]), struct('md:native', mul(4, pow('pi', 2)), []))`, 1\], ?R4)

- md:eval\_args(\[`div(struct('md:native', mul(decimal(9869604401089358, 15), pow(2, 2)), [decimal(9869604401089358, 15), 2]), struct('md:native', mul(4, pow('pi', 2)), []))`, 1\], \[1.0e0, 1\])

### md:eval(`div(struct('md:native', mul(decimal(9869604401089358, 15), pow(2, 2)), [decimal(9869604401089358, 15), 2]), struct('md:native', mul(4, pow('pi', 2)), []))`, ?S4)

- md:eval(`div(struct('md:native', mul(decimal(9869604401089358, 15), pow(2, 2)), [decimal(9869604401089358, 15), 2]), struct('md:native', mul(4, pow('pi', 2)), []))`, 1.0e0)

### md:eval\_args(\[md:native(`mul(decimal(9869604401089358, 15), pow(2, 2))`, \[9.869604401089358, 2\]), md:native(`mul(4, pow('pi', 2))`, "\[\]")\], ?T4)

- md:eval\_args(\[md:native(`mul(decimal(9869604401089358, 15), pow(2, 2))`, \[9.869604401089358, 2\]), md:native(`mul(4, pow('pi', 2))`, "\[\]")\], \[39.478417604357432, 39.47841760435743e0\])

### md:eval(md:native(`mul(decimal(9869604401089358, 15), pow(2, 2))`, \[9.869604401089358, 2\]), ?U4)

- md:eval(md:native(`mul(decimal(9869604401089358, 15), pow(2, 2))`, \[9.869604401089358, 2\]), 39.478417604357432)

### md:all\_native(\[9.869604401089358, 2\])

No.

### md:eval(`mul(decimal(9869604401089358, 15), pow(2, 2))`, ?V4)

- md:eval(`mul(decimal(9869604401089358, 15), pow(2, 2))`, 39.478417604357432)

### md:eval\_args(\[9.869604401089358, `pow(2, 2)`\], ?W4)

- md:eval\_args(\[9.869604401089358, `pow(2, 2)`\], \[9.869604401089358, 4\])

### md:eval(`pow(2, 2)`, ?X4)

- md:eval(`pow(2, 2)`, 4)

### md:eval\_args(\[2, 2\], ?Y4)

- md:eval\_args(\[2, 2\], \[2, 2\])

### md:apply(pow, \[2, 2\], ?Z4)

- md:apply(pow, \[2, 2\], 4)

### md:calculate(pow, \[2, 2\], ?A5)

- md:calculate(pow, \[2, 2\], 4)

### md:shortest(4, 0, ?B5)

- md:shortest(4, 0, 4)

### md:apply(mul, \[9.869604401089358, 4\], ?C5)

- md:apply(mul, \[9.869604401089358, 4\], 39.478417604357432)

### md:calculate(mul, \[9.869604401089358, 4\], ?D5)

- md:calculate(mul, \[9.869604401089358, 4\], 39.478417604357432)

### md:shortest(39478417604357432, 15, ?E5)

- md:shortest(39478417604357432, 15, 39.478417604357432)

### md:eval(md:native(`mul(4, pow('pi', 2))`, "\[\]"), ?F5)

- md:eval(md:native(`mul(4, pow('pi', 2))`, "\[\]"), 39.47841760435743e0)

### md:apply(div, \[39.478417604357432, 39.47841760435743e0\], ?G5)

- md:apply(div, \[39.478417604357432, 39.47841760435743e0\], 1.0e0)

### md:floats(\[39.478417604357432, 39.47841760435743e0\], \[?H5, ?I5\])

- md:floats(\[39.478417604357432, 39.47841760435743e0\], \[39.47841760435743e0, 39.47841760435743e0\])

### md:float(39.478417604357432, ?J5)

- md:float(39.478417604357432, 39.47841760435743e0)

### md:srl\_float\_value(39.478417604357432, ?K5)

- md:srl\_float\_value(39.478417604357432, 39.47841760435743e0)

### md:srl\_float\_operand(39.478417604357432)

No.

### md:srl\_decimal\_lexical(39.478417604357432, ?L5)

- md:srl\_decimal\_lexical(39.478417604357432, "39.478417604357432")

### md:srl\_decimal\_normal(39.478417604357432, `decimal(M5, N5)`)

- md:srl\_decimal\_normal(39.478417604357432, 39.478417604357432)

### md:srl\_decimal\_normal\_(39478417604357432, 15, ?O5, ?P5)

- md:srl\_decimal\_normal\_(39478417604357432, 15, 39478417604357432, 15)

### md:srl\_point("39478417604357432", 17, 2, ?Q5)

- md:srl\_point("39478417604357432", 17, 2, "39.478417604357432")

### md:srl\_decimal\_prefix(39478417604357432, ?R5)

- md:srl\_decimal\_prefix(39478417604357432, "")

### md:floats(\[39.47841760435743e0\], \[?S5\])

- md:floats(\[39.47841760435743e0\], \[39.47841760435743e0\])

### md:apply(sub, \[1.0e0, 1\], ?T5)

- md:apply(sub, \[1.0e0, 1\], 0.0e0)

### md:floats(\[1.0e0, 1\], \[?U5, ?V5\])

- md:floats(\[1.0e0, 1\], \[1.0e0, 1.0e0\])

### md:floats(\[1\], \[?W5\])

- md:floats(\[1\], \[1.0e0\])

### md:float(1, ?X5)

- md:float(1, 1.0e0)

### md:apply(abs, \[0.0e0\], ?Y5)

- md:apply(abs, \[0.0e0\], 0.0e0)

### md:order(0.0e0, 0.00001, ?Z5)

- md:order(0.0e0, 0.00001, "\<")

### md:floats(\[0.0e0, 0.00001\], \[?A6, ?B6\])

- md:floats(\[0.0e0, 0.00001\], \[0.0e0, 1e-05\])

### md:floats(\[0.00001\], \[?C6\])

- md:floats(\[0.00001\], \[1e-05\])

### md:float(0.00001, ?D6)

- md:float(0.00001, 1e-05)

### md:srl\_float\_value(0.00001, ?E6)

- md:srl\_float\_value(0.00001, 1e-05)

### md:srl\_float\_operand(0.00001)

No.

### md:srl\_decimal\_lexical(0.00001, ?F6)

- md:srl\_decimal\_lexical(0.00001, "0.00001")

### md:srl\_decimal\_normal(0.00001, `decimal(G6, H6)`)

- md:srl\_decimal\_normal(0.00001, 0.00001)

### md:srl\_decimal\_normal\_(1, 5, ?I6, ?J6)

- md:srl\_decimal\_normal\_(1, 5, 1, 5)

### md:srl\_point("1", 1, -4, ?K6)

- md:srl\_point("1", 1, -4, "0.00001")

### md:srl\_zeros(4, ?L6)

- md:srl\_zeros(4, "0000")

### md:srl\_zeros(3, ?M6)

- md:srl\_zeros(3, "000")

### md:srl\_zeros(2, ?N6)

- md:srl\_zeros(2, "00")

### md:srl\_zeros(1, ?O6)

- md:srl\_zeros(1, "0")

### md:srl\_decimal\_prefix(1, ?P6)

- md:srl\_decimal\_prefix(1, "")

### md:srl\_compare(0.0e0, 1e-05, ?Q6)

- md:srl\_compare(0.0e0, 1e-05, "\<")

### check 1 fails(?R6)

No answers.

### check 1 holds(2)

Yes.

### check 2 holds(?S6)

- check 2 holds(yes)

### md:ordered(2)

Yes.

### md:compare(gt, 2, 1.99)

Yes.

### md:order(2, 1.99, ?T6)

- md:order(2, 1.99, "\>")

### md:srl\_compare(200, 199, ?U6)

- md:srl\_compare(200, 199, "\>")

### md:compare(lt, 2, 2.01)

Yes.

### md:order(2, 2.01, ?V6)

- md:order(2, 2.01, "\<")

### md:srl\_compare(200, 201, ?W6)

- md:srl\_compare(200, 201, "\<")

### check 2 fails(?X6)

No answers.

### check 2 holds(yes)

Yes.

### period(2)

Yes.

### error(0)

Yes.

### accurate(yes)

Yes.
