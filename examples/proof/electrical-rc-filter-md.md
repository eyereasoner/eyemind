# Proof in Logic Markdown

## Answers

### time(?filter, ?seconds)

- time(filter1, 0.01)

### border(?filter, ?hertz)

- border(filter1, 15.91549431)

## Check results

### border(?filter, ?hertz)

- [x] border(filter1, 15.91549431)

## Steps

### question 1(filter1, 0.01)

Clause 5, line 30:

?filter = filter1, ?seconds = 0.01

- time(filter1, 0.01)

### time(filter1, 0.01)

Clause 3, line 17:

?filter = filter1, ?ohms = 10000, ?farads = 0.000001, ?seconds = 0.01

- resistor(filter1, 10000)
- capacitor(filter1, 0.000001)
- ?ohms must be a number
- ?farads must be a number
- 0.01 = 10000 \* 0.000001

### question 2(filter1, 15.91549431)

Clause 7, line 31:

?filter = filter1, ?hertz = 15.91549431

- border(filter1, 15.91549431)

### border(filter1, 15.91549431)

Clause 4, line 23:

?filter = filter1, ?seconds = 0.01, ?hertz = 15.91549431

- time(filter1, 0.01)
- ?seconds must be a number
- 15.91549431 = round(100000000 / (2 \* pi \* 0.01)) / 100000000

### check 1 holds(filter1, 15.91549431)

Clause 9, line 37:

?filter = filter1, ?hertz = 15.91549431, ?ohms = 10000, ?farads = 0.000001

- border(filter1, 15.91549431)
- resistor(filter1, 10000)
- capacitor(filter1, 0.000001)
- ?hertz must be a number
- ?farads must be a number
- ?ohms must be a number
- abs(1 / (2 \* pi \* 15.91549431 \* 0.000001) - 10000) \< 0.001

## Derived facts

### question 1(?A, ?B)

- question 1(filter1, 0.01)

### time(?A, ?B)

- time(filter1, 0.01)

### question 2(?A, ?B)

- question 2(filter1, 15.91549431)

### border(?A, ?B)

- border(filter1, 15.91549431)

### check 1 holds(?A, ?B)

- check 1 holds(filter1, 15.91549431)

### check 1 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(filter1, 0.01)

### time(?C, ?D)

- time(filter1, 0.01)

### md:number(10000)

Yes.

### md:number(0.000001)

Yes.

### md:is(?E, md:native(`mul(10000, decimal(1, 6))`, \[10000, 0.000001\]))

- md:is(0.01, md:native(`mul(10000, decimal(1, 6))`, \[10000, 0.000001\]))

### md:eval(md:native(`mul(10000, decimal(1, 6))`, \[10000, 0.000001\]), ?F)

- md:eval(md:native(`mul(10000, decimal(1, 6))`, \[10000, 0.000001\]), 0.01)

### md:all\_native(\[10000, 0.000001\])

No.

### md:eval(`mul(10000, decimal(1, 6))`, ?G)

- md:eval(`mul(10000, decimal(1, 6))`, 0.01)

### md:eval\_args(\[10000, 0.000001\], ?H)

- md:eval\_args(\[10000, 0.000001\], \[10000, 0.000001\])

### md:apply(mul, \[10000, 0.000001\], ?I)

- md:apply(mul, \[10000, 0.000001\], 0.01)

### md:calculate(mul, \[10000, 0.000001\], ?J)

- md:calculate(mul, \[10000, 0.000001\], 0.01)

### md:shortest(10000, 6, ?K)

- md:shortest(10000, 6, 0.01)

### md:shortest(1000, 5, ?L)

- md:shortest(1000, 5, 0.01)

### md:shortest(100, 4, ?M)

- md:shortest(100, 4, 0.01)

### md:shortest(10, 3, ?N)

- md:shortest(10, 3, 0.01)

### md:shortest(1, 2, ?O)

