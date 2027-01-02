# Proof in Logic Markdown

## Answers

### period(?what, ?seconds)

- period(bench, 2.0060666807106475e0)
- period(clock, 1.0030333403553238e0)

### off(?what, ?target, ?error)

- off(bench, 2, 0.006066680710647532e0)

### test(?what, ?target, ?most, ?result)

- test(bench, 2, 0.01, passed)
- test(bench, 2, 0.001, failed)

## Check results

### period(?what, ?seconds)

- [x] period(bench, 2.0060666807106475e0)
- [x] period(clock, 1.0030333403553238e0)

### test(?what, ?target, ?most, ?result)

- [x] test(bench, 2, 0.01, passed)
- [x] test(bench, 2, 0.001, failed)

### off(?what, ?target, ?error)

- [x] off(bench, 2, 0.006066680710647532e0)

## Steps

### question 1(bench, 2.0060666807106475e0)

Clause 13, line 58:

?what = bench, ?seconds = 2.0060666807106475e0

- period(bench, 2.0060666807106475e0)

### period(bench, 2.0060666807106475e0)

Clause 9, line 31:

?what = bench, ?meters = 1, ?g = 9.81, ?seconds = 2.0060666807106475e0

- long(bench, 1)
- gravity(9.81)
- ?meters must be a number or a date
- 1 \> 0
- ?meters must be a number
- ?g must be a number
- 2.0060666807106475e0 = 2 \* pi \* sqrt(1 / 9.81)

### long(bench, 1)

Clause 8, line 25:

?what = bench, ?number = 100, ?unit = cm, ?factor = 0.01, ?meters = 1

- length(bench, 100, cm)
- meters(cm, 0.01)
- ?number must be a number
- ?factor must be a number
- 1 = 100 \* 0.01

### question 1(clock, 1.0030333403553238e0)

Clause 13, line 58:

?what = clock, ?seconds = 1.0030333403553238e0

- period(clock, 1.0030333403553238e0)

### period(clock, 1.0030333403553238e0)

Clause 9, line 31:

?what = clock, ?meters = 0.25, ?g = 9.81, ?seconds = 1.0030333403553238e0

- long(clock, 0.25)
- gravity(9.81)
- ?meters must be a number or a date
- 0.25 \> 0
- ?meters must be a number
- ?g must be a number
- 1.0030333403553238e0 = 2 \* pi \* sqrt(0.25 / 9.81)

### long(clock, 0.25)

Clause 8, line 25:

?what = clock, ?number = 0.25, ?unit = m, ?factor = 1, ?meters = 0.25

- length(clock, 0.25, m)
- meters(m, 1)
- ?number must be a number
- ?factor must be a number
- 0.25 = 0.25 \* 1

### question 2(bench, 2, 0.006066680710647532e0)

Clause 15, line 59:

?what = bench, ?target = 2, ?error = 0.006066680710647532e0

- off(bench, 2, 0.006066680710647532e0)

### off(bench, 2, 0.006066680710647532e0)

Clause 10, line 38:

?what = bench, ?target = 2, ?most = 0.01, ?seconds = 2.0060666807106475e0, ?error = 0.006066680710647532e0

- target(bench, 2, 0.01)
- period(bench, 2.0060666807106475e0)
- ?seconds must be a number
- ?target must be a number
- 0.006066680710647532e0 = abs(2.0060666807106475e0 - 2)

### question 3(bench, 2, 0.01, passed)

Clause 17, line 60:

?what = bench, ?target = 2, ?most = 0.01, ?result = passed

- test(bench, 2, 0.01, passed)

### test(bench, 2, 0.01, passed)

Clause 11, line 44:

?what = bench, ?target = 2, ?most = 0.01, ?error = 0.006066680710647532e0

- target(bench, 2, 0.01)
- off(bench, 2, 0.006066680710647532e0)
- ?error must be a number or a date
- ?most must be a number or a date
- 0.006066680710647532e0 \< 0.01

### question 3(bench, 2, 0.001, failed)

Clause 17, line 60:

?what = bench, ?target = 2, ?most = 0.001, ?result = failed

- test(bench, 2, 0.001, failed)

### test(bench, 2, 0.001, failed)

Clause 12, line 50:

?what = bench, ?target = 2, ?most = 0.001, ?error = 0.006066680710647532e0

- target(bench, 2, 0.001)
- off(bench, 2, 0.006066680710647532e0)
- ?error must be a number or a date
- ?most must be a number or a date
- 0.006066680710647532e0 \>= 0.001

### check 1 holds(bench, 2.0060666807106475e0)

Clause 19, line 66:

?what = bench, ?seconds = 2.0060666807106475e0, ?meters = 1

- period(bench, 2.0060666807106475e0)
- long(bench, 1)
- ?seconds must be a number
- ?meters must be a number
- abs(9.81 \* (2.0060666807106475e0 / (2 \* pi)) ^ 2 - 1) \< 0.000001

### check 1 holds(clock, 1.0030333403553238e0)

Clause 19, line 66:

?what = clock, ?seconds = 1.0030333403553238e0, ?meters = 0.25

- period(clock, 1.0030333403553238e0)
- long(clock, 0.25)
- ?seconds must be a number
- ?meters must be a number
- abs(9.81 \* (1.0030333403553238e0 / (2 \* pi)) ^ 2 - 0.25) \< 0.000001

### check 2 holds(bench, 2, 0.01, passed)

Clause 23, line 71:

?what = bench, ?target = 2, ?most = 0.01, ?result = passed, ?any = ?A, `List0` = \[passed\], `Total0` = 1

- test(bench, 2, 0.01, passed)
- every ?A for test(bench, 2, 0.01, ?A): \[passed\]
- 1 = count(\[passed\])
- 1 = 1

### check 2 holds(bench, 2, 0.001, failed)

Clause 23, line 71:

?what = bench, ?target = 2, ?most = 0.001, ?result = failed, ?any = ?A, `List0` = \[failed\], `Total0` = 1

- test(bench, 2, 0.001, failed)
- every ?A for test(bench, 2, 0.001, ?A): \[failed\]
- 1 = count(\[failed\])
- 1 = 1

### check 3 holds(bench, 2, 0.006066680710647532e0)

Clause 27, line 75:

?what = bench, ?target = 2, ?error = 0.006066680710647532e0

- off(bench, 2, 0.006066680710647532e0)
- ?error must be a number or a date
- 0.006066680710647532e0 \> 0

## Derived facts

### question 1(?B, ?C)

- question 1(bench, 2.0060666807106475e0)
- question 1(clock, 1.0030333403553238e0)

### period(?B, ?C)

- period(bench, 2.0060666807106475e0)
- period(clock, 1.0030333403553238e0)

### long(?B, ?C)

- long(bench, 1)
- long(clock, 0.25)

### question 2(?B, ?C, ?D)

- question 2(bench, 2, 0.006066680710647532e0)

### off(?B, ?C, ?D)

- off(bench, 2, 0.006066680710647532e0)

### question 3(?B, ?C, ?D, ?E)

- question 3(bench, 2, 0.01, passed)
- question 3(bench, 2, 0.001, failed)

### test(?B, ?C, ?D, ?E)

- test(bench, 2, 0.01, passed)
- test(bench, 2, 0.001, failed)

### check 1 holds(?B, ?C)

- check 1 holds(bench, 2.0060666807106475e0)
- check 1 holds(clock, 1.0030333403553238e0)

### check 1 fails(?B, ?C)

No answers.

### check 2 holds(?B, ?C, ?D, ?E)

- check 2 holds(bench, 2, 0.01, passed)
- check 2 holds(bench, 2, 0.001, failed)

### check 2 fails(?B, ?C, ?D, ?E)

No answers.

### check 3 holds(?B, ?C, ?D)

- check 3 holds(bench, 2, 0.006066680710647532e0)

### check 3 fails(?B, ?C, ?D)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(bench, 2.0060666807106475e0)
- question 1(clock, 1.0030333403553238e0)

### period(?C, ?D)

- period(bench, 2.0060666807106475e0)
- period(clock, 1.0030333403553238e0)

### long(?E, ?F)

- long(bench, 1)
- long(clock, 0.25)

### md:ordered(1)

Yes.

### md:number(1)

Yes.

### md:compare(gt, 1, 0)

Yes.

### md:order(1, 0, ?G)

- md:order(1, 0, "\>")

### md:srl\_compare(1, 0, ?H)

- md:srl\_compare(1, 0, "\>")

### md:number(9.81)

Yes.

### md:is(?I, `mul(struct('md:native', mul(2, 'pi'), []), sqrt(div(1, decimal(981, 2))))`)

- md:is(2.0060666807106475e0, `mul(struct('md:native', mul(2, 'pi'), []), sqrt(div(1, decimal(981, 2))))`)

### md:eval(`mul(struct('md:native', mul(2, 'pi'), []), sqrt(div(1, decimal(981, 2))))`, ?J)

- md:eval(`mul(struct('md:native', mul(2, 'pi'), []), sqrt(div(1, decimal(981, 2))))`, 2.0060666807106475e0)

### md:eval\_args(\[md:native(`mul(2, 'pi')`, "\[\]"), `sqrt(div(1, decimal(981, 2)))`\], ?K)

- md:eval\_args(\[md:native(`mul(2, 'pi')`, "\[\]"), `sqrt(div(1, decimal(981, 2)))`\], \[6.283185307179586e0, 0.3192754284070505e0\])

### md:eval(md:native(`mul(2, 'pi')`, "\[\]"), ?L)

- md:eval(md:native(`mul(2, 'pi')`, "\[\]"), 6.283185307179586e0)

### md:all\_native("\[\]")

Yes.

### md:eval(`sqrt(div(1, decimal(981, 2)))`, ?M)

- md:eval(`sqrt(div(1, decimal(981, 2)))`, 0.3192754284070505e0)

### md:eval\_args(\[`div(1, decimal(981, 2))`\], ?N)

- md:eval\_args(\[`div(1, decimal(981, 2))`\], \[0.1019367991845056065239551478083588\])

### md:eval(`div(1, decimal(981, 2))`, ?O)

- md:eval(`div(1, decimal(981, 2))`, 0.1019367991845056065239551478083588)

### md:eval\_args(\[1, 9.81\], ?P)

- md:eval\_args(\[1, 9.81\], \[1, 9.81\])

### md:apply(div, \[1, 9.81\], ?Q)

- md:apply(div, \[1, 9.81\], 0.1019367991845056065239551478083588)

### md:calculate(div, \[1, 9.81\], ?R)

- md:calculate(div, \[1, 9.81\], 0.1019367991845056065239551478083588)

### md:srl\_calculate(div, `decimal(1, 0)`, 9.81, `decimal(S, T)`)

- md:srl\_calculate(div, `decimal(1, 0)`, 9.81, 0.1019367991845056065239551478083588)

### md:srl\_decimal\_places(981, 100, ?U)

- md:srl\_decimal\_places(981, 100, 34)

### md:srl\_decimal\_factors(981, 2, 0, ?V, ?W)

- md:srl\_decimal\_factors(981, 2, 0, 981, 0)

### md:srl\_decimal\_factors\_(981, 2, 0, ?X, ?Y)

- md:srl\_decimal\_factors\_(981, 2, 0, 981, 0)

### md:srl\_decimal\_factors(981, 5, 0, ?Z, ?A1)

- md:srl\_decimal\_factors(981, 5, 0, 981, 0)

### md:srl\_decimal\_factors\_(981, 5, 0, ?B1, ?C1)

- md:srl\_decimal\_factors\_(981, 5, 0, 981, 0)

### md:srl\_decimal\_precision(981, 100, 981, 0, 0, ?D1)

- md:srl\_decimal\_precision(981, 100, 981, 0, 0, 34)

### md:srl\_length(\["1", "0", "0"\], ?E1)

- md:srl\_length(\["1", "0", "0"\], 3)

### md:srl\_length\_(\["1", "0", "0"\], 0, ?F1)

- md:srl\_length\_(\["1", "0", "0"\], 0, 3)

### md:srl\_length\_(\["0", "0"\], 1, ?G1)

- md:srl\_length\_(\["0", "0"\], 1, 3)

### md:srl\_length\_(\["0"\], 2, ?H1)

- md:srl\_length\_(\["0"\], 2, 3)

