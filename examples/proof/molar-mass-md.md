# Proof in Logic Markdown

## Answers

### mass(?what, ?milligrams)

- mass(water, 18015)
- mass(carbon dioxide, 44009)
- mass(methane, 16043)
- mass(ammonia, 17031)
- mass(salt, 58443)
- mass(glucose, 180156)

### share(oxygen, ?what, ?part)

- share(oxygen, water, 888)
- share(oxygen, carbon dioxide, 727)
- share(oxygen, glucose, 532)

### heaviest(?what)

- heaviest(glucose)

### lighter(?what, water)

- lighter(methane, water)
- lighter(ammonia, water)

## Check results

### mass(?what, ?mass)

- [x] mass(water, 18015)
- [x] mass(carbon dioxide, 44009)
- [x] mass(methane, 16043)
- [x] mass(ammonia, 17031)
- [x] mass(salt, 58443)
- [x] mass(glucose, 180156)

### heaviest(?what)

- [x] heaviest(glucose)

## Steps

### question 1(water, 18015)

Clause 25, line 66:

?what = water, ?milligrams = 18015

- mass(water, 18015)

### mass(water, 18015)

Clause 21, line 39:

?what = water, `Value0` = ?A, ?element = ?B, ?number = ?C, ?weight = ?D, `List0` = \[2016, 15999\], ?milligrams = 18015

- substance(water)
- every ?A for atoms(water, ?B, ?C), weight(?B, ?D), ?number must be a number, ?weight must be a number, ?A = ?C \* ?D: \[2016, 15999\]
- 18015 = sum(\[2016, 15999\])

### substance(water)

Clause 20, line 35:

?what = water, ?element = hydrogen, ?number = 2

- atoms(water, hydrogen, 2)

### 18015 = sum(\[2016, 15999\])

Clause 224:

`L` = \[2016, 15999\], `N` = 18015

- md:added(\[2016, 15999\], 0, none, 18015)

### question 1(carbon dioxide, 44009)

Clause 25, line 66:

?what = carbon dioxide, ?milligrams = 44009

- mass(carbon dioxide, 44009)

### mass(carbon dioxide, 44009)

Clause 21, line 39:

?what = carbon dioxide, `Value0` = ?A, ?element = ?B, ?number = ?C, ?weight = ?D, `List0` = \[12011, 31998\], ?milligrams = 44009

- substance(carbon dioxide)
- every ?A for atoms(carbon dioxide, ?B, ?C), weight(?B, ?D), ?number must be a number, ?weight must be a number, ?A = ?C \* ?D: \[12011, 31998\]
- 44009 = sum(\[12011, 31998\])

### substance(carbon dioxide)

Clause 20, line 35:

?what = carbon dioxide, ?element = carbon, ?number = 1

- atoms(carbon dioxide, carbon, 1)

### 44009 = sum(\[12011, 31998\])

Clause 224:

`L` = \[12011, 31998\], `N` = 44009

- md:added(\[12011, 31998\], 0, none, 44009)

### question 1(methane, 16043)

Clause 25, line 66:

?what = methane, ?milligrams = 16043

- mass(methane, 16043)

### mass(methane, 16043)

Clause 21, line 39:

?what = methane, `Value0` = ?A, ?element = ?B, ?number = ?C, ?weight = ?D, `List0` = \[4032, 12011\], ?milligrams = 16043

- substance(methane)
- every ?A for atoms(methane, ?B, ?C), weight(?B, ?D), ?number must be a number, ?weight must be a number, ?A = ?C \* ?D: \[4032, 12011\]
- 16043 = sum(\[4032, 12011\])

### substance(methane)

Clause 20, line 35:

?what = methane, ?element = carbon, ?number = 1

- atoms(methane, carbon, 1)

### 16043 = sum(\[4032, 12011\])

Clause 224:

`L` = \[4032, 12011\], `N` = 16043

- md:added(\[4032, 12011\], 0, none, 16043)

### question 1(ammonia, 17031)

Clause 25, line 66:

?what = ammonia, ?milligrams = 17031

- mass(ammonia, 17031)

### mass(ammonia, 17031)

Clause 21, line 39:

?what = ammonia, `Value0` = ?A, ?element = ?B, ?number = ?C, ?weight = ?D, `List0` = \[3024, 14007\], ?milligrams = 17031

- substance(ammonia)
- every ?A for atoms(ammonia, ?B, ?C), weight(?B, ?D), ?number must be a number, ?weight must be a number, ?A = ?C \* ?D: \[3024, 14007\]
- 17031 = sum(\[3024, 14007\])

### substance(ammonia)

Clause 20, line 35:

?what = ammonia, ?element = nitrogen, ?number = 1

- atoms(ammonia, nitrogen, 1)

### 17031 = sum(\[3024, 14007\])

Clause 224:

`L` = \[3024, 14007\], `N` = 17031

- md:added(\[3024, 14007\], 0, none, 17031)

### question 1(salt, 58443)

Clause 25, line 66:

?what = salt, ?milligrams = 58443

- mass(salt, 58443)

### mass(salt, 58443)

Clause 21, line 39:

?what = salt, `Value0` = ?A, ?element = ?B, ?number = ?C, ?weight = ?D, `List0` = \[22990, 35453\], ?milligrams = 58443

- substance(salt)
- every ?A for atoms(salt, ?B, ?C), weight(?B, ?D), ?number must be a number, ?weight must be a number, ?A = ?C \* ?D: \[22990, 35453\]
- 58443 = sum(\[22990, 35453\])

### substance(salt)

Clause 20, line 35:

?what = salt, ?element = sodium, ?number = 1

- atoms(salt, sodium, 1)

### 58443 = sum(\[22990, 35453\])

Clause 224:

`L` = \[22990, 35453\], `N` = 58443

- md:added(\[22990, 35453\], 0, none, 58443)

### question 1(glucose, 180156)

Clause 25, line 66:

?what = glucose, ?milligrams = 180156

- mass(glucose, 180156)

### mass(glucose, 180156)

Clause 21, line 39:

?what = glucose, `Value0` = ?A, ?element = ?B, ?number = ?C, ?weight = ?D, `List0` = \[12096, 72066, 95994\], ?milligrams = 180156

- substance(glucose)
- every ?A for atoms(glucose, ?B, ?C), weight(?B, ?D), ?number must be a number, ?weight must be a number, ?A = ?C \* ?D: \[12096, 72066, 95994\]
- 180156 = sum(\[12096, 72066, 95994\])

### substance(glucose)

Clause 20, line 35:

?what = glucose, ?element = carbon, ?number = 6

- atoms(glucose, carbon, 6)

### 180156 = sum(\[12096, 72066, 95994\])

Clause 224:

`L` = \[12096, 72066, 95994\], `N` = 180156

- md:added(\[12096, 72066, 95994\], 0, none, 180156)

### question 2(water, 888)

Clause 27, line 67:

?what = water, ?part = 888

- share(oxygen, water, 888)

### share(oxygen, water, 888)

Clause 22, line 46:

?what = water, ?element = oxygen, ?number = 1, ?weight = 15999, ?mass = 18015, ?part = 888

- atoms(water, oxygen, 1)
- weight(oxygen, 15999)
- mass(water, 18015)
- ?number must be a number
- ?weight must be a number
- ?mass must be a number
- 888 = floor(1000 \* 1 \* 15999 / 18015)

### question 2(carbon dioxide, 727)

Clause 27, line 67:

?what = carbon dioxide, ?part = 727

- share(oxygen, carbon dioxide, 727)

### share(oxygen, carbon dioxide, 727)

Clause 22, line 46:

?what = carbon dioxide, ?element = oxygen, ?number = 2, ?weight = 15999, ?mass = 44009, ?part = 727

- atoms(carbon dioxide, oxygen, 2)
- weight(oxygen, 15999)
- mass(carbon dioxide, 44009)
- ?number must be a number
- ?weight must be a number
- ?mass must be a number
- 727 = floor(1000 \* 2 \* 15999 / 44009)

### question 2(glucose, 532)

Clause 27, line 67:

?what = glucose, ?part = 532

- share(oxygen, glucose, 532)

### share(oxygen, glucose, 532)

Clause 22, line 46:

?what = glucose, ?element = oxygen, ?number = 6, ?weight = 15999, ?mass = 180156, ?part = 532

- atoms(glucose, oxygen, 6)
- weight(oxygen, 15999)
- mass(glucose, 180156)
- ?number must be a number
- ?weight must be a number
- ?mass must be a number
- 532 = floor(1000 \* 6 \* 15999 / 180156)

### share(hydrogen, water, 111)

Clause 22, line 46:

?what = water, ?element = hydrogen, ?number = 2, ?weight = 1008, ?mass = 18015, ?part = 111

- atoms(water, hydrogen, 2)
- weight(hydrogen, 1008)
- mass(water, 18015)
- ?number must be a number
- ?weight must be a number
- ?mass must be a number
- 111 = floor(1000 \* 2 \* 1008 / 18015)

### share(carbon, carbon dioxide, 272)

Clause 22, line 46:

?what = carbon dioxide, ?element = carbon, ?number = 1, ?weight = 12011, ?mass = 44009, ?part = 272

- atoms(carbon dioxide, carbon, 1)
- weight(carbon, 12011)
- mass(carbon dioxide, 44009)
- ?number must be a number
- ?weight must be a number
- ?mass must be a number
- 272 = floor(1000 \* 1 \* 12011 / 44009)

### share(carbon, methane, 748)

Clause 22, line 46:

?what = methane, ?element = carbon, ?number = 1, ?weight = 12011, ?mass = 16043, ?part = 748

- atoms(methane, carbon, 1)
- weight(carbon, 12011)
- mass(methane, 16043)
- ?number must be a number
- ?weight must be a number
- ?mass must be a number
- 748 = floor(1000 \* 1 \* 12011 / 16043)

### share(hydrogen, methane, 251)

Clause 22, line 46:

?what = methane, ?element = hydrogen, ?number = 4, ?weight = 1008, ?mass = 16043, ?part = 251

- atoms(methane, hydrogen, 4)
- weight(hydrogen, 1008)
- mass(methane, 16043)
- ?number must be a number
- ?weight must be a number
- ?mass must be a number
- 251 = floor(1000 \* 4 \* 1008 / 16043)

### share(nitrogen, ammonia, 822)

Clause 22, line 46:

?what = ammonia, ?element = nitrogen, ?number = 1, ?weight = 14007, ?mass = 17031, ?part = 822

- atoms(ammonia, nitrogen, 1)
- weight(nitrogen, 14007)
- mass(ammonia, 17031)
- ?number must be a number
- ?weight must be a number
- ?mass must be a number
- 822 = floor(1000 \* 1 \* 14007 / 17031)

### share(hydrogen, ammonia, 177)

Clause 22, line 46:

?what = ammonia, ?element = hydrogen, ?number = 3, ?weight = 1008, ?mass = 17031, ?part = 177

- atoms(ammonia, hydrogen, 3)
- weight(hydrogen, 1008)
- mass(ammonia, 17031)
- ?number must be a number
- ?weight must be a number
- ?mass must be a number
- 177 = floor(1000 \* 3 \* 1008 / 17031)

### share(sodium, salt, 393)

Clause 22, line 46:

?what = salt, ?element = sodium, ?number = 1, ?weight = 22990, ?mass = 58443, ?part = 393

- atoms(salt, sodium, 1)
- weight(sodium, 22990)
- mass(salt, 58443)
- ?number must be a number
- ?weight must be a number
- ?mass must be a number
- 393 = floor(1000 \* 1 \* 22990 / 58443)

### share(chlorine, salt, 606)

Clause 22, line 46:

?what = salt, ?element = chlorine, ?number = 1, ?weight = 35453, ?mass = 58443, ?part = 606

- atoms(salt, chlorine, 1)
- weight(chlorine, 35453)
- mass(salt, 58443)
- ?number must be a number
- ?weight must be a number
- ?mass must be a number
- 606 = floor(1000 \* 1 \* 35453 / 58443)

### share(carbon, glucose, 400)

Clause 22, line 46:

?what = glucose, ?element = carbon, ?number = 6, ?weight = 12011, ?mass = 180156, ?part = 400

- atoms(glucose, carbon, 6)
- weight(carbon, 12011)
- mass(glucose, 180156)
- ?number must be a number
- ?weight must be a number
- ?mass must be a number
- 400 = floor(1000 \* 6 \* 12011 / 180156)

### share(hydrogen, glucose, 67)

Clause 22, line 46:

?what = glucose, ?element = hydrogen, ?number = 12, ?weight = 1008, ?mass = 180156, ?part = 67

- atoms(glucose, hydrogen, 12)
- weight(hydrogen, 1008)
- mass(glucose, 180156)
- ?number must be a number
- ?weight must be a number
- ?mass must be a number
- 67 = floor(1000 \* 12 \* 1008 / 180156)

### question 3(glucose)

Clause 29, line 68:

?what = glucose

- heaviest(glucose)

### heaviest(glucose)

Clause 23, line 53:

?what = glucose, ?mass = 180156, ?any = ?E, ?other = ?F, `List0` = \[16043, 17031, 18015, 44009, 58443, 180156\], `Total0` = 180156

- mass(glucose, 180156)
- every ?E for mass(?F, ?E), ?any must be a number or a date: \[16043, 17031, 18015, 44009, 58443, 180156\]
- 180156 = max(\[16043, 17031, 18015, 44009, 58443, 180156\])
- ?mass must be a number
- 180156 = 180156

### 180156 = max(\[16043, 17031, 18015, 44009, 58443, 180156\])

Clause 231:

`A` = 16043, `As` = \[17031, 18015, 44009, 58443, 180156\], `V` = 180156

- md:furthest(max, \[17031, 18015, 44009, 58443, 180156\], 16043, 180156)

### question 4(methane)

Clause 31, line 69:

?what = methane

- lighter(methane, water)

### lighter(methane, water)

Clause 24, line 58:

?what = methane, ?less = 16043, ?other = water, ?more = 18015

- mass(methane, 16043)
- mass(water, 18015)
- ?less must be a number or a date
- ?more must be a number or a date
- 16043 \< 18015

### question 4(ammonia)

Clause 31, line 69:

?what = ammonia

- lighter(ammonia, water)

### lighter(ammonia, water)

Clause 24, line 58:

?what = ammonia, ?less = 17031, ?other = water, ?more = 18015

- mass(ammonia, 17031)
- mass(water, 18015)
- ?less must be a number or a date
- ?more must be a number or a date
- 17031 \< 18015

### lighter(water, carbon dioxide)

Clause 24, line 58:

?what = water, ?less = 18015, ?other = carbon dioxide, ?more = 44009

- mass(water, 18015)
- mass(carbon dioxide, 44009)
- ?less must be a number or a date
- ?more must be a number or a date
- 18015 \< 44009

### lighter(water, salt)

Clause 24, line 58:

?what = water, ?less = 18015, ?other = salt, ?more = 58443

- mass(water, 18015)
- mass(salt, 58443)
- ?less must be a number or a date
- ?more must be a number or a date
- 18015 \< 58443

### lighter(water, glucose)

Clause 24, line 58:

?what = water, ?less = 18015, ?other = glucose, ?more = 180156

- mass(water, 18015)
- mass(glucose, 180156)
- ?less must be a number or a date
- ?more must be a number or a date
- 18015 \< 180156

### lighter(carbon dioxide, salt)

Clause 24, line 58:

?what = carbon dioxide, ?less = 44009, ?other = salt, ?more = 58443

- mass(carbon dioxide, 44009)
- mass(salt, 58443)
- ?less must be a number or a date
- ?more must be a number or a date
- 44009 \< 58443

### lighter(carbon dioxide, glucose)

Clause 24, line 58:

?what = carbon dioxide, ?less = 44009, ?other = glucose, ?more = 180156

- mass(carbon dioxide, 44009)
- mass(glucose, 180156)
- ?less must be a number or a date
- ?more must be a number or a date
- 44009 \< 180156

### lighter(methane, carbon dioxide)

Clause 24, line 58:

?what = methane, ?less = 16043, ?other = carbon dioxide, ?more = 44009

- mass(methane, 16043)
- mass(carbon dioxide, 44009)
- ?less must be a number or a date
- ?more must be a number or a date
- 16043 \< 44009

### lighter(methane, ammonia)

Clause 24, line 58:

?what = methane, ?less = 16043, ?other = ammonia, ?more = 17031

- mass(methane, 16043)
- mass(ammonia, 17031)
- ?less must be a number or a date
- ?more must be a number or a date
- 16043 \< 17031

### lighter(methane, salt)

Clause 24, line 58:

?what = methane, ?less = 16043, ?other = salt, ?more = 58443

- mass(methane, 16043)
- mass(salt, 58443)
- ?less must be a number or a date
- ?more must be a number or a date
- 16043 \< 58443