- md:shortest(1, 2, 0.01)

### question 2(?P, ?Q)

- question 2(filter1, 15.91549431)

### border(?R, ?S)

- border(filter1, 15.91549431)

### md:number(0.01)

Yes.

### md:is(?T, `div(round(div(100000000, struct('md:native', mul(mul(2, 'pi'), decimal(1, 2)), [decimal(1, 2)]))), 100000000)`)

- md:is(15.91549431, `div(round(div(100000000, struct('md:native', mul(mul(2, 'pi'), decimal(1, 2)), [decimal(1, 2)]))), 100000000)`)

### md:eval(`div(round(div(100000000, struct('md:native', mul(mul(2, 'pi'), decimal(1, 2)), [decimal(1, 2)]))), 100000000)`, ?U)

- md:eval(`div(round(div(100000000, struct('md:native', mul(mul(2, 'pi'), decimal(1, 2)), [decimal(1, 2)]))), 100000000)`, 15.91549431)

### md:eval\_args(\[`round(div(100000000, struct('md:native', mul(mul(2, 'pi'), decimal(1, 2)), [decimal(1, 2)])))`, 100000000\], ?V)

- md:eval\_args(\[`round(div(100000000, struct('md:native', mul(mul(2, 'pi'), decimal(1, 2)), [decimal(1, 2)])))`, 100000000\], \[1591549431, 100000000\])

### md:eval(`round(div(100000000, struct('md:native', mul(mul(2, 'pi'), decimal(1, 2)), [decimal(1, 2)])))`, ?W)

- md:eval(`round(div(100000000, struct('md:native', mul(mul(2, 'pi'), decimal(1, 2)), [decimal(1, 2)])))`, 1591549431)

### md:eval\_args(\[`div(100000000, struct('md:native', mul(mul(2, 'pi'), decimal(1, 2)), [decimal(1, 2)]))`\], ?X)

- md:eval\_args(\[`div(100000000, struct('md:native', mul(mul(2, 'pi'), decimal(1, 2)), [decimal(1, 2)]))`\], \[1591549430.9189532e0\])

### md:eval(`div(100000000, struct('md:native', mul(mul(2, 'pi'), decimal(1, 2)), [decimal(1, 2)]))`, ?Y)

- md:eval(`div(100000000, struct('md:native', mul(mul(2, 'pi'), decimal(1, 2)), [decimal(1, 2)]))`, 1591549430.9189532e0)

### md:eval\_args(\[100000000, md:native(`mul(mul(2, 'pi'), decimal(1, 2))`, \[0.01\])\], ?Z)

- md:eval\_args(\[100000000, md:native(`mul(mul(2, 'pi'), decimal(1, 2))`, \[0.01\])\], \[100000000, 0.06283185307179587e0\])

### md:eval(md:native(`mul(mul(2, 'pi'), decimal(1, 2))`, \[0.01\]), ?A1)

- md:eval(md:native(`mul(mul(2, 'pi'), decimal(1, 2))`, \[0.01\]), 0.06283185307179587e0)

### md:all\_native(\[0.01\])

No.

### md:eval(`mul(mul(2, 'pi'), decimal(1, 2))`, ?B1)

- md:eval(`mul(mul(2, 'pi'), decimal(1, 2))`, 0.06283185307179587e0)

### md:eval\_args(\[`mul(2, 'pi')`, 0.01\], ?C1)

- md:eval\_args(\[`mul(2, 'pi')`, 0.01\], \[6.283185307179586e0, 0.01\])

### md:eval(`mul(2, 'pi')`, ?D1)

- md:eval(`mul(2, 'pi')`, 6.283185307179586e0)

### md:eval\_args(\[2, pi\], ?E1)

- md:eval\_args(\[2, pi\], \[2, 3.141592653589793e0\])

### md:eval(pi, ?F1)

- md:eval(pi, 3.141592653589793e0)