### md:srl\_length\_("\[\]", 3, ?I1)

- md:srl\_length\_("\[\]", 3, 3)

### md:srl\_length(\["9", "8", "1"\], ?J1)

- md:srl\_length(\["9", "8", "1"\], 3)

### md:srl\_length\_(\["9", "8", "1"\], 0, ?K1)

- md:srl\_length\_(\["9", "8", "1"\], 0, 3)

### md:srl\_length\_(\["8", "1"\], 1, ?L1)

- md:srl\_length\_(\["8", "1"\], 1, 3)

### md:srl\_length\_(\["1"\], 2, ?M1)

- md:srl\_length\_(\["1"\], 2, 3)

### md:srl\_decimal\_round(1019367991845056065239551478083588, 172, 981, ?N1)

- md:srl\_decimal\_round(1019367991845056065239551478083588, 172, 981, 1019367991845056065239551478083588)

### md:srl\_decimal\_round\_(-637, 1019367991845056065239551478083588, ?O1)

- md:srl\_decimal\_round\_(-637, 1019367991845056065239551478083588, 1019367991845056065239551478083588)

### md:srl\_decimal\_quotient\_sign(100, 981, 1019367991845056065239551478083588, ?P1)

- md:srl\_decimal\_quotient\_sign(100, 981, 1019367991845056065239551478083588, 1019367991845056065239551478083588)

### md:srl\_float\_operand(`decimal(1, 0)`)

No.

### md:shortest(1019367991845056065239551478083588, 34, ?Q1)

- md:shortest(1019367991845056065239551478083588, 34, 0.1019367991845056065239551478083588)

### md:apply(sqrt, \[0.1019367991845056065239551478083588\], ?R1)

- md:apply(sqrt, \[0.1019367991845056065239551478083588\], 0.3192754284070505e0)

### md:floats(\[0.1019367991845056065239551478083588\], \[?S1\])

- md:floats(\[0.1019367991845056065239551478083588\], \[0.1019367991845056e0\])

### md:float(0.1019367991845056065239551478083588, ?T1)

- md:float(0.1019367991845056065239551478083588, 0.1019367991845056e0)

### md:srl\_float\_value(0.1019367991845056065239551478083588, ?U1)

- md:srl\_float\_value(0.1019367991845056065239551478083588, 0.1019367991845056e0)

### md:srl\_float\_operand(0.1019367991845056065239551478083588)

No.

### md:srl\_decimal\_lexical(0.1019367991845056065239551478083588, ?V1)

- md:srl\_decimal\_lexical(0.1019367991845056065239551478083588, "0.1019367991845056065239551478083588")

### md:srl\_decimal\_normal(0.1019367991845056065239551478083588, `decimal(W1, X1)`)

- md:srl\_decimal\_normal(0.1019367991845056065239551478083588, 0.1019367991845056065239551478083588)

### md:srl\_decimal\_normal\_(1019367991845056065239551478083588, 34, ?Y1, ?Z1)

- md:srl\_decimal\_normal\_(1019367991845056065239551478083588, 34, 1019367991845056065239551478083588, 34)

### md:srl\_point("1019367991845056065239551478083588", 34, 0, ?A2)

- md:srl\_point("1019367991845056065239551478083588", 34, 0, "0.1019367991845056065239551478083588")

### md:srl\_zeros(0, ?B2)

- md:srl\_zeros(0, "")

### md:srl\_decimal\_prefix(1019367991845056065239551478083588, ?C2)

- md:srl\_decimal\_prefix(1019367991845056065239551478083588, "")

### md:floats("\[\]", "\[\]")

Yes.

### md:apply(mul, \[6.283185307179586e0, 0.3192754284070505e0\], ?D2)

- md:apply(mul, \[6.283185307179586e0, 0.3192754284070505e0\], 2.0060666807106475e0)

### md:floats(\[6.283185307179586e0, 0.3192754284070505e0\], \[?E2, ?F2\])

- md:floats(\[6.283185307179586e0, 0.3192754284070505e0\], \[6.283185307179586e0, 0.3192754284070505e0\])

### md:floats(\[0.3192754284070505e0\], \[?G2\])

- md:floats(\[0.3192754284070505e0\], \[0.3192754284070505e0\])

### md:ordered(0.25)

Yes.

### md:number(0.25)

Yes.

### md:compare(gt, 0.25, 0)

Yes.

### md:order(0.25, 0, ?H2)

- md:order(0.25, 0, "\>")

### md:srl\_compare(25, 0, ?I2)

- md:srl\_compare(25, 0, "\>")

### md:is(?I, `mul(struct('md:native', mul(2, 'pi'), []), sqrt(div(decimal(25, 2), decimal(981, 2))))`)

- md:is(1.0030333403553238e0, `mul(struct('md:native', mul(2, 'pi'), []), sqrt(div(decimal(25, 2), decimal(981, 2))))`)

### md:eval(`mul(struct('md:native', mul(2, 'pi'), []), sqrt(div(decimal(25, 2), decimal(981, 2))))`, ?J2)

- md:eval(`mul(struct('md:native', mul(2, 'pi'), []), sqrt(div(decimal(25, 2), decimal(981, 2))))`, 1.0030333403553238e0)

### md:eval\_args(\[md:native(`mul(2, 'pi')`, "\[\]"), `sqrt(div(decimal(25, 2), decimal(981, 2)))`\], ?K2)

- md:eval\_args(\[md:native(`mul(2, 'pi')`, "\[\]"), `sqrt(div(decimal(25, 2), decimal(981, 2)))`\], \[6.283185307179586e0, 0.15963771420352524e0\])

### md:eval(`sqrt(div(decimal(25, 2), decimal(981, 2)))`, ?L2)

- md:eval(`sqrt(div(decimal(25, 2), decimal(981, 2)))`, 0.15963771420352524e0)

### md:eval\_args(\[`div(decimal(25, 2), decimal(981, 2))`\], ?M2)

- md:eval\_args(\[`div(decimal(25, 2), decimal(981, 2))`\], \[0.0254841997961264016309887869520897\])

### md:eval(`div(decimal(25, 2), decimal(981, 2))`, ?N2)

- md:eval(`div(decimal(25, 2), decimal(981, 2))`, 0.0254841997961264016309887869520897)

