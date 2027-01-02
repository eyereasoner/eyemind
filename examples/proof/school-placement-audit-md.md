# Proof in Logic Markdown

## Answers

### placed(?child, ?school)

- placed(Ada, Centrum)
- placed(Bjorn, Centrum)
- placed(Clara, Haga)
- placed(Davi, Centrum)

### better(?child, ?school, ?score)

- better(Ada, Lindholmen, 1800)
- better(Bjorn, Backa, 2600)
- better(Clara, Haga, 800)
- better(Davi, Haga, 1600)

### flag(?child, ?reason)

- flag(Ada, the walk is too long)
- flag(Bjorn, the walk is too long)
- flag(Davi, the walk is too long)
- flag(Ada, another school is better)
- flag(Bjorn, another school is better)
- flag(Davi, another school is better)

### detour(?child, ?meters)

- detour(Ada, 3000)
- detour(Bjorn, 2000)
- detour(Clara, 150)
- detour(Davi, 1800)

## Check results

### placed(?child, ?school)

- [x] placed(Ada, Centrum)
- [x] placed(Bjorn, Centrum)
- [x] placed(Clara, Haga)
- [x] placed(Davi, Centrum)

### better(?child, ?school, ?score)

- [x] better(Ada, Lindholmen, 1800)
- [x] better(Bjorn, Backa, 2600)
- [x] better(Clara, Haga, 800)
- [x] better(Davi, Haga, 1600)

### detour(?child, ?meters)

- [x] detour(Ada, 3000)
- [x] detour(Bjorn, 2000)
- [x] detour(Clara, 150)
- [x] detour(Davi, 1800)

## Steps

### question 1(Ada, Centrum)

Clause 18, line 71:

?child = Ada, ?school = Centrum

- placed(Ada, Centrum)

### placed(Ada, Centrum)

Clause 12, line 30:

?child = Ada, ?school = Centrum, ?map = 600, ?walk = 3600, ?place = 2, ?any = ?A, ?other = ?B, ?far = ?C, ?rank = ?D, `List0` = \[600, 1200, 1800\], `Total0` = 600

- candidate(Ada, Centrum, 600, 3600, 2)
- every ?A for candidate(Ada, ?B, ?A, ?C, ?D), ?any must be a number or a date: \[600, 1200, 1800\]
- 600 = min(\[600, 1200, 1800\])
- ?map must be a number
- 600 = 600

### 600 = min(\[600, 1200, 1800\])

Clause 230:

`A` = 600, `As` = \[1200, 1800\], `V` = 600

- md:furthest(min, \[1200, 1800\], 600, 600)

### question 1(Bjorn, Centrum)

Clause 18, line 71:

?child = Bjorn, ?school = Centrum

- placed(Bjorn, Centrum)

### placed(Bjorn, Centrum)

Clause 12, line 30:

?child = Bjorn, ?school = Centrum, ?map = 1100, ?walk = 3100, ?place = 1, ?any = ?A, ?other = ?B, ?far = ?C, ?rank = ?D, `List0` = \[1100, 1400\], `Total0` = 1100

- candidate(Bjorn, Centrum, 1100, 3100, 1)
- every ?A for candidate(Bjorn, ?B, ?A, ?C, ?D), ?any must be a number or a date: \[1100, 1400\]
- 1100 = min(\[1100, 1400\])
- ?map must be a number
- 1100 = 1100

### 1100 = min(\[1100, 1400\])

Clause 230:

`A` = 1100, `As` = \[1400\], `V` = 1100

- md:furthest(min, \[1400\], 1100, 1100)

### question 1(Clara, Haga)

Clause 18, line 71:

?child = Clara, ?school = Haga

- placed(Clara, Haga)

### placed(Clara, Haga)

Clause 12, line 30:

?child = Clara, ?school = Haga, ?map = 650, ?walk = 800, ?place = 1, ?any = ?A, ?other = ?B, ?far = ?C, ?rank = ?D, `List0` = \[650, 900\], `Total0` = 650

- candidate(Clara, Haga, 650, 800, 1)
- every ?A for candidate(Clara, ?B, ?A, ?C, ?D), ?any must be a number or a date: \[650, 900\]
- 650 = min(\[650, 900\])
- ?map must be a number
- 650 = 650

### 650 = min(\[650, 900\])

Clause 230:

`A` = 650, `As` = \[900\], `V` = 650

- md:furthest(min, \[900\], 650, 650)

### question 1(Davi, Centrum)

Clause 18, line 71:

?child = Davi, ?school = Centrum

- placed(Davi, Centrum)

### placed(Davi, Centrum)

Clause 12, line 30:

?child = Davi, ?school = Centrum, ?map = 1000, ?walk = 2800, ?place = 2, ?any = ?A, ?other = ?B, ?far = ?C, ?rank = ?D, `List0` = \[1000, 1300\], `Total0` = 1000

- candidate(Davi, Centrum, 1000, 2800, 2)
- every ?A for candidate(Davi, ?B, ?A, ?C, ?D), ?any must be a number or a date: \[1000, 1300\]
- 1000 = min(\[1000, 1300\])
- ?map must be a number
- 1000 = 1000

### 1000 = min(\[1000, 1300\])

Clause 230:

`A` = 1000, `As` = \[1300\], `V` = 1000

- md:furthest(min, \[1300\], 1000, 1000)

### question 2(Ada, Lindholmen, 1800)

Clause 20, line 72:

?child = Ada, ?school = Lindholmen, ?score = 1800

- better(Ada, Lindholmen, 1800)

### better(Ada, Lindholmen, 1800)

Clause 14, line 45:

?child = Ada, ?school = Lindholmen, ?score = 1800, ?any = ?E, ?other = ?F, `List0` = \[1800, 3400\], `Total0` = 1800

- score(Ada, Lindholmen, 1800)
- every ?E for score(Ada, ?F, ?E), ?any must be a number or a date: \[1800, 3400\]
- 1800 = min(\[1800, 3400\])
- ?score must be a number
- 1800 = 1800

### score(Ada, Lindholmen, 1800)

Clause 13, line 37:

?child = Ada, ?school = Lindholmen, ?map = 1200, ?walk = 1800, ?place = 1, ?limit = 2500, ?step = 600, ?score = 1800

- candidate(Ada, Lindholmen, 1200, 1800, 1)
- limit(2500)
- step(600)
- ?walk must be a number or a date
- ?limit must be a number or a date
- 1800 \<= 2500
- ?walk must be a number
- ?step must be a number
- ?place must be a number
- 1800 = 1800 + 600 \* (1 - 1)

### 1800 = min(\[1800, 3400\])

Clause 230:

`A` = 1800, `As` = \[3400\], `V` = 1800

- md:furthest(min, \[3400\], 1800, 1800)