### lighter(methane, glucose)

Clause 24, line 58:

?what = methane, ?less = 16043, ?other = glucose, ?more = 180156

- mass(methane, 16043)
- mass(glucose, 180156)
- ?less must be a number or a date
- ?more must be a number or a date
- 16043 \< 180156

### lighter(ammonia, carbon dioxide)

Clause 24, line 58:

?what = ammonia, ?less = 17031, ?other = carbon dioxide, ?more = 44009

- mass(ammonia, 17031)
- mass(carbon dioxide, 44009)
- ?less must be a number or a date
- ?more must be a number or a date
- 17031 \< 44009

### lighter(ammonia, salt)

Clause 24, line 58:

?what = ammonia, ?less = 17031, ?other = salt, ?more = 58443

- mass(ammonia, 17031)
- mass(salt, 58443)
- ?less must be a number or a date
- ?more must be a number or a date
- 17031 \< 58443

### lighter(ammonia, glucose)

Clause 24, line 58:

?what = ammonia, ?less = 17031, ?other = glucose, ?more = 180156

- mass(ammonia, 17031)
- mass(glucose, 180156)
- ?less must be a number or a date
- ?more must be a number or a date
- 17031 \< 180156

### lighter(salt, glucose)

Clause 24, line 58:

?what = salt, ?less = 58443, ?other = glucose, ?more = 180156

- mass(salt, 58443)
- mass(glucose, 180156)
- ?less must be a number or a date
- ?more must be a number or a date
- 58443 \< 180156

### check 1 holds(water, 18015)

Clause 33, line 75:

?what = water, ?mass = 18015, ?part = ?G, ?element = ?H, `List0` = \[111, 888\], ?all = 999

- mass(water, 18015)
- every ?G for share(?H, water, ?G), ?part must be a number: \[111, 888\]
- 999 = sum(\[111, 888\])
- 999 \<= 1000
- 999 \> 996

### 999 = sum(\[111, 888\])

Clause 224:

`L` = \[111, 888\], `N` = 999

- md:added(\[111, 888\], 0, none, 999)

### check 1 holds(carbon dioxide, 44009)

Clause 33, line 75:

?what = carbon dioxide, ?mass = 44009, ?part = ?G, ?element = ?H, `List0` = \[272, 727\], ?all = 999

- mass(carbon dioxide, 44009)
- every ?G for share(?H, carbon dioxide, ?G), ?part must be a number: \[272, 727\]
- 999 = sum(\[272, 727\])
- 999 \<= 1000
- 999 \> 996

### 999 = sum(\[272, 727\])

Clause 224:

`L` = \[272, 727\], `N` = 999

- md:added(\[272, 727\], 0, none, 999)

### check 1 holds(methane, 16043)

Clause 33, line 75:

?what = methane, ?mass = 16043, ?part = ?G, ?element = ?H, `List0` = \[251, 748\], ?all = 999

- mass(methane, 16043)
- every ?G for share(?H, methane, ?G), ?part must be a number: \[251, 748\]
- 999 = sum(\[251, 748\])
- 999 \<= 1000
- 999 \> 996

### 999 = sum(\[251, 748\])

Clause 224:

`L` = \[251, 748\], `N` = 999

- md:added(\[251, 748\], 0, none, 999)

### check 1 holds(ammonia, 17031)

Clause 33, line 75:

?what = ammonia, ?mass = 17031, ?part = ?G, ?element = ?H, `List0` = \[177, 822\], ?all = 999

- mass(ammonia, 17031)
- every ?G for share(?H, ammonia, ?G), ?part must be a number: \[177, 822\]
- 999 = sum(\[177, 822\])
- 999 \<= 1000
- 999 \> 996

### 999 = sum(\[177, 822\])

Clause 224:

`L` = \[177, 822\], `N` = 999

- md:added(\[177, 822\], 0, none, 999)

### check 1 holds(salt, 58443)

Clause 33, line 75:

?what = salt, ?mass = 58443, ?part = ?G, ?element = ?H, `List0` = \[393, 606\], ?all = 999

- mass(salt, 58443)
- every ?G for share(?H, salt, ?G), ?part must be a number: \[393, 606\]
- 999 = sum(\[393, 606\])
- 999 \<= 1000
- 999 \> 996

### 999 = sum(\[393, 606\])

Clause 224:

`L` = \[393, 606\], `N` = 999

- md:added(\[393, 606\], 0, none, 999)

### check 1 holds(glucose, 180156)

Clause 33, line 75:

?what = glucose, ?mass = 180156, ?part = ?G, ?element = ?H, `List0` = \[67, 400, 532\], ?all = 999

- mass(glucose, 180156)
- every ?G for share(?H, glucose, ?G), ?part must be a number: \[67, 400, 532\]
- 999 = sum(\[67, 400, 532\])
- 999 \<= 1000
- 999 \> 996

### 999 = sum(\[67, 400, 532\])

Clause 224:

`L` = \[67, 400, 532\], `N` = 999

- md:added(\[67, 400, 532\], 0, none, 999)

### check 2 holds(glucose)

Clause 37, line 81:

?what = glucose, ?other = ?I, `List0` = "\[\]", `Total0` = 0, ?other_1 = ?J, `List1` = \[ammonia, carbon dioxide, methane, salt, water\], `Total1` = 5

- heaviest(glucose)
- every ?I for lighter(glucose, ?I): \[\]
- 0 = count(\[\])
- 0 = 0
- every ?J for lighter(?J, glucose): \[ammonia, carbon dioxide, methane, salt, water\]
- 5 = count(\[ammonia, carbon dioxide, methane, salt, water\])
- 5 = 5

## Derived facts

### question 1(?K, ?L)

- question 1(water, 18015)
- question 1(carbon dioxide, 44009)
- question 1(methane, 16043)
- question 1(ammonia, 17031)
- question 1(salt, 58443)
- question 1(glucose, 180156)

### mass(?K, ?L)

- mass(water, 18015)
- mass(carbon dioxide, 44009)
- mass(methane, 16043)
- mass(ammonia, 17031)
- mass(salt, 58443)
- mass(glucose, 180156)

### substance(?K)

- substance(water)
- substance(carbon dioxide)
- substance(methane)
- substance(ammonia)
- substance(salt)
- substance(glucose)

### question 2(?K, ?L)

- question 2(water, 888)
- question 2(carbon dioxide, 727)
- question 2(glucose, 532)

### share(?K, ?L, ?M)

- share(hydrogen, water, 111)
- share(oxygen, water, 888)
- share(carbon, carbon dioxide, 272)
- share(oxygen, carbon dioxide, 727)
- share(carbon, methane, 748)
- share(hydrogen, methane, 251)
- share(nitrogen, ammonia, 822)
- share(hydrogen, ammonia, 177)
- share(sodium, salt, 393)
- share(chlorine, salt, 606)
- share(carbon, glucose, 400)
- share(hydrogen, glucose, 67)
- share(oxygen, glucose, 532)

### question 3(?K)

- question 3(glucose)

### heaviest(?K)

- heaviest(glucose)

### question 4(?K)

- question 4(methane)
- question 4(ammonia)

### lighter(?K, ?L)

- lighter(water, carbon dioxide)
- lighter(water, salt)
- lighter(water, glucose)
- lighter(carbon dioxide, salt)
- lighter(carbon dioxide, glucose)
- lighter(methane, water)
- lighter(methane, carbon dioxide)
- lighter(methane, ammonia)
- lighter(methane, salt)
- lighter(methane, glucose)
- lighter(ammonia, water)
- lighter(ammonia, carbon dioxide)
- lighter(ammonia, salt)
- lighter(ammonia, glucose)
- lighter(salt, glucose)

### check 1 holds(?K, ?L)

- check 1 holds(water, 18015)
- check 1 holds(carbon dioxide, 44009)
- check 1 holds(methane, 16043)
- check 1 holds(ammonia, 17031)
- check 1 holds(salt, 58443)
- check 1 holds(glucose, 180156)

### check 1 fails(?K, ?L)

No answers.

### check 2 holds(?K)

- check 2 holds(glucose)

### check 2 fails(?K)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(water, 18015)
- question 1(carbon dioxide, 44009)
- question 1(methane, 16043)
- question 1(ammonia, 17031)
- question 1(salt, 58443)
- question 1(glucose, 180156)

### mass(?C, ?D)

- mass(water, 18015)
- mass(carbon dioxide, 44009)
- mass(methane, 16043)
- mass(ammonia, 17031)
- mass(salt, 58443)
- mass(glucose, 180156)

### substance(?E)

- substance(water)
- substance(carbon dioxide)
- substance(methane)
- substance(ammonia)
- substance(salt)
- substance(glucose)

### md:number(2)

Yes.

### md:number(1008)

Yes.

### md:is(?F, md:native(`mul(2, 1008)`, \[2, 1008\]))

- md:is(2016, md:native(`mul(2, 1008)`, \[2, 1008\]))

### md:eval(md:native(`mul(2, 1008)`, \[2, 1008\]), ?G)

- md:eval(md:native(`mul(2, 1008)`, \[2, 1008\]), 2016)

### md:all\_native(\[2, 1008\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:number(1)

Yes.

### md:number(15999)

Yes.

### md:is(?F, md:native(`mul(1, 15999)`, \[1, 15999\]))

- md:is(15999, md:native(`mul(1, 15999)`, \[1, 15999\]))

### md:eval(md:native(`mul(1, 15999)`, \[1, 15999\]), ?H)

- md:eval(md:native(`mul(1, 15999)`, \[1, 15999\]), 15999)

### md:all\_native(\[1, 15999\])

Yes.

### md:sum(\[2016, 15999\], ?I)

- md:sum(\[2016, 15999\], 18015)

### md:number(12011)

Yes.

### md:is(?F, md:native(`mul(1, 12011)`, \[1, 12011\]))

- md:is(12011, md:native(`mul(1, 12011)`, \[1, 12011\]))

### md:eval(md:native(`mul(1, 12011)`, \[1, 12011\]), ?J)

- md:eval(md:native(`mul(1, 12011)`, \[1, 12011\]), 12011)

### md:all\_native(\[1, 12011\])

Yes.

### md:is(?F, md:native(`mul(2, 15999)`, \[2, 15999\]))

- md:is(31998, md:native(`mul(2, 15999)`, \[2, 15999\]))

### md:eval(md:native(`mul(2, 15999)`, \[2, 15999\]), ?K)

- md:eval(md:native(`mul(2, 15999)`, \[2, 15999\]), 31998)

### md:all\_native(\[2, 15999\])

Yes.

### md:sum(\[12011, 31998\], ?I)

- md:sum(\[12011, 31998\], 44009)

### md:number(4)

Yes.

### md:is(?F, md:native(`mul(4, 1008)`, \[4, 1008\]))

- md:is(4032, md:native(`mul(4, 1008)`, \[4, 1008\]))

### md:eval(md:native(`mul(4, 1008)`, \[4, 1008\]), ?L)

- md:eval(md:native(`mul(4, 1008)`, \[4, 1008\]), 4032)

### md:all\_native(\[4, 1008\])

Yes.

### md:sum(\[4032, 12011\], ?I)

- md:sum(\[4032, 12011\], 16043)

### md:number(14007)

Yes.

### md:is(?F, md:native(`mul(1, 14007)`, \[1, 14007\]))

- md:is(14007, md:native(`mul(1, 14007)`, \[1, 14007\]))

### md:eval(md:native(`mul(1, 14007)`, \[1, 14007\]), ?M)

- md:eval(md:native(`mul(1, 14007)`, \[1, 14007\]), 14007)

### md:all\_native(\[1, 14007\])

Yes.

### md:number(3)

Yes.

### md:is(?F, md:native(`mul(3, 1008)`, \[3, 1008\]))

- md:is(3024, md:native(`mul(3, 1008)`, \[3, 1008\]))

### md:eval(md:native(`mul(3, 1008)`, \[3, 1008\]), ?N)

- md:eval(md:native(`mul(3, 1008)`, \[3, 1008\]), 3024)

### md:all\_native(\[3, 1008\])

Yes.

### md:sum(\[3024, 14007\], ?I)

- md:sum(\[3024, 14007\], 17031)

### md:number(22990)

Yes.

### md:is(?F, md:native(`mul(1, 22990)`, \[1, 22990\]))

- md:is(22990, md:native(`mul(1, 22990)`, \[1, 22990\]))

### md:eval(md:native(`mul(1, 22990)`, \[1, 22990\]), ?O)

- md:eval(md:native(`mul(1, 22990)`, \[1, 22990\]), 22990)

### md:all\_native(\[1, 22990\])

Yes.

### md:number(35453)

Yes.

### md:is(?F, md:native(`mul(1, 35453)`, \[1, 35453\]))

- md:is(35453, md:native(`mul(1, 35453)`, \[1, 35453\]))

### md:eval(md:native(`mul(1, 35453)`, \[1, 35453\]), ?P)

- md:eval(md:native(`mul(1, 35453)`, \[1, 35453\]), 35453)

### md:all\_native(\[1, 35453\])

Yes.

### md:sum(\[22990, 35453\], ?I)

- md:sum(\[22990, 35453\], 58443)

### md:number(6)

Yes.

### md:is(?F, md:native(`mul(6, 12011)`, \[6, 12011\]))

- md:is(72066, md:native(`mul(6, 12011)`, \[6, 12011\]))

### md:eval(md:native(`mul(6, 12011)`, \[6, 12011\]), ?Q)

- md:eval(md:native(`mul(6, 12011)`, \[6, 12011\]), 72066)

### md:all\_native(\[6, 12011\])

Yes.

### md:number(12)

Yes.

### md:is(?F, md:native(`mul(12, 1008)`, \[12, 1008\]))

- md:is(12096, md:native(`mul(12, 1008)`, \[12, 1008\]))

### md:eval(md:native(`mul(12, 1008)`, \[12, 1008\]), ?R)

- md:eval(md:native(`mul(12, 1008)`, \[12, 1008\]), 12096)

### md:all\_native(\[12, 1008\])

Yes.

### md:is(?F, md:native(`mul(6, 15999)`, \[6, 15999\]))

- md:is(95994, md:native(`mul(6, 15999)`, \[6, 15999\]))

### md:eval(md:native(`mul(6, 15999)`, \[6, 15999\]), ?S)

- md:eval(md:native(`mul(6, 15999)`, \[6, 15999\]), 95994)

### md:all\_native(\[6, 15999\])

Yes.

### md:sum(\[12096, 72066, 95994\], ?I)

- md:sum(\[12096, 72066, 95994\], 180156)

### md:added(\[12096, 72066, 95994\], 0, none, ?T)

- md:added(\[12096, 72066, 95994\], 0, none, 180156)

### md:run(sum, \[12096, 72066, 95994\], ?U, ?V)

No answers.

### md:number(12096)

Yes.

### md:exactly(0, 12096, ?W)

- md:exactly(0, 12096, 12096)

### md:added(\[72066, 95994\], 12096, none, ?X)

- md:added(\[72066, 95994\], 12096, none, 180156)

### md:run(sum, \[72066, 95994\], ?Y, ?Z)

No answers.

### md:number(72066)

Yes.

### md:exactly(12096, 72066, ?A1)

- md:exactly(12096, 72066, 84162)

### md:added(\[95994\], 84162, none, ?B1)

- md:added(\[95994\], 84162, none, 180156)

### md:run(sum, \[95994\], ?C1, ?D1)

No answers.

### md:number(95994)

Yes.

### md:exactly(84162, 95994, ?E1)

- md:exactly(84162, 95994, 180156)

### md:added("\[\]", 180156, none, ?F1)

- md:added("\[\]", 180156, none, 180156)

### md:added(\[22990, 35453\], 0, none, ?G1)

- md:added(\[22990, 35453\], 0, none, 58443)

### md:run(sum, \[22990, 35453\], ?H1, ?I1)

No answers.

### md:exactly(0, 22990, ?J1)

- md:exactly(0, 22990, 22990)

### md:added(\[35453\], 22990, none, ?K1)

- md:added(\[35453\], 22990, none, 58443)

### md:run(sum, \[35453\], ?L1, ?M1)

No answers.

### md:exactly(22990, 35453, ?N1)

- md:exactly(22990, 35453, 58443)

### md:added("\[\]", 58443, none, ?O1)

- md:added("\[\]", 58443, none, 58443)

### md:added(\[3024, 14007\], 0, none, ?P1)

- md:added(\[3024, 14007\], 0, none, 17031)

### md:run(sum, \[3024, 14007\], ?Q1, ?R1)

No answers.

### md:number(3024)

Yes.

### md:exactly(0, 3024, ?S1)

- md:exactly(0, 3024, 3024)

### md:added(\[14007\], 3024, none, ?T1)

- md:added(\[14007\], 3024, none, 17031)

### md:run(sum, \[14007\], ?U1, ?V1)