### md:apply(mul, \[2, 3.141592653589793e0\], ?G1)

- md:apply(mul, \[2, 3.141592653589793e0\], 6.283185307179586e0)

### md:floats(\[2, 3.141592653589793e0\], \[?H1, ?I1\])

- md:floats(\[2, 3.141592653589793e0\], \[2.0e0, 3.141592653589793e0\])

### md:float(2, ?J1)

- md:float(2, 2.0e0)

### md:floats(\[3.141592653589793e0\], \[?K1\])

- md:floats(\[3.141592653589793e0\], \[3.141592653589793e0\])

### md:floats("\[\]", "\[\]")

Yes.

### md:apply(mul, \[6.283185307179586e0, 0.01\], ?L1)

- md:apply(mul, \[6.283185307179586e0, 0.01\], 0.06283185307179587e0)

### md:floats(\[6.283185307179586e0, 0.01\], \[?M1, ?N1\])

- md:floats(\[6.283185307179586e0, 0.01\], \[6.283185307179586e0, 0.01e0\])

### md:floats(\[0.01\], \[?O1\])

- md:floats(\[0.01\], \[0.01e0\])

### md:float(0.01, ?P1)

- md:float(0.01, 0.01e0)

### md:srl\_float\_value(0.01, ?Q1)

- md:srl\_float\_value(0.01, 0.01e0)

### md:srl\_float\_operand(0.01)

No.

### md:srl\_decimal\_lexical(0.01, ?R1)

- md:srl\_decimal\_lexical(0.01, "0.01")

### md:srl\_decimal\_normal(0.01, `decimal(S1, T1)`)

- md:srl\_decimal\_normal(0.01, 0.01)

### md:srl\_decimal\_normal\_(1, 2, ?U1, ?V1)

- md:srl\_decimal\_normal\_(1, 2, 1, 2)

### md:srl\_point("1", 1, -1, ?W1)

- md:srl\_point("1", 1, -1, "0.01")

### md:srl\_zeros(1, ?X1)

- md:srl\_zeros(1, "0")

### md:srl\_zeros(0, ?Y1)

- md:srl\_zeros(0, "")

### md:srl\_decimal\_prefix(1, ?Z1)

- md:srl\_decimal\_prefix(1, "")

### md:apply(div, \[100000000, 0.06283185307179587e0\], ?A2)

- md:apply(div, \[100000000, 0.06283185307179587e0\], 1591549430.9189532e0)

### md:floats(\[100000000, 0.06283185307179587e0\], \[?B2, ?C2\])

- md:floats(\[100000000, 0.06283185307179587e0\], \[100000000.0e0, 0.06283185307179587e0\])

### md:float(100000000, ?D2)

- md:float(100000000, 100000000.0e0)

### md:floats(\[0.06283185307179587e0\], \[?E2\])

- md:floats(\[0.06283185307179587e0\], \[0.06283185307179587e0\])

### md:apply(round, \[1591549430.9189532e0\], ?F2)

- md:apply(round, \[1591549430.9189532e0\], 1591549431)

### md:apply(div, \[1591549431, 100000000\], ?G2)

- md:apply(div, \[1591549431, 100000000\], 15.91549431)

### md:calculate(div, \[1591549431, 100000000\], ?H2)

- md:calculate(div, \[1591549431, 100000000\], 15.91549431)

### md:srl\_calculate(div, `decimal(1591549431, 0)`, `decimal(100000000, 0)`, `decimal(I2, J2)`)

- md:srl\_calculate(div, `decimal(1591549431, 0)`, `decimal(100000000, 0)`, 15.91549431)

### md:srl\_decimal\_places(100000000, 1591549431, ?K2)

- md:srl\_decimal\_places(100000000, 1591549431, 8)

### md:srl\_decimal\_factors(100000000, 2, 0, ?L2, ?M2)

- md:srl\_decimal\_factors(100000000, 2, 0, 390625, 8)