### question 2(Bjorn, Backa, 2600)

Clause 20, line 72:

?child = Bjorn, ?school = Backa, ?score = 2600

- better(Bjorn, Backa, 2600)

### better(Bjorn, Backa, 2600)

Clause 14, line 45:

?child = Bjorn, ?school = Backa, ?score = 2600, ?any = ?E, ?other = ?F, `List0` = \[2600\], `Total0` = 2600

- score(Bjorn, Backa, 2600)
- every ?E for score(Bjorn, ?F, ?E), ?any must be a number or a date: \[2600\]
- 2600 = min(\[2600\])
- ?score must be a number
- 2600 = 2600

### score(Bjorn, Backa, 2600)

Clause 13, line 37:

?child = Bjorn, ?school = Backa, ?map = 1400, ?walk = 2000, ?place = 2, ?limit = 2500, ?step = 600, ?score = 2600

- candidate(Bjorn, Backa, 1400, 2000, 2)
- limit(2500)
- step(600)
- ?walk must be a number or a date
- ?limit must be a number or a date
- 2000 \<= 2500
- ?walk must be a number
- ?step must be a number
- ?place must be a number
- 2600 = 2000 + 600 \* (2 - 1)

### 2600 = min(\[2600\])

Clause 230:

`A` = 2600, `As` = "\[\]", `V` = 2600

- md:furthest(min, "\[\]", 2600, 2600)

### question 2(Clara, Haga, 800)

Clause 20, line 72:

?child = Clara, ?school = Haga, ?score = 800

- better(Clara, Haga, 800)

### better(Clara, Haga, 800)

Clause 14, line 45:

?child = Clara, ?school = Haga, ?score = 800, ?any = ?E, ?other = ?F, `List0` = \[800, 2000\], `Total0` = 800

- score(Clara, Haga, 800)
- every ?E for score(Clara, ?F, ?E), ?any must be a number or a date: \[800, 2000\]
- 800 = min(\[800, 2000\])
- ?score must be a number
- 800 = 800

### score(Clara, Haga, 800)

Clause 13, line 37:

?child = Clara, ?school = Haga, ?map = 650, ?walk = 800, ?place = 1, ?limit = 2500, ?step = 600, ?score = 800

- candidate(Clara, Haga, 650, 800, 1)
- limit(2500)
- step(600)
- ?walk must be a number or a date
- ?limit must be a number or a date
- 800 \<= 2500
- ?walk must be a number
- ?step must be a number
- ?place must be a number
- 800 = 800 + 600 \* (1 - 1)

### 800 = min(\[800, 2000\])

Clause 230:

`A` = 800, `As` = \[2000\], `V` = 800

- md:furthest(min, \[2000\], 800, 800)

### question 2(Davi, Haga, 1600)

Clause 20, line 72:

?child = Davi, ?school = Haga, ?score = 1600

- better(Davi, Haga, 1600)

### better(Davi, Haga, 1600)

Clause 14, line 45:

?child = Davi, ?school = Haga, ?score = 1600, ?any = ?E, ?other = ?F, `List0` = \[1600\], `Total0` = 1600

- score(Davi, Haga, 1600)
- every ?E for score(Davi, ?F, ?E), ?any must be a number or a date: \[1600\]
- 1600 = min(\[1600\])
- ?score must be a number
- 1600 = 1600

### score(Davi, Haga, 1600)

Clause 13, line 37:

?child = Davi, ?school = Haga, ?map = 1300, ?walk = 1600, ?place = 1, ?limit = 2500, ?step = 600, ?score = 1600

- candidate(Davi, Haga, 1300, 1600, 1)
- limit(2500)
- step(600)
- ?walk must be a number or a date
- ?limit must be a number or a date
- 1600 \<= 2500
- ?walk must be a number
- ?step must be a number
- ?place must be a number
- 1600 = 1600 + 600 \* (1 - 1)

### 1600 = min(\[1600\])

Clause 230:

`A` = 1600, `As` = "\[\]", `V` = 1600

- md:furthest(min, "\[\]", 1600, 1600)

### score(Ada, Haga, 3400)

Clause 13, line 37:

?child = Ada, ?school = Haga, ?map = 1800, ?walk = 2200, ?place = 3, ?limit = 2500, ?step = 600, ?score = 3400

- candidate(Ada, Haga, 1800, 2200, 3)
- limit(2500)
- step(600)
- ?walk must be a number or a date
- ?limit must be a number or a date
- 2200 \<= 2500
- ?walk must be a number
- ?step must be a number
- ?place must be a number
- 3400 = 2200 + 600 \* (3 - 1)

### score(Clara, Centrum, 2000)

Clause 13, line 37:

?child = Clara, ?school = Centrum, ?map = 900, ?walk = 1400, ?place = 2, ?limit = 2500, ?step = 600, ?score = 2000

- candidate(Clara, Centrum, 900, 1400, 2)
- limit(2500)
- step(600)
- ?walk must be a number or a date
- ?limit must be a number or a date
- 1400 \<= 2500
- ?walk must be a number
- ?step must be a number
- ?place must be a number
- 2000 = 1400 + 600 \* (2 - 1)

### question 3(Ada, the walk is too long)

Clause 22, line 73:

?child = Ada, ?reason = the walk is too long

- flag(Ada, the walk is too long)

### flag(Ada, the walk is too long)

Clause 15, line 50:

?child = Ada, ?school = Centrum, ?map = 600, ?walk = 3600, ?place = 2, ?limit = 2500

- placed(Ada, Centrum)
- candidate(Ada, Centrum, 600, 3600, 2)
- limit(2500)
- ?walk must be a number or a date
- ?limit must be a number or a date
- 3600 \> 2500

### question 3(Bjorn, the walk is too long)

Clause 22, line 73:

?child = Bjorn, ?reason = the walk is too long

- flag(Bjorn, the walk is too long)

### flag(Bjorn, the walk is too long)

Clause 15, line 50:

?child = Bjorn, ?school = Centrum, ?map = 1100, ?walk = 3100, ?place = 1, ?limit = 2500

- placed(Bjorn, Centrum)
- candidate(Bjorn, Centrum, 1100, 3100, 1)
- limit(2500)
- ?walk must be a number or a date
- ?limit must be a number or a date
- 3100 \> 2500

### question 3(Davi, the walk is too long)

Clause 22, line 73:

?child = Davi, ?reason = the walk is too long

- flag(Davi, the walk is too long)

### flag(Davi, the walk is too long)

Clause 15, line 50:

?child = Davi, ?school = Centrum, ?map = 1000, ?walk = 2800, ?place = 2, ?limit = 2500