No answers.

### md:exactly(3024, 14007, ?W1)

- md:exactly(3024, 14007, 17031)

### md:added("\[\]", 17031, none, ?X1)

- md:added("\[\]", 17031, none, 17031)

### md:added(\[4032, 12011\], 0, none, ?Y1)

- md:added(\[4032, 12011\], 0, none, 16043)

### md:run(sum, \[4032, 12011\], ?Z1, ?A2)

No answers.

### md:number(4032)

Yes.

### md:exactly(0, 4032, ?B2)

- md:exactly(0, 4032, 4032)

### md:added(\[12011\], 4032, none, ?C2)

- md:added(\[12011\], 4032, none, 16043)

### md:run(sum, \[12011\], ?D2, ?E2)

No answers.

### md:exactly(4032, 12011, ?F2)

- md:exactly(4032, 12011, 16043)

### md:added("\[\]", 16043, none, ?G2)

- md:added("\[\]", 16043, none, 16043)

### md:added(\[12011, 31998\], 0, none, ?H2)

- md:added(\[12011, 31998\], 0, none, 44009)

### md:run(sum, \[12011, 31998\], ?I2, ?J2)

No answers.

### md:exactly(0, 12011, ?K2)

- md:exactly(0, 12011, 12011)

### md:added(\[31998\], 12011, none, ?L2)

- md:added(\[31998\], 12011, none, 44009)

### md:run(sum, \[31998\], ?M2, ?N2)

No answers.

### md:number(31998)

Yes.

### md:exactly(12011, 31998, ?O2)

- md:exactly(12011, 31998, 44009)

### md:added("\[\]", 44009, none, ?P2)

- md:added("\[\]", 44009, none, 44009)

### md:added(\[2016, 15999\], 0, none, ?Q2)

- md:added(\[2016, 15999\], 0, none, 18015)

### md:run(sum, \[2016, 15999\], ?R2, ?S2)

No answers.

### md:number(2016)

Yes.

### md:exactly(0, 2016, ?T2)

- md:exactly(0, 2016, 2016)

### md:added(\[15999\], 2016, none, ?U2)

- md:added(\[15999\], 2016, none, 18015)

### md:run(sum, \[15999\], ?V2, ?W2)

No answers.

### md:exactly(2016, 15999, ?X2)

- md:exactly(2016, 15999, 18015)

### md:added("\[\]", 18015, none, ?Y2)

- md:added("\[\]", 18015, none, 18015)

### question 2(?Z2, ?A3)

- question 2(water, 888)
- question 2(carbon dioxide, 727)
- question 2(glucose, 532)

### share(oxygen, ?B3, ?C3)

- share(oxygen, water, 888)
- share(oxygen, carbon dioxide, 727)
- share(oxygen, glucose, 532)

### mass(water, ?D3)

- mass(water, 18015)

### md:number(18015)

Yes.

### md:is(?E3, `floor(div(struct('md:native', mul(mul(1000, 2), 1008), [2, 1008]), 18015))`)

- md:is(111, `floor(div(struct('md:native', mul(mul(1000, 2), 1008), [2, 1008]), 18015))`)

### md:eval(`floor(div(struct('md:native', mul(mul(1000, 2), 1008), [2, 1008]), 18015))`, ?F3)

- md:eval(`floor(div(struct('md:native', mul(mul(1000, 2), 1008), [2, 1008]), 18015))`, 111)

### md:eval\_args(\[`div(struct('md:native', mul(mul(1000, 2), 1008), [2, 1008]), 18015)`\], ?G3)

- md:eval\_args(\[`div(struct('md:native', mul(mul(1000, 2), 1008), [2, 1008]), 18015)`\], \[111.90674437968359700249791840133222\])

### md:eval(`div(struct('md:native', mul(mul(1000, 2), 1008), [2, 1008]), 18015)`, ?H3)

- md:eval(`div(struct('md:native', mul(mul(1000, 2), 1008), [2, 1008]), 18015)`, 111.90674437968359700249791840133222)

### md:eval\_args(\[md:native(`mul(mul(1000, 2), 1008)`, \[2, 1008\]), 18015\], ?I3)

- md:eval\_args(\[md:native(`mul(mul(1000, 2), 1008)`, \[2, 1008\]), 18015\], \[2016000, 18015\])

### md:eval(md:native(`mul(mul(1000, 2), 1008)`, \[2, 1008\]), ?J3)

- md:eval(md:native(`mul(mul(1000, 2), 1008)`, \[2, 1008\]), 2016000)

### md:apply(div, \[2016000, 18015\], ?K3)

- md:apply(div, \[2016000, 18015\], 111.90674437968359700249791840133222)

### md:calculate(div, \[2016000, 18015\], ?L3)

- md:calculate(div, \[2016000, 18015\], 111.90674437968359700249791840133222)

### md:srl\_calculate(div, `decimal(2016000, 0)`, `decimal(18015, 0)`, `decimal(M3, N3)`)

- md:srl\_calculate(div, `decimal(2016000, 0)`, `decimal(18015, 0)`, 111.90674437968359700249791840133222)

### md:srl\_decimal\_places(1201, 134400, ?O3)

- md:srl\_decimal\_places(1201, 134400, 32)

### md:srl\_decimal\_factors(1201, 2, 0, ?P3, ?Q3)

- md:srl\_decimal\_factors(1201, 2, 0, 1201, 0)

### md:srl\_decimal\_factors\_(1201, 2, 0, ?R3, ?S3)

- md:srl\_decimal\_factors\_(1201, 2, 0, 1201, 0)

### md:srl\_decimal\_factors(1201, 5, 0, ?T3, ?U3)

- md:srl\_decimal\_factors(1201, 5, 0, 1201, 0)

### md:srl\_decimal\_factors\_(1201, 5, 0, ?V3, ?W3)

- md:srl\_decimal\_factors\_(1201, 5, 0, 1201, 0)

### md:srl\_decimal\_precision(1201, 134400, 1201, 0, 0, ?X3)

- md:srl\_decimal\_precision(1201, 134400, 1201, 0, 0, 32)

### md:srl\_length(\["1", "3", "4", "4", "0", "0"\], ?Y3)

- md:srl\_length(\["1", "3", "4", "4", "0", "0"\], 6)

### md:srl\_length\_(\["1", "3", "4", "4", "0", "0"\], 0, ?Z3)

- md:srl\_length\_(\["1", "3", "4", "4", "0", "0"\], 0, 6)

### md:srl\_length\_(\["3", "4", "4", "0", "0"\], 1, ?A4)

- md:srl\_length\_(\["3", "4", "4", "0", "0"\], 1, 6)

### md:srl\_length\_(\["4", "4", "0", "0"\], 2, ?B4)

- md:srl\_length\_(\["4", "4", "0", "0"\], 2, 6)

### md:srl\_length\_(\["4", "0", "0"\], 3, ?C4)

- md:srl\_length\_(\["4", "0", "0"\], 3, 6)

### md:srl\_length\_(\["0", "0"\], 4, ?D4)

- md:srl\_length\_(\["0", "0"\], 4, 6)

### md:srl\_length\_(\["0"\], 5, ?E4)

- md:srl\_length\_(\["0"\], 5, 6)

### md:srl\_length\_("\[\]", 6, ?F4)

- md:srl\_length\_("\[\]", 6, 6)

### md:srl\_length(\["1", "2", "0", "1"\], ?G4)

- md:srl\_length(\["1", "2", "0", "1"\], 4)

### md:srl\_length\_(\["1", "2", "0", "1"\], 0, ?H4)

- md:srl\_length\_(\["1", "2", "0", "1"\], 0, 4)

### md:srl\_length\_(\["2", "0", "1"\], 1, ?I4)

- md:srl\_length\_(\["2", "0", "1"\], 1, 4)

### md:srl\_length\_(\["0", "1"\], 2, ?J4)

- md:srl\_length\_(\["0", "1"\], 2, 4)

### md:srl\_length\_(\["1"\], 3, ?K4)

- md:srl\_length\_(\["1"\], 3, 4)

### md:srl\_length\_("\[\]", 4, ?L4)

- md:srl\_length\_("\[\]", 4, 4)

### md:srl\_decimal\_round(11190674437968359700249791840133222, 378, 1201, ?M4)

- md:srl\_decimal\_round(11190674437968359700249791840133222, 378, 1201, 11190674437968359700249791840133222)

### md:srl\_decimal\_round\_(-445, 11190674437968359700249791840133222, ?N4)

- md:srl\_decimal\_round\_(-445, 11190674437968359700249791840133222, 11190674437968359700249791840133222)

### md:srl\_decimal\_quotient\_sign(2016000, 18015, 11190674437968359700249791840133222, ?O4)

- md:srl\_decimal\_quotient\_sign(2016000, 18015, 11190674437968359700249791840133222, 11190674437968359700249791840133222)

### md:srl\_float\_operand(`decimal(2016000, 0)`)

No.

### md:shortest(11190674437968359700249791840133222, 32, ?P4)

- md:shortest(11190674437968359700249791840133222, 32, 111.90674437968359700249791840133222)

### md:apply(floor, \[111.90674437968359700249791840133222\], ?Q4)

- md:apply(floor, \[111.90674437968359700249791840133222\], 111)

### md:calculate(floor, \[111.90674437968359700249791840133222\], ?R4)

- md:calculate(floor, \[111.90674437968359700249791840133222\], 111)

### md:srl\_unary(floor, 111.90674437968359700249791840133222, ?S4)

- md:srl\_unary(floor, 111.90674437968359700249791840133222, 111)

### md:srl\_float\_operand(111.90674437968359700249791840133222)

No.

### md:is(?E3, `floor(div(struct('md:native', mul(mul(1000, 1), 15999), [1, 15999]), 18015))`)

- md:is(888, `floor(div(struct('md:native', mul(mul(1000, 1), 15999), [1, 15999]), 18015))`)

### md:eval(`floor(div(struct('md:native', mul(mul(1000, 1), 15999), [1, 15999]), 18015))`, ?T4)

- md:eval(`floor(div(struct('md:native', mul(mul(1000, 1), 15999), [1, 15999]), 18015))`, 888)

### md:eval\_args(\[`div(struct('md:native', mul(mul(1000, 1), 15999), [1, 15999]), 18015)`\], ?U4)

- md:eval\_args(\[`div(struct('md:native', mul(mul(1000, 1), 15999), [1, 15999]), 18015)`\], \[888.0932556203164029975020815986678\])

### md:eval(`div(struct('md:native', mul(mul(1000, 1), 15999), [1, 15999]), 18015)`, ?V4)

- md:eval(`div(struct('md:native', mul(mul(1000, 1), 15999), [1, 15999]), 18015)`, 888.0932556203164029975020815986678)

### md:eval\_args(\[md:native(`mul(mul(1000, 1), 15999)`, \[1, 15999\]), 18015\], ?W4)

- md:eval\_args(\[md:native(`mul(mul(1000, 1), 15999)`, \[1, 15999\]), 18015\], \[15999000, 18015\])

### md:eval(md:native(`mul(mul(1000, 1), 15999)`, \[1, 15999\]), ?X4)

- md:eval(md:native(`mul(mul(1000, 1), 15999)`, \[1, 15999\]), 15999000)

### md:apply(div, \[15999000, 18015\], ?Y4)

- md:apply(div, \[15999000, 18015\], 888.0932556203164029975020815986678)

### md:calculate(div, \[15999000, 18015\], ?Z4)

- md:calculate(div, \[15999000, 18015\], 888.0932556203164029975020815986678)

### md:srl\_calculate(div, `decimal(15999000, 0)`, `decimal(18015, 0)`, `decimal(A5, B5)`)

- md:srl\_calculate(div, `decimal(15999000, 0)`, `decimal(18015, 0)`, 888.0932556203164029975020815986678)

### md:srl\_decimal\_places(1201, 1066600, ?C5)

- md:srl\_decimal\_places(1201, 1066600, 31)

### md:srl\_decimal\_precision(1201, 1066600, 1201, 0, 0, ?D5)

- md:srl\_decimal\_precision(1201, 1066600, 1201, 0, 0, 31)

### md:srl\_length(\["1", "0", "6", "6", "6", "0", "0"\], ?E5)

- md:srl\_length(\["1", "0", "6", "6", "6", "0", "0"\], 7)

### md:srl\_length\_(\["1", "0", "6", "6", "6", "0", "0"\], 0, ?F5)

- md:srl\_length\_(\["1", "0", "6", "6", "6", "0", "0"\], 0, 7)

### md:srl\_length\_(\["0", "6", "6", "6", "0", "0"\], 1, ?G5)

- md:srl\_length\_(\["0", "6", "6", "6", "0", "0"\], 1, 7)

### md:srl\_length\_(\["6", "6", "6", "0", "0"\], 2, ?H5)

- md:srl\_length\_(\["6", "6", "6", "0", "0"\], 2, 7)

### md:srl\_length\_(\["6", "6", "0", "0"\], 3, ?I5)

- md:srl\_length\_(\["6", "6", "0", "0"\], 3, 7)

### md:srl\_length\_(\["6", "0", "0"\], 4, ?J5)

- md:srl\_length\_(\["6", "0", "0"\], 4, 7)

### md:srl\_length\_(\["0", "0"\], 5, ?K5)

- md:srl\_length\_(\["0", "0"\], 5, 7)

### md:srl\_length\_(\["0"\], 6, ?L5)

- md:srl\_length\_(\["0"\], 6, 7)

### md:srl\_length\_("\[\]", 7, ?M5)

- md:srl\_length\_("\[\]", 7, 7)

### md:srl\_decimal\_round(8880932556203164029975020815986677, 923, 1201, ?N5)

- md:srl\_decimal\_round(8880932556203164029975020815986677, 923, 1201, 8880932556203164029975020815986678)

### md:srl\_decimal\_round\_(645, 8880932556203164029975020815986677, ?O5)

- md:srl\_decimal\_round\_(645, 8880932556203164029975020815986677, 8880932556203164029975020815986678)

### md:srl\_decimal\_quotient\_sign(15999000, 18015, 8880932556203164029975020815986678, ?P5)

- md:srl\_decimal\_quotient\_sign(15999000, 18015, 8880932556203164029975020815986678, 8880932556203164029975020815986678)

### md:srl\_float\_operand(`decimal(15999000, 0)`)

No.

### md:shortest(8880932556203164029975020815986678, 31, ?Q5)

- md:shortest(8880932556203164029975020815986678, 31, 888.0932556203164029975020815986678)

### md:apply(floor, \[888.0932556203164029975020815986678\], ?R5)

- md:apply(floor, \[888.0932556203164029975020815986678\], 888)

### md:calculate(floor, \[888.0932556203164029975020815986678\], ?S5)

- md:calculate(floor, \[888.0932556203164029975020815986678\], 888)

### md:srl\_unary(floor, 888.0932556203164029975020815986678, ?T5)

- md:srl\_unary(floor, 888.0932556203164029975020815986678, 888)

### md:srl\_float\_operand(888.0932556203164029975020815986678)

No.

### mass(carbon dioxide, ?D3)

- mass(carbon dioxide, 44009)

### md:number(44009)

Yes.

### md:is(?E3, `floor(div(struct('md:native', mul(mul(1000, 1), 12011), [1, 12011]), 44009))`)

- md:is(272, `floor(div(struct('md:native', mul(mul(1000, 1), 12011), [1, 12011]), 44009))`)

### md:eval(`floor(div(struct('md:native', mul(mul(1000, 1), 12011), [1, 12011]), 44009))`, ?U5)

- md:eval(`floor(div(struct('md:native', mul(mul(1000, 1), 12011), [1, 12011]), 44009))`, 272)

### md:eval\_args(\[`div(struct('md:native', mul(mul(1000, 1), 12011), [1, 12011]), 44009)`\], ?V5)

- md:eval\_args(\[`div(struct('md:native', mul(mul(1000, 1), 12011), [1, 12011]), 44009)`\], \[272.9214478856597514144834011224977\])

### md:eval(`div(struct('md:native', mul(mul(1000, 1), 12011), [1, 12011]), 44009)`, ?W5)

- md:eval(`div(struct('md:native', mul(mul(1000, 1), 12011), [1, 12011]), 44009)`, 272.9214478856597514144834011224977)

### md:eval\_args(\[md:native(`mul(mul(1000, 1), 12011)`, \[1, 12011\]), 44009\], ?X5)

- md:eval\_args(\[md:native(`mul(mul(1000, 1), 12011)`, \[1, 12011\]), 44009\], \[12011000, 44009\])

### md:eval(md:native(`mul(mul(1000, 1), 12011)`, \[1, 12011\]), ?Y5)

- md:eval(md:native(`mul(mul(1000, 1), 12011)`, \[1, 12011\]), 12011000)

### md:apply(div, \[12011000, 44009\], ?Z5)