### md:srl\_decimal\_factors\_(100000000, 2, 0, ?N2, ?O2)

- md:srl\_decimal\_factors\_(100000000, 2, 0, 390625, 8)

### md:srl\_decimal\_factors\_(50000000, 2, 1, ?P2, ?Q2)

- md:srl\_decimal\_factors\_(50000000, 2, 1, 390625, 8)

### md:srl\_decimal\_factors\_(25000000, 2, 2, ?R2, ?S2)

- md:srl\_decimal\_factors\_(25000000, 2, 2, 390625, 8)

### md:srl\_decimal\_factors\_(12500000, 2, 3, ?T2, ?U2)

- md:srl\_decimal\_factors\_(12500000, 2, 3, 390625, 8)

### md:srl\_decimal\_factors\_(6250000, 2, 4, ?V2, ?W2)

- md:srl\_decimal\_factors\_(6250000, 2, 4, 390625, 8)

### md:srl\_decimal\_factors\_(3125000, 2, 5, ?X2, ?Y2)

- md:srl\_decimal\_factors\_(3125000, 2, 5, 390625, 8)

### md:srl\_decimal\_factors\_(1562500, 2, 6, ?Z2, ?A3)

- md:srl\_decimal\_factors\_(1562500, 2, 6, 390625, 8)

### md:srl\_decimal\_factors\_(781250, 2, 7, ?B3, ?C3)

- md:srl\_decimal\_factors\_(781250, 2, 7, 390625, 8)

### md:srl\_decimal\_factors\_(390625, 2, 8, ?D3, ?E3)

- md:srl\_decimal\_factors\_(390625, 2, 8, 390625, 8)

### md:srl\_decimal\_factors(390625, 5, 0, ?F3, ?G3)

- md:srl\_decimal\_factors(390625, 5, 0, 1, 8)

### md:srl\_decimal\_factors\_(390625, 5, 0, ?H3, ?I3)

- md:srl\_decimal\_factors\_(390625, 5, 0, 1, 8)

### md:srl\_decimal\_factors\_(78125, 5, 1, ?J3, ?K3)

- md:srl\_decimal\_factors\_(78125, 5, 1, 1, 8)

### md:srl\_decimal\_factors\_(15625, 5, 2, ?L3, ?M3)

- md:srl\_decimal\_factors\_(15625, 5, 2, 1, 8)

### md:srl\_decimal\_factors\_(3125, 5, 3, ?N3, ?O3)

- md:srl\_decimal\_factors\_(3125, 5, 3, 1, 8)

### md:srl\_decimal\_factors\_(625, 5, 4, ?P3, ?Q3)

- md:srl\_decimal\_factors\_(625, 5, 4, 1, 8)

### md:srl\_decimal\_factors\_(125, 5, 5, ?R3, ?S3)

- md:srl\_decimal\_factors\_(125, 5, 5, 1, 8)

### md:srl\_decimal\_factors\_(25, 5, 6, ?T3, ?U3)

- md:srl\_decimal\_factors\_(25, 5, 6, 1, 8)

### md:srl\_decimal\_factors\_(5, 5, 7, ?V3, ?W3)

- md:srl\_decimal\_factors\_(5, 5, 7, 1, 8)

### md:srl\_decimal\_factors\_(1, 5, 8, ?X3, ?Y3)

- md:srl\_decimal\_factors\_(1, 5, 8, 1, 8)

### md:srl\_decimal\_precision(1, 1591549431, 100000000, 8, 8, ?Z3)

- md:srl\_decimal\_precision(1, 1591549431, 100000000, 8, 8, 8)

### md:srl\_decimal\_round(1591549431, 0, 100000000, ?A4)

- md:srl\_decimal\_round(1591549431, 0, 100000000, 1591549431)

### md:srl\_decimal\_round\_(-100000000, 1591549431, ?B4)

- md:srl\_decimal\_round\_(-100000000, 1591549431, 1591549431)