- placed(Davi, Centrum)
- candidate(Davi, Centrum, 1000, 2800, 2)
- limit(2500)
- ?walk must be a number or a date
- ?limit must be a number or a date
- 2800 \> 2500

### question 3(Ada, another school is better)

Clause 22, line 73:

?child = Ada, ?reason = another school is better

- flag(Ada, another school is better)

### flag(Ada, another school is better)

Clause 16, line 57:

?child = Ada, ?school = Centrum, ?other = Lindholmen, ?score = 1800

- placed(Ada, Centrum)
- better(Ada, Lindholmen, 1800)
- Lindholmen \!= Centrum

### question 3(Bjorn, another school is better)

Clause 22, line 73:

?child = Bjorn, ?reason = another school is better

- flag(Bjorn, another school is better)

### flag(Bjorn, another school is better)

Clause 16, line 57:

?child = Bjorn, ?school = Centrum, ?other = Backa, ?score = 2600

- placed(Bjorn, Centrum)
- better(Bjorn, Backa, 2600)
- Backa \!= Centrum

### question 3(Davi, another school is better)

Clause 22, line 73:

?child = Davi, ?reason = another school is better

- flag(Davi, another school is better)

### flag(Davi, another school is better)

Clause 16, line 57:

?child = Davi, ?school = Centrum, ?other = Haga, ?score = 1600

- placed(Davi, Centrum)
- better(Davi, Haga, 1600)
- Haga \!= Centrum

### question 4(Ada, 3000)

Clause 24, line 74:

?child = Ada, ?meters = 3000

- detour(Ada, 3000)

### detour(Ada, 3000)

Clause 17, line 63:

?child = Ada, ?school = Centrum, ?map = 600, ?walk = 3600, ?place = 2, ?meters = 3000

- placed(Ada, Centrum)
- candidate(Ada, Centrum, 600, 3600, 2)
- ?walk must be a number
- ?map must be a number
- 3000 = 3600 - 600

### question 4(Bjorn, 2000)

Clause 24, line 74:

?child = Bjorn, ?meters = 2000

- detour(Bjorn, 2000)

### detour(Bjorn, 2000)

Clause 17, line 63:

?child = Bjorn, ?school = Centrum, ?map = 1100, ?walk = 3100, ?place = 1, ?meters = 2000

- placed(Bjorn, Centrum)
- candidate(Bjorn, Centrum, 1100, 3100, 1)
- ?walk must be a number
- ?map must be a number
- 2000 = 3100 - 1100

### question 4(Clara, 150)

Clause 24, line 74:

?child = Clara, ?meters = 150

- detour(Clara, 150)

### detour(Clara, 150)

Clause 17, line 63:

?child = Clara, ?school = Haga, ?map = 650, ?walk = 800, ?place = 1, ?meters = 150

- placed(Clara, Haga)
- candidate(Clara, Haga, 650, 800, 1)
- ?walk must be a number
- ?map must be a number
- 150 = 800 - 650

### question 4(Davi, 1800)

Clause 24, line 74:

?child = Davi, ?meters = 1800

- detour(Davi, 1800)

### detour(Davi, 1800)

Clause 17, line 63:

?child = Davi, ?school = Centrum, ?map = 1000, ?walk = 2800, ?place = 2, ?meters = 1800

- placed(Davi, Centrum)
- candidate(Davi, Centrum, 1000, 2800, 2)
- ?walk must be a number
- ?map must be a number
- 1800 = 2800 - 1000

### check 1 holds(Ada, Centrum)

Clause 26, line 80:

?child = Ada, ?school = Centrum, ?map = 600, ?walk = 3600, ?place = 2, ?any = ?G, `List0` = \[Centrum\], `Total0` = 1

- placed(Ada, Centrum)
- candidate(Ada, Centrum, 600, 3600, 2)
- every ?G for placed(Ada, ?G): \[Centrum\]
- 1 = count(\[Centrum\])
- 1 = 1
- ?map must be a number or a date
- 600 \< 1101

### check 1 holds(Bjorn, Centrum)

Clause 26, line 80:

?child = Bjorn, ?school = Centrum, ?map = 1100, ?walk = 3100, ?place = 1, ?any = ?G, `List0` = \[Centrum\], `Total0` = 1

- placed(Bjorn, Centrum)
- candidate(Bjorn, Centrum, 1100, 3100, 1)
- every ?G for placed(Bjorn, ?G): \[Centrum\]
- 1 = count(\[Centrum\])
- 1 = 1
- ?map must be a number or a date
- 1100 \< 1101

### check 1 holds(Clara, Haga)

Clause 26, line 80:

?child = Clara, ?school = Haga, ?map = 650, ?walk = 800, ?place = 1, ?any = ?G, `List0` = \[Haga\], `Total0` = 1

- placed(Clara, Haga)
- candidate(Clara, Haga, 650, 800, 1)
- every ?G for placed(Clara, ?G): \[Haga\]
- 1 = count(\[Haga\])
- 1 = 1
- ?map must be a number or a date
- 650 \< 1101

### check 1 holds(Davi, Centrum)

Clause 26, line 80:

?child = Davi, ?school = Centrum, ?map = 1000, ?walk = 2800, ?place = 2, ?any = ?G, `List0` = \[Centrum\], `Total0` = 1

- placed(Davi, Centrum)
- candidate(Davi, Centrum, 1000, 2800, 2)
- every ?G for placed(Davi, ?G): \[Centrum\]
- 1 = count(\[Centrum\])
- 1 = 1
- ?map must be a number or a date
- 1000 \< 1101

### check 2 holds(Ada, Lindholmen, 1800)

Clause 30, line 86:

?child = Ada, ?school = Lindholmen, ?score = 1800, ?map = 1200, ?walk = 1800, ?place = 1

- better(Ada, Lindholmen, 1800)
- candidate(Ada, Lindholmen, 1200, 1800, 1)
- ?walk must be a number or a date
- 1800 \<= 2500
- ?score must be a number
- ?walk must be a number
- ?place must be a number
- 1800 - 1800 = 600 \* 1 - 600

### check 2 holds(Bjorn, Backa, 2600)

Clause 30, line 86:

?child = Bjorn, ?school = Backa, ?score = 2600, ?map = 1400, ?walk = 2000, ?place = 2

- better(Bjorn, Backa, 2600)
- candidate(Bjorn, Backa, 1400, 2000, 2)
- ?walk must be a number or a date
- 2000 \<= 2500
- ?score must be a number
- ?walk must be a number
- ?place must be a number
- 2600 - 2000 = 600 \* 2 - 600

### check 2 holds(Clara, Haga, 800)

Clause 30, line 86:

?child = Clara, ?school = Haga, ?score = 800, ?map = 650, ?walk = 800, ?place = 1