- md:apply(div, \[12011000, 44009\], 272.9214478856597514144834011224977)

### md:calculate(div, \[12011000, 44009\], ?A6)

- md:calculate(div, \[12011000, 44009\], 272.9214478856597514144834011224977)

### md:srl\_calculate(div, `decimal(12011000, 0)`, `decimal(44009, 0)`, `decimal(B6, C6)`)

- md:srl\_calculate(div, `decimal(12011000, 0)`, `decimal(44009, 0)`, 272.9214478856597514144834011224977)

### md:srl\_decimal\_places(44009, 12011000, ?D6)

- md:srl\_decimal\_places(44009, 12011000, 31)

### md:srl\_decimal\_factors(44009, 2, 0, ?E6, ?F6)

- md:srl\_decimal\_factors(44009, 2, 0, 44009, 0)

### md:srl\_decimal\_factors\_(44009, 2, 0, ?G6, ?H6)

- md:srl\_decimal\_factors\_(44009, 2, 0, 44009, 0)

### md:srl\_decimal\_factors(44009, 5, 0, ?I6, ?J6)

- md:srl\_decimal\_factors(44009, 5, 0, 44009, 0)

### md:srl\_decimal\_factors\_(44009, 5, 0, ?K6, ?L6)

- md:srl\_decimal\_factors\_(44009, 5, 0, 44009, 0)

### md:srl\_decimal\_precision(44009, 12011000, 44009, 0, 0, ?M6)

- md:srl\_decimal\_precision(44009, 12011000, 44009, 0, 0, 31)

### md:srl\_length(\["1", "2", "0", "1", "1", "0", "0", "0"\], ?N6)

- md:srl\_length(\["1", "2", "0", "1", "1", "0", "0", "0"\], 8)

### md:srl\_length\_(\["1", "2", "0", "1", "1", "0", "0", "0"\], 0, ?O6)

- md:srl\_length\_(\["1", "2", "0", "1", "1", "0", "0", "0"\], 0, 8)

### md:srl\_length\_(\["2", "0", "1", "1", "0", "0", "0"\], 1, ?P6)

- md:srl\_length\_(\["2", "0", "1", "1", "0", "0", "0"\], 1, 8)

### md:srl\_length\_(\["0", "1", "1", "0", "0", "0"\], 2, ?Q6)

- md:srl\_length\_(\["0", "1", "1", "0", "0", "0"\], 2, 8)

### md:srl\_length\_(\["1", "1", "0", "0", "0"\], 3, ?R6)

- md:srl\_length\_(\["1", "1", "0", "0", "0"\], 3, 8)

### md:srl\_length\_(\["1", "0", "0", "0"\], 4, ?S6)

- md:srl\_length\_(\["1", "0", "0", "0"\], 4, 8)

### md:srl\_length\_(\["0", "0", "0"\], 5, ?T6)

- md:srl\_length\_(\["0", "0", "0"\], 5, 8)

### md:srl\_length\_(\["0", "0"\], 6, ?U6)

- md:srl\_length\_(\["0", "0"\], 6, 8)

### md:srl\_length\_(\["0"\], 7, ?V6)

- md:srl\_length\_(\["0"\], 7, 8)

### md:srl\_length\_("\[\]", 8, ?W6)

- md:srl\_length\_("\[\]", 8, 8)

### md:srl\_length(\["4", "4", "0", "0", "9"\], ?X6)

- md:srl\_length(\["4", "4", "0", "0", "9"\], 5)

### md:srl\_length\_(\["4", "4", "0", "0", "9"\], 0, ?Y6)

- md:srl\_length\_(\["4", "4", "0", "0", "9"\], 0, 5)

### md:srl\_length\_(\["4", "0", "0", "9"\], 1, ?Z6)

- md:srl\_length\_(\["4", "0", "0", "9"\], 1, 5)

### md:srl\_length\_(\["0", "0", "9"\], 2, ?A7)

- md:srl\_length\_(\["0", "0", "9"\], 2, 5)

### md:srl\_length\_(\["0", "9"\], 3, ?B7)

- md:srl\_length\_(\["0", "9"\], 3, 5)

### md:srl\_length\_(\["9"\], 4, ?C7)

- md:srl\_length\_(\["9"\], 4, 5)

### md:srl\_length\_("\[\]", 5, ?D7)

- md:srl\_length\_("\[\]", 5, 5)

### md:srl\_decimal\_round(2729214478856597514144834011224976, 31216, 44009, ?E7)

- md:srl\_decimal\_round(2729214478856597514144834011224976, 31216, 44009, 2729214478856597514144834011224977)

### md:srl\_decimal\_round\_(18423, 2729214478856597514144834011224976, ?F7)

- md:srl\_decimal\_round\_(18423, 2729214478856597514144834011224976, 2729214478856597514144834011224977)

### md:srl\_decimal\_quotient\_sign(12011000, 44009, 2729214478856597514144834011224977, ?G7)

- md:srl\_decimal\_quotient\_sign(12011000, 44009, 2729214478856597514144834011224977, 2729214478856597514144834011224977)

### md:srl\_float\_operand(`decimal(12011000, 0)`)

No.

### md:shortest(2729214478856597514144834011224977, 31, ?H7)

- md:shortest(2729214478856597514144834011224977, 31, 272.9214478856597514144834011224977)

### md:apply(floor, \[272.9214478856597514144834011224977\], ?I7)

- md:apply(floor, \[272.9214478856597514144834011224977\], 272)

### md:calculate(floor, \[272.9214478856597514144834011224977\], ?J7)

- md:calculate(floor, \[272.9214478856597514144834011224977\], 272)

### md:srl\_unary(floor, 272.9214478856597514144834011224977, ?K7)

- md:srl\_unary(floor, 272.9214478856597514144834011224977, 272)

### md:srl\_float\_operand(272.9214478856597514144834011224977)

No.

### md:is(?E3, `floor(div(struct('md:native', mul(mul(1000, 2), 15999), [2, 15999]), 44009))`)

- md:is(727, `floor(div(struct('md:native', mul(mul(1000, 2), 15999), [2, 15999]), 44009))`)

### md:eval(`floor(div(struct('md:native', mul(mul(1000, 2), 15999), [2, 15999]), 44009))`, ?L7)

- md:eval(`floor(div(struct('md:native', mul(mul(1000, 2), 15999), [2, 15999]), 44009))`, 727)

### md:eval\_args(\[`div(struct('md:native', mul(mul(1000, 2), 15999), [2, 15999]), 44009)`\], ?M7)

- md:eval\_args(\[`div(struct('md:native', mul(mul(1000, 2), 15999), [2, 15999]), 44009)`\], \[727.0785521143402485855165988775023\])

### md:eval(`div(struct('md:native', mul(mul(1000, 2), 15999), [2, 15999]), 44009)`, ?N7)

- md:eval(`div(struct('md:native', mul(mul(1000, 2), 15999), [2, 15999]), 44009)`, 727.0785521143402485855165988775023)

### md:eval\_args(\[md:native(`mul(mul(1000, 2), 15999)`, \[2, 15999\]), 44009\], ?O7)

- md:eval\_args(\[md:native(`mul(mul(1000, 2), 15999)`, \[2, 15999\]), 44009\], \[31998000, 44009\])

### md:eval(md:native(`mul(mul(1000, 2), 15999)`, \[2, 15999\]), ?P7)

- md:eval(md:native(`mul(mul(1000, 2), 15999)`, \[2, 15999\]), 31998000)

### md:apply(div, \[31998000, 44009\], ?Q7)

- md:apply(div, \[31998000, 44009\], 727.0785521143402485855165988775023)

### md:calculate(div, \[31998000, 44009\], ?R7)

- md:calculate(div, \[31998000, 44009\], 727.0785521143402485855165988775023)

### md:srl\_calculate(div, `decimal(31998000, 0)`, `decimal(44009, 0)`, `decimal(S7, T7)`)

- md:srl\_calculate(div, `decimal(31998000, 0)`, `decimal(44009, 0)`, 727.0785521143402485855165988775023)

### md:srl\_decimal\_places(44009, 31998000, ?U7)

- md:srl\_decimal\_places(44009, 31998000, 31)

### md:srl\_decimal\_precision(44009, 31998000, 44009, 0, 0, ?V7)

- md:srl\_decimal\_precision(44009, 31998000, 44009, 0, 0, 31)

### md:srl\_length(\["3", "1", "9", "9", "8", "0", "0", "0"\], ?W7)

- md:srl\_length(\["3", "1", "9", "9", "8", "0", "0", "0"\], 8)

### md:srl\_length\_(\["3", "1", "9", "9", "8", "0", "0", "0"\], 0, ?X7)

- md:srl\_length\_(\["3", "1", "9", "9", "8", "0", "0", "0"\], 0, 8)

### md:srl\_length\_(\["1", "9", "9", "8", "0", "0", "0"\], 1, ?Y7)

- md:srl\_length\_(\["1", "9", "9", "8", "0", "0", "0"\], 1, 8)

### md:srl\_length\_(\["9", "9", "8", "0", "0", "0"\], 2, ?Z7)

- md:srl\_length\_(\["9", "9", "8", "0", "0", "0"\], 2, 8)

### md:srl\_length\_(\["9", "8", "0", "0", "0"\], 3, ?A8)

- md:srl\_length\_(\["9", "8", "0", "0", "0"\], 3, 8)

### md:srl\_length\_(\["8", "0", "0", "0"\], 4, ?B8)

- md:srl\_length\_(\["8", "0", "0", "0"\], 4, 8)

### md:srl\_decimal\_round(7270785521143402485855165988775023, 12793, 44009, ?C8)

- md:srl\_decimal\_round(7270785521143402485855165988775023, 12793, 44009, 7270785521143402485855165988775023)

### md:srl\_decimal\_round\_(-18423, 7270785521143402485855165988775023, ?D8)

- md:srl\_decimal\_round\_(-18423, 7270785521143402485855165988775023, 7270785521143402485855165988775023)

### md:srl\_decimal\_quotient\_sign(31998000, 44009, 7270785521143402485855165988775023, ?E8)

- md:srl\_decimal\_quotient\_sign(31998000, 44009, 7270785521143402485855165988775023, 7270785521143402485855165988775023)

### md:srl\_float\_operand(`decimal(31998000, 0)`)

No.

### md:shortest(7270785521143402485855165988775023, 31, ?F8)

- md:shortest(7270785521143402485855165988775023, 31, 727.0785521143402485855165988775023)

### md:apply(floor, \[727.0785521143402485855165988775023\], ?G8)

- md:apply(floor, \[727.0785521143402485855165988775023\], 727)

### md:calculate(floor, \[727.0785521143402485855165988775023\], ?H8)

- md:calculate(floor, \[727.0785521143402485855165988775023\], 727)

### md:srl\_unary(floor, 727.0785521143402485855165988775023, ?I8)

- md:srl\_unary(floor, 727.0785521143402485855165988775023, 727)

### md:srl\_float\_operand(727.0785521143402485855165988775023)

No.

### mass(methane, ?D3)

- mass(methane, 16043)

### md:number(16043)

Yes.

### md:is(?E3, `floor(div(struct('md:native', mul(mul(1000, 1), 12011), [1, 12011]), 16043))`)

- md:is(748, `floor(div(struct('md:native', mul(mul(1000, 1), 12011), [1, 12011]), 16043))`)

### md:eval(`floor(div(struct('md:native', mul(mul(1000, 1), 12011), [1, 12011]), 16043))`, ?J8)

- md:eval(`floor(div(struct('md:native', mul(mul(1000, 1), 12011), [1, 12011]), 16043))`, 748)

### md:eval\_args(\[`div(struct('md:native', mul(mul(1000, 1), 12011), [1, 12011]), 16043)`\], ?K8)

- md:eval\_args(\[`div(struct('md:native', mul(mul(1000, 1), 12011), [1, 12011]), 16043)`\], \[748.6754347690581562051985289534376\])

### md:eval(`div(struct('md:native', mul(mul(1000, 1), 12011), [1, 12011]), 16043)`, ?L8)

- md:eval(`div(struct('md:native', mul(mul(1000, 1), 12011), [1, 12011]), 16043)`, 748.6754347690581562051985289534376)

### md:eval\_args(\[md:native(`mul(mul(1000, 1), 12011)`, \[1, 12011\]), 16043\], ?M8)

- md:eval\_args(\[md:native(`mul(mul(1000, 1), 12011)`, \[1, 12011\]), 16043\], \[12011000, 16043\])

### md:apply(div, \[12011000, 16043\], ?N8)

- md:apply(div, \[12011000, 16043\], 748.6754347690581562051985289534376)

### md:calculate(div, \[12011000, 16043\], ?O8)

- md:calculate(div, \[12011000, 16043\], 748.6754347690581562051985289534376)

### md:srl\_calculate(div, `decimal(12011000, 0)`, `decimal(16043, 0)`, `decimal(P8, Q8)`)

- md:srl\_calculate(div, `decimal(12011000, 0)`, `decimal(16043, 0)`, 748.6754347690581562051985289534376)

### md:srl\_decimal\_places(16043, 12011000, ?R8)

- md:srl\_decimal\_places(16043, 12011000, 31)

### md:srl\_decimal\_factors(16043, 2, 0, ?S8, ?T8)

- md:srl\_decimal\_factors(16043, 2, 0, 16043, 0)

### md:srl\_decimal\_factors\_(16043, 2, 0, ?U8, ?V8)

- md:srl\_decimal\_factors\_(16043, 2, 0, 16043, 0)

### md:srl\_decimal\_factors(16043, 5, 0, ?W8, ?X8)

- md:srl\_decimal\_factors(16043, 5, 0, 16043, 0)

### md:srl\_decimal\_factors\_(16043, 5, 0, ?Y8, ?Z8)

- md:srl\_decimal\_factors\_(16043, 5, 0, 16043, 0)

### md:srl\_decimal\_precision(16043, 12011000, 16043, 0, 0, ?A9)

- md:srl\_decimal\_precision(16043, 12011000, 16043, 0, 0, 31)

### md:srl\_length(\["1", "6", "0", "4", "3"\], ?B9)

- md:srl\_length(\["1", "6", "0", "4", "3"\], 5)

### md:srl\_length\_(\["1", "6", "0", "4", "3"\], 0, ?C9)

- md:srl\_length\_(\["1", "6", "0", "4", "3"\], 0, 5)

### md:srl\_length\_(\["6", "0", "4", "3"\], 1, ?D9)

- md:srl\_length\_(\["6", "0", "4", "3"\], 1, 5)

### md:srl\_length\_(\["0", "4", "3"\], 2, ?E9)

- md:srl\_length\_(\["0", "4", "3"\], 2, 5)

### md:srl\_length\_(\["4", "3"\], 3, ?F9)

- md:srl\_length\_(\["4", "3"\], 3, 5)

### md:srl\_length\_(\["3"\], 4, ?G9)

- md:srl\_length\_(\["3"\], 4, 5)

### md:srl\_decimal\_round(7486754347690581562051985289534376, 5832, 16043, ?H9)

- md:srl\_decimal\_round(7486754347690581562051985289534376, 5832, 16043, 7486754347690581562051985289534376)

### md:srl\_decimal\_round\_(-4379, 7486754347690581562051985289534376, ?I9)

- md:srl\_decimal\_round\_(-4379, 7486754347690581562051985289534376, 7486754347690581562051985289534376)

### md:srl\_decimal\_quotient\_sign(12011000, 16043, 7486754347690581562051985289534376, ?J9)

- md:srl\_decimal\_quotient\_sign(12011000, 16043, 7486754347690581562051985289534376, 7486754347690581562051985289534376)

### md:shortest(7486754347690581562051985289534376, 31, ?K9)

- md:shortest(7486754347690581562051985289534376, 31, 748.6754347690581562051985289534376)

### md:apply(floor, \[748.6754347690581562051985289534376\], ?L9)

- md:apply(floor, \[748.6754347690581562051985289534376\], 748)

### md:calculate(floor, \[748.6754347690581562051985289534376\], ?M9)

- md:calculate(floor, \[748.6754347690581562051985289534376\], 748)

### md:srl\_unary(floor, 748.6754347690581562051985289534376, ?N9)

- md:srl\_unary(floor, 748.6754347690581562051985289534376, 748)

### md:srl\_float\_operand(748.6754347690581562051985289534376)

No.

### md:is(?E3, `floor(div(struct('md:native', mul(mul(1000, 4), 1008), [4, 1008]), 16043))`)

- md:is(251, `floor(div(struct('md:native', mul(mul(1000, 4), 1008), [4, 1008]), 16043))`)

### md:eval(`floor(div(struct('md:native', mul(mul(1000, 4), 1008), [4, 1008]), 16043))`, ?O9)

- md:eval(`floor(div(struct('md:native', mul(mul(1000, 4), 1008), [4, 1008]), 16043))`, 251)