### md:eval\_args(\[0.25, 9.81\], ?O2)

- md:eval\_args(\[0.25, 9.81\], \[0.25, 9.81\])

### md:apply(div, \[0.25, 9.81\], ?P2)

- md:apply(div, \[0.25, 9.81\], 0.0254841997961264016309887869520897)

### md:calculate(div, \[0.25, 9.81\], ?Q2)

- md:calculate(div, \[0.25, 9.81\], 0.0254841997961264016309887869520897)

### md:srl\_calculate(div, 0.25, 9.81, `decimal(R2, S2)`)

- md:srl\_calculate(div, 0.25, 9.81, `decimal(2548419979612640163098878695208970, 35)`)

### md:srl\_decimal\_places(981, 25, ?T2)

- md:srl\_decimal\_places(981, 25, 35)

### md:srl\_decimal\_precision(981, 25, 981, 0, 0, ?U2)

- md:srl\_decimal\_precision(981, 25, 981, 0, 0, 35)

### md:srl\_length(\["2", "5"\], ?V2)

- md:srl\_length(\["2", "5"\], 2)

### md:srl\_length\_(\["2", "5"\], 0, ?W2)

- md:srl\_length\_(\["2", "5"\], 0, 2)

### md:srl\_length\_(\["5"\], 1, ?X2)

- md:srl\_length\_(\["5"\], 1, 2)

### md:srl\_length\_("\[\]", 2, ?Y2)

- md:srl\_length\_("\[\]", 2, 2)

### md:srl\_decimal\_round(2548419979612640163098878695208970, 430, 981, ?Z2)

- md:srl\_decimal\_round(2548419979612640163098878695208970, 430, 981, 2548419979612640163098878695208970)

### md:srl\_decimal\_round\_(-121, 2548419979612640163098878695208970, ?A3)

- md:srl\_decimal\_round\_(-121, 2548419979612640163098878695208970, 2548419979612640163098878695208970)

### md:srl\_decimal\_quotient\_sign(2500, 98100, 2548419979612640163098878695208970, ?B3)

- md:srl\_decimal\_quotient\_sign(2500, 98100, 2548419979612640163098878695208970, 2548419979612640163098878695208970)

### md:srl\_float\_operand(0.25)

No.

### md:shortest(2548419979612640163098878695208970, 35, ?C3)

- md:shortest(2548419979612640163098878695208970, 35, 0.0254841997961264016309887869520897)

### md:shortest(254841997961264016309887869520897, 34, ?D3)

- md:shortest(254841997961264016309887869520897, 34, 0.0254841997961264016309887869520897)

### md:apply(sqrt, \[0.0254841997961264016309887869520897\], ?E3)

- md:apply(sqrt, \[0.0254841997961264016309887869520897\], 0.15963771420352524e0)

### md:floats(\[0.0254841997961264016309887869520897\], \[?F3\])

- md:floats(\[0.0254841997961264016309887869520897\], \[0.0254841997961264e0\])

### md:float(0.0254841997961264016309887869520897, ?G3)

- md:float(0.0254841997961264016309887869520897, 0.0254841997961264e0)

### md:srl\_float\_value(0.0254841997961264016309887869520897, ?H3)

- md:srl\_float\_value(0.0254841997961264016309887869520897, 0.0254841997961264e0)

### md:srl\_float\_operand(0.0254841997961264016309887869520897)

No.

### md:srl\_decimal\_lexical(0.0254841997961264016309887869520897, ?I3)

- md:srl\_decimal\_lexical(0.0254841997961264016309887869520897, "0.0254841997961264016309887869520897")

### md:srl\_decimal\_normal(0.0254841997961264016309887869520897, `decimal(J3, K3)`)

- md:srl\_decimal\_normal(0.0254841997961264016309887869520897, 0.0254841997961264016309887869520897)

### md:srl\_decimal\_normal\_(254841997961264016309887869520897, 34, ?L3, ?M3)

- md:srl\_decimal\_normal\_(254841997961264016309887869520897, 34, 254841997961264016309887869520897, 34)

### md:srl\_point("254841997961264016309887869520897", 33, -1, ?N3)

- md:srl\_point("254841997961264016309887869520897", 33, -1, "0.0254841997961264016309887869520897")

### md:srl\_zeros(1, ?O3)

- md:srl\_zeros(1, "0")

### md:srl\_decimal\_prefix(254841997961264016309887869520897, ?P3)

- md:srl\_decimal\_prefix(254841997961264016309887869520897, "")

### md:apply(mul, \[6.283185307179586e0, 0.15963771420352524e0\], ?Q3)

- md:apply(mul, \[6.283185307179586e0, 0.15963771420352524e0\], 1.0030333403553238e0)

### md:floats(\[6.283185307179586e0, 0.15963771420352524e0\], \[?R3, ?S3\])

- md:floats(\[6.283185307179586e0, 0.15963771420352524e0\], \[6.283185307179586e0, 0.15963771420352524e0\])

### md:floats(\[0.15963771420352524e0\], \[?T3\])

- md:floats(\[0.15963771420352524e0\], \[0.15963771420352524e0\])

### md:number(100)

Yes.

### md:number(0.01)

Yes.

### md:is(?U3, md:native(`mul(100, decimal(1, 2))`, \[100, 0.01\]))

- md:is(1, md:native(`mul(100, decimal(1, 2))`, \[100, 0.01\]))

### md:eval(md:native(`mul(100, decimal(1, 2))`, \[100, 0.01\]), ?V3)

- md:eval(md:native(`mul(100, decimal(1, 2))`, \[100, 0.01\]), 1)

### md:all\_native(\[100, 0.01\])

No.

### md:eval(`mul(100, decimal(1, 2))`, ?W3)

- md:eval(`mul(100, decimal(1, 2))`, 1)

### md:eval\_args(\[100, 0.01\], ?X3)

- md:eval\_args(\[100, 0.01\], \[100, 0.01\])

### md:apply(mul, \[100, 0.01\], ?Y3)

- md:apply(mul, \[100, 0.01\], 1)

### md:calculate(mul, \[100, 0.01\], ?Z3)

- md:calculate(mul, \[100, 0.01\], 1)

### md:shortest(100, 2, ?A4)