- better(Clara, Haga, 800)
- candidate(Clara, Haga, 650, 800, 1)
- ?walk must be a number or a date
- 800 \<= 2500
- ?score must be a number
- ?walk must be a number
- ?place must be a number
- 800 - 800 = 600 \* 1 - 600

### check 2 holds(Davi, Haga, 1600)

Clause 30, line 86:

?child = Davi, ?school = Haga, ?score = 1600, ?map = 1300, ?walk = 1600, ?place = 1

- better(Davi, Haga, 1600)
- candidate(Davi, Haga, 1300, 1600, 1)
- ?walk must be a number or a date
- 1600 \<= 2500
- ?score must be a number
- ?walk must be a number
- ?place must be a number
- 1600 - 1600 = 600 \* 1 - 600

### check 3 holds(Ada, 3000)

Clause 34, line 92:

?child = Ada, ?meters = 3000, ?school = Centrum

- detour(Ada, 3000)
- placed(Ada, Centrum)
- ?meters must be a number or a date
- 3000 \> 0

### check 3 holds(Bjorn, 2000)

Clause 34, line 92:

?child = Bjorn, ?meters = 2000, ?school = Centrum

- detour(Bjorn, 2000)
- placed(Bjorn, Centrum)
- ?meters must be a number or a date
- 2000 \> 0

### check 3 holds(Clara, 150)

Clause 34, line 92:

?child = Clara, ?meters = 150, ?school = Haga

- detour(Clara, 150)
- placed(Clara, Haga)
- ?meters must be a number or a date
- 150 \> 0

### check 3 holds(Davi, 1800)

Clause 34, line 92:

?child = Davi, ?meters = 1800, ?school = Centrum

- detour(Davi, 1800)
- placed(Davi, Centrum)
- ?meters must be a number or a date
- 1800 \> 0

## Derived facts

### question 1(?H, ?I)

- question 1(Ada, Centrum)
- question 1(Bjorn, Centrum)
- question 1(Clara, Haga)
- question 1(Davi, Centrum)

### placed(?H, ?I)

- placed(Ada, Centrum)
- placed(Bjorn, Centrum)
- placed(Clara, Haga)
- placed(Davi, Centrum)

### question 2(?H, ?I, ?J)

- question 2(Ada, Lindholmen, 1800)
- question 2(Bjorn, Backa, 2600)
- question 2(Clara, Haga, 800)
- question 2(Davi, Haga, 1600)

### better(?H, ?I, ?J)

- better(Ada, Lindholmen, 1800)
- better(Bjorn, Backa, 2600)
- better(Clara, Haga, 800)
- better(Davi, Haga, 1600)

### score(?H, ?I, ?J)

- score(Ada, Lindholmen, 1800)
- score(Ada, Haga, 3400)
- score(Bjorn, Backa, 2600)
- score(Clara, Haga, 800)
- score(Clara, Centrum, 2000)
- score(Davi, Haga, 1600)

### question 3(?H, ?I)

- question 3(Ada, the walk is too long)
- question 3(Bjorn, the walk is too long)
- question 3(Davi, the walk is too long)
- question 3(Ada, another school is better)
- question 3(Bjorn, another school is better)
- question 3(Davi, another school is better)

### flag(?H, ?I)

- flag(Ada, the walk is too long)
- flag(Bjorn, the walk is too long)
- flag(Davi, the walk is too long)
- flag(Ada, another school is better)
- flag(Bjorn, another school is better)
- flag(Davi, another school is better)

### question 4(?H, ?I)

- question 4(Ada, 3000)
- question 4(Bjorn, 2000)
- question 4(Clara, 150)
- question 4(Davi, 1800)

### detour(?H, ?I)

- detour(Ada, 3000)
- detour(Bjorn, 2000)
- detour(Clara, 150)
- detour(Davi, 1800)

### check 1 holds(?H, ?I)

- check 1 holds(Ada, Centrum)
- check 1 holds(Bjorn, Centrum)
- check 1 holds(Clara, Haga)
- check 1 holds(Davi, Centrum)

### check 1 fails(?H, ?I)

No answers.

### check 2 holds(?H, ?I, ?J)

- check 2 holds(Ada, Lindholmen, 1800)
- check 2 holds(Bjorn, Backa, 2600)
- check 2 holds(Clara, Haga, 800)
- check 2 holds(Davi, Haga, 1600)

### check 2 fails(?H, ?I, ?J)

No answers.

### check 3 holds(?H, ?I)

- check 3 holds(Ada, 3000)
- check 3 holds(Bjorn, 2000)
- check 3 holds(Clara, 150)
- check 3 holds(Davi, 1800)

### check 3 fails(?H, ?I)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(Ada, Centrum)
- question 1(Bjorn, Centrum)
- question 1(Clara, Haga)
- question 1(Davi, Centrum)

### placed(?C, ?D)

- placed(Ada, Centrum)
- placed(Bjorn, Centrum)
- placed(Clara, Haga)
- placed(Davi, Centrum)

### md:ordered(600)

Yes.

### md:number(600)

Yes.

### md:ordered(1200)

Yes.

### md:number(1200)

Yes.

### md:ordered(1800)

Yes.

### md:number(1800)

Yes.

### md:min(\[600, 1200, 1800\], ?E)

- md:min(\[600, 1200, 1800\], 600)

### md:compare(eq, 600, 600)

Yes.

### md:order(600, 600, ?F)

- md:order(600, 600, "=")

### md:srl\_compare(600, 600, ?G)

- md:srl\_compare(600, 600, "=")

### md:compare(eq, 1200, 600)

No.

### md:order(1200, 600, ?H)

- md:order(1200, 600, "\>")

### md:srl\_compare(1200, 600, ?I)

- md:srl\_compare(1200, 600, "\>")

### md:compare(eq, 1800, 600)

No.

### md:order(1800, 600, ?J)

- md:order(1800, 600, "\>")

### md:srl\_compare(1800, 600, ?K)

- md:srl\_compare(1800, 600, "\>")

### md:ordered(1100)

Yes.

### md:number(1100)

Yes.

### md:ordered(1400)

Yes.

### md:number(1400)

Yes.

### md:min(\[1100, 1400\], ?E)

- md:min(\[1100, 1400\], 1100)

### md:compare(eq, 1100, 1100)

Yes.

### md:order(1100, 1100, ?L)

- md:order(1100, 1100, "=")

### md:srl\_compare(1100, 1100, ?M)

- md:srl\_compare(1100, 1100, "=")

### md:compare(eq, 1400, 1100)

No.

### md:order(1400, 1100, ?N)

- md:order(1400, 1100, "\>")

### md:srl\_compare(1400, 1100, ?O)

- md:srl\_compare(1400, 1100, "\>")

### md:ordered(650)

Yes.

### md:number(650)

Yes.