### md:eval\_args(\[`div(struct('md:native', mul(mul(1000, 4), 1008), [4, 1008]), 16043)`\], ?P9)

- md:eval\_args(\[`div(struct('md:native', mul(mul(1000, 4), 1008), [4, 1008]), 16043)`\], \[251.32456523094184379480147104656236\])

### md:eval(`div(struct('md:native', mul(mul(1000, 4), 1008), [4, 1008]), 16043)`, ?Q9)

- md:eval(`div(struct('md:native', mul(mul(1000, 4), 1008), [4, 1008]), 16043)`, 251.32456523094184379480147104656236)

### md:eval\_args(\[md:native(`mul(mul(1000, 4), 1008)`, \[4, 1008\]), 16043\], ?R9)

- md:eval\_args(\[md:native(`mul(mul(1000, 4), 1008)`, \[4, 1008\]), 16043\], \[4032000, 16043\])

### md:eval(md:native(`mul(mul(1000, 4), 1008)`, \[4, 1008\]), ?S9)

- md:eval(md:native(`mul(mul(1000, 4), 1008)`, \[4, 1008\]), 4032000)

### md:apply(div, \[4032000, 16043\], ?T9)

- md:apply(div, \[4032000, 16043\], 251.32456523094184379480147104656236)

### md:calculate(div, \[4032000, 16043\], ?U9)

- md:calculate(div, \[4032000, 16043\], 251.32456523094184379480147104656236)

### md:srl\_calculate(div, `decimal(4032000, 0)`, `decimal(16043, 0)`, `decimal(V9, W9)`)

- md:srl\_calculate(div, `decimal(4032000, 0)`, `decimal(16043, 0)`, 251.32456523094184379480147104656236)

### md:srl\_decimal\_places(16043, 4032000, ?X9)

- md:srl\_decimal\_places(16043, 4032000, 32)

### md:srl\_decimal\_precision(16043, 4032000, 16043, 0, 0, ?Y9)

- md:srl\_decimal\_precision(16043, 4032000, 16043, 0, 0, 32)

### md:srl\_length(\["4", "0", "3", "2", "0", "0", "0"\], ?Z9)

- md:srl\_length(\["4", "0", "3", "2", "0", "0", "0"\], 7)

### md:srl\_length\_(\["4", "0", "3", "2", "0", "0", "0"\], 0, ?A10)

- md:srl\_length\_(\["4", "0", "3", "2", "0", "0", "0"\], 0, 7)

### md:srl\_length\_(\["0", "3", "2", "0", "0", "0"\], 1, ?B10)

- md:srl\_length\_(\["0", "3", "2", "0", "0", "0"\], 1, 7)

### md:srl\_length\_(\["3", "2", "0", "0", "0"\], 2, ?C10)

- md:srl\_length\_(\["3", "2", "0", "0", "0"\], 2, 7)

### md:srl\_length\_(\["2", "0", "0", "0"\], 3, ?D10)

- md:srl\_length\_(\["2", "0", "0", "0"\], 3, 7)

### md:srl\_length\_(\["0", "0", "0"\], 4, ?E10)

- md:srl\_length\_(\["0", "0", "0"\], 4, 7)

### md:srl\_decimal\_round(25132456523094184379480147104656236, 5852, 16043, ?F10)

- md:srl\_decimal\_round(25132456523094184379480147104656236, 5852, 16043, 25132456523094184379480147104656236)

### md:srl\_decimal\_round\_(-4339, 25132456523094184379480147104656236, ?G10)

- md:srl\_decimal\_round\_(-4339, 25132456523094184379480147104656236, 25132456523094184379480147104656236)

### md:srl\_decimal\_quotient\_sign(4032000, 16043, 25132456523094184379480147104656236, ?H10)

- md:srl\_decimal\_quotient\_sign(4032000, 16043, 25132456523094184379480147104656236, 25132456523094184379480147104656236)

### md:srl\_float\_operand(`decimal(4032000, 0)`)

No.

### md:shortest(25132456523094184379480147104656236, 32, ?I10)

- md:shortest(25132456523094184379480147104656236, 32, 251.32456523094184379480147104656236)

### md:apply(floor, \[251.32456523094184379480147104656236\], ?J10)

- md:apply(floor, \[251.32456523094184379480147104656236\], 251)

### md:calculate(floor, \[251.32456523094184379480147104656236\], ?K10)

- md:calculate(floor, \[251.32456523094184379480147104656236\], 251)

### md:srl\_unary(floor, 251.32456523094184379480147104656236, ?L10)

- md:srl\_unary(floor, 251.32456523094184379480147104656236, 251)

### md:srl\_float\_operand(251.32456523094184379480147104656236)

No.

### mass(ammonia, ?D3)

- mass(ammonia, 17031)

### md:number(17031)

Yes.

### md:is(?E3, `floor(div(struct('md:native', mul(mul(1000, 1), 14007), [1, 14007]), 17031))`)

- md:is(822, `floor(div(struct('md:native', mul(mul(1000, 1), 14007), [1, 14007]), 17031))`)

### md:eval(`floor(div(struct('md:native', mul(mul(1000, 1), 14007), [1, 14007]), 17031))`, ?M10)

- md:eval(`floor(div(struct('md:native', mul(mul(1000, 1), 14007), [1, 14007]), 17031))`, 822)

### md:eval\_args(\[`div(struct('md:native', mul(mul(1000, 1), 14007), [1, 14007]), 17031)`\], ?N10)

- md:eval\_args(\[`div(struct('md:native', mul(mul(1000, 1), 14007), [1, 14007]), 17031)`\], \[822.44143033292231812577065351418\])

### md:eval(`div(struct('md:native', mul(mul(1000, 1), 14007), [1, 14007]), 17031)`, ?O10)

- md:eval(`div(struct('md:native', mul(mul(1000, 1), 14007), [1, 14007]), 17031)`, 822.44143033292231812577065351418)

### md:eval\_args(\[md:native(`mul(mul(1000, 1), 14007)`, \[1, 14007\]), 17031\], ?P10)

- md:eval\_args(\[md:native(`mul(mul(1000, 1), 14007)`, \[1, 14007\]), 17031\], \[14007000, 17031\])

### md:eval(md:native(`mul(mul(1000, 1), 14007)`, \[1, 14007\]), ?Q10)

- md:eval(md:native(`mul(mul(1000, 1), 14007)`, \[1, 14007\]), 14007000)

### md:apply(div, \[14007000, 17031\], ?R10)

- md:apply(div, \[14007000, 17031\], 822.44143033292231812577065351418)

### md:calculate(div, \[14007000, 17031\], ?S10)

- md:calculate(div, \[14007000, 17031\], 822.44143033292231812577065351418)

### md:srl\_calculate(div, `decimal(14007000, 0)`, `decimal(17031, 0)`, `decimal(T10, U10)`)

- md:srl\_calculate(div, `decimal(14007000, 0)`, `decimal(17031, 0)`, `decimal(8224414303329223181257706535141800, 31)`)

### md:srl\_decimal\_places(811, 667000, ?V10)

- md:srl\_decimal\_places(811, 667000, 31)

### md:srl\_decimal\_factors(811, 2, 0, ?W10, ?X10)

- md:srl\_decimal\_factors(811, 2, 0, 811, 0)

### md:srl\_decimal\_factors\_(811, 2, 0, ?Y10, ?Z10)

- md:srl\_decimal\_factors\_(811, 2, 0, 811, 0)

### md:srl\_decimal\_factors(811, 5, 0, ?A11, ?B11)

- md:srl\_decimal\_factors(811, 5, 0, 811, 0)

### md:srl\_decimal\_factors\_(811, 5, 0, ?C11, ?D11)

- md:srl\_decimal\_factors\_(811, 5, 0, 811, 0)

### md:srl\_decimal\_precision(811, 667000, 811, 0, 0, ?E11)

- md:srl\_decimal\_precision(811, 667000, 811, 0, 0, 31)

### md:srl\_length(\["6", "6", "7", "0", "0", "0"\], ?F11)

- md:srl\_length(\["6", "6", "7", "0", "0", "0"\], 6)

### md:srl\_length\_(\["6", "6", "7", "0", "0", "0"\], 0, ?G11)

- md:srl\_length\_(\["6", "6", "7", "0", "0", "0"\], 0, 6)

### md:srl\_length\_(\["6", "7", "0", "0", "0"\], 1, ?H11)

- md:srl\_length\_(\["6", "7", "0", "0", "0"\], 1, 6)

### md:srl\_length\_(\["7", "0", "0", "0"\], 2, ?I11)

- md:srl\_length\_(\["7", "0", "0", "0"\], 2, 6)

### md:srl\_length\_(\["0", "0", "0"\], 3, ?J11)

- md:srl\_length\_(\["0", "0", "0"\], 3, 6)

### md:srl\_length(\["8", "1", "1"\], ?K11)

- md:srl\_length(\["8", "1", "1"\], 3)

### md:srl\_length\_(\["8", "1", "1"\], 0, ?L11)

- md:srl\_length\_(\["8", "1", "1"\], 0, 3)

### md:srl\_length\_(\["1", "1"\], 1, ?M11)

- md:srl\_length\_(\["1", "1"\], 1, 3)

### md:srl\_length\_(\["1"\], 2, ?N11)

- md:srl\_length\_(\["1"\], 2, 3)

### md:srl\_length\_("\[\]", 3, ?O11)

- md:srl\_length\_("\[\]", 3, 3)

### md:srl\_decimal\_round(8224414303329223181257706535141800, 200, 811, ?P11)

- md:srl\_decimal\_round(8224414303329223181257706535141800, 200, 811, 8224414303329223181257706535141800)

### md:srl\_decimal\_round\_(-411, 8224414303329223181257706535141800, ?Q11)

- md:srl\_decimal\_round\_(-411, 8224414303329223181257706535141800, 8224414303329223181257706535141800)

### md:srl\_decimal\_quotient\_sign(14007000, 17031, 8224414303329223181257706535141800, ?R11)

- md:srl\_decimal\_quotient\_sign(14007000, 17031, 8224414303329223181257706535141800, 8224414303329223181257706535141800)

### md:srl\_float\_operand(`decimal(14007000, 0)`)

No.

### md:shortest(8224414303329223181257706535141800, 31, ?S11)

- md:shortest(8224414303329223181257706535141800, 31, 822.44143033292231812577065351418)

### md:shortest(822441430332922318125770653514180, 30, ?T11)

- md:shortest(822441430332922318125770653514180, 30, 822.44143033292231812577065351418)

### md:shortest(82244143033292231812577065351418, 29, ?U11)

- md:shortest(82244143033292231812577065351418, 29, 822.44143033292231812577065351418)

### md:apply(floor, \[822.44143033292231812577065351418\], ?V11)

- md:apply(floor, \[822.44143033292231812577065351418\], 822)

### md:calculate(floor, \[822.44143033292231812577065351418\], ?W11)

- md:calculate(floor, \[822.44143033292231812577065351418\], 822)

### md:srl\_unary(floor, 822.44143033292231812577065351418, ?X11)

- md:srl\_unary(floor, 822.44143033292231812577065351418, 822)

### md:srl\_float\_operand(822.44143033292231812577065351418)

No.

### md:is(?E3, `floor(div(struct('md:native', mul(mul(1000, 3), 1008), [3, 1008]), 17031))`)

- md:is(177, `floor(div(struct('md:native', mul(mul(1000, 3), 1008), [3, 1008]), 17031))`)

### md:eval(`floor(div(struct('md:native', mul(mul(1000, 3), 1008), [3, 1008]), 17031))`, ?Y11)

- md:eval(`floor(div(struct('md:native', mul(mul(1000, 3), 1008), [3, 1008]), 17031))`, 177)

### md:eval\_args(\[`div(struct('md:native', mul(mul(1000, 3), 1008), [3, 1008]), 17031)`\], ?Z11)

- md:eval\_args(\[`div(struct('md:native', mul(mul(1000, 3), 1008), [3, 1008]), 17031)`\], \[177.55856966707768187422934648582\])

### md:eval(`div(struct('md:native', mul(mul(1000, 3), 1008), [3, 1008]), 17031)`, ?A12)

- md:eval(`div(struct('md:native', mul(mul(1000, 3), 1008), [3, 1008]), 17031)`, 177.55856966707768187422934648582)

### md:eval\_args(\[md:native(`mul(mul(1000, 3), 1008)`, \[3, 1008\]), 17031\], ?B12)

- md:eval\_args(\[md:native(`mul(mul(1000, 3), 1008)`, \[3, 1008\]), 17031\], \[3024000, 17031\])

### md:eval(md:native(`mul(mul(1000, 3), 1008)`, \[3, 1008\]), ?C12)

- md:eval(md:native(`mul(mul(1000, 3), 1008)`, \[3, 1008\]), 3024000)

### md:apply(div, \[3024000, 17031\], ?D12)

- md:apply(div, \[3024000, 17031\], 177.55856966707768187422934648582)

### md:calculate(div, \[3024000, 17031\], ?E12)

- md:calculate(div, \[3024000, 17031\], 177.55856966707768187422934648582)

### md:srl\_calculate(div, `decimal(3024000, 0)`, `decimal(17031, 0)`, `decimal(F12, G12)`)

- md:srl\_calculate(div, `decimal(3024000, 0)`, `decimal(17031, 0)`, `decimal(1775585696670776818742293464858200, 31)`)

### md:srl\_decimal\_places(811, 144000, ?H12)

- md:srl\_decimal\_places(811, 144000, 31)

### md:srl\_decimal\_precision(811, 144000, 811, 0, 0, ?I12)

- md:srl\_decimal\_precision(811, 144000, 811, 0, 0, 31)

### md:srl\_length(\["1", "4", "4", "0", "0", "0"\], ?J12)

- md:srl\_length(\["1", "4", "4", "0", "0", "0"\], 6)

### md:srl\_length\_(\["1", "4", "4", "0", "0", "0"\], 0, ?K12)

- md:srl\_length\_(\["1", "4", "4", "0", "0", "0"\], 0, 6)

### md:srl\_length\_(\["4", "4", "0", "0", "0"\], 1, ?L12)

- md:srl\_length\_(\["4", "4", "0", "0", "0"\], 1, 6)

### md:srl\_length\_(\["4", "0", "0", "0"\], 2, ?M12)

- md:srl\_length\_(\["4", "0", "0", "0"\], 2, 6)

### md:srl\_decimal\_round(1775585696670776818742293464858199, 611, 811, ?N12)

- md:srl\_decimal\_round(1775585696670776818742293464858199, 611, 811, 1775585696670776818742293464858200)

### md:srl\_decimal\_round\_(411, 1775585696670776818742293464858199, ?O12)

- md:srl\_decimal\_round\_(411, 1775585696670776818742293464858199, 1775585696670776818742293464858200)

### md:srl\_decimal\_quotient\_sign(3024000, 17031, 1775585696670776818742293464858200, ?P12)

- md:srl\_decimal\_quotient\_sign(3024000, 17031, 1775585696670776818742293464858200, 1775585696670776818742293464858200)

### md:srl\_float\_operand(`decimal(3024000, 0)`)

No.

### md:shortest(1775585696670776818742293464858200, 31, ?Q12)

- md:shortest(1775585696670776818742293464858200, 31, 177.55856966707768187422934648582)

### md:shortest(177558569667077681874229346485820, 30, ?R12)

- md:shortest(177558569667077681874229346485820, 30, 177.55856966707768187422934648582)

### md:shortest(17755856966707768187422934648582, 29, ?S12)

- md:shortest(17755856966707768187422934648582, 29, 177.55856966707768187422934648582)

### md:apply(floor, \[177.55856966707768187422934648582\], ?T12)

- md:apply(floor, \[177.55856966707768187422934648582\], 177)

### md:calculate(floor, \[177.55856966707768187422934648582\], ?U12)

- md:calculate(floor, \[177.55856966707768187422934648582\], 177)

### md:srl\_unary(floor, 177.55856966707768187422934648582, ?V12)

- md:srl\_unary(floor, 177.55856966707768187422934648582, 177)

### md:srl\_float\_operand(177.55856966707768187422934648582)

No.

### mass(salt, ?D3)

- mass(salt, 58443)

### md:number(58443)

Yes.

### md:is(?E3, `floor(div(struct('md:native', mul(mul(1000, 1), 22990), [1, 22990]), 58443))`)

- md:is(393, `floor(div(struct('md:native', mul(mul(1000, 1), 22990), [1, 22990]), 58443))`)

### md:eval(`floor(div(struct('md:native', mul(mul(1000, 1), 22990), [1, 22990]), 58443))`, ?W12)

- md:eval(`floor(div(struct('md:native', mul(mul(1000, 1), 22990), [1, 22990]), 58443))`, 393)