### md:srl\_decimal\_quotient\_sign(1591549431, 100000000, 1591549431, ?C4)

- md:srl\_decimal\_quotient\_sign(1591549431, 100000000, 1591549431, 1591549431)

### md:srl\_float\_operand(`decimal(1591549431, 0)`)

No.

### md:shortest(1591549431, 8, ?D4)

- md:shortest(1591549431, 8, 15.91549431)

### check 1 holds(?E4, ?F4)

- check 1 holds(filter1, 15.91549431)

### md:number(15.91549431)

Yes.

### md:compare(lt, `abs(sub(div(1, struct('md:native', mul(mul(mul(2, 'pi'), decimal(1591549431, 8)), decimal(1, 6)), [decimal(1591549431, 8), decimal(1, 6)])), 10000))`, 0.001)

Yes.

### md:eval(`abs(sub(div(1, struct('md:native', mul(mul(mul(2, 'pi'), decimal(1591549431, 8)), decimal(1, 6)), [decimal(1591549431, 8), decimal(1, 6)])), 10000))`, ?G4)

- md:eval(`abs(sub(div(1, struct('md:native', mul(mul(mul(2, 'pi'), decimal(1591549431, 8)), decimal(1, 6)), [decimal(1591549431, 8), decimal(1, 6)])), 10000))`, 5.092297215014696e-07)

### md:eval\_args(\[`sub(div(1, struct('md:native', mul(mul(mul(2, 'pi'), decimal(1591549431, 8)), decimal(1, 6)), [decimal(1591549431, 8), decimal(1, 6)])), 10000)`\], ?H4)

- md:eval\_args(\[`sub(div(1, struct('md:native', mul(mul(mul(2, 'pi'), decimal(1591549431, 8)), decimal(1, 6)), [decimal(1591549431, 8), decimal(1, 6)])), 10000)`\], \[-5.092297215014696e-07\])

### md:eval(`sub(div(1, struct('md:native', mul(mul(mul(2, 'pi'), decimal(1591549431, 8)), decimal(1, 6)), [decimal(1591549431, 8), decimal(1, 6)])), 10000)`, ?I4)

- md:eval(`sub(div(1, struct('md:native', mul(mul(mul(2, 'pi'), decimal(1591549431, 8)), decimal(1, 6)), [decimal(1591549431, 8), decimal(1, 6)])), 10000)`, -5.092297215014696e-07)

### md:eval\_args(\[`div(1, struct('md:native', mul(mul(mul(2, 'pi'), decimal(1591549431, 8)), decimal(1, 6)), [decimal(1591549431, 8), decimal(1, 6)]))`, 10000\], ?J4)

- md:eval\_args(\[`div(1, struct('md:native', mul(mul(mul(2, 'pi'), decimal(1591549431, 8)), decimal(1, 6)), [decimal(1591549431, 8), decimal(1, 6)]))`, 10000\], \[9999.99999949077e0, 10000\])

### md:eval(`div(1, struct('md:native', mul(mul(mul(2, 'pi'), decimal(1591549431, 8)), decimal(1, 6)), [decimal(1591549431, 8), decimal(1, 6)]))`, ?K4)

- md:eval(`div(1, struct('md:native', mul(mul(mul(2, 'pi'), decimal(1591549431, 8)), decimal(1, 6)), [decimal(1591549431, 8), decimal(1, 6)]))`, 9999.99999949077e0)

### md:eval\_args(\[1, md:native(`mul(mul(mul(2, 'pi'), decimal(1591549431, 8)), decimal(1, 6))`, \[15.91549431, 0.000001\])\], ?L4)

- md:eval\_args(\[1, md:native(`mul(mul(mul(2, 'pi'), decimal(1591549431, 8)), decimal(1, 6))`, \[15.91549431, 0.000001\])\], \[1, 0.0001000000000050923e0\])