### md:ordered(900)

Yes.

### md:number(900)

Yes.

### md:min(\[650, 900\], ?E)

- md:min(\[650, 900\], 650)

### md:compare(eq, 650, 650)

Yes.

### md:order(650, 650, ?P)

- md:order(650, 650, "=")

### md:srl\_compare(650, 650, ?Q)

- md:srl\_compare(650, 650, "=")

### md:compare(eq, 900, 650)

No.

### md:order(900, 650, ?R)

- md:order(900, 650, "\>")

### md:srl\_compare(900, 650, ?S)

- md:srl\_compare(900, 650, "\>")

### md:ordered(1000)

Yes.

### md:number(1000)

Yes.

### md:ordered(1300)

Yes.

### md:number(1300)

Yes.

### md:min(\[1000, 1300\], ?E)

- md:min(\[1000, 1300\], 1000)

### md:compare(eq, 1000, 1000)

Yes.

### md:order(1000, 1000, ?T)

- md:order(1000, 1000, "=")

### md:srl\_compare(1000, 1000, ?U)

- md:srl\_compare(1000, 1000, "=")

### md:compare(eq, 1300, 1000)

No.

### md:order(1300, 1000, ?V)

- md:order(1300, 1000, "\>")

### md:srl\_compare(1300, 1000, ?W)

- md:srl\_compare(1300, 1000, "\>")

### md:furthest(min, \[1300\], 1000, ?X)

- md:furthest(min, \[1300\], 1000, 1000)

### md:run(min, \[1300\], ?Y, ?Z)

No answers.

### md:further(min, 1300, 1000, ?A1)

- md:further(min, 1300, 1000, 1000)

### md:apply(min, \[1300, 1000\], ?B1)

- md:apply(min, \[1300, 1000\], 1000)

### md:calculate(min, \[1300, 1000\], ?C1)

- md:calculate(min, \[1300, 1000\], 1000)

### md:furthest(min, "\[\]", 1000, ?D1)

- md:furthest(min, "\[\]", 1000, 1000)

### md:furthest(min, \[900\], 650, ?E1)

- md:furthest(min, \[900\], 650, 650)

### md:run(min, \[900\], ?F1, ?G1)

No answers.

### md:further(min, 900, 650, ?H1)

- md:further(min, 900, 650, 650)

### md:apply(min, \[900, 650\], ?I1)

- md:apply(min, \[900, 650\], 650)

### md:calculate(min, \[900, 650\], ?J1)

- md:calculate(min, \[900, 650\], 650)

### md:furthest(min, "\[\]", 650, ?K1)

- md:furthest(min, "\[\]", 650, 650)

### md:furthest(min, \[1400\], 1100, ?L1)

- md:furthest(min, \[1400\], 1100, 1100)

### md:run(min, \[1400\], ?M1, ?N1)

No answers.

### md:further(min, 1400, 1100, ?O1)

- md:further(min, 1400, 1100, 1100)

### md:apply(min, \[1400, 1100\], ?P1)

- md:apply(min, \[1400, 1100\], 1100)

### md:calculate(min, \[1400, 1100\], ?Q1)

- md:calculate(min, \[1400, 1100\], 1100)

### md:furthest(min, "\[\]", 1100, ?R1)

- md:furthest(min, "\[\]", 1100, 1100)

### md:furthest(min, \[1200, 1800\], 600, ?S1)

- md:furthest(min, \[1200, 1800\], 600, 600)

### md:run(min, \[1200, 1800\], ?T1, ?U1)

No answers.

### md:further(min, 1200, 600, ?V1)

- md:further(min, 1200, 600, 600)

### md:apply(min, \[1200, 600\], ?W1)

- md:apply(min, \[1200, 600\], 600)

### md:calculate(min, \[1200, 600\], ?X1)

- md:calculate(min, \[1200, 600\], 600)

### md:furthest(min, \[1800\], 600, ?Y1)

- md:furthest(min, \[1800\], 600, 600)

### md:run(min, \[1800\], ?Z1, ?A2)

No answers.

### md:further(min, 1800, 600, ?B2)

- md:further(min, 1800, 600, 600)

### md:apply(min, \[1800, 600\], ?C2)

- md:apply(min, \[1800, 600\], 600)

### md:calculate(min, \[1800, 600\], ?D2)

- md:calculate(min, \[1800, 600\], 600)

### md:furthest(min, "\[\]", 600, ?E2)

- md:furthest(min, "\[\]", 600, 600)

### question 2(?F2, ?G2, ?H2)

- question 2(Ada, Lindholmen, 1800)
- question 2(Bjorn, Backa, 2600)
- question 2(Clara, Haga, 800)
- question 2(Davi, Haga, 1600)

### better(?I2, ?J2, ?K2)

- better(Ada, Lindholmen, 1800)
- better(Bjorn, Backa, 2600)
- better(Clara, Haga, 800)
- better(Davi, Haga, 1600)

### score(?L2, ?M2, ?N2)

- score(Ada, Lindholmen, 1800)
- score(Ada, Haga, 3400)
- score(Bjorn, Backa, 2600)
- score(Clara, Haga, 800)
- score(Clara, Centrum, 2000)
- score(Davi, Haga, 1600)

### score(Ada, ?O2, ?P2)

- score(Ada, Lindholmen, 1800)
- score(Ada, Haga, 3400)

### md:ordered(3400)

Yes.

### md:number(3400)

Yes.

### md:min(\[1800, 3400\], ?Q2)

- md:min(\[1800, 3400\], 1800)

### md:compare(eq, 1800, 1800)

Yes.

### md:order(1800, 1800, ?R2)

- md:order(1800, 1800, "=")

### md:srl\_compare(1800, 1800, ?S2)

- md:srl\_compare(1800, 1800, "=")

### md:compare(eq, 3400, 1800)

No.

### md:order(3400, 1800, ?T2)

- md:order(3400, 1800, "\>")

### md:srl\_compare(3400, 1800, ?U2)

- md:srl\_compare(3400, 1800, "\>")

### score(Bjorn, ?O2, ?P2)

- score(Bjorn, Backa, 2600)

### md:ordered(2600)

Yes.

### md:number(2600)

Yes.

### md:min(\[2600\], ?Q2)

- md:min(\[2600\], 2600)

### md:compare(eq, 2600, 2600)

Yes.

### md:order(2600, 2600, ?V2)

- md:order(2600, 2600, "=")

### md:srl\_compare(2600, 2600, ?W2)

- md:srl\_compare(2600, 2600, "=")

### score(Clara, ?O2, ?P2)

- score(Clara, Haga, 800)
- score(Clara, Centrum, 2000)

### md:ordered(800)

Yes.

### md:number(800)

Yes.

### md:ordered(2000)

Yes.