- md:shortest(100, 2, 1)

### md:shortest(10, 1, ?B4)

- md:shortest(10, 1, 1)

### md:shortest(1, 0, ?C4)

- md:shortest(1, 0, 1)

### md:is(?U3, md:native(`mul(decimal(25, 2), 1)`, \[0.25, 1\]))

- md:is(0.25, md:native(`mul(decimal(25, 2), 1)`, \[0.25, 1\]))

### md:eval(md:native(`mul(decimal(25, 2), 1)`, \[0.25, 1\]), ?D4)

- md:eval(md:native(`mul(decimal(25, 2), 1)`, \[0.25, 1\]), 0.25)

### md:all\_native(\[0.25, 1\])

No.

### md:eval(`mul(decimal(25, 2), 1)`, ?E4)

- md:eval(`mul(decimal(25, 2), 1)`, 0.25)

### md:eval\_args(\[0.25, 1\], ?F4)

- md:eval\_args(\[0.25, 1\], \[0.25, 1\])

### md:apply(mul, \[0.25, 1\], ?G4)

- md:apply(mul, \[0.25, 1\], 0.25)

### md:calculate(mul, \[0.25, 1\], ?H4)

- md:calculate(mul, \[0.25, 1\], 0.25)

### md:shortest(25, 2, ?I4)

- md:shortest(25, 2, 0.25)

### question 2(?J4, ?K4, ?L4)

- question 2(bench, 2, 0.006066680710647532e0)

### off(?M4, ?N4, ?O4)

- off(bench, 2, 0.006066680710647532e0)

### period(bench, ?P4)

- period(bench, 2.0060666807106475e0)

### md:number(2.0060666807106475e0)

Yes.

### md:number(2)

Yes.

### md:is(?Q4, md:native(`abs(sub(2.0060666807106475, 2))`, \[2.0060666807106475e0, 2\]))

- md:is(0.006066680710647532e0, md:native(`abs(sub(2.0060666807106475, 2))`, \[2.0060666807106475e0, 2\]))

### md:eval(md:native(`abs(sub(2.0060666807106475, 2))`, \[2.0060666807106475e0, 2\]), ?R4)

- md:eval(md:native(`abs(sub(2.0060666807106475, 2))`, \[2.0060666807106475e0, 2\]), 0.006066680710647532e0)

### md:all\_native(\[2.0060666807106475e0, 2\])

Yes.

### question 3(?S4, ?T4, ?U4, ?V4)

- question 3(bench, 2, 0.01, passed)
- question 3(bench, 2, 0.001, failed)

### test(?W4, ?X4, ?Y4, ?Z4)

- test(bench, 2, 0.01, passed)
- test(bench, 2, 0.001, failed)

### off(bench, 2, ?A5)

- off(bench, 2, 0.006066680710647532e0)

### md:ordered(0.006066680710647532e0)

Yes.

### md:number(0.006066680710647532e0)

Yes.

### md:ordered(0.01)

Yes.

### md:compare(lt, 0.006066680710647532e0, 0.01)

Yes.

### md:order(0.006066680710647532e0, 0.01, ?B5)

- md:order(0.006066680710647532e0, 0.01, "\<")

### md:floats(\[0.006066680710647532e0, 0.01\], \[?C5, ?D5\])

- md:floats(\[0.006066680710647532e0, 0.01\], \[0.006066680710647532e0, 0.01e0\])

### md:floats(\[0.01\], \[?E5\])

- md:floats(\[0.01\], \[0.01e0\])

### md:float(0.01, ?F5)

- md:float(0.01, 0.01e0)

### md:srl\_float\_value(0.01, ?G5)

- md:srl\_float\_value(0.01, 0.01e0)

### md:srl\_float\_operand(0.01)

No.

### md:srl\_decimal\_lexical(0.01, ?H5)

- md:srl\_decimal\_lexical(0.01, "0.01")

### md:srl\_decimal\_normal(0.01, `decimal(I5, J5)`)

- md:srl\_decimal\_normal(0.01, 0.01)

### md:srl\_decimal\_normal\_(1, 2, ?K5, ?L5)

- md:srl\_decimal\_normal\_(1, 2, 1, 2)

### md:srl\_point("1", 1, -1, ?M5)

- md:srl\_point("1", 1, -1, "0.01")

### md:srl\_decimal\_prefix(1, ?N5)

- md:srl\_decimal\_prefix(1, "")

### md:srl\_compare(0.006066680710647532e0, 0.01e0, ?O5)

- md:srl\_compare(0.006066680710647532e0, 0.01e0, "\<")

### md:ordered(0.001)

Yes.

### md:number(0.001)

Yes.

### md:compare(lt, 0.006066680710647532e0, 0.001)

No.

### md:order(0.006066680710647532e0, 0.001, ?P5)

- md:order(0.006066680710647532e0, 0.001, "\>")

### md:floats(\[0.006066680710647532e0, 0.001\], \[?Q5, ?R5\])

- md:floats(\[0.006066680710647532e0, 0.001\], \[0.006066680710647532e0, 0.001e0\])

### md:floats(\[0.001\], \[?S5\])

- md:floats(\[0.001\], \[0.001e0\])

### md:float(0.001, ?T5)

- md:float(0.001, 0.001e0)

### md:srl\_float\_value(0.001, ?U5)

- md:srl\_float\_value(0.001, 0.001e0)

### md:srl\_float\_operand(0.001)

No.

### md:srl\_decimal\_lexical(0.001, ?V5)

- md:srl\_decimal\_lexical(0.001, "0.001")

### md:srl\_decimal\_normal(0.001, `decimal(W5, X5)`)

- md:srl\_decimal\_normal(0.001, 0.001)

### md:srl\_decimal\_normal\_(1, 3, ?Y5, ?Z5)

- md:srl\_decimal\_normal\_(1, 3, 1, 3)

### md:srl\_point("1", 1, -2, ?A6)

- md:srl\_point("1", 1, -2, "0.001")

### md:srl\_zeros(2, ?B6)

- md:srl\_zeros(2, "00")

### md:srl\_compare(0.006066680710647532e0, 0.001e0, ?C6)

- md:srl\_compare(0.006066680710647532e0, 0.001e0, "\>")