### md:eval\_args(\[`div(struct('md:native', mul(mul(1000, 1), 22990), [1, 22990]), 58443)`\], ?X12)

- md:eval\_args(\[`div(struct('md:native', mul(mul(1000, 1), 22990), [1, 22990]), 58443)`\], \[393.3747412008281573498964803312629\])

### md:eval(`div(struct('md:native', mul(mul(1000, 1), 22990), [1, 22990]), 58443)`, ?Y12)

- md:eval(`div(struct('md:native', mul(mul(1000, 1), 22990), [1, 22990]), 58443)`, 393.3747412008281573498964803312629)

### md:eval\_args(\[md:native(`mul(mul(1000, 1), 22990)`, \[1, 22990\]), 58443\], ?Z12)

- md:eval\_args(\[md:native(`mul(mul(1000, 1), 22990)`, \[1, 22990\]), 58443\], \[22990000, 58443\])

### md:eval(md:native(`mul(mul(1000, 1), 22990)`, \[1, 22990\]), ?A13)

- md:eval(md:native(`mul(mul(1000, 1), 22990)`, \[1, 22990\]), 22990000)

### md:apply(div, \[22990000, 58443\], ?B13)

- md:apply(div, \[22990000, 58443\], 393.3747412008281573498964803312629)

### md:calculate(div, \[22990000, 58443\], ?C13)

- md:calculate(div, \[22990000, 58443\], 393.3747412008281573498964803312629)

### md:srl\_calculate(div, `decimal(22990000, 0)`, `decimal(58443, 0)`, `decimal(D13, E13)`)

- md:srl\_calculate(div, `decimal(22990000, 0)`, `decimal(58443, 0)`, 393.3747412008281573498964803312629)

### md:srl\_decimal\_places(483, 190000, ?F13)

- md:srl\_decimal\_places(483, 190000, 31)

### md:srl\_decimal\_factors(483, 2, 0, ?G13, ?H13)

- md:srl\_decimal\_factors(483, 2, 0, 483, 0)

### md:srl\_decimal\_factors\_(483, 2, 0, ?I13, ?J13)

- md:srl\_decimal\_factors\_(483, 2, 0, 483, 0)

### md:srl\_decimal\_factors(483, 5, 0, ?K13, ?L13)

- md:srl\_decimal\_factors(483, 5, 0, 483, 0)

### md:srl\_decimal\_factors\_(483, 5, 0, ?M13, ?N13)

- md:srl\_decimal\_factors\_(483, 5, 0, 483, 0)

### md:srl\_decimal\_precision(483, 190000, 483, 0, 0, ?O13)

- md:srl\_decimal\_precision(483, 190000, 483, 0, 0, 31)

### md:srl\_length(\["1", "9", "0", "0", "0", "0"\], ?P13)

- md:srl\_length(\["1", "9", "0", "0", "0", "0"\], 6)

### md:srl\_length\_(\["1", "9", "0", "0", "0", "0"\], 0, ?Q13)

- md:srl\_length\_(\["1", "9", "0", "0", "0", "0"\], 0, 6)

### md:srl\_length\_(\["9", "0", "0", "0", "0"\], 1, ?R13)

- md:srl\_length\_(\["9", "0", "0", "0", "0"\], 1, 6)

### md:srl\_length\_(\["0", "0", "0", "0"\], 2, ?S13)

- md:srl\_length\_(\["0", "0", "0", "0"\], 2, 6)

### md:srl\_length(\["4", "8", "3"\], ?T13)

- md:srl\_length(\["4", "8", "3"\], 3)

### md:srl\_length\_(\["4", "8", "3"\], 0, ?U13)

- md:srl\_length\_(\["4", "8", "3"\], 0, 3)

### md:srl\_length\_(\["8", "3"\], 1, ?V13)

- md:srl\_length\_(\["8", "3"\], 1, 3)

### md:srl\_length\_(\["3"\], 2, ?W13)

- md:srl\_length\_(\["3"\], 2, 3)

### md:srl\_decimal\_round(3933747412008281573498964803312629, 193, 483, ?X13)

- md:srl\_decimal\_round(3933747412008281573498964803312629, 193, 483, 3933747412008281573498964803312629)

### md:srl\_decimal\_round\_(-97, 3933747412008281573498964803312629, ?Y13)

- md:srl\_decimal\_round\_(-97, 3933747412008281573498964803312629, 3933747412008281573498964803312629)

### md:srl\_decimal\_quotient\_sign(22990000, 58443, 3933747412008281573498964803312629, ?Z13)

- md:srl\_decimal\_quotient\_sign(22990000, 58443, 3933747412008281573498964803312629, 3933747412008281573498964803312629)

### md:srl\_float\_operand(`decimal(22990000, 0)`)

No.

### md:shortest(3933747412008281573498964803312629, 31, ?A14)

- md:shortest(3933747412008281573498964803312629, 31, 393.3747412008281573498964803312629)

### md:apply(floor, \[393.3747412008281573498964803312629\], ?B14)

- md:apply(floor, \[393.3747412008281573498964803312629\], 393)

### md:calculate(floor, \[393.3747412008281573498964803312629\], ?C14)

- md:calculate(floor, \[393.3747412008281573498964803312629\], 393)

### md:srl\_unary(floor, 393.3747412008281573498964803312629, ?D14)

- md:srl\_unary(floor, 393.3747412008281573498964803312629, 393)

### md:srl\_float\_operand(393.3747412008281573498964803312629)

No.

### md:is(?E3, `floor(div(struct('md:native', mul(mul(1000, 1), 35453), [1, 35453]), 58443))`)

- md:is(606, `floor(div(struct('md:native', mul(mul(1000, 1), 35453), [1, 35453]), 58443))`)

### md:eval(`floor(div(struct('md:native', mul(mul(1000, 1), 35453), [1, 35453]), 58443))`, ?E14)

- md:eval(`floor(div(struct('md:native', mul(mul(1000, 1), 35453), [1, 35453]), 58443))`, 606)

### md:eval\_args(\[`div(struct('md:native', mul(mul(1000, 1), 35453), [1, 35453]), 58443)`\], ?F14)

- md:eval\_args(\[`div(struct('md:native', mul(mul(1000, 1), 35453), [1, 35453]), 58443)`\], \[606.6252587991718426501035196687371\])

### md:eval(`div(struct('md:native', mul(mul(1000, 1), 35453), [1, 35453]), 58443)`, ?G14)

- md:eval(`div(struct('md:native', mul(mul(1000, 1), 35453), [1, 35453]), 58443)`, 606.6252587991718426501035196687371)

### md:eval\_args(\[md:native(`mul(mul(1000, 1), 35453)`, \[1, 35453\]), 58443\], ?H14)

- md:eval\_args(\[md:native(`mul(mul(1000, 1), 35453)`, \[1, 35453\]), 58443\], \[35453000, 58443\])

### md:eval(md:native(`mul(mul(1000, 1), 35453)`, \[1, 35453\]), ?I14)

- md:eval(md:native(`mul(mul(1000, 1), 35453)`, \[1, 35453\]), 35453000)

### md:apply(div, \[35453000, 58443\], ?J14)

- md:apply(div, \[35453000, 58443\], 606.6252587991718426501035196687371)

### md:calculate(div, \[35453000, 58443\], ?K14)

- md:calculate(div, \[35453000, 58443\], 606.6252587991718426501035196687371)

### md:srl\_calculate(div, `decimal(35453000, 0)`, `decimal(58443, 0)`, `decimal(L14, M14)`)

- md:srl\_calculate(div, `decimal(35453000, 0)`, `decimal(58443, 0)`, 606.6252587991718426501035196687371)

### md:srl\_decimal\_places(483, 293000, ?N14)

- md:srl\_decimal\_places(483, 293000, 31)

### md:srl\_decimal\_precision(483, 293000, 483, 0, 0, ?O14)

- md:srl\_decimal\_precision(483, 293000, 483, 0, 0, 31)

### md:srl\_length(\["2", "9", "3", "0", "0", "0"\], ?P14)

- md:srl\_length(\["2", "9", "3", "0", "0", "0"\], 6)

### md:srl\_length\_(\["2", "9", "3", "0", "0", "0"\], 0, ?Q14)

- md:srl\_length\_(\["2", "9", "3", "0", "0", "0"\], 0, 6)

### md:srl\_length\_(\["9", "3", "0", "0", "0"\], 1, ?R14)

- md:srl\_length\_(\["9", "3", "0", "0", "0"\], 1, 6)

### md:srl\_length\_(\["3", "0", "0", "0"\], 2, ?S14)

- md:srl\_length\_(\["3", "0", "0", "0"\], 2, 6)

### md:srl\_decimal\_round(6066252587991718426501035196687370, 290, 483, ?T14)

- md:srl\_decimal\_round(6066252587991718426501035196687370, 290, 483, 6066252587991718426501035196687371)

### md:srl\_decimal\_round\_(97, 6066252587991718426501035196687370, ?U14)

- md:srl\_decimal\_round\_(97, 6066252587991718426501035196687370, 6066252587991718426501035196687371)

### md:srl\_decimal\_quotient\_sign(35453000, 58443, 6066252587991718426501035196687371, ?V14)

- md:srl\_decimal\_quotient\_sign(35453000, 58443, 6066252587991718426501035196687371, 6066252587991718426501035196687371)

### md:srl\_float\_operand(`decimal(35453000, 0)`)

No.

### md:shortest(6066252587991718426501035196687371, 31, ?W14)

- md:shortest(6066252587991718426501035196687371, 31, 606.6252587991718426501035196687371)

### md:apply(floor, \[606.6252587991718426501035196687371\], ?X14)

- md:apply(floor, \[606.6252587991718426501035196687371\], 606)

### md:calculate(floor, \[606.6252587991718426501035196687371\], ?Y14)

- md:calculate(floor, \[606.6252587991718426501035196687371\], 606)

### md:srl\_unary(floor, 606.6252587991718426501035196687371, ?Z14)

- md:srl\_unary(floor, 606.6252587991718426501035196687371, 606)

### md:srl\_float\_operand(606.6252587991718426501035196687371)

No.

### mass(glucose, ?D3)

- mass(glucose, 180156)

### md:number(180156)

Yes.

### md:is(?E3, `floor(div(struct('md:native', mul(mul(1000, 6), 12011), [6, 12011]), 180156))`)

- md:is(400, `floor(div(struct('md:native', mul(mul(1000, 6), 12011), [6, 12011]), 180156))`)

### md:eval(`floor(div(struct('md:native', mul(mul(1000, 6), 12011), [6, 12011]), 180156))`, ?A15)

- md:eval(`floor(div(struct('md:native', mul(mul(1000, 6), 12011), [6, 12011]), 180156))`, 400)

### md:eval\_args(\[`div(struct('md:native', mul(mul(1000, 6), 12011), [6, 12011]), 180156)`\], ?B15)

- md:eval\_args(\[`div(struct('md:native', mul(mul(1000, 6), 12011), [6, 12011]), 180156)`\], \[400.01998268167588090321721174981683\])

### md:eval(`div(struct('md:native', mul(mul(1000, 6), 12011), [6, 12011]), 180156)`, ?C15)

- md:eval(`div(struct('md:native', mul(mul(1000, 6), 12011), [6, 12011]), 180156)`, 400.01998268167588090321721174981683)

### md:eval\_args(\[md:native(`mul(mul(1000, 6), 12011)`, \[6, 12011\]), 180156\], ?D15)

- md:eval\_args(\[md:native(`mul(mul(1000, 6), 12011)`, \[6, 12011\]), 180156\], \[72066000, 180156\])

### md:eval(md:native(`mul(mul(1000, 6), 12011)`, \[6, 12011\]), ?E15)

- md:eval(md:native(`mul(mul(1000, 6), 12011)`, \[6, 12011\]), 72066000)

### md:apply(div, \[72066000, 180156\], ?F15)

- md:apply(div, \[72066000, 180156\], 400.01998268167588090321721174981683)

### md:calculate(div, \[72066000, 180156\], ?G15)

- md:calculate(div, \[72066000, 180156\], 400.01998268167588090321721174981683)

### md:srl\_calculate(div, `decimal(72066000, 0)`, `decimal(180156, 0)`, `decimal(H15, I15)`)

- md:srl\_calculate(div, `decimal(72066000, 0)`, `decimal(180156, 0)`, 400.01998268167588090321721174981683)

### md:srl\_decimal\_places(15013, 6005500, ?J15)

- md:srl\_decimal\_places(15013, 6005500, 32)

### md:srl\_decimal\_factors(15013, 2, 0, ?K15, ?L15)

- md:srl\_decimal\_factors(15013, 2, 0, 15013, 0)

### md:srl\_decimal\_factors\_(15013, 2, 0, ?M15, ?N15)

- md:srl\_decimal\_factors\_(15013, 2, 0, 15013, 0)

### md:srl\_decimal\_factors(15013, 5, 0, ?O15, ?P15)

- md:srl\_decimal\_factors(15013, 5, 0, 15013, 0)

### md:srl\_decimal\_factors\_(15013, 5, 0, ?Q15, ?R15)

- md:srl\_decimal\_factors\_(15013, 5, 0, 15013, 0)

### md:srl\_decimal\_precision(15013, 6005500, 15013, 0, 0, ?S15)

- md:srl\_decimal\_precision(15013, 6005500, 15013, 0, 0, 32)

### md:srl\_length(\["6", "0", "0", "5", "5", "0", "0"\], ?T15)

- md:srl\_length(\["6", "0", "0", "5", "5", "0", "0"\], 7)

### md:srl\_length\_(\["6", "0", "0", "5", "5", "0", "0"\], 0, ?U15)

- md:srl\_length\_(\["6", "0", "0", "5", "5", "0", "0"\], 0, 7)

### md:srl\_length\_(\["0", "0", "5", "5", "0", "0"\], 1, ?V15)

- md:srl\_length\_(\["0", "0", "5", "5", "0", "0"\], 1, 7)

### md:srl\_length\_(\["0", "5", "5", "0", "0"\], 2, ?W15)

- md:srl\_length\_(\["0", "5", "5", "0", "0"\], 2, 7)

### md:srl\_length\_(\["5", "5", "0", "0"\], 3, ?X15)

- md:srl\_length\_(\["5", "5", "0", "0"\], 3, 7)

### md:srl\_length\_(\["5", "0", "0"\], 4, ?Y15)

- md:srl\_length\_(\["5", "0", "0"\], 4, 7)

### md:srl\_length(\["1", "5", "0", "1", "3"\], ?Z15)

- md:srl\_length(\["1", "5", "0", "1", "3"\], 5)

### md:srl\_length\_(\["1", "5", "0", "1", "3"\], 0, ?A16)

- md:srl\_length\_(\["1", "5", "0", "1", "3"\], 0, 5)

### md:srl\_length\_(\["5", "0", "1", "3"\], 1, ?B16)

- md:srl\_length\_(\["5", "0", "1", "3"\], 1, 5)

### md:srl\_length\_(\["0", "1", "3"\], 2, ?C16)

- md:srl\_length\_(\["0", "1", "3"\], 2, 5)

### md:srl\_length\_(\["1", "3"\], 3, ?D16)

- md:srl\_length\_(\["1", "3"\], 3, 5)

### md:srl\_decimal\_round(40001998268167588090321721174981682, 8134, 15013, ?E16)

- md:srl\_decimal\_round(40001998268167588090321721174981682, 8134, 15013, 40001998268167588090321721174981683)

### md:srl\_decimal\_round\_(1255, 40001998268167588090321721174981682, ?F16)

- md:srl\_decimal\_round\_(1255, 40001998268167588090321721174981682, 40001998268167588090321721174981683)

### md:srl\_decimal\_quotient\_sign(72066000, 180156, 40001998268167588090321721174981683, ?G16)

- md:srl\_decimal\_quotient\_sign(72066000, 180156, 40001998268167588090321721174981683, 40001998268167588090321721174981683)

### md:srl\_float\_operand(`decimal(72066000, 0)`)

No.

### md:shortest(40001998268167588090321721174981683, 32, ?H16)

- md:shortest(40001998268167588090321721174981683, 32, 400.01998268167588090321721174981683)

### md:apply(floor, \[400.01998268167588090321721174981683\], ?I16)

- md:apply(floor, \[400.01998268167588090321721174981683\], 400)

### md:calculate(floor, \[400.01998268167588090321721174981683\], ?J16)

- md:calculate(floor, \[400.01998268167588090321721174981683\], 400)

### md:srl\_unary(floor, 400.01998268167588090321721174981683, ?K16)

- md:srl\_unary(floor, 400.01998268167588090321721174981683, 400)

### md:srl\_float\_operand(400.01998268167588090321721174981683)

No.

### md:is(?E3, `floor(div(struct('md:native', mul(mul(1000, 12), 1008), [12, 1008]), 180156))`)