### md:eval(md:native(`mul(mul(mul(2, 'pi'), decimal(1591549431, 8)), decimal(1, 6))`, \[15.91549431, 0.000001\]), ?M4)

- md:eval(md:native(`mul(mul(mul(2, 'pi'), decimal(1591549431, 8)), decimal(1, 6))`, \[15.91549431, 0.000001\]), 0.0001000000000050923e0)

### md:all\_native(\[15.91549431, 0.000001\])

No.

### md:eval(`mul(mul(mul(2, 'pi'), decimal(1591549431, 8)), decimal(1, 6))`, ?N4)

- md:eval(`mul(mul(mul(2, 'pi'), decimal(1591549431, 8)), decimal(1, 6))`, 0.0001000000000050923e0)

### md:eval\_args(\[`mul(mul(2, 'pi'), decimal(1591549431, 8))`, 0.000001\], ?O4)

- md:eval\_args(\[`mul(mul(2, 'pi'), decimal(1591549431, 8))`, 0.000001\], \[100.0000000050923e0, 0.000001\])

### md:eval(`mul(mul(2, 'pi'), decimal(1591549431, 8))`, ?P4)

- md:eval(`mul(mul(2, 'pi'), decimal(1591549431, 8))`, 100.0000000050923e0)

### md:eval\_args(\[`mul(2, 'pi')`, 15.91549431\], ?Q4)

- md:eval\_args(\[`mul(2, 'pi')`, 15.91549431\], \[6.283185307179586e0, 15.91549431\])

### md:apply(mul, \[6.283185307179586e0, 15.91549431\], ?R4)

- md:apply(mul, \[6.283185307179586e0, 15.91549431\], 100.0000000050923e0)

### md:floats(\[6.283185307179586e0, 15.91549431\], \[?S4, ?T4\])

- md:floats(\[6.283185307179586e0, 15.91549431\], \[6.283185307179586e0, 15.91549431e0\])

### md:floats(\[15.91549431\], \[?U4\])

- md:floats(\[15.91549431\], \[15.91549431e0\])

### md:float(15.91549431, ?V4)

- md:float(15.91549431, 15.91549431e0)

### md:srl\_float\_value(15.91549431, ?W4)

- md:srl\_float\_value(15.91549431, 15.91549431e0)

### md:srl\_float\_operand(15.91549431)

No.

### md:srl\_decimal\_lexical(15.91549431, ?X4)

- md:srl\_decimal\_lexical(15.91549431, "15.91549431")

### md:srl\_decimal\_normal(15.91549431, `decimal(Y4, Z4)`)

- md:srl\_decimal\_normal(15.91549431, 15.91549431)

### md:srl\_decimal\_normal\_(1591549431, 8, ?A5, ?B5)

- md:srl\_decimal\_normal\_(1591549431, 8, 1591549431, 8)

### md:srl\_point("1591549431", 10, 2, ?C5)

- md:srl\_point("1591549431", 10, 2, "15.91549431")

### md:srl\_decimal\_prefix(1591549431, ?D5)

- md:srl\_decimal\_prefix(1591549431, "")

### md:apply(mul, \[100.0000000050923e0, 0.000001\], ?E5)

- md:apply(mul, \[100.0000000050923e0, 0.000001\], 0.0001000000000050923e0)

### md:floats(\[100.0000000050923e0, 0.000001\], \[?F5, ?G5\])

- md:floats(\[100.0000000050923e0, 0.000001\], \[100.0000000050923e0, 1e-06\])

### md:floats(\[0.000001\], \[?H5\])

- md:floats(\[0.000001\], \[1e-06\])

### md:float(0.000001, ?I5)

- md:float(0.000001, 1e-06)

### md:srl\_float\_value(0.000001, ?J5)

- md:srl\_float\_value(0.000001, 1e-06)

### md:srl\_float\_operand(0.000001)

No.

### md:srl\_decimal\_lexical(0.000001, ?K5)