### md:compare(ge, 0.006066680710647532e0, 0.01)

No.

### md:compare(ge, 0.006066680710647532e0, 0.001)

Yes.

### check 1 holds(?D6, ?E6)

- check 1 holds(bench, 2.0060666807106475e0)
- check 1 holds(clock, 1.0030333403553238e0)

### long(bench, ?F6)

- long(bench, 1)

### md:compare(lt, `abs(sub(mul(decimal(981, 2), pow(div(2.0060666807106475, struct('md:native', mul(2, 'pi'), [])), 2)), 1))`, 0.000001)

Yes.

### md:eval(`abs(sub(mul(decimal(981, 2), pow(div(2.0060666807106475, struct('md:native', mul(2, 'pi'), [])), 2)), 1))`, ?G6)

- md:eval(`abs(sub(mul(decimal(981, 2), pow(div(2.0060666807106475, struct('md:native', mul(2, 'pi'), [])), 2)), 1))`, 2.220446049250313e-16)

### md:eval\_args(\[`sub(mul(decimal(981, 2), pow(div(2.0060666807106475, struct('md:native', mul(2, 'pi'), [])), 2)), 1)`\], ?H6)

- md:eval\_args(\[`sub(mul(decimal(981, 2), pow(div(2.0060666807106475, struct('md:native', mul(2, 'pi'), [])), 2)), 1)`\], \[2.220446049250313e-16\])

### md:eval(`sub(mul(decimal(981, 2), pow(div(2.0060666807106475, struct('md:native', mul(2, 'pi'), [])), 2)), 1)`, ?I6)

- md:eval(`sub(mul(decimal(981, 2), pow(div(2.0060666807106475, struct('md:native', mul(2, 'pi'), [])), 2)), 1)`, 2.220446049250313e-16)

### md:eval\_args(\[`mul(decimal(981, 2), pow(div(2.0060666807106475, struct('md:native', mul(2, 'pi'), [])), 2))`, 1\], ?J6)

- md:eval\_args(\[`mul(decimal(981, 2), pow(div(2.0060666807106475, struct('md:native', mul(2, 'pi'), [])), 2))`, 1\], \[1.0000000000000002e0, 1\])

### md:eval(`mul(decimal(981, 2), pow(div(2.0060666807106475, struct('md:native', mul(2, 'pi'), [])), 2))`, ?K6)

- md:eval(`mul(decimal(981, 2), pow(div(2.0060666807106475, struct('md:native', mul(2, 'pi'), [])), 2))`, 1.0000000000000002e0)

### md:eval\_args(\[9.81, `pow(div(2.0060666807106475, struct('md:native', mul(2, 'pi'), [])), 2)`\], ?L6)

- md:eval\_args(\[9.81, `pow(div(2.0060666807106475, struct('md:native', mul(2, 'pi'), [])), 2)`\], \[9.81, 0.10193679918450561e0\])

### md:eval(`pow(div(2.0060666807106475, struct('md:native', mul(2, 'pi'), [])), 2)`, ?M6)

- md:eval(`pow(div(2.0060666807106475, struct('md:native', mul(2, 'pi'), [])), 2)`, 0.10193679918450561e0)

### md:eval\_args(\[`div(2.0060666807106475, struct('md:native', mul(2, 'pi'), []))`, 2\], ?N6)

- md:eval\_args(\[`div(2.0060666807106475, struct('md:native', mul(2, 'pi'), []))`, 2\], \[0.3192754284070505e0, 2\])

### md:eval(`div(2.0060666807106475, struct('md:native', mul(2, 'pi'), []))`, ?O6)

- md:eval(`div(2.0060666807106475, struct('md:native', mul(2, 'pi'), []))`, 0.3192754284070505e0)

### md:eval\_args(\[2.0060666807106475e0, md:native(`mul(2, 'pi')`, "\[\]")\], ?P6)

- md:eval\_args(\[2.0060666807106475e0, md:native(`mul(2, 'pi')`, "\[\]")\], \[2.0060666807106475e0, 6.283185307179586e0\])

### md:apply(div, \[2.0060666807106475e0, 6.283185307179586e0\], ?Q6)

- md:apply(div, \[2.0060666807106475e0, 6.283185307179586e0\], 0.3192754284070505e0)

### md:floats(\[2.0060666807106475e0, 6.283185307179586e0\], \[?R6, ?S6\])

- md:floats(\[2.0060666807106475e0, 6.283185307179586e0\], \[2.0060666807106475e0, 6.283185307179586e0\])

### md:floats(\[6.283185307179586e0\], \[?T6\])

- md:floats(\[6.283185307179586e0\], \[6.283185307179586e0\])

### md:apply(pow, \[0.3192754284070505e0, 2\], ?U6)

- md:apply(pow, \[0.3192754284070505e0, 2\], 0.10193679918450561e0)

### md:floats(\[0.3192754284070505e0, 2\], \[?V6, ?W6\])

- md:floats(\[0.3192754284070505e0, 2\], \[0.3192754284070505e0, 2.0e0\])

### md:floats(\[2\], \[?X6\])

- md:floats(\[2\], \[2.0e0\])

### md:float(2, ?Y6)

- md:float(2, 2.0e0)

### md:apply(mul, \[9.81, 0.10193679918450561e0\], ?Z6)

- md:apply(mul, \[9.81, 0.10193679918450561e0\], 1.0000000000000002e0)

### md:floats(\[9.81, 0.10193679918450561e0\], \[?A7, ?B7\])

- md:floats(\[9.81, 0.10193679918450561e0\], \[9.81e0, 0.10193679918450561e0\])

### md:float(9.81, ?C7)

- md:float(9.81, 9.81e0)

### md:srl\_float\_value(9.81, ?D7)

- md:srl\_float\_value(9.81, 9.81e0)

### md:srl\_float\_operand(9.81)

No.

### md:srl\_decimal\_lexical(9.81, ?E7)

- md:srl\_decimal\_lexical(9.81, "9.81")

### md:srl\_decimal\_normal(9.81, `decimal(F7, G7)`)

- md:srl\_decimal\_normal(9.81, 9.81)

### md:srl\_decimal\_normal\_(981, 2, ?H7, ?I7)

- md:srl\_decimal\_normal\_(981, 2, 981, 2)