### md:number(2000)

Yes.

### md:min(\[800, 2000\], ?Q2)

- md:min(\[800, 2000\], 800)

### md:compare(eq, 800, 800)

Yes.

### md:order(800, 800, ?X2)

- md:order(800, 800, "=")

### md:srl\_compare(800, 800, ?Y2)

- md:srl\_compare(800, 800, "=")

### md:compare(eq, 2000, 800)

No.

### md:order(2000, 800, ?Z2)

- md:order(2000, 800, "\>")

### md:srl\_compare(2000, 800, ?A3)

- md:srl\_compare(2000, 800, "\>")

### score(Davi, ?O2, ?P2)

- score(Davi, Haga, 1600)

### md:ordered(1600)

Yes.

### md:number(1600)

Yes.

### md:min(\[1600\], ?Q2)

- md:min(\[1600\], 1600)

### md:compare(eq, 1600, 1600)

Yes.

### md:order(1600, 1600, ?B3)

- md:order(1600, 1600, "=")

### md:srl\_compare(1600, 1600, ?C3)

- md:srl\_compare(1600, 1600, "=")

### md:furthest(min, "\[\]", 1600, ?D3)

- md:furthest(min, "\[\]", 1600, 1600)

### md:furthest(min, \[2000\], 800, ?E3)

- md:furthest(min, \[2000\], 800, 800)

### md:run(min, \[2000\], ?F3, ?G3)

No answers.

### md:further(min, 2000, 800, ?H3)

- md:further(min, 2000, 800, 800)

### md:apply(min, \[2000, 800\], ?I3)

- md:apply(min, \[2000, 800\], 800)

### md:calculate(min, \[2000, 800\], ?J3)

- md:calculate(min, \[2000, 800\], 800)

### md:furthest(min, "\[\]", 800, ?K3)

- md:furthest(min, "\[\]", 800, 800)

### md:furthest(min, "\[\]", 2600, ?L3)

- md:furthest(min, "\[\]", 2600, 2600)

### md:furthest(min, \[3400\], 1800, ?M3)

- md:furthest(min, \[3400\], 1800, 1800)

### md:run(min, \[3400\], ?N3, ?O3)

No answers.

### md:further(min, 3400, 1800, ?P3)

- md:further(min, 3400, 1800, 1800)

### md:apply(min, \[3400, 1800\], ?Q3)

- md:apply(min, \[3400, 1800\], 1800)

### md:calculate(min, \[3400, 1800\], ?R3)

- md:calculate(min, \[3400, 1800\], 1800)

### md:furthest(min, "\[\]", 1800, ?S3)

- md:furthest(min, "\[\]", 1800, 1800)

### md:ordered(3600)

Yes.

### md:number(3600)

Yes.

### md:ordered(2500)

Yes.

### md:number(2500)

Yes.

### md:compare(le, 3600, 2500)

No.

### md:order(3600, 2500, ?T3)

- md:order(3600, 2500, "\>")

### md:srl\_compare(3600, 2500, ?U3)

- md:srl\_compare(3600, 2500, "\>")

### md:compare(le, 1800, 2500)

Yes.

### md:order(1800, 2500, ?V3)

- md:order(1800, 2500, "\<")

### md:srl\_compare(1800, 2500, ?W3)

- md:srl\_compare(1800, 2500, "\<")

### md:number(1)

Yes.

### md:is(?X3, md:native(`add(1800, mul(600, sub(1, 1)))`, \[1800, 600, 1\]))

- md:is(1800, md:native(`add(1800, mul(600, sub(1, 1)))`, \[1800, 600, 1\]))

### md:eval(md:native(`add(1800, mul(600, sub(1, 1)))`, \[1800, 600, 1\]), ?Y3)

- md:eval(md:native(`add(1800, mul(600, sub(1, 1)))`, \[1800, 600, 1\]), 1800)

### md:all\_native(\[1800, 600, 1\])

Yes.

### md:all\_native(\[1\])

Yes.

### md:ordered(2200)

Yes.

### md:number(2200)

Yes.

### md:compare(le, 2200, 2500)

Yes.

### md:order(2200, 2500, ?Z3)

- md:order(2200, 2500, "\<")

### md:srl\_compare(2200, 2500, ?A4)

- md:srl\_compare(2200, 2500, "\<")

### md:number(3)

Yes.

### md:is(?X3, md:native(`add(2200, mul(600, sub(3, 1)))`, \[2200, 600, 3\]))

- md:is(3400, md:native(`add(2200, mul(600, sub(3, 1)))`, \[2200, 600, 3\]))

### md:eval(md:native(`add(2200, mul(600, sub(3, 1)))`, \[2200, 600, 3\]), ?B4)

- md:eval(md:native(`add(2200, mul(600, sub(3, 1)))`, \[2200, 600, 3\]), 3400)

### md:all\_native(\[2200, 600, 3\])

Yes.

### md:all\_native(\[3\])

Yes.

### md:ordered(3100)

Yes.

### md:number(3100)

Yes.

### md:compare(le, 3100, 2500)

No.

### md:order(3100, 2500, ?C4)

- md:order(3100, 2500, "\>")

### md:srl\_compare(3100, 2500, ?D4)

- md:srl\_compare(3100, 2500, "\>")

### md:compare(le, 2000, 2500)

Yes.

### md:order(2000, 2500, ?E4)

- md:order(2000, 2500, "\<")

### md:srl\_compare(2000, 2500, ?F4)

- md:srl\_compare(2000, 2500, "\<")

### md:number(2)

Yes.

### md:is(?X3, md:native(`add(2000, mul(600, sub(2, 1)))`, \[2000, 600, 2\]))

- md:is(2600, md:native(`add(2000, mul(600, sub(2, 1)))`, \[2000, 600, 2\]))

### md:eval(md:native(`add(2000, mul(600, sub(2, 1)))`, \[2000, 600, 2\]), ?G4)

- md:eval(md:native(`add(2000, mul(600, sub(2, 1)))`, \[2000, 600, 2\]), 2600)

### md:all\_native(\[2000, 600, 2\])

Yes.

### md:all\_native(\[2\])

Yes.

### md:compare(le, 800, 2500)

Yes.

### md:order(800, 2500, ?H4)

- md:order(800, 2500, "\<")

### md:srl\_compare(800, 2500, ?I4)

- md:srl\_compare(800, 2500, "\<")

### md:is(?X3, md:native(`add(800, mul(600, sub(1, 1)))`, \[800, 600, 1\]))

- md:is(800, md:native(`add(800, mul(600, sub(1, 1)))`, \[800, 600, 1\]))

### md:eval(md:native(`add(800, mul(600, sub(1, 1)))`, \[800, 600, 1\]), ?J4)