- md:srl\_decimal\_lexical(0.000001, "0.000001")

### md:srl\_decimal\_normal(0.000001, `decimal(L5, M5)`)

- md:srl\_decimal\_normal(0.000001, 0.000001)

### md:srl\_decimal\_normal\_(1, 6, ?N5, ?O5)

- md:srl\_decimal\_normal\_(1, 6, 1, 6)

### md:srl\_point("1", 1, -5, ?P5)

- md:srl\_point("1", 1, -5, "0.000001")

### md:srl\_zeros(5, ?Q5)

- md:srl\_zeros(5, "00000")

### md:srl\_zeros(4, ?R5)

- md:srl\_zeros(4, "0000")

### md:srl\_zeros(3, ?S5)

- md:srl\_zeros(3, "000")

### md:srl\_zeros(2, ?T5)

- md:srl\_zeros(2, "00")

### md:apply(div, \[1, 0.0001000000000050923e0\], ?U5)

- md:apply(div, \[1, 0.0001000000000050923e0\], 9999.99999949077e0)

### md:floats(\[1, 0.0001000000000050923e0\], \[?V5, ?W5\])

- md:floats(\[1, 0.0001000000000050923e0\], \[1.0e0, 0.0001000000000050923e0\])

### md:float(1, ?X5)

- md:float(1, 1.0e0)

### md:floats(\[0.0001000000000050923e0\], \[?Y5\])

- md:floats(\[0.0001000000000050923e0\], \[0.0001000000000050923e0\])

### md:apply(sub, \[9999.99999949077e0, 10000\], ?Z5)

- md:apply(sub, \[9999.99999949077e0, 10000\], -5.092297215014696e-07)

### md:floats(\[9999.99999949077e0, 10000\], \[?A6, ?B6\])

- md:floats(\[9999.99999949077e0, 10000\], \[9999.99999949077e0, 10000.0e0\])

### md:floats(\[10000\], \[?C6\])

- md:floats(\[10000\], \[10000.0e0\])

### md:float(10000, ?D6)

- md:float(10000, 10000.0e0)

### md:apply(abs, \[-5.092297215014696e-07\], ?E6)

- md:apply(abs, \[-5.092297215014696e-07\], 5.092297215014696e-07)

### md:order(5.092297215014696e-07, 0.001, ?F6)

- md:order(5.092297215014696e-07, 0.001, "\<")

### md:floats(\[5.092297215014696e-07, 0.001\], \[?G6, ?H6\])

- md:floats(\[5.092297215014696e-07, 0.001\], \[5.092297215014696e-07, 0.001e0\])

### md:floats(\[0.001\], \[?I6\])

- md:floats(\[0.001\], \[0.001e0\])

### md:float(0.001, ?J6)

- md:float(0.001, 0.001e0)

### md:srl\_float\_value(0.001, ?K6)

- md:srl\_float\_value(0.001, 0.001e0)

### md:srl\_float\_operand(0.001)

No.

### md:srl\_decimal\_lexical(0.001, ?L6)

- md:srl\_decimal\_lexical(0.001, "0.001")

### md:srl\_decimal\_normal(0.001, `decimal(M6, N6)`)

- md:srl\_decimal\_normal(0.001, 0.001)

### md:srl\_decimal\_normal\_(1, 3, ?O6, ?P6)

- md:srl\_decimal\_normal\_(1, 3, 1, 3)

### md:srl\_point("1", 1, -2, ?Q6)

- md:srl\_point("1", 1, -2, "0.001")

### md:srl\_compare(5.092297215014696e-07, 0.001e0, ?R6)

- md:srl\_compare(5.092297215014696e-07, 0.001e0, "\<")

### check 1 fails(?S6, ?T6)

No answers.

### check 1 holds(filter1, 15.91549431)

Yes.

### time(filter1, 0.01)

Yes.

### border(filter1, 15.91549431)

Yes.