### md:srl\_point("981", 3, 1, ?J7)

- md:srl\_point("981", 3, 1, "9.81")

### md:srl\_decimal\_prefix(981, ?K7)

- md:srl\_decimal\_prefix(981, "")

### md:floats(\[0.10193679918450561e0\], \[?L7\])

- md:floats(\[0.10193679918450561e0\], \[0.10193679918450561e0\])

### md:apply(sub, \[1.0000000000000002e0, 1\], ?M7)

- md:apply(sub, \[1.0000000000000002e0, 1\], 2.220446049250313e-16)

### md:floats(\[1.0000000000000002e0, 1\], \[?N7, ?O7\])

- md:floats(\[1.0000000000000002e0, 1\], \[1.0000000000000002e0, 1.0e0\])

### md:floats(\[1\], \[?P7\])

- md:floats(\[1\], \[1.0e0\])

### md:float(1, ?Q7)

- md:float(1, 1.0e0)

### md:apply(abs, \[2.220446049250313e-16\], ?R7)

- md:apply(abs, \[2.220446049250313e-16\], 2.220446049250313e-16)

### md:order(2.220446049250313e-16, 0.000001, ?S7)

- md:order(2.220446049250313e-16, 0.000001, "\<")

### md:floats(\[2.220446049250313e-16, 0.000001\], \[?T7, ?U7\])

- md:floats(\[2.220446049250313e-16, 0.000001\], \[2.220446049250313e-16, 1e-06\])

### md:floats(\[0.000001\], \[?V7\])

- md:floats(\[0.000001\], \[1e-06\])

### md:float(0.000001, ?W7)

- md:float(0.000001, 1e-06)

### md:srl\_float\_value(0.000001, ?X7)

- md:srl\_float\_value(0.000001, 1e-06)

### md:srl\_float\_operand(0.000001)

No.

### md:srl\_decimal\_lexical(0.000001, ?Y7)

- md:srl\_decimal\_lexical(0.000001, "0.000001")

### md:srl\_decimal\_normal(0.000001, `decimal(Z7, A8)`)

- md:srl\_decimal\_normal(0.000001, 0.000001)

### md:srl\_decimal\_normal\_(1, 6, ?B8, ?C8)

- md:srl\_decimal\_normal\_(1, 6, 1, 6)

### md:srl\_point("1", 1, -5, ?D8)

- md:srl\_point("1", 1, -5, "0.000001")

### md:srl\_zeros(5, ?E8)

- md:srl\_zeros(5, "00000")

### md:srl\_zeros(4, ?F8)

- md:srl\_zeros(4, "0000")

### md:srl\_zeros(3, ?G8)

- md:srl\_zeros(3, "000")

### md:srl\_compare(2.220446049250313e-16, 1e-06, ?H8)

- md:srl\_compare(2.220446049250313e-16, 1e-06, "\<")

### long(clock, ?F6)

- long(clock, 0.25)

### md:number(1.0030333403553238e0)

Yes.

### md:compare(lt, `abs(sub(mul(decimal(981, 2), pow(div(1.0030333403553238, struct('md:native', mul(2, 'pi'), [])), 2)), decimal(25, 2)))`, 0.000001)

Yes.

### md:eval(`abs(sub(mul(decimal(981, 2), pow(div(1.0030333403553238, struct('md:native', mul(2, 'pi'), [])), 2)), decimal(25, 2)))`, ?I8)

- md:eval(`abs(sub(mul(decimal(981, 2), pow(div(1.0030333403553238, struct('md:native', mul(2, 'pi'), [])), 2)), decimal(25, 2)))`, 5.551115123125783e-17)

### md:eval\_args(\[`sub(mul(decimal(981, 2), pow(div(1.0030333403553238, struct('md:native', mul(2, 'pi'), [])), 2)), decimal(25, 2))`\], ?J8)

- md:eval\_args(\[`sub(mul(decimal(981, 2), pow(div(1.0030333403553238, struct('md:native', mul(2, 'pi'), [])), 2)), decimal(25, 2))`\], \[5.551115123125783e-17\])

### md:eval(`sub(mul(decimal(981, 2), pow(div(1.0030333403553238, struct('md:native', mul(2, 'pi'), [])), 2)), decimal(25, 2))`, ?K8)

- md:eval(`sub(mul(decimal(981, 2), pow(div(1.0030333403553238, struct('md:native', mul(2, 'pi'), [])), 2)), decimal(25, 2))`, 5.551115123125783e-17)

### md:eval\_args(\[`mul(decimal(981, 2), pow(div(1.0030333403553238, struct('md:native', mul(2, 'pi'), [])), 2))`, 0.25\], ?L8)

- md:eval\_args(\[`mul(decimal(981, 2), pow(div(1.0030333403553238, struct('md:native', mul(2, 'pi'), [])), 2))`, 0.25\], \[0.25000000000000006e0, 0.25\])

### md:eval(`mul(decimal(981, 2), pow(div(1.0030333403553238, struct('md:native', mul(2, 'pi'), [])), 2))`, ?M8)

- md:eval(`mul(decimal(981, 2), pow(div(1.0030333403553238, struct('md:native', mul(2, 'pi'), [])), 2))`, 0.25000000000000006e0)

### md:eval\_args(\[9.81, `pow(div(1.0030333403553238, struct('md:native', mul(2, 'pi'), [])), 2)`\], ?N8)

- md:eval\_args(\[9.81, `pow(div(1.0030333403553238, struct('md:native', mul(2, 'pi'), [])), 2)`\], \[9.81, 0.025484199796126403e0\])

### md:eval(`pow(div(1.0030333403553238, struct('md:native', mul(2, 'pi'), [])), 2)`, ?O8)

- md:eval(`pow(div(1.0030333403553238, struct('md:native', mul(2, 'pi'), [])), 2)`, 0.025484199796126403e0)

### md:eval\_args(\[`div(1.0030333403553238, struct('md:native', mul(2, 'pi'), []))`, 2\], ?P8)

- md:eval\_args(\[`div(1.0030333403553238, struct('md:native', mul(2, 'pi'), []))`, 2\], \[0.15963771420352524e0, 2\])

### md:eval(`div(1.0030333403553238, struct('md:native', mul(2, 'pi'), []))`, ?Q8)