- md:eval(md:native(`add(800, mul(600, sub(1, 1)))`, \[800, 600, 1\]), 800)

### md:all\_native(\[800, 600, 1\])

Yes.

### md:compare(le, 1400, 2500)

Yes.

### md:order(1400, 2500, ?K4)

- md:order(1400, 2500, "\<")

### md:srl\_compare(1400, 2500, ?L4)

- md:srl\_compare(1400, 2500, "\<")

### md:is(?X3, md:native(`add(1400, mul(600, sub(2, 1)))`, \[1400, 600, 2\]))

- md:is(2000, md:native(`add(1400, mul(600, sub(2, 1)))`, \[1400, 600, 2\]))

### md:eval(md:native(`add(1400, mul(600, sub(2, 1)))`, \[1400, 600, 2\]), ?M4)

- md:eval(md:native(`add(1400, mul(600, sub(2, 1)))`, \[1400, 600, 2\]), 2000)

### md:all\_native(\[1400, 600, 2\])

Yes.

### md:ordered(2800)

Yes.

### md:number(2800)

Yes.

### md:compare(le, 2800, 2500)

No.

### md:order(2800, 2500, ?N4)

- md:order(2800, 2500, "\>")

### md:srl\_compare(2800, 2500, ?O4)

- md:srl\_compare(2800, 2500, "\>")

### md:compare(le, 1600, 2500)

Yes.

### md:order(1600, 2500, ?P4)

- md:order(1600, 2500, "\<")

### md:srl\_compare(1600, 2500, ?Q4)

- md:srl\_compare(1600, 2500, "\<")

### md:is(?X3, md:native(`add(1600, mul(600, sub(1, 1)))`, \[1600, 600, 1\]))

- md:is(1600, md:native(`add(1600, mul(600, sub(1, 1)))`, \[1600, 600, 1\]))

### md:eval(md:native(`add(1600, mul(600, sub(1, 1)))`, \[1600, 600, 1\]), ?R4)

- md:eval(md:native(`add(1600, mul(600, sub(1, 1)))`, \[1600, 600, 1\]), 1600)

### md:all\_native(\[1600, 600, 1\])

Yes.

### question 3(?S4, ?T4)

- question 3(Ada, the walk is too long)
- question 3(Bjorn, the walk is too long)
- question 3(Davi, the walk is too long)
- question 3(Ada, another school is better)
- question 3(Bjorn, another school is better)
- question 3(Davi, another school is better)

### flag(?U4, ?V4)

- flag(Ada, the walk is too long)
- flag(Bjorn, the walk is too long)
- flag(Davi, the walk is too long)
- flag(Ada, another school is better)
- flag(Bjorn, another school is better)
- flag(Davi, another school is better)

### md:compare(gt, 3600, 2500)

Yes.

### md:compare(gt, 3100, 2500)

Yes.

### md:compare(gt, 800, 2500)

No.

### md:compare(gt, 2800, 2500)

Yes.

### better(Ada, ?W4, ?X4)

- better(Ada, Lindholmen, 1800)

### better(Bjorn, ?W4, ?X4)

- better(Bjorn, Backa, 2600)

### better(Clara, ?W4, ?X4)

- better(Clara, Haga, 800)

### better(Davi, ?W4, ?X4)

- better(Davi, Haga, 1600)

### question 4(?Y4, ?Z4)

- question 4(Ada, 3000)
- question 4(Bjorn, 2000)
- question 4(Clara, 150)
- question 4(Davi, 1800)

### detour(?A5, ?B5)

- detour(Ada, 3000)
- detour(Bjorn, 2000)
- detour(Clara, 150)
- detour(Davi, 1800)

### md:is(?C5, md:native(`sub(3600, 600)`, \[3600, 600\]))

- md:is(3000, md:native(`sub(3600, 600)`, \[3600, 600\]))

### md:eval(md:native(`sub(3600, 600)`, \[3600, 600\]), ?D5)

- md:eval(md:native(`sub(3600, 600)`, \[3600, 600\]), 3000)

### md:all\_native(\[3600, 600\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:is(?C5, md:native(`sub(3100, 1100)`, \[3100, 1100\]))

- md:is(2000, md:native(`sub(3100, 1100)`, \[3100, 1100\]))

### md:eval(md:native(`sub(3100, 1100)`, \[3100, 1100\]), ?E5)

- md:eval(md:native(`sub(3100, 1100)`, \[3100, 1100\]), 2000)

### md:all\_native(\[3100, 1100\])

Yes.

### md:is(?C5, md:native(`sub(800, 650)`, \[800, 650\]))

- md:is(150, md:native(`sub(800, 650)`, \[800, 650\]))

### md:eval(md:native(`sub(800, 650)`, \[800, 650\]), ?F5)

- md:eval(md:native(`sub(800, 650)`, \[800, 650\]), 150)

### md:all\_native(\[800, 650\])

Yes.

### md:is(?C5, md:native(`sub(2800, 1000)`, \[2800, 1000\]))

- md:is(1800, md:native(`sub(2800, 1000)`, \[2800, 1000\]))

### md:eval(md:native(`sub(2800, 1000)`, \[2800, 1000\]), ?G5)

- md:eval(md:native(`sub(2800, 1000)`, \[2800, 1000\]), 1800)

### md:all\_native(\[2800, 1000\])

Yes.

### check 1 holds(?H5, ?I5)

- check 1 holds(Ada, Centrum)
- check 1 holds(Bjorn, Centrum)
- check 1 holds(Clara, Haga)
- check 1 holds(Davi, Centrum)

### placed(Ada, ?J5)

- placed(Ada, Centrum)

### md:count(\[Centrum\], ?K5)

- md:count(\[Centrum\], 1)

### md:compare(eq, 1, 1)

Yes.

### md:order(1, 1, ?L5)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?M5)

- md:srl\_compare(1, 1, "=")

### md:compare(lt, 600, 1101)

Yes.

### md:order(600, 1101, ?N5)

- md:order(600, 1101, "\<")

### md:srl\_compare(600, 1101, ?O5)

- md:srl\_compare(600, 1101, "\<")

### placed(Bjorn, ?J5)

- placed(Bjorn, Centrum)

### md:compare(lt, 1100, 1101)

Yes.

### md:order(1100, 1101, ?P5)

- md:order(1100, 1101, "\<")

### md:srl\_compare(1100, 1101, ?Q5)

- md:srl\_compare(1100, 1101, "\<")

### placed(Clara, ?J5)

- placed(Clara, Haga)

### md:count(\[Haga\], ?K5)

- md:count(\[Haga\], 1)

### md:compare(lt, 650, 1101)

Yes.

### md:order(650, 1101, ?R5)

- md:order(650, 1101, "\<")

### md:srl\_compare(650, 1101, ?S5)