- md:is(67, `floor(div(struct('md:native', mul(mul(1000, 12), 1008), [12, 1008]), 180156))`)

### md:eval(`floor(div(struct('md:native', mul(mul(1000, 12), 1008), [12, 1008]), 180156))`, ?L16)

- md:eval(`floor(div(struct('md:native', mul(mul(1000, 12), 1008), [12, 1008]), 180156))`, 67)

### md:eval\_args(\[`div(struct('md:native', mul(mul(1000, 12), 1008), [12, 1008]), 180156)`\], ?M16)

- md:eval\_args(\[`div(struct('md:native', mul(mul(1000, 12), 1008), [12, 1008]), 180156)`\], \[67.1418104309598348098314793845334\])

### md:eval(`div(struct('md:native', mul(mul(1000, 12), 1008), [12, 1008]), 180156)`, ?N16)

- md:eval(`div(struct('md:native', mul(mul(1000, 12), 1008), [12, 1008]), 180156)`, 67.1418104309598348098314793845334)

### md:eval\_args(\[md:native(`mul(mul(1000, 12), 1008)`, \[12, 1008\]), 180156\], ?O16)

- md:eval\_args(\[md:native(`mul(mul(1000, 12), 1008)`, \[12, 1008\]), 180156\], \[12096000, 180156\])

### md:eval(md:native(`mul(mul(1000, 12), 1008)`, \[12, 1008\]), ?P16)

- md:eval(md:native(`mul(mul(1000, 12), 1008)`, \[12, 1008\]), 12096000)

### md:apply(div, \[12096000, 180156\], ?Q16)

- md:apply(div, \[12096000, 180156\], 67.1418104309598348098314793845334)

### md:calculate(div, \[12096000, 180156\], ?R16)

- md:calculate(div, \[12096000, 180156\], 67.1418104309598348098314793845334)

### md:srl\_calculate(div, `decimal(12096000, 0)`, `decimal(180156, 0)`, `decimal(S16, T16)`)

- md:srl\_calculate(div, `decimal(12096000, 0)`, `decimal(180156, 0)`, `decimal(6714181043095983480983147938453340, 32)`)

### md:srl\_decimal\_places(15013, 1008000, ?U16)

- md:srl\_decimal\_places(15013, 1008000, 32)

### md:srl\_decimal\_precision(15013, 1008000, 15013, 0, 0, ?V16)

- md:srl\_decimal\_precision(15013, 1008000, 15013, 0, 0, 32)

### md:srl\_length(\["1", "0", "0", "8", "0", "0", "0"\], ?W16)

- md:srl\_length(\["1", "0", "0", "8", "0", "0", "0"\], 7)

### md:srl\_length\_(\["1", "0", "0", "8", "0", "0", "0"\], 0, ?X16)

- md:srl\_length\_(\["1", "0", "0", "8", "0", "0", "0"\], 0, 7)

### md:srl\_length\_(\["0", "0", "8", "0", "0", "0"\], 1, ?Y16)

- md:srl\_length\_(\["0", "0", "8", "0", "0", "0"\], 1, 7)

### md:srl\_length\_(\["0", "8", "0", "0", "0"\], 2, ?Z16)

- md:srl\_length\_(\["0", "8", "0", "0", "0"\], 2, 7)

### md:srl\_length\_(\["8", "0", "0", "0"\], 3, ?A17)

- md:srl\_length\_(\["8", "0", "0", "0"\], 3, 7)

### md:srl\_decimal\_round(6714181043095983480983147938453340, 6580, 15013, ?B17)

- md:srl\_decimal\_round(6714181043095983480983147938453340, 6580, 15013, 6714181043095983480983147938453340)

### md:srl\_decimal\_round\_(-1853, 6714181043095983480983147938453340, ?C17)

- md:srl\_decimal\_round\_(-1853, 6714181043095983480983147938453340, 6714181043095983480983147938453340)

### md:srl\_decimal\_quotient\_sign(12096000, 180156, 6714181043095983480983147938453340, ?D17)

- md:srl\_decimal\_quotient\_sign(12096000, 180156, 6714181043095983480983147938453340, 6714181043095983480983147938453340)

### md:srl\_float\_operand(`decimal(12096000, 0)`)

No.

### md:shortest(6714181043095983480983147938453340, 32, ?E17)

- md:shortest(6714181043095983480983147938453340, 32, 67.1418104309598348098314793845334)

### md:shortest(671418104309598348098314793845334, 31, ?F17)

- md:shortest(671418104309598348098314793845334, 31, 67.1418104309598348098314793845334)

### md:apply(floor, \[67.1418104309598348098314793845334\], ?G17)

- md:apply(floor, \[67.1418104309598348098314793845334\], 67)

### md:calculate(floor, \[67.1418104309598348098314793845334\], ?H17)

- md:calculate(floor, \[67.1418104309598348098314793845334\], 67)

### md:srl\_unary(floor, 67.1418104309598348098314793845334, ?I17)

- md:srl\_unary(floor, 67.1418104309598348098314793845334, 67)

### md:srl\_float\_operand(67.1418104309598348098314793845334)

No.

### md:is(?E3, `floor(div(struct('md:native', mul(mul(1000, 6), 15999), [6, 15999]), 180156))`)

- md:is(532, `floor(div(struct('md:native', mul(mul(1000, 6), 15999), [6, 15999]), 180156))`)

### md:eval(`floor(div(struct('md:native', mul(mul(1000, 6), 15999), [6, 15999]), 180156))`, ?J17)

- md:eval(`floor(div(struct('md:native', mul(mul(1000, 6), 15999), [6, 15999]), 180156))`, 532)

### md:eval\_args(\[`div(struct('md:native', mul(mul(1000, 6), 15999), [6, 15999]), 180156)`\], ?K17)

- md:eval\_args(\[`div(struct('md:native', mul(mul(1000, 6), 15999), [6, 15999]), 180156)`\], \[532.83820688736428428695130886564977\])

### md:eval(`div(struct('md:native', mul(mul(1000, 6), 15999), [6, 15999]), 180156)`, ?L17)

- md:eval(`div(struct('md:native', mul(mul(1000, 6), 15999), [6, 15999]), 180156)`, 532.83820688736428428695130886564977)

### md:eval\_args(\[md:native(`mul(mul(1000, 6), 15999)`, \[6, 15999\]), 180156\], ?M17)

- md:eval\_args(\[md:native(`mul(mul(1000, 6), 15999)`, \[6, 15999\]), 180156\], \[95994000, 180156\])

### md:eval(md:native(`mul(mul(1000, 6), 15999)`, \[6, 15999\]), ?N17)

- md:eval(md:native(`mul(mul(1000, 6), 15999)`, \[6, 15999\]), 95994000)

### md:apply(div, \[95994000, 180156\], ?O17)

- md:apply(div, \[95994000, 180156\], 532.83820688736428428695130886564977)

### md:calculate(div, \[95994000, 180156\], ?P17)

- md:calculate(div, \[95994000, 180156\], 532.83820688736428428695130886564977)

### md:srl\_calculate(div, `decimal(95994000, 0)`, `decimal(180156, 0)`, `decimal(Q17, R17)`)

- md:srl\_calculate(div, `decimal(95994000, 0)`, `decimal(180156, 0)`, 532.83820688736428428695130886564977)

### md:srl\_decimal\_places(15013, 7999500, ?S17)

- md:srl\_decimal\_places(15013, 7999500, 32)

### md:srl\_decimal\_precision(15013, 7999500, 15013, 0, 0, ?T17)

- md:srl\_decimal\_precision(15013, 7999500, 15013, 0, 0, 32)

### md:srl\_length(\["7", "9", "9", "9", "5", "0", "0"\], ?U17)

- md:srl\_length(\["7", "9", "9", "9", "5", "0", "0"\], 7)

### md:srl\_length\_(\["7", "9", "9", "9", "5", "0", "0"\], 0, ?V17)

- md:srl\_length\_(\["7", "9", "9", "9", "5", "0", "0"\], 0, 7)

### md:srl\_length\_(\["9", "9", "9", "5", "0", "0"\], 1, ?W17)

- md:srl\_length\_(\["9", "9", "9", "5", "0", "0"\], 1, 7)

### md:srl\_length\_(\["9", "9", "5", "0", "0"\], 2, ?X17)

- md:srl\_length\_(\["9", "9", "5", "0", "0"\], 2, 7)

### md:srl\_length\_(\["9", "5", "0", "0"\], 3, ?Y17)

- md:srl\_length\_(\["9", "5", "0", "0"\], 3, 7)

### md:srl\_decimal\_round(53283820688736428428695130886564977, 299, 15013, ?Z17)

- md:srl\_decimal\_round(53283820688736428428695130886564977, 299, 15013, 53283820688736428428695130886564977)

### md:srl\_decimal\_round\_(-14415, 53283820688736428428695130886564977, ?A18)

- md:srl\_decimal\_round\_(-14415, 53283820688736428428695130886564977, 53283820688736428428695130886564977)

### md:srl\_decimal\_quotient\_sign(95994000, 180156, 53283820688736428428695130886564977, ?B18)

- md:srl\_decimal\_quotient\_sign(95994000, 180156, 53283820688736428428695130886564977, 53283820688736428428695130886564977)

### md:srl\_float\_operand(`decimal(95994000, 0)`)

No.

### md:shortest(53283820688736428428695130886564977, 32, ?C18)

- md:shortest(53283820688736428428695130886564977, 32, 532.83820688736428428695130886564977)

### md:apply(floor, \[532.83820688736428428695130886564977\], ?D18)

- md:apply(floor, \[532.83820688736428428695130886564977\], 532)

### md:calculate(floor, \[532.83820688736428428695130886564977\], ?E18)

- md:calculate(floor, \[532.83820688736428428695130886564977\], 532)

### md:srl\_unary(floor, 532.83820688736428428695130886564977, ?F18)

- md:srl\_unary(floor, 532.83820688736428428695130886564977, 532)

### md:srl\_float\_operand(532.83820688736428428695130886564977)

No.

### question 3(?G18)

- question 3(glucose)

### heaviest(?H18)

- heaviest(glucose)

### md:ordered(18015)

Yes.

### md:ordered(44009)

Yes.

### md:ordered(16043)

Yes.

### md:ordered(17031)

Yes.

### md:ordered(58443)

Yes.

### md:ordered(180156)

Yes.

### md:max(\[16043, 17031, 18015, 44009, 58443, 180156\], ?I18)

- md:max(\[16043, 17031, 18015, 44009, 58443, 180156\], 180156)

### md:compare(eq, 18015, 180156)

No.

### md:order(18015, 180156, ?J18)

- md:order(18015, 180156, "\<")

### md:srl\_compare(18015, 180156, ?K18)

- md:srl\_compare(18015, 180156, "\<")

### md:compare(eq, 44009, 180156)

No.

### md:order(44009, 180156, ?L18)

- md:order(44009, 180156, "\<")

### md:srl\_compare(44009, 180156, ?M18)

- md:srl\_compare(44009, 180156, "\<")

### md:compare(eq, 16043, 180156)

No.

### md:order(16043, 180156, ?N18)

- md:order(16043, 180156, "\<")

### md:srl\_compare(16043, 180156, ?O18)

- md:srl\_compare(16043, 180156, "\<")

### md:compare(eq, 17031, 180156)

No.

### md:order(17031, 180156, ?P18)

- md:order(17031, 180156, "\<")

### md:srl\_compare(17031, 180156, ?Q18)

- md:srl\_compare(17031, 180156, "\<")

### md:compare(eq, 58443, 180156)

No.

### md:order(58443, 180156, ?R18)

- md:order(58443, 180156, "\<")

### md:srl\_compare(58443, 180156, ?S18)

- md:srl\_compare(58443, 180156, "\<")

### md:compare(eq, 180156, 180156)

Yes.

### md:order(180156, 180156, ?T18)

- md:order(180156, 180156, "=")

### md:srl\_compare(180156, 180156, ?U18)

- md:srl\_compare(180156, 180156, "=")

### md:furthest(max, \[17031, 18015, 44009, 58443, 180156\], 16043, ?V18)

- md:furthest(max, \[17031, 18015, 44009, 58443, 180156\], 16043, 180156)

### md:run(max, \[17031, 18015, 44009, 58443, 180156\], ?W18, ?X18)

No answers.

### md:further(max, 17031, 16043, ?Y18)

- md:further(max, 17031, 16043, 17031)

### md:apply(max, \[17031, 16043\], ?Z18)

- md:apply(max, \[17031, 16043\], 17031)

### md:calculate(max, \[17031, 16043\], ?A19)

- md:calculate(max, \[17031, 16043\], 17031)

### md:order(17031, 16043, ?B19)

- md:order(17031, 16043, "\>")

### md:srl\_compare(17031, 16043, ?C19)

- md:srl\_compare(17031, 16043, "\>")

### md:furthest(max, \[18015, 44009, 58443, 180156\], 17031, ?D19)

- md:furthest(max, \[18015, 44009, 58443, 180156\], 17031, 180156)

### md:run(max, \[18015, 44009, 58443, 180156\], ?E19, ?F19)

No answers.

### md:further(max, 18015, 17031, ?G19)

- md:further(max, 18015, 17031, 18015)

### md:apply(max, \[18015, 17031\], ?H19)

- md:apply(max, \[18015, 17031\], 18015)

### md:calculate(max, \[18015, 17031\], ?I19)

- md:calculate(max, \[18015, 17031\], 18015)

### md:order(18015, 17031, ?J19)

- md:order(18015, 17031, "\>")

### md:srl\_compare(18015, 17031, ?K19)

- md:srl\_compare(18015, 17031, "\>")

### md:furthest(max, \[44009, 58443, 180156\], 18015, ?L19)

- md:furthest(max, \[44009, 58443, 180156\], 18015, 180156)

### md:run(max, \[44009, 58443, 180156\], ?M19, ?N19)

No answers.

### md:further(max, 44009, 18015, ?O19)

- md:further(max, 44009, 18015, 44009)

### md:apply(max, \[44009, 18015\], ?P19)

- md:apply(max, \[44009, 18015\], 44009)

### md:calculate(max, \[44009, 18015\], ?Q19)

- md:calculate(max, \[44009, 18015\], 44009)

### md:order(44009, 18015, ?R19)

- md:order(44009, 18015, "\>")

### md:srl\_compare(44009, 18015, ?S19)

- md:srl\_compare(44009, 18015, "\>")

### md:furthest(max, \[58443, 180156\], 44009, ?T19)

- md:furthest(max, \[58443, 180156\], 44009, 180156)

### md:run(max, \[58443, 180156\], ?U19, ?V19)

No answers.

### md:further(max, 58443, 44009, ?W19)

- md:further(max, 58443, 44009, 58443)

### md:apply(max, \[58443, 44009\], ?X19)

- md:apply(max, \[58443, 44009\], 58443)

### md:calculate(max, \[58443, 44009\], ?Y19)

- md:calculate(max, \[58443, 44009\], 58443)

### md:order(58443, 44009, ?Z19)

- md:order(58443, 44009, "\>")

### md:srl\_compare(58443, 44009, ?A20)

- md:srl\_compare(58443, 44009, "\>")

### md:furthest(max, \[180156\], 58443, ?B20)

- md:furthest(max, \[180156\], 58443, 180156)

### md:run(max, \[180156\], ?C20, ?D20)

No answers.

### md:further(max, 180156, 58443, ?E20)

- md:further(max, 180156, 58443, 180156)

### md:apply(max, \[180156, 58443\], ?F20)

- md:apply(max, \[180156, 58443\], 180156)

### md:calculate(max, \[180156, 58443\], ?G20)

- md:calculate(max, \[180156, 58443\], 180156)

### md:order(180156, 58443, ?H20)

- md:order(180156, 58443, "\>")

### md:srl\_compare(180156, 58443, ?I20)

- md:srl\_compare(180156, 58443, "\>")

### md:furthest(max, "\[\]", 180156, ?J20)

- md:furthest(max, "\[\]", 180156, 180156)

### question 4(?K20)

- question 4(methane)
- question 4(ammonia)

### lighter(?L20, water)

- lighter(methane, water)
- lighter(ammonia, water)

### md:compare(lt, 18015, 18015)

No.

### md:order(18015, 18015, ?M20)

- md:order(18015, 18015, "=")

### md:srl\_compare(18015, 18015, ?N20)

- md:srl\_compare(18015, 18015, "=")

### md:compare(lt, 18015, 44009)

Yes.

### md:order(18015, 44009, ?O20)

- md:order(18015, 44009, "\<")

### md:srl\_compare(18015, 44009, ?P20)

- md:srl\_compare(18015, 44009, "\<")

### md:compare(lt, 18015, 16043)

No.

### md:order(18015, 16043, ?Q20)

- md:order(18015, 16043, "\>")

### md:srl\_compare(18015, 16043, ?R20)