- md:eval(`div(1.0030333403553238, struct('md:native', mul(2, 'pi'), []))`, 0.15963771420352524e0)

### md:eval\_args(\[1.0030333403553238e0, md:native(`mul(2, 'pi')`, "\[\]")\], ?R8)

- md:eval\_args(\[1.0030333403553238e0, md:native(`mul(2, 'pi')`, "\[\]")\], \[1.0030333403553238e0, 6.283185307179586e0\])

### md:apply(div, \[1.0030333403553238e0, 6.283185307179586e0\], ?S8)

- md:apply(div, \[1.0030333403553238e0, 6.283185307179586e0\], 0.15963771420352524e0)

### md:floats(\[1.0030333403553238e0, 6.283185307179586e0\], \[?T8, ?U8\])

- md:floats(\[1.0030333403553238e0, 6.283185307179586e0\], \[1.0030333403553238e0, 6.283185307179586e0\])

### md:apply(pow, \[0.15963771420352524e0, 2\], ?V8)

- md:apply(pow, \[0.15963771420352524e0, 2\], 0.025484199796126403e0)

### md:floats(\[0.15963771420352524e0, 2\], \[?W8, ?X8\])

- md:floats(\[0.15963771420352524e0, 2\], \[0.15963771420352524e0, 2.0e0\])

### md:apply(mul, \[9.81, 0.025484199796126403e0\], ?Y8)

- md:apply(mul, \[9.81, 0.025484199796126403e0\], 0.25000000000000006e0)

### md:floats(\[9.81, 0.025484199796126403e0\], \[?Z8, ?A9\])

- md:floats(\[9.81, 0.025484199796126403e0\], \[9.81e0, 0.025484199796126403e0\])

### md:floats(\[0.025484199796126403e0\], \[?B9\])

- md:floats(\[0.025484199796126403e0\], \[0.025484199796126403e0\])

### md:apply(sub, \[0.25000000000000006e0, 0.25\], ?C9)

- md:apply(sub, \[0.25000000000000006e0, 0.25\], 5.551115123125783e-17)

### md:floats(\[0.25000000000000006e0, 0.25\], \[?D9, ?E9\])

- md:floats(\[0.25000000000000006e0, 0.25\], \[0.25000000000000006e0, 0.25e0\])

### md:floats(\[0.25\], \[?F9\])

- md:floats(\[0.25\], \[0.25e0\])

### md:float(0.25, ?G9)

- md:float(0.25, 0.25e0)

### md:srl\_float\_value(0.25, ?H9)

- md:srl\_float\_value(0.25, 0.25e0)

### md:srl\_decimal\_lexical(0.25, ?I9)

- md:srl\_decimal\_lexical(0.25, "0.25")

### md:srl\_decimal\_normal(0.25, `decimal(J9, K9)`)

- md:srl\_decimal\_normal(0.25, 0.25)

### md:srl\_decimal\_normal\_(25, 2, ?L9, ?M9)

- md:srl\_decimal\_normal\_(25, 2, 25, 2)

### md:srl\_point("25", 2, 0, ?N9)

- md:srl\_point("25", 2, 0, "0.25")

### md:srl\_decimal\_prefix(25, ?O9)

- md:srl\_decimal\_prefix(25, "")

### md:apply(abs, \[5.551115123125783e-17\], ?P9)

- md:apply(abs, \[5.551115123125783e-17\], 5.551115123125783e-17)

### md:order(5.551115123125783e-17, 0.000001, ?Q9)

- md:order(5.551115123125783e-17, 0.000001, "\<")

### md:floats(\[5.551115123125783e-17, 0.000001\], \[?R9, ?S9\])

- md:floats(\[5.551115123125783e-17, 0.000001\], \[5.551115123125783e-17, 1e-06\])

### md:srl\_compare(5.551115123125783e-17, 1e-06, ?T9)

- md:srl\_compare(5.551115123125783e-17, 1e-06, "\<")

### check 1 fails(?U9, ?V9)

No answers.

### check 1 holds(bench, 2.0060666807106475e0)

Yes.

### check 1 holds(clock, 1.0030333403553238e0)

Yes.

### check 2 holds(?W9, ?X9, ?Y9, ?Z9)

- check 2 holds(bench, 2, 0.01, passed)
- check 2 holds(bench, 2, 0.001, failed)

### test(bench, 2, 0.01, ?A10)

- test(bench, 2, 0.01, passed)

### md:count(\[passed\], ?B10)

- md:count(\[passed\], 1)

### md:compare(eq, 1, 1)

Yes.

### md:order(1, 1, ?C10)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?D10)

- md:srl\_compare(1, 1, "=")

### test(bench, 2, 0.001, ?A10)

- test(bench, 2, 0.001, failed)

### md:count(\[failed\], ?B10)

- md:count(\[failed\], 1)

### check 2 fails(?E10, ?F10, ?G10, ?H10)

No answers.

### check 2 holds(bench, 2, 0.01, passed)

Yes.

### check 2 holds(bench, 2, 0.001, failed)

Yes.

### check 3 holds(?I10, ?J10, ?K10)

- check 3 holds(bench, 2, 0.006066680710647532e0)

### md:compare(gt, 0.006066680710647532e0, 0)

Yes.

### md:order(0.006066680710647532e0, 0, ?L10)

- md:order(0.006066680710647532e0, 0, "\>")

### md:floats(\[0.006066680710647532e0, 0\], \[?M10, ?N10\])

- md:floats(\[0.006066680710647532e0, 0\], \[0.006066680710647532e0, 0.0e0\])

### md:floats(\[0\], \[?O10\])

- md:floats(\[0\], \[0.0e0\])

### md:float(0, ?P10)

- md:float(0, 0.0e0)

### md:srl\_compare(0.006066680710647532e0, 0.0e0, ?Q10)

- md:srl\_compare(0.006066680710647532e0, 0.0e0, "\>")

### check 3 fails(?R10, ?S10, ?T10)

No answers.

### check 3 holds(bench, 2, 0.006066680710647532e0)

Yes.

### long(bench, 1)

Yes.

### test(bench, 2, 0.01, passed)

Yes.

### test(bench, 2, 0.001, failed)

Yes.