- md:srl\_compare(650, 1101, "\<")

### placed(Davi, ?J5)

- placed(Davi, Centrum)

### md:compare(lt, 1000, 1101)

Yes.

### md:order(1000, 1101, ?T5)

- md:order(1000, 1101, "\<")

### md:srl\_compare(1000, 1101, ?U5)

- md:srl\_compare(1000, 1101, "\<")

### check 1 fails(?V5, ?W5)

No answers.

### check 1 holds(Ada, Centrum)

Yes.

### check 1 holds(Bjorn, Centrum)

Yes.

### check 1 holds(Clara, Haga)

Yes.

### check 1 holds(Davi, Centrum)

Yes.

### check 2 holds(?X5, ?Y5, ?Z5)

- check 2 holds(Ada, Lindholmen, 1800)
- check 2 holds(Bjorn, Backa, 2600)
- check 2 holds(Clara, Haga, 800)
- check 2 holds(Davi, Haga, 1600)

### md:compare(eq, md:native(`sub(1800, 1800)`, \[1800, 1800\]), md:native(`sub(mul(600, 1), 600)`, \[1\]))

Yes.

### md:eval(md:native(`sub(1800, 1800)`, \[1800, 1800\]), ?A6)

- md:eval(md:native(`sub(1800, 1800)`, \[1800, 1800\]), 0)

### md:all\_native(\[1800, 1800\])

Yes.

### md:eval(md:native(`sub(mul(600, 1), 600)`, \[1\]), ?B6)

- md:eval(md:native(`sub(mul(600, 1), 600)`, \[1\]), 0)

### md:order(0, 0, ?C6)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?D6)

- md:srl\_compare(0, 0, "=")

### md:compare(eq, md:native(`sub(2600, 2000)`, \[2600, 2000\]), md:native(`sub(mul(600, 2), 600)`, \[2\]))

Yes.

### md:eval(md:native(`sub(2600, 2000)`, \[2600, 2000\]), ?E6)

- md:eval(md:native(`sub(2600, 2000)`, \[2600, 2000\]), 600)

### md:all\_native(\[2600, 2000\])

Yes.

### md:eval(md:native(`sub(mul(600, 2), 600)`, \[2\]), ?F6)

- md:eval(md:native(`sub(mul(600, 2), 600)`, \[2\]), 600)

### md:compare(eq, md:native(`sub(800, 800)`, \[800, 800\]), md:native(`sub(mul(600, 1), 600)`, \[1\]))

Yes.

### md:eval(md:native(`sub(800, 800)`, \[800, 800\]), ?G6)

- md:eval(md:native(`sub(800, 800)`, \[800, 800\]), 0)

### md:all\_native(\[800, 800\])

Yes.

### md:compare(eq, md:native(`sub(1600, 1600)`, \[1600, 1600\]), md:native(`sub(mul(600, 1), 600)`, \[1\]))

Yes.

### md:eval(md:native(`sub(1600, 1600)`, \[1600, 1600\]), ?H6)

- md:eval(md:native(`sub(1600, 1600)`, \[1600, 1600\]), 0)

### md:all\_native(\[1600, 1600\])

Yes.

### check 2 fails(?I6, ?J6, ?K6)

No answers.

### check 2 holds(Ada, Lindholmen, 1800)

Yes.

### check 2 holds(Bjorn, Backa, 2600)

Yes.

### check 2 holds(Clara, Haga, 800)

Yes.

### check 2 holds(Davi, Haga, 1600)

Yes.

### check 3 holds(?L6, ?M6)

- check 3 holds(Ada, 3000)
- check 3 holds(Bjorn, 2000)
- check 3 holds(Clara, 150)
- check 3 holds(Davi, 1800)

### md:ordered(3000)

Yes.

### md:number(3000)

Yes.

### md:compare(gt, 3000, 0)

Yes.

### md:order(3000, 0, ?N6)

- md:order(3000, 0, "\>")

### md:srl\_compare(3000, 0, ?O6)

- md:srl\_compare(3000, 0, "\>")

### md:compare(gt, 2000, 0)

Yes.

### md:order(2000, 0, ?P6)

- md:order(2000, 0, "\>")

### md:srl\_compare(2000, 0, ?Q6)

- md:srl\_compare(2000, 0, "\>")

### md:ordered(150)

Yes.

### md:number(150)

Yes.

### md:compare(gt, 150, 0)

Yes.

### md:order(150, 0, ?R6)

- md:order(150, 0, "\>")

### md:srl\_compare(150, 0, ?S6)

- md:srl\_compare(150, 0, "\>")

### md:compare(gt, 1800, 0)

Yes.

### md:order(1800, 0, ?T6)

- md:order(1800, 0, "\>")

### md:srl\_compare(1800, 0, ?U6)

- md:srl\_compare(1800, 0, "\>")

### check 3 fails(?V6, ?W6)

No answers.

### check 3 holds(Ada, 3000)

Yes.

### check 3 holds(Bjorn, 2000)

Yes.

### check 3 holds(Clara, 150)

Yes.

### check 3 holds(Davi, 1800)

Yes.

### placed(Ada, Centrum)

Yes.

### better(Ada, Lindholmen, 1800)

Yes.

### better(Bjorn, Backa, 2600)

Yes.

### better(Clara, Haga, 800)

Yes.

### better(Davi, Haga, 1600)

Yes.

### flag(Bjorn, the walk is too long)

Yes.

### flag(Davi, another school is better)

Yes.

### flag(Clara, the walk is too long)

No.

### flag(Clara, another school is better)

No.

### detour(Ada, 3000)

Yes.

### detour(Clara, 150)

Yes.

### detour(Ada, 400)

No.

### md:furthest(min, \[1300\], 1000, 1000)

Yes.

### md:furthest(min, "\[\]", 1000, 1000)

Yes.

### md:furthest(min, \[900\], 650, 650)

Yes.

### md:furthest(min, "\[\]", 650, 650)

Yes.

### md:furthest(min, \[1400\], 1100, 1100)

Yes.

### md:furthest(min, "\[\]", 1100, 1100)

Yes.

### md:furthest(min, \[1200, 1800\], 600, 600)

Yes.

### md:furthest(min, \[1800\], 600, 600)

Yes.

### md:furthest(min, "\[\]", 600, 600)

Yes.

### md:furthest(min, "\[\]", 1600, 1600)

Yes.

### md:furthest(min, \[2000\], 800, 800)

Yes.

### md:furthest(min, "\[\]", 800, 800)

Yes.

### md:furthest(min, "\[\]", 2600, 2600)

Yes.

### md:furthest(min, \[3400\], 1800, 1800)

Yes.

### md:furthest(min, "\[\]", 1800, 1800)

Yes.