- md:srl\_compare(18015, 16043, "\>")

### md:compare(lt, 18015, 17031)

No.

### md:compare(lt, 18015, 58443)

Yes.

### md:order(18015, 58443, ?S20)

- md:order(18015, 58443, "\<")

### md:srl\_compare(18015, 58443, ?T20)

- md:srl\_compare(18015, 58443, "\<")

### md:compare(lt, 18015, 180156)

Yes.

### md:compare(lt, 44009, 18015)

No.

### md:compare(lt, 44009, 44009)

No.

### md:order(44009, 44009, ?U20)

- md:order(44009, 44009, "=")

### md:srl\_compare(44009, 44009, ?V20)

- md:srl\_compare(44009, 44009, "=")

### md:compare(lt, 44009, 16043)

No.

### md:order(44009, 16043, ?W20)

- md:order(44009, 16043, "\>")

### md:srl\_compare(44009, 16043, ?X20)

- md:srl\_compare(44009, 16043, "\>")

### md:compare(lt, 44009, 17031)

No.

### md:order(44009, 17031, ?Y20)

- md:order(44009, 17031, "\>")

### md:srl\_compare(44009, 17031, ?Z20)

- md:srl\_compare(44009, 17031, "\>")

### md:compare(lt, 44009, 58443)

Yes.

### md:order(44009, 58443, ?A21)

- md:order(44009, 58443, "\<")

### md:srl\_compare(44009, 58443, ?B21)

- md:srl\_compare(44009, 58443, "\<")

### md:compare(lt, 44009, 180156)

Yes.

### md:compare(lt, 16043, 18015)

Yes.

### md:order(16043, 18015, ?C21)

- md:order(16043, 18015, "\<")

### md:srl\_compare(16043, 18015, ?D21)

- md:srl\_compare(16043, 18015, "\<")

### md:compare(lt, 16043, 44009)

Yes.

### md:order(16043, 44009, ?E21)

- md:order(16043, 44009, "\<")

### md:srl\_compare(16043, 44009, ?F21)

- md:srl\_compare(16043, 44009, "\<")

### md:compare(lt, 16043, 16043)

No.

### md:order(16043, 16043, ?G21)

- md:order(16043, 16043, "=")

### md:srl\_compare(16043, 16043, ?H21)

- md:srl\_compare(16043, 16043, "=")

### md:compare(lt, 16043, 17031)

Yes.

### md:order(16043, 17031, ?I21)

- md:order(16043, 17031, "\<")

### md:srl\_compare(16043, 17031, ?J21)

- md:srl\_compare(16043, 17031, "\<")

### md:compare(lt, 16043, 58443)

Yes.

### md:order(16043, 58443, ?K21)

- md:order(16043, 58443, "\<")

### md:srl\_compare(16043, 58443, ?L21)

- md:srl\_compare(16043, 58443, "\<")

### md:compare(lt, 16043, 180156)

Yes.

### md:compare(lt, 17031, 18015)

Yes.

### md:order(17031, 18015, ?M21)

- md:order(17031, 18015, "\<")

### md:srl\_compare(17031, 18015, ?N21)

- md:srl\_compare(17031, 18015, "\<")

### md:compare(lt, 17031, 44009)

Yes.

### md:order(17031, 44009, ?O21)

- md:order(17031, 44009, "\<")

### md:srl\_compare(17031, 44009, ?P21)

- md:srl\_compare(17031, 44009, "\<")

### md:compare(lt, 17031, 16043)

No.

### md:compare(lt, 17031, 17031)

No.

### md:order(17031, 17031, ?Q21)

- md:order(17031, 17031, "=")

### md:srl\_compare(17031, 17031, ?R21)

- md:srl\_compare(17031, 17031, "=")

### md:compare(lt, 17031, 58443)

Yes.

### md:order(17031, 58443, ?S21)

- md:order(17031, 58443, "\<")

### md:srl\_compare(17031, 58443, ?T21)

- md:srl\_compare(17031, 58443, "\<")

### md:compare(lt, 17031, 180156)

Yes.

### md:compare(lt, 58443, 18015)

No.

### md:order(58443, 18015, ?U21)

- md:order(58443, 18015, "\>")

### md:srl\_compare(58443, 18015, ?V21)

- md:srl\_compare(58443, 18015, "\>")

### md:compare(lt, 58443, 44009)

No.

### md:compare(lt, 58443, 16043)

No.

### md:order(58443, 16043, ?W21)

- md:order(58443, 16043, "\>")

### md:srl\_compare(58443, 16043, ?X21)

- md:srl\_compare(58443, 16043, "\>")

### md:compare(lt, 58443, 17031)

No.

### md:order(58443, 17031, ?Y21)

- md:order(58443, 17031, "\>")

### md:srl\_compare(58443, 17031, ?Z21)

- md:srl\_compare(58443, 17031, "\>")

### md:compare(lt, 58443, 58443)

No.

### md:order(58443, 58443, ?A22)

- md:order(58443, 58443, "=")

### md:srl\_compare(58443, 58443, ?B22)

- md:srl\_compare(58443, 58443, "=")

### md:compare(lt, 58443, 180156)

Yes.

### md:compare(lt, 180156, 18015)

No.

### md:order(180156, 18015, ?C22)

- md:order(180156, 18015, "\>")

### md:srl\_compare(180156, 18015, ?D22)

- md:srl\_compare(180156, 18015, "\>")

### md:compare(lt, 180156, 44009)

No.

### md:order(180156, 44009, ?E22)

- md:order(180156, 44009, "\>")

### md:srl\_compare(180156, 44009, ?F22)

- md:srl\_compare(180156, 44009, "\>")

### md:compare(lt, 180156, 16043)

No.

### md:order(180156, 16043, ?G22)

- md:order(180156, 16043, "\>")

### md:srl\_compare(180156, 16043, ?H22)

- md:srl\_compare(180156, 16043, "\>")

### md:compare(lt, 180156, 17031)

No.

### md:order(180156, 17031, ?I22)

- md:order(180156, 17031, "\>")

### md:srl\_compare(180156, 17031, ?J22)

- md:srl\_compare(180156, 17031, "\>")

### md:compare(lt, 180156, 58443)

No.

### md:compare(lt, 180156, 180156)

No.

### check 1 holds(?K22, ?L22)

- check 1 holds(water, 18015)
- check 1 holds(carbon dioxide, 44009)
- check 1 holds(methane, 16043)
- check 1 holds(ammonia, 17031)
- check 1 holds(salt, 58443)
- check 1 holds(glucose, 180156)

### share(?M22, water, ?N22)

- share(hydrogen, water, 111)
- share(oxygen, water, 888)

### md:number(111)

Yes.

### md:number(888)

Yes.

### md:sum(\[111, 888\], ?O22)

- md:sum(\[111, 888\], 999)

### md:compare(le, 999, 1000)

Yes.

### md:order(999, 1000, ?P22)

- md:order(999, 1000, "\<")

### md:srl\_compare(999, 1000, ?Q22)

- md:srl\_compare(999, 1000, "\<")

### md:compare(gt, 999, 996)

Yes.

### md:order(999, 996, ?R22)

- md:order(999, 996, "\>")

### md:srl\_compare(999, 996, ?S22)

- md:srl\_compare(999, 996, "\>")

### share(?M22, carbon dioxide, ?N22)

- share(carbon, carbon dioxide, 272)
- share(oxygen, carbon dioxide, 727)

### md:number(272)

Yes.

### md:number(727)

Yes.

### md:sum(\[272, 727\], ?O22)

- md:sum(\[272, 727\], 999)

### share(?M22, methane, ?N22)

- share(carbon, methane, 748)
- share(hydrogen, methane, 251)

### md:number(748)

Yes.

### md:number(251)

Yes.

### md:sum(\[251, 748\], ?O22)

- md:sum(\[251, 748\], 999)

### share(?M22, ammonia, ?N22)

- share(nitrogen, ammonia, 822)
- share(hydrogen, ammonia, 177)

### md:number(822)

Yes.

### md:number(177)

Yes.

### md:sum(\[177, 822\], ?O22)

- md:sum(\[177, 822\], 999)

### share(?M22, salt, ?N22)

- share(sodium, salt, 393)
- share(chlorine, salt, 606)

### md:number(393)

Yes.

### md:number(606)

Yes.

### md:sum(\[393, 606\], ?O22)

- md:sum(\[393, 606\], 999)

### share(?M22, glucose, ?N22)

- share(carbon, glucose, 400)
- share(hydrogen, glucose, 67)
- share(oxygen, glucose, 532)

### md:number(400)

Yes.

### md:number(67)

Yes.

### md:number(532)

Yes.

### md:sum(\[67, 400, 532\], ?O22)

- md:sum(\[67, 400, 532\], 999)

### md:added(\[67, 400, 532\], 0, none, ?T22)

- md:added(\[67, 400, 532\], 0, none, 999)

### md:run(sum, \[67, 400, 532\], ?U22, ?V22)

No answers.

### md:exactly(0, 67, ?W22)

- md:exactly(0, 67, 67)

### md:added(\[400, 532\], 67, none, ?X22)

- md:added(\[400, 532\], 67, none, 999)

### md:run(sum, \[400, 532\], ?Y22, ?Z22)

No answers.

### md:exactly(67, 400, ?A23)

- md:exactly(67, 400, 467)

### md:added(\[532\], 467, none, ?B23)

- md:added(\[532\], 467, none, 999)

### md:run(sum, \[532\], ?C23, ?D23)

No answers.

### md:exactly(467, 532, ?E23)

- md:exactly(467, 532, 999)

### md:added("\[\]", 999, none, ?F23)

- md:added("\[\]", 999, none, 999)

### md:added(\[393, 606\], 0, none, ?G23)

- md:added(\[393, 606\], 0, none, 999)

### md:run(sum, \[393, 606\], ?H23, ?I23)

No answers.

### md:exactly(0, 393, ?J23)

- md:exactly(0, 393, 393)

### md:added(\[606\], 393, none, ?K23)

- md:added(\[606\], 393, none, 999)

### md:run(sum, \[606\], ?L23, ?M23)

No answers.

### md:exactly(393, 606, ?N23)

- md:exactly(393, 606, 999)

### md:added(\[177, 822\], 0, none, ?O23)

- md:added(\[177, 822\], 0, none, 999)

### md:run(sum, \[177, 822\], ?P23, ?Q23)

No answers.

### md:exactly(0, 177, ?R23)

- md:exactly(0, 177, 177)

### md:added(\[822\], 177, none, ?S23)

- md:added(\[822\], 177, none, 999)

### md:run(sum, \[822\], ?T23, ?U23)

No answers.

### md:exactly(177, 822, ?V23)

- md:exactly(177, 822, 999)

### md:added(\[251, 748\], 0, none, ?W23)

- md:added(\[251, 748\], 0, none, 999)

### md:run(sum, \[251, 748\], ?X23, ?Y23)

No answers.

### md:exactly(0, 251, ?Z23)

- md:exactly(0, 251, 251)

### md:added(\[748\], 251, none, ?A24)

- md:added(\[748\], 251, none, 999)

### md:run(sum, \[748\], ?B24, ?C24)

No answers.

### md:exactly(251, 748, ?D24)

- md:exactly(251, 748, 999)

### md:added(\[272, 727\], 0, none, ?E24)

- md:added(\[272, 727\], 0, none, 999)

### md:run(sum, \[272, 727\], ?F24, ?G24)

No answers.

### md:exactly(0, 272, ?H24)

- md:exactly(0, 272, 272)

### md:added(\[727\], 272, none, ?I24)

- md:added(\[727\], 272, none, 999)

### md:run(sum, \[727\], ?J24, ?K24)

No answers.

### md:exactly(272, 727, ?L24)

- md:exactly(272, 727, 999)

### md:added(\[111, 888\], 0, none, ?M24)

- md:added(\[111, 888\], 0, none, 999)

### md:run(sum, \[111, 888\], ?N24, ?O24)

No answers.

### md:exactly(0, 111, ?P24)

- md:exactly(0, 111, 111)

### md:added(\[888\], 111, none, ?Q24)

- md:added(\[888\], 111, none, 999)

### md:run(sum, \[888\], ?R24, ?S24)

No answers.

### md:exactly(111, 888, ?T24)

- md:exactly(111, 888, 999)

### check 1 fails(?U24, ?V24)

No answers.

### check 1 holds(water, 18015)

Yes.

### check 1 holds(carbon dioxide, 44009)

Yes.

### check 1 holds(methane, 16043)

Yes.

### check 1 holds(ammonia, 17031)

Yes.

### check 1 holds(salt, 58443)

Yes.

### check 1 holds(glucose, 180156)

Yes.

### check 2 holds(?W24)

- check 2 holds(glucose)

### lighter(glucose, ?X24)

No answers.

### md:count("\[\]", ?Y24)

- md:count("\[\]", 0)

### md:compare(eq, 0, 0)

Yes.

### md:order(0, 0, ?Z24)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?A25)

- md:srl\_compare(0, 0, "=")

### lighter(?B25, glucose)

- lighter(water, glucose)
- lighter(carbon dioxide, glucose)
- lighter(methane, glucose)
- lighter(ammonia, glucose)
- lighter(salt, glucose)

### md:count(\[ammonia, carbon dioxide, methane, salt, water\], ?C25)

- md:count(\[ammonia, carbon dioxide, methane, salt, water\], 5)

### md:compare(eq, 5, 5)

Yes.

### md:order(5, 5, ?D25)

- md:order(5, 5, "=")

### md:srl\_compare(5, 5, ?E25)

- md:srl\_compare(5, 5, "=")

### check 2 fails(?F25)

No answers.

### check 2 holds(glucose)

Yes.

### mass(water, 18015)

Yes.

### mass(carbon dioxide, 44009)

Yes.

### mass(methane, 16043)

Yes.

### mass(ammonia, 17031)

Yes.

### mass(salt, 58443)

Yes.

### mass(glucose, 180156)

Yes.

### share(oxygen, water, 888)

Yes.

### share(oxygen, carbon dioxide, 727)

Yes.

### share(oxygen, glucose, 532)

Yes.

### md:added(\[12096, 72066, 95994\], 0, none, 180156)

Yes.

### md:added(\[72066, 95994\], 12096, none, 180156)

Yes.

### md:added(\[95994\], 84162, none, 180156)

Yes.

### md:added("\[\]", 180156, none, 180156)

Yes.

### md:added(\[22990, 35453\], 0, none, 58443)

Yes.

### md:added(\[35453\], 22990, none, 58443)

Yes.

### md:added("\[\]", 58443, none, 58443)

Yes.

### md:added(\[3024, 14007\], 0, none, 17031)

Yes.

### md:added(\[14007\], 3024, none, 17031)

Yes.

### md:added("\[\]", 17031, none, 17031)

Yes.

### md:added(\[4032, 12011\], 0, none, 16043)

Yes.

### md:added(\[12011\], 4032, none, 16043)

Yes.

### md:added("\[\]", 16043, none, 16043)

Yes.

### md:added(\[12011, 31998\], 0, none, 44009)

Yes.

### md:added(\[31998\], 12011, none, 44009)

Yes.

### md:added("\[\]", 44009, none, 44009)

Yes.

### md:added(\[2016, 15999\], 0, none, 18015)

Yes.

### md:added(\[15999\], 2016, none, 18015)

Yes.

### md:added("\[\]", 18015, none, 18015)

Yes.

### md:furthest(max, \[17031, 18015, 44009, 58443, 180156\], 16043, 180156)

Yes.

### md:furthest(max, \[18015, 44009, 58443, 180156\], 17031, 180156)

Yes.

### md:furthest(max, \[44009, 58443, 180156\], 18015, 180156)

Yes.

### md:furthest(max, \[58443, 180156\], 44009, 180156)

Yes.

### md:furthest(max, \[180156\], 58443, 180156)

Yes.

### md:furthest(max, "\[\]", 180156, 180156)

Yes.

### md:added(\[67, 400, 532\], 0, none, 999)

Yes.

### md:added(\[400, 532\], 67, none, 999)

Yes.

### md:added(\[532\], 467, none, 999)

Yes.

### md:added("\[\]", 999, none, 999)

Yes.

### md:added(\[393, 606\], 0, none, 999)

Yes.

### md:added(\[606\], 393, none, 999)

Yes.

### md:added(\[177, 822\], 0, none, 999)

Yes.

### md:added(\[822\], 177, none, 999)

Yes.

### md:added(\[251, 748\], 0, none, 999)

Yes.

### md:added(\[748\], 251, none, 999)

Yes.

### md:added(\[272, 727\], 0, none, 999)

Yes.

### md:added(\[727\], 272, none, 999)

Yes.

### md:added(\[111, 888\], 0, none, 999)

Yes.

### md:added(\[888\], 111, none, 999)

Yes.
