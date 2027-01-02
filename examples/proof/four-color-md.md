# Proof in Logic Markdown

## Answers

### coloured(?country, ?colour)

- coloured(Belgium, red)
- coloured(Netherlands, green)
- coloured(Luxembourg, green)
- coloured(France, blue)
- coloured(Germany, yellow)
- coloured(Italy, red)
- coloured(Denmark, red)
- coloured(Ireland, red)
- coloured(Greece, red)
- coloured(Spain, red)
- coloured(Portugal, green)
- coloured(Austria, green)
- coloured(Sweden, red)
- coloured(Finland, green)
- coloured(Cyprus, red)
- coloured(Malta, red)
- coloured(Poland, red)
- coloured(Hungary, red)
- coloured(Czechia, blue)
- coloured(Slovakia, yellow)
- coloured(Slovenia, blue)
- coloured(Estonia, red)
- coloured(Latvia, green)
- coloured(Lithuania, blue)
- coloured(Bulgaria, green)
- coloured(Romania, blue)
- coloured(Croatia, green)

### countries(?colour, ?number)

- countries(red, 12)
- countries(green, 8)
- countries(blue, 5)
- countries(yellow, 2)

## Check results

### coloured(?country, ?colour)

- [x] coloured(Belgium, red)
- [x] coloured(Netherlands, green)
- [x] coloured(Luxembourg, green)
- [x] coloured(France, blue)
- [x] coloured(Germany, yellow)
- [x] coloured(Italy, red)
- [x] coloured(Denmark, red)
- [x] coloured(Ireland, red)
- [x] coloured(Greece, red)
- [x] coloured(Spain, red)
- [x] coloured(Portugal, green)
- [x] coloured(Austria, green)
- [x] coloured(Sweden, red)
- [x] coloured(Finland, green)
- [x] coloured(Cyprus, red)
- [x] coloured(Malta, red)
- [x] coloured(Poland, red)
- [x] coloured(Hungary, red)
- [x] coloured(Czechia, blue)
- [x] coloured(Slovakia, yellow)
- [x] coloured(Slovenia, blue)
- [x] coloured(Estonia, red)
- [x] coloured(Latvia, green)
- [x] coloured(Lithuania, blue)
- [x] coloured(Bulgaria, green)
- [x] coloured(Romania, blue)
- [x] coloured(Croatia, green)

### country(?number, ?country)

- [x] country(1, Belgium)
- [x] country(2, Netherlands)
- [x] country(3, Luxembourg)
- [x] country(4, France)
- [x] country(5, Germany)
- [x] country(6, Italy)
- [x] country(7, Denmark)
- [x] country(8, Ireland)
- [x] country(9, Greece)
- [x] country(10, Spain)
- [x] country(11, Portugal)
- [x] country(12, Austria)
- [x] country(13, Sweden)
- [x] country(14, Finland)
- [x] country(15, Cyprus)
- [x] country(16, Malta)
- [x] country(17, Poland)
- [x] country(18, Hungary)
- [x] country(19, Czechia)
- [x] country(20, Slovakia)
- [x] country(21, Slovenia)
- [x] country(22, Estonia)
- [x] country(23, Latvia)
- [x] country(24, Lithuania)
- [x] country(25, Bulgaria)
- [x] country(26, Romania)
- [x] country(27, Croatia)

## Steps

### question 1(Belgium, red)

Clause 78, line 190:

?country = Belgium, ?colour = red

- coloured(Belgium, red)

### coloured(Belgium, red)

Clause 75, line 170:

?number = 1, ?country = Belgium, ?colour = red, ?red = 111100, ?green = 0, ?blue = 0, ?yellow = 0

- country(1, Belgium)
- map(1, red, 111100, 0, 0, 0)

### map(1, red, 111100, 0, 0, 0)

Clause 71, line 116:

?n = 0, ?last = none, ?red = 0, ?green = 0, ?blue = 0, ?yellow = 0, ?number = 1, ?country = Belgium, ?digit = 10, ?ones = 111100, ?next = 1, ?more = 111100

- map(0, none, 0, 0, 0, 0)
- country(1, Belgium)
- digit(Belgium, 10)
- ones(Belgium, 111100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 27
- 1 = 1
- ?red must be a number
- ?digit must be a number
- mod(0, 10 \* 10) \< 10
- ?ones must be a number
- 111100 = 0 + 111100

### map(0, none, 0, 0, 0, 0)

Clause 70, line 110:

- first(1)

### digit(Belgium, 10)

Clause 68, line 98:

?number = 1, ?country = Belgium, ?digit = 10

- country(1, Belgium)
- ?number must be a number
- 10 = 10 ^ 1

### ones(Belgium, 111100)

Clause 69, line 103:

?number = 1, ?country = Belgium, ?digit = ?A, ?other = ?B, `List0` = \[100, 1000, 10000, 100000\], ?ones = 111100

- country(1, Belgium)
- every ?A for border(Belgium, ?B), digit(?B, ?A), ?digit must be a number: \[100, 1000, 10000, 100000\]
- 111100 = sum(\[100, 1000, 10000, 100000\])

### 111100 = sum(\[100, 1000, 10000, 100000\])

Clause 274:

`L` = \[100, 1000, 10000, 100000\], `N` = 111100

- md:added(\[100, 1000, 10000, 100000\], 0, none, 111100)

### question 1(Netherlands, green)

Clause 78, line 190:

?country = Netherlands, ?colour = green

- coloured(Netherlands, green)

### coloured(Netherlands, green)

Clause 75, line 170:

?number = 2, ?country = Netherlands, ?colour = green, ?red = 111100, ?green = 100000, ?blue = 0, ?yellow = 0

- country(2, Netherlands)
- map(2, green, 111100, 100000, 0, 0)

### map(2, green, 111100, 100000, 0, 0)

Clause 72, line 128:

?n = 1, ?last = red, ?red = 111100, ?green = 0, ?blue = 0, ?yellow = 0, ?number = 2, ?country = Netherlands, ?digit = 100, ?ones = 100000, ?next = 2, ?more = 100000

- map(1, red, 111100, 0, 0, 0)
- country(2, Netherlands)
- digit(Netherlands, 100)
- ones(Netherlands, 100000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 27
- 2 = 2
- ?red must be a number
- ?digit must be a number
- mod(111100, 10 \* 100) \>= 100
- ?green must be a number
- mod(0, 10 \* 100) \< 100
- ?ones must be a number
- 100000 = 0 + 100000

### digit(Netherlands, 100)

Clause 68, line 98:

?number = 2, ?country = Netherlands, ?digit = 100

- country(2, Netherlands)
- ?number must be a number
- 100 = 10 ^ 2

### ones(Netherlands, 100000)

Clause 69, line 103:

?number = 2, ?country = Netherlands, ?digit = ?A, ?other = ?B, `List0` = \[100000\], ?ones = 100000

- country(2, Netherlands)
- every ?A for border(Netherlands, ?B), digit(?B, ?A), ?digit must be a number: \[100000\]
- 100000 = sum(\[100000\])

### 100000 = sum(\[100000\])

Clause 274:

`L` = \[100000\], `N` = 100000

- md:added(\[100000\], 0, none, 100000)

### question 1(Luxembourg, green)

Clause 78, line 190:

?country = Luxembourg, ?colour = green

- coloured(Luxembourg, green)

### coloured(Luxembourg, green)

Clause 75, line 170:

?number = 3, ?country = Luxembourg, ?colour = green, ?red = 111100, ?green = 210000, ?blue = 0, ?yellow = 0

- country(3, Luxembourg)
- map(3, green, 111100, 210000, 0, 0)

### map(3, green, 111100, 210000, 0, 0)

Clause 72, line 128:

?n = 2, ?last = green, ?red = 111100, ?green = 100000, ?blue = 0, ?yellow = 0, ?number = 3, ?country = Luxembourg, ?digit = 1000, ?ones = 110000, ?next = 3, ?more = 210000

- map(2, green, 111100, 100000, 0, 0)
- country(3, Luxembourg)
- digit(Luxembourg, 1000)
- ones(Luxembourg, 110000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 27
- 3 = 3
- ?red must be a number
- ?digit must be a number
- mod(111100, 10 \* 1000) \>= 1000
- ?green must be a number
- mod(100000, 10 \* 1000) \< 1000
- ?ones must be a number
- 210000 = 100000 + 110000

### digit(Luxembourg, 1000)

Clause 68, line 98:

?number = 3, ?country = Luxembourg, ?digit = 1000

- country(3, Luxembourg)
- ?number must be a number
- 1000 = 10 ^ 3

### ones(Luxembourg, 110000)

Clause 69, line 103:

?number = 3, ?country = Luxembourg, ?digit = ?A, ?other = ?B, `List0` = \[10000, 100000\], ?ones = 110000

- country(3, Luxembourg)
- every ?A for border(Luxembourg, ?B), digit(?B, ?A), ?digit must be a number: \[10000, 100000\]
- 110000 = sum(\[10000, 100000\])

### 110000 = sum(\[10000, 100000\])

Clause 274:

`L` = \[10000, 100000\], `N` = 110000

- md:added(\[10000, 100000\], 0, none, 110000)

### question 1(France, blue)

Clause 78, line 190:

?country = France, ?colour = blue

- coloured(France, blue)

### coloured(France, blue)

Clause 75, line 170:

?number = 4, ?country = France, ?colour = blue, ?red = 111100, ?green = 210000, ?blue = 10001100000, ?yellow = 0

- country(4, France)
- map(4, blue, 111100, 210000, 10001100000, 0)

### map(4, blue, 111100, 210000, 10001100000, 0)

Clause 73, line 141:

?n = 3, ?last = green, ?red = 111100, ?green = 210000, ?blue = 0, ?yellow = 0, ?number = 4, ?country = France, ?digit = 10000, ?ones = 10001100000, ?next = 4, ?more = 10001100000

- map(3, green, 111100, 210000, 0, 0)
- country(4, France)
- digit(France, 10000)
- ones(France, 10001100000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 27
- 4 = 4
- ?red must be a number
- ?digit must be a number
- mod(111100, 10 \* 10000) \>= 10000
- ?green must be a number
- mod(210000, 10 \* 10000) \>= 10000
- ?blue must be a number
- mod(0, 10 \* 10000) \< 10000
- ?ones must be a number
- 10001100000 = 0 + 10001100000

### digit(France, 10000)

Clause 68, line 98:

?number = 4, ?country = France, ?digit = 10000

- country(4, France)
- ?number must be a number
- 10000 = 10 ^ 4

### ones(France, 10001100000)

Clause 69, line 103:

?number = 4, ?country = France, ?digit = ?A, ?other = ?B, `List0` = \[100000, 1000000, 10000000000\], ?ones = 10001100000

- country(4, France)
- every ?A for border(France, ?B), digit(?B, ?A), ?digit must be a number: \[100000, 1000000, 10000000000\]
- 10001100000 = sum(\[100000, 1000000, 10000000000\])

### 10001100000 = sum(\[100000, 1000000, 10000000000\])

Clause 274:

`L` = \[100000, 1000000, 10000000000\], `N` = 10001100000

- md:added(\[100000, 1000000, 10000000000\], 0, none, 10001100000)

### question 1(Germany, yellow)

Clause 78, line 190:

?country = Germany, ?colour = yellow

- coloured(Germany, yellow)

### coloured(Germany, yellow)

Clause 75, line 170:

?number = 5, ?country = Germany, ?colour = yellow, ?red = 111100, ?green = 210000, ?blue = 10001100000, ?yellow = 10100001000010000000

- country(5, Germany)
- map(5, yellow, 111100, 210000, 10001100000, 10100001000010000000)

### map(5, yellow, 111100, 210000, 10001100000, 10100001000010000000)

Clause 74, line 155:

?n = 4, ?last = blue, ?red = 111100, ?green = 210000, ?blue = 10001100000, ?yellow = 0, ?number = 5, ?country = Germany, ?digit = 100000, ?ones = 10100001000010000000, ?next = 5, ?more = 10100001000010000000

- map(4, blue, 111100, 210000, 10001100000, 0)
- country(5, Germany)
- digit(Germany, 100000)
- ones(Germany, 10100001000010000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 27
- 5 = 5
- ?red must be a number
- ?digit must be a number
- mod(111100, 10 \* 100000) \>= 100000
- ?green must be a number
- mod(210000, 10 \* 100000) \>= 100000
- ?blue must be a number
- mod(10001100000, 10 \* 100000) \>= 100000
- ?yellow must be a number
- mod(0, 10 \* 100000) \< 100000
- ?ones must be a number
- 10100001000010000000 = 0 + 10100001000010000000

### digit(Germany, 100000)

Clause 68, line 98:

?number = 5, ?country = Germany, ?digit = 100000

- country(5, Germany)
- ?number must be a number
- 100000 = 10 ^ 5

### ones(Germany, 10100001000010000000)

Clause 69, line 103:

?number = 5, ?country = Germany, ?digit = ?A, ?other = ?B, `List0` = \[10000000, 1000000000000, 100000000000000000, 10000000000000000000\], ?ones = 10100001000010000000

- country(5, Germany)
- every ?A for border(Germany, ?B), digit(?B, ?A), ?digit must be a number: \[10000000, 1000000000000, 100000000000000000, 10000000000000000000\]
- 10100001000010000000 = sum(\[10000000, 1000000000000, 100000000000000000, 10000000000000000000\])

### 10100001000010000000 = sum(\[10000000, 1000000000000, 100000000000000000, 10000000000000000000\])

Clause 274:

`L` = \[10000000, 1000000000000, 100000000000000000, 10000000000000000000\], `N` = 10100001000010000000

- md:added(\[10000000, 1000000000000, 100000000000000000, 10000000000000000000\], 0, none, 10100001000010000000)

### question 1(Italy, red)

Clause 78, line 190:

?country = Italy, ?colour = red

- coloured(Italy, red)

### coloured(Italy, red)

Clause 75, line 170:

?number = 6, ?country = Italy, ?colour = red, ?red = 1000000001000000111100, ?green = 210000, ?blue = 10001100000, ?yellow = 10100001000010000000

- country(6, Italy)
- map(6, red, 1000000001000000111100, 210000, 10001100000, 10100001000010000000)

### map(6, red, 1000000001000000111100, 210000, 10001100000, 10100001000010000000)

Clause 71, line 116:

?n = 5, ?last = yellow, ?red = 111100, ?green = 210000, ?blue = 10001100000, ?yellow = 10100001000010000000, ?number = 6, ?country = Italy, ?digit = 1000000, ?ones = 1000000001000000000000, ?next = 6, ?more = 1000000001000000111100

- map(5, yellow, 111100, 210000, 10001100000, 10100001000010000000)
- country(6, Italy)
- digit(Italy, 1000000)
- ones(Italy, 1000000001000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 27
- 6 = 6
- ?red must be a number
- ?digit must be a number
- mod(111100, 10 \* 1000000) \< 1000000
- ?ones must be a number
- 1000000001000000111100 = 111100 + 1000000001000000000000

### digit(Italy, 1000000)

Clause 68, line 98:

?number = 6, ?country = Italy, ?digit = 1000000

- country(6, Italy)
- ?number must be a number
- 1000000 = 10 ^ 6

### ones(Italy, 1000000001000000000000)

Clause 69, line 103:

?number = 6, ?country = Italy, ?digit = ?A, ?other = ?B, `List0` = \[1000000000000, 1000000000000000000000\], ?ones = 1000000001000000000000

- country(6, Italy)
- every ?A for border(Italy, ?B), digit(?B, ?A), ?digit must be a number: \[1000000000000, 1000000000000000000000\]
- 1000000001000000000000 = sum(\[1000000000000, 1000000000000000000000\])

### 1000000001000000000000 = sum(\[1000000000000, 1000000000000000000000\])

Clause 274:

`L` = \[1000000000000, 1000000000000000000000\], `N` = 1000000001000000000000

- md:added(\[1000000000000, 1000000000000000000000\], 0, none, 1000000001000000000000)

### question 1(Denmark, red)

Clause 78, line 190:

?country = Denmark, ?colour = red

- coloured(Denmark, red)

### coloured(Denmark, red)

Clause 75, line 170:

?number = 7, ?country = Denmark, ?colour = red, ?red = 1000000001000000111100, ?green = 210000, ?blue = 10001100000, ?yellow = 10100001000010000000

- country(7, Denmark)
- map(7, red, 1000000001000000111100, 210000, 10001100000, 10100001000010000000)

### map(7, red, 1000000001000000111100, 210000, 10001100000, 10100001000010000000)

Clause 71, line 116:

?n = 6, ?last = red, ?red = 1000000001000000111100, ?green = 210000, ?blue = 10001100000, ?yellow = 10100001000010000000, ?number = 7, ?country = Denmark, ?digit = 10000000, ?ones = 0, ?next = 7, ?more = 1000000001000000111100

- map(6, red, 1000000001000000111100, 210000, 10001100000, 10100001000010000000)
- country(7, Denmark)
- digit(Denmark, 10000000)
- ones(Denmark, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 27
- 7 = 7
- ?red must be a number
- ?digit must be a number
- mod(1000000001000000111100, 10 \* 10000000) \< 10000000
- ?ones must be a number
- 1000000001000000111100 = 1000000001000000111100 + 0

### digit(Denmark, 10000000)

Clause 68, line 98:

?number = 7, ?country = Denmark, ?digit = 10000000

- country(7, Denmark)
- ?number must be a number
- 10000000 = 10 ^ 7

### ones(Denmark, 0)

Clause 69, line 103:

?number = 7, ?country = Denmark, ?digit = ?A, ?other = ?B, `List0` = "\[\]", ?ones = 0

- country(7, Denmark)
- every ?A for border(Denmark, ?B), digit(?B, ?A), ?digit must be a number: \[\]
- 0 = sum(\[\])

### 0 = sum(\[\])

Clause 274:

`L` = "\[\]", `N` = 0

- md:added("\[\]", 0, none, 0)

### question 1(Ireland, red)

Clause 78, line 190:

?country = Ireland, ?colour = red

- coloured(Ireland, red)

### coloured(Ireland, red)

Clause 75, line 170:

?number = 8, ?country = Ireland, ?colour = red, ?red = 1000000001000000111100, ?green = 210000, ?blue = 10001100000, ?yellow = 10100001000010000000

- country(8, Ireland)
- map(8, red, 1000000001000000111100, 210000, 10001100000, 10100001000010000000)

### map(8, red, 1000000001000000111100, 210000, 10001100000, 10100001000010000000)

Clause 71, line 116:

?n = 7, ?last = red, ?red = 1000000001000000111100, ?green = 210000, ?blue = 10001100000, ?yellow = 10100001000010000000, ?number = 8, ?country = Ireland, ?digit = 100000000, ?ones = 0, ?next = 8, ?more = 1000000001000000111100

- map(7, red, 1000000001000000111100, 210000, 10001100000, 10100001000010000000)
- country(8, Ireland)
- digit(Ireland, 100000000)
- ones(Ireland, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 27
- 8 = 8
- ?red must be a number
- ?digit must be a number
- mod(1000000001000000111100, 10 \* 100000000) \< 100000000
- ?ones must be a number
- 1000000001000000111100 = 1000000001000000111100 + 0

### digit(Ireland, 100000000)

Clause 68, line 98:

?number = 8, ?country = Ireland, ?digit = 100000000

- country(8, Ireland)
- ?number must be a number
- 100000000 = 10 ^ 8

### ones(Ireland, 0)

Clause 69, line 103:

?number = 8, ?country = Ireland, ?digit = ?A, ?other = ?B, `List0` = "\[\]", ?ones = 0

- country(8, Ireland)
- every ?A for border(Ireland, ?B), digit(?B, ?A), ?digit must be a number: \[\]
- 0 = sum(\[\])

### question 1(Greece, red)

Clause 78, line 190:

?country = Greece, ?colour = red

- coloured(Greece, red)

### coloured(Greece, red)

Clause 75, line 170:

?number = 9, ?country = Greece, ?colour = red, ?red = 10001000000001000000111100, ?green = 210000, ?blue = 10001100000, ?yellow = 10100001000010000000

- country(9, Greece)
- map(9, red, 10001000000001000000111100, 210000, 10001100000, 10100001000010000000)

### map(9, red, 10001000000001000000111100, 210000, 10001100000, 10100001000010000000)

Clause 71, line 116:

?n = 8, ?last = red, ?red = 1000000001000000111100, ?green = 210000, ?blue = 10001100000, ?yellow = 10100001000010000000, ?number = 9, ?country = Greece, ?digit = 1000000000, ?ones = 10000000000000000000000000, ?next = 9, ?more = 10001000000001000000111100

- map(8, red, 1000000001000000111100, 210000, 10001100000, 10100001000010000000)
- country(9, Greece)
- digit(Greece, 1000000000)
- ones(Greece, 10000000000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 9 = 8 + 1
- 9 \<= 27
- 9 = 9
- ?red must be a number
- ?digit must be a number
- mod(1000000001000000111100, 10 \* 1000000000) \< 1000000000
- ?ones must be a number
- 10001000000001000000111100 = 1000000001000000111100 + 10000000000000000000000000

### digit(Greece, 1000000000)

Clause 68, line 98:

?number = 9, ?country = Greece, ?digit = 1000000000

- country(9, Greece)
- ?number must be a number
- 1000000000 = 10 ^ 9

### ones(Greece, 10000000000000000000000000)

Clause 69, line 103:

?number = 9, ?country = Greece, ?digit = ?A, ?other = ?B, `List0` = \[10000000000000000000000000\], ?ones = 10000000000000000000000000

- country(9, Greece)
- every ?A for border(Greece, ?B), digit(?B, ?A), ?digit must be a number: \[10000000000000000000000000\]
- 10000000000000000000000000 = sum(\[10000000000000000000000000\])

### 10000000000000000000000000 = sum(\[10000000000000000000000000\])

Clause 274:

`L` = \[10000000000000000000000000\], `N` = 10000000000000000000000000

- md:added(\[10000000000000000000000000\], 0, none, 10000000000000000000000000)

### question 1(Spain, red)

Clause 78, line 190:

?country = Spain, ?colour = red

- coloured(Spain, red)

### coloured(Spain, red)

Clause 75, line 170:

?number = 10, ?country = Spain, ?colour = red, ?red = 10001000000001100000111100, ?green = 210000, ?blue = 10001100000, ?yellow = 10100001000010000000

- country(10, Spain)
- map(10, red, 10001000000001100000111100, 210000, 10001100000, 10100001000010000000)

### map(10, red, 10001000000001100000111100, 210000, 10001100000, 10100001000010000000)

Clause 71, line 116:

?n = 9, ?last = red, ?red = 10001000000001000000111100, ?green = 210000, ?blue = 10001100000, ?yellow = 10100001000010000000, ?number = 10, ?country = Spain, ?digit = 10000000000, ?ones = 100000000000, ?next = 10, ?more = 10001000000001100000111100

- map(9, red, 10001000000001000000111100, 210000, 10001100000, 10100001000010000000)
- country(10, Spain)
- digit(Spain, 10000000000)
- ones(Spain, 100000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 10 = 9 + 1
- 10 \<= 27
- 10 = 10
- ?red must be a number
- ?digit must be a number
- mod(10001000000001000000111100, 10 \* 10000000000) \< 10000000000
- ?ones must be a number
- 10001000000001100000111100 = 10001000000001000000111100 + 100000000000

### digit(Spain, 10000000000)

Clause 68, line 98:

?number = 10, ?country = Spain, ?digit = 10000000000

- country(10, Spain)
- ?number must be a number
- 10000000000 = 10 ^ 10

### ones(Spain, 100000000000)

Clause 69, line 103:

?number = 10, ?country = Spain, ?digit = ?A, ?other = ?B, `List0` = \[100000000000\], ?ones = 100000000000

- country(10, Spain)
- every ?A for border(Spain, ?B), digit(?B, ?A), ?digit must be a number: \[100000000000\]
- 100000000000 = sum(\[100000000000\])

### 100000000000 = sum(\[100000000000\])

Clause 274:

`L` = \[100000000000\], `N` = 100000000000

- md:added(\[100000000000\], 0, none, 100000000000)

### question 1(Portugal, green)

Clause 78, line 190:

?country = Portugal, ?colour = green

- coloured(Portugal, green)

### coloured(Portugal, green)

Clause 75, line 170:

?number = 11, ?country = Portugal, ?colour = green, ?red = 10001000000001100000111100, ?green = 210000, ?blue = 10001100000, ?yellow = 10100001000010000000

- country(11, Portugal)
- map(11, green, 10001000000001100000111100, 210000, 10001100000, 10100001000010000000)

### map(11, green, 10001000000001100000111100, 210000, 10001100000, 10100001000010000000)

Clause 72, line 128:

?n = 10, ?last = red, ?red = 10001000000001100000111100, ?green = 210000, ?blue = 10001100000, ?yellow = 10100001000010000000, ?number = 11, ?country = Portugal, ?digit = 100000000000, ?ones = 0, ?next = 11, ?more = 210000

- map(10, red, 10001000000001100000111100, 210000, 10001100000, 10100001000010000000)
- country(11, Portugal)
- digit(Portugal, 100000000000)
- ones(Portugal, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- 11 \<= 27
- 11 = 11
- ?red must be a number
- ?digit must be a number
- mod(10001000000001100000111100, 10 \* 100000000000) \>= 100000000000
- ?green must be a number
- mod(210000, 10 \* 100000000000) \< 100000000000
- ?ones must be a number
- 210000 = 210000 + 0

### digit(Portugal, 100000000000)

Clause 68, line 98:

?number = 11, ?country = Portugal, ?digit = 100000000000

- country(11, Portugal)
- ?number must be a number
- 100000000000 = 10 ^ 11

### ones(Portugal, 0)

Clause 69, line 103:

?number = 11, ?country = Portugal, ?digit = ?A, ?other = ?B, `List0` = "\[\]", ?ones = 0

- country(11, Portugal)
- every ?A for border(Portugal, ?B), digit(?B, ?A), ?digit must be a number: \[\]
- 0 = sum(\[\])

### question 1(Austria, green)

Clause 78, line 190:

?country = Austria, ?colour = green

- coloured(Austria, green)

### coloured(Austria, green)

Clause 75, line 170:

?number = 12, ?country = Austria, ?colour = green, ?red = 10001000000001100000111100, ?green = 1111000000000000210000, ?blue = 10001100000, ?yellow = 10100001000010000000

- country(12, Austria)
- map(12, green, 10001000000001100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)

### map(12, green, 10001000000001100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)

Clause 72, line 128:

?n = 11, ?last = green, ?red = 10001000000001100000111100, ?green = 210000, ?blue = 10001100000, ?yellow = 10100001000010000000, ?number = 12, ?country = Austria, ?digit = 1000000000000, ?ones = 1111000000000000000000, ?next = 12, ?more = 1111000000000000210000

- map(11, green, 10001000000001100000111100, 210000, 10001100000, 10100001000010000000)
- country(12, Austria)
- digit(Austria, 1000000000000)
- ones(Austria, 1111000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- 12 \<= 27
- 12 = 12
- ?red must be a number
- ?digit must be a number
- mod(10001000000001100000111100, 10 \* 1000000000000) \>= 1000000000000
- ?green must be a number
- mod(210000, 10 \* 1000000000000) \< 1000000000000
- ?ones must be a number
- 1111000000000000210000 = 210000 + 1111000000000000000000

### digit(Austria, 1000000000000)

Clause 68, line 98:

?number = 12, ?country = Austria, ?digit = 1000000000000

- country(12, Austria)
- ?number must be a number
- 1000000000000 = 10 ^ 12

### ones(Austria, 1111000000000000000000)

Clause 69, line 103:

?number = 12, ?country = Austria, ?digit = ?A, ?other = ?B, `List0` = \[1000000000000000000, 10000000000000000000, 100000000000000000000, 1000000000000000000000\], ?ones = 1111000000000000000000

- country(12, Austria)
- every ?A for border(Austria, ?B), digit(?B, ?A), ?digit must be a number: \[1000000000000000000, 10000000000000000000, 100000000000000000000, 1000000000000000000000\]
- 1111000000000000000000 = sum(\[1000000000000000000, 10000000000000000000, 100000000000000000000, 1000000000000000000000\])

### 1111000000000000000000 = sum(\[1000000000000000000, 10000000000000000000, 100000000000000000000, 1000000000000000000000\])

Clause 274:

`L` = \[1000000000000000000, 10000000000000000000, 100000000000000000000, 1000000000000000000000\], `N` = 1111000000000000000000

- md:added(\[1000000000000000000, 10000000000000000000, 100000000000000000000, 1000000000000000000000\], 0, none, 1111000000000000000000)

### question 1(Sweden, red)

Clause 78, line 190:

?country = Sweden, ?colour = red

- coloured(Sweden, red)

### coloured(Sweden, red)

Clause 75, line 170:

?number = 13, ?country = Sweden, ?colour = red, ?red = 10001000000101100000111100, ?green = 1111000000000000210000, ?blue = 10001100000, ?yellow = 10100001000010000000

- country(13, Sweden)
- map(13, red, 10001000000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)

### map(13, red, 10001000000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)

Clause 71, line 116:

?n = 12, ?last = green, ?red = 10001000000001100000111100, ?green = 1111000000000000210000, ?blue = 10001100000, ?yellow = 10100001000010000000, ?number = 13, ?country = Sweden, ?digit = 10000000000000, ?ones = 100000000000000, ?next = 13, ?more = 10001000000101100000111100

- map(12, green, 10001000000001100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)
- country(13, Sweden)
- digit(Sweden, 10000000000000)
- ones(Sweden, 100000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- 13 \<= 27
- 13 = 13
- ?red must be a number
- ?digit must be a number
- mod(10001000000001100000111100, 10 \* 10000000000000) \< 10000000000000
- ?ones must be a number
- 10001000000101100000111100 = 10001000000001100000111100 + 100000000000000

### digit(Sweden, 10000000000000)

Clause 68, line 98:

?number = 13, ?country = Sweden, ?digit = 10000000000000

- country(13, Sweden)
- ?number must be a number
- 10000000000000 = 10 ^ 13

### ones(Sweden, 100000000000000)

Clause 69, line 103:

?number = 13, ?country = Sweden, ?digit = ?A, ?other = ?B, `List0` = \[100000000000000\], ?ones = 100000000000000

- country(13, Sweden)
- every ?A for border(Sweden, ?B), digit(?B, ?A), ?digit must be a number: \[100000000000000\]
- 100000000000000 = sum(\[100000000000000\])

### 100000000000000 = sum(\[100000000000000\])

Clause 274:

`L` = \[100000000000000\], `N` = 100000000000000

- md:added(\[100000000000000\], 0, none, 100000000000000)

### question 1(Finland, green)

Clause 78, line 190:

?country = Finland, ?colour = green

- coloured(Finland, green)

### coloured(Finland, green)

Clause 75, line 170:

?number = 14, ?country = Finland, ?colour = green, ?red = 10001000000101100000111100, ?green = 1111000000000000210000, ?blue = 10001100000, ?yellow = 10100001000010000000

- country(14, Finland)
- map(14, green, 10001000000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)

### map(14, green, 10001000000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)

Clause 72, line 128:

?n = 13, ?last = red, ?red = 10001000000101100000111100, ?green = 1111000000000000210000, ?blue = 10001100000, ?yellow = 10100001000010000000, ?number = 14, ?country = Finland, ?digit = 100000000000000, ?ones = 0, ?next = 14, ?more = 1111000000000000210000

- map(13, red, 10001000000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)
- country(14, Finland)
- digit(Finland, 100000000000000)
- ones(Finland, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- 14 \<= 27
- 14 = 14
- ?red must be a number
- ?digit must be a number
- mod(10001000000101100000111100, 10 \* 100000000000000) \>= 100000000000000
- ?green must be a number
- mod(1111000000000000210000, 10 \* 100000000000000) \< 100000000000000
- ?ones must be a number
- 1111000000000000210000 = 1111000000000000210000 + 0

### digit(Finland, 100000000000000)

Clause 68, line 98:

?number = 14, ?country = Finland, ?digit = 100000000000000

- country(14, Finland)
- ?number must be a number
- 100000000000000 = 10 ^ 14

### ones(Finland, 0)

Clause 69, line 103:

?number = 14, ?country = Finland, ?digit = ?A, ?other = ?B, `List0` = "\[\]", ?ones = 0

- country(14, Finland)
- every ?A for border(Finland, ?B), digit(?B, ?A), ?digit must be a number: \[\]
- 0 = sum(\[\])

### question 1(Cyprus, red)

Clause 78, line 190:

?country = Cyprus, ?colour = red

- coloured(Cyprus, red)

### coloured(Cyprus, red)

Clause 75, line 170:

?number = 15, ?country = Cyprus, ?colour = red, ?red = 10001000000101100000111100, ?green = 1111000000000000210000, ?blue = 10001100000, ?yellow = 10100001000010000000

- country(15, Cyprus)
- map(15, red, 10001000000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)

### map(15, red, 10001000000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)

Clause 71, line 116:

?n = 14, ?last = green, ?red = 10001000000101100000111100, ?green = 1111000000000000210000, ?blue = 10001100000, ?yellow = 10100001000010000000, ?number = 15, ?country = Cyprus, ?digit = 1000000000000000, ?ones = 0, ?next = 15, ?more = 10001000000101100000111100

- map(14, green, 10001000000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)
- country(15, Cyprus)
- digit(Cyprus, 1000000000000000)
- ones(Cyprus, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- 15 \<= 27
- 15 = 15
- ?red must be a number
- ?digit must be a number
- mod(10001000000101100000111100, 10 \* 1000000000000000) \< 1000000000000000
- ?ones must be a number
- 10001000000101100000111100 = 10001000000101100000111100 + 0

### digit(Cyprus, 1000000000000000)

Clause 68, line 98:

?number = 15, ?country = Cyprus, ?digit = 1000000000000000

- country(15, Cyprus)
- ?number must be a number
- 1000000000000000 = 10 ^ 15

### ones(Cyprus, 0)

Clause 69, line 103:

?number = 15, ?country = Cyprus, ?digit = ?A, ?other = ?B, `List0` = "\[\]", ?ones = 0

- country(15, Cyprus)
- every ?A for border(Cyprus, ?B), digit(?B, ?A), ?digit must be a number: \[\]
- 0 = sum(\[\])

### question 1(Malta, red)

Clause 78, line 190:

?country = Malta, ?colour = red

- coloured(Malta, red)

### coloured(Malta, red)

Clause 75, line 170:

?number = 16, ?country = Malta, ?colour = red, ?red = 10001000000101100000111100, ?green = 1111000000000000210000, ?blue = 10001100000, ?yellow = 10100001000010000000

- country(16, Malta)
- map(16, red, 10001000000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)

### map(16, red, 10001000000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)

Clause 71, line 116:

?n = 15, ?last = red, ?red = 10001000000101100000111100, ?green = 1111000000000000210000, ?blue = 10001100000, ?yellow = 10100001000010000000, ?number = 16, ?country = Malta, ?digit = 10000000000000000, ?ones = 0, ?next = 16, ?more = 10001000000101100000111100

- map(15, red, 10001000000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)
- country(16, Malta)
- digit(Malta, 10000000000000000)
- ones(Malta, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 16 = 15 + 1
- 16 \<= 27
- 16 = 16
- ?red must be a number
- ?digit must be a number
- mod(10001000000101100000111100, 10 \* 10000000000000000) \< 10000000000000000
- ?ones must be a number
- 10001000000101100000111100 = 10001000000101100000111100 + 0

### digit(Malta, 10000000000000000)

Clause 68, line 98:

?number = 16, ?country = Malta, ?digit = 10000000000000000

- country(16, Malta)
- ?number must be a number
- 10000000000000000 = 10 ^ 16

### ones(Malta, 0)

Clause 69, line 103:

?number = 16, ?country = Malta, ?digit = ?A, ?other = ?B, `List0` = "\[\]", ?ones = 0

- country(16, Malta)
- every ?A for border(Malta, ?B), digit(?B, ?A), ?digit must be a number: \[\]
- 0 = sum(\[\])

### question 1(Poland, red)

Clause 78, line 190:

?country = Poland, ?colour = red

- coloured(Poland, red)

### coloured(Poland, red)

Clause 75, line 170:

?number = 17, ?country = Poland, ?colour = red, ?red = 11001110000101100000111100, ?green = 1111000000000000210000, ?blue = 10001100000, ?yellow = 10100001000010000000

- country(17, Poland)
- map(17, red, 11001110000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)

### map(17, red, 11001110000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)

Clause 71, line 116:

?n = 16, ?last = red, ?red = 10001000000101100000111100, ?green = 1111000000000000210000, ?blue = 10001100000, ?yellow = 10100001000010000000, ?number = 17, ?country = Poland, ?digit = 100000000000000000, ?ones = 1000110000000000000000000, ?next = 17, ?more = 11001110000101100000111100

- map(16, red, 10001000000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)
- country(17, Poland)
- digit(Poland, 100000000000000000)
- ones(Poland, 1000110000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 17 = 16 + 1
- 17 \<= 27
- 17 = 17
- ?red must be a number
- ?digit must be a number
- mod(10001000000101100000111100, 10 \* 100000000000000000) \< 100000000000000000
- ?ones must be a number
- 11001110000101100000111100 = 10001000000101100000111100 + 1000110000000000000000000

### digit(Poland, 100000000000000000)

Clause 68, line 98:

?number = 17, ?country = Poland, ?digit = 100000000000000000

- country(17, Poland)
- ?number must be a number
- 100000000000000000 = 10 ^ 17

### ones(Poland, 1000110000000000000000000)

Clause 69, line 103:

?number = 17, ?country = Poland, ?digit = ?A, ?other = ?B, `List0` = \[10000000000000000000, 100000000000000000000, 1000000000000000000000000\], ?ones = 1000110000000000000000000

- country(17, Poland)
- every ?A for border(Poland, ?B), digit(?B, ?A), ?digit must be a number: \[10000000000000000000, 100000000000000000000, 1000000000000000000000000\]
- 1000110000000000000000000 = sum(\[10000000000000000000, 100000000000000000000, 1000000000000000000000000\])

### 1000110000000000000000000 = sum(\[10000000000000000000, 100000000000000000000, 1000000000000000000000000\])

Clause 274:

`L` = \[10000000000000000000, 100000000000000000000, 1000000000000000000000000\], `N` = 1000110000000000000000000

- md:added(\[10000000000000000000, 100000000000000000000, 1000000000000000000000000\], 0, none, 1000110000000000000000000)

### question 1(Hungary, red)

Clause 78, line 190:

?country = Hungary, ?colour = red

- coloured(Hungary, red)

### coloured(Hungary, red)

Clause 75, line 170:

?number = 18, ?country = Hungary, ?colour = red, ?red = 1111002210000101100000111100, ?green = 1111000000000000210000, ?blue = 10001100000, ?yellow = 10100001000010000000

- country(18, Hungary)
- map(18, red, 1111002210000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)

### map(18, red, 1111002210000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)

Clause 71, line 116:

?n = 17, ?last = red, ?red = 11001110000101100000111100, ?green = 1111000000000000210000, ?blue = 10001100000, ?yellow = 10100001000010000000, ?number = 18, ?country = Hungary, ?digit = 1000000000000000000, ?ones = 1100001100000000000000000000, ?next = 18, ?more = 1111002210000101100000111100

- map(17, red, 11001110000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)
- country(18, Hungary)
- digit(Hungary, 1000000000000000000)
- ones(Hungary, 1100001100000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 18 = 17 + 1
- 18 \<= 27
- 18 = 18
- ?red must be a number
- ?digit must be a number
- mod(11001110000101100000111100, 10 \* 1000000000000000000) \< 1000000000000000000
- ?ones must be a number
- 1111002210000101100000111100 = 11001110000101100000111100 + 1100001100000000000000000000

### digit(Hungary, 1000000000000000000)

Clause 68, line 98:

?number = 18, ?country = Hungary, ?digit = 1000000000000000000

- country(18, Hungary)
- ?number must be a number
- 1000000000000000000 = 10 ^ 18

### ones(Hungary, 1100001100000000000000000000)

Clause 69, line 103:

?number = 18, ?country = Hungary, ?digit = ?A, ?other = ?B, `List0` = \[100000000000000000000, 1000000000000000000000, 100000000000000000000000000, 1000000000000000000000000000\], ?ones = 1100001100000000000000000000

- country(18, Hungary)
- every ?A for border(Hungary, ?B), digit(?B, ?A), ?digit must be a number: \[100000000000000000000, 1000000000000000000000, 100000000000000000000000000, 1000000000000000000000000000\]
- 1100001100000000000000000000 = sum(\[100000000000000000000, 1000000000000000000000, 100000000000000000000000000, 1000000000000000000000000000\])

### 1100001100000000000000000000 = sum(\[100000000000000000000, 1000000000000000000000, 100000000000000000000000000, 1000000000000000000000000000\])

Clause 274:

`L` = \[100000000000000000000, 1000000000000000000000, 100000000000000000000000000, 1000000000000000000000000000\], `N` = 1100001100000000000000000000

- md:added(\[100000000000000000000, 1000000000000000000000, 100000000000000000000000000, 1000000000000000000000000000\], 0, none, 1100001100000000000000000000)

### question 1(Czechia, blue)

Clause 78, line 190:

?country = Czechia, ?colour = blue

- coloured(Czechia, blue)

### coloured(Czechia, blue)

Clause 75, line 170:

?number = 19, ?country = Czechia, ?colour = blue, ?red = 1111002210000101100000111100, ?green = 1111000000000000210000, ?blue = 100000000010001100000, ?yellow = 10100001000010000000

- country(19, Czechia)
- map(19, blue, 1111002210000101100000111100, 1111000000000000210000, 100000000010001100000, 10100001000010000000)

### map(19, blue, 1111002210000101100000111100, 1111000000000000210000, 100000000010001100000, 10100001000010000000)

Clause 73, line 141:

?n = 18, ?last = red, ?red = 1111002210000101100000111100, ?green = 1111000000000000210000, ?blue = 10001100000, ?yellow = 10100001000010000000, ?number = 19, ?country = Czechia, ?digit = 10000000000000000000, ?ones = 100000000000000000000, ?next = 19, ?more = 100000000010001100000

- map(18, red, 1111002210000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)
- country(19, Czechia)
- digit(Czechia, 10000000000000000000)
- ones(Czechia, 100000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 19 = 18 + 1
- 19 \<= 27
- 19 = 19
- ?red must be a number
- ?digit must be a number
- mod(1111002210000101100000111100, 10 \* 10000000000000000000) \>= 10000000000000000000
- ?green must be a number
- mod(1111000000000000210000, 10 \* 10000000000000000000) \>= 10000000000000000000
- ?blue must be a number
- mod(10001100000, 10 \* 10000000000000000000) \< 10000000000000000000
- ?ones must be a number
- 100000000010001100000 = 10001100000 + 100000000000000000000

### digit(Czechia, 10000000000000000000)

Clause 68, line 98:

?number = 19, ?country = Czechia, ?digit = 10000000000000000000

- country(19, Czechia)
- ?number must be a number
- 10000000000000000000 = 10 ^ 19

### ones(Czechia, 100000000000000000000)

Clause 69, line 103:

?number = 19, ?country = Czechia, ?digit = ?A, ?other = ?B, `List0` = \[100000000000000000000\], ?ones = 100000000000000000000

- country(19, Czechia)
- every ?A for border(Czechia, ?B), digit(?B, ?A), ?digit must be a number: \[100000000000000000000\]
- 100000000000000000000 = sum(\[100000000000000000000\])

### 100000000000000000000 = sum(\[100000000000000000000\])

Clause 274:

`L` = \[100000000000000000000\], `N` = 100000000000000000000

- md:added(\[100000000000000000000\], 0, none, 100000000000000000000)

### question 1(Slovakia, yellow)

Clause 78, line 190:

?country = Slovakia, ?colour = yellow

- coloured(Slovakia, yellow)

### coloured(Slovakia, yellow)

Clause 75, line 170:

?number = 20, ?country = Slovakia, ?colour = yellow, ?red = 1111002210000101100000111100, ?green = 1111000000000000210000, ?blue = 100000000010001100000, ?yellow = 10100001000010000000

- country(20, Slovakia)
- map(20, yellow, 1111002210000101100000111100, 1111000000000000210000, 100000000010001100000, 10100001000010000000)

### map(20, yellow, 1111002210000101100000111100, 1111000000000000210000, 100000000010001100000, 10100001000010000000)

Clause 74, line 155:

?n = 19, ?last = blue, ?red = 1111002210000101100000111100, ?green = 1111000000000000210000, ?blue = 100000000010001100000, ?yellow = 10100001000010000000, ?number = 20, ?country = Slovakia, ?digit = 100000000000000000000, ?ones = 0, ?next = 20, ?more = 10100001000010000000

- map(19, blue, 1111002210000101100000111100, 1111000000000000210000, 100000000010001100000, 10100001000010000000)
- country(20, Slovakia)
- digit(Slovakia, 100000000000000000000)
- ones(Slovakia, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 20 = 19 + 1
- 20 \<= 27
- 20 = 20
- ?red must be a number
- ?digit must be a number
- mod(1111002210000101100000111100, 10 \* 100000000000000000000) \>= 100000000000000000000
- ?green must be a number
- mod(1111000000000000210000, 10 \* 100000000000000000000) \>= 100000000000000000000
- ?blue must be a number
- mod(100000000010001100000, 10 \* 100000000000000000000) \>= 100000000000000000000
- ?yellow must be a number
- mod(10100001000010000000, 10 \* 100000000000000000000) \< 100000000000000000000
- ?ones must be a number
- 10100001000010000000 = 10100001000010000000 + 0

### digit(Slovakia, 100000000000000000000)

Clause 68, line 98:

?number = 20, ?country = Slovakia, ?digit = 100000000000000000000

- country(20, Slovakia)
- ?number must be a number
- 100000000000000000000 = 10 ^ 20

### ones(Slovakia, 0)

Clause 69, line 103:

?number = 20, ?country = Slovakia, ?digit = ?A, ?other = ?B, `List0` = "\[\]", ?ones = 0

- country(20, Slovakia)
- every ?A for border(Slovakia, ?B), digit(?B, ?A), ?digit must be a number: \[\]
- 0 = sum(\[\])

### question 1(Slovenia, blue)

Clause 78, line 190:

?country = Slovenia, ?colour = blue

- coloured(Slovenia, blue)

### coloured(Slovenia, blue)

Clause 75, line 170:

?number = 21, ?country = Slovenia, ?colour = blue, ?red = 1111002210000101100000111100, ?green = 1111000000000000210000, ?blue = 1000000100000000010001100000, ?yellow = 10100001000010000000

- country(21, Slovenia)
- map(21, blue, 1111002210000101100000111100, 1111000000000000210000, 1000000100000000010001100000, 10100001000010000000)

### map(21, blue, 1111002210000101100000111100, 1111000000000000210000, 1000000100000000010001100000, 10100001000010000000)

Clause 73, line 141:

?n = 20, ?last = yellow, ?red = 1111002210000101100000111100, ?green = 1111000000000000210000, ?blue = 100000000010001100000, ?yellow = 10100001000010000000, ?number = 21, ?country = Slovenia, ?digit = 1000000000000000000000, ?ones = 1000000000000000000000000000, ?next = 21, ?more = 1000000100000000010001100000

- map(20, yellow, 1111002210000101100000111100, 1111000000000000210000, 100000000010001100000, 10100001000010000000)
- country(21, Slovenia)
- digit(Slovenia, 1000000000000000000000)
- ones(Slovenia, 1000000000000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 21 = 20 + 1
- 21 \<= 27
- 21 = 21
- ?red must be a number
- ?digit must be a number
- mod(1111002210000101100000111100, 10 \* 1000000000000000000000) \>= 1000000000000000000000
- ?green must be a number
- mod(1111000000000000210000, 10 \* 1000000000000000000000) \>= 1000000000000000000000
- ?blue must be a number
- mod(100000000010001100000, 10 \* 1000000000000000000000) \< 1000000000000000000000
- ?ones must be a number
- 1000000100000000010001100000 = 100000000010001100000 + 1000000000000000000000000000

### digit(Slovenia, 1000000000000000000000)

Clause 68, line 98:

?number = 21, ?country = Slovenia, ?digit = 1000000000000000000000

- country(21, Slovenia)
- ?number must be a number
- 1000000000000000000000 = 10 ^ 21

### ones(Slovenia, 1000000000000000000000000000)

Clause 69, line 103:

?number = 21, ?country = Slovenia, ?digit = ?A, ?other = ?B, `List0` = \[1000000000000000000000000000\], ?ones = 1000000000000000000000000000

- country(21, Slovenia)
- every ?A for border(Slovenia, ?B), digit(?B, ?A), ?digit must be a number: \[1000000000000000000000000000\]
- 1000000000000000000000000000 = sum(\[1000000000000000000000000000\])

### 1000000000000000000000000000 = sum(\[1000000000000000000000000000\])

Clause 274:

`L` = \[1000000000000000000000000000\], `N` = 1000000000000000000000000000

- md:added(\[1000000000000000000000000000\], 0, none, 1000000000000000000000000000)

### question 1(Estonia, red)

Clause 78, line 190:

?country = Estonia, ?colour = red

- coloured(Estonia, red)

### coloured(Estonia, red)

Clause 75, line 170:

?number = 22, ?country = Estonia, ?colour = red, ?red = 1111102210000101100000111100, ?green = 1111000000000000210000, ?blue = 1000000100000000010001100000, ?yellow = 10100001000010000000

- country(22, Estonia)
- map(22, red, 1111102210000101100000111100, 1111000000000000210000, 1000000100000000010001100000, 10100001000010000000)

### map(22, red, 1111102210000101100000111100, 1111000000000000210000, 1000000100000000010001100000, 10100001000010000000)

Clause 71, line 116:

?n = 21, ?last = blue, ?red = 1111002210000101100000111100, ?green = 1111000000000000210000, ?blue = 1000000100000000010001100000, ?yellow = 10100001000010000000, ?number = 22, ?country = Estonia, ?digit = 10000000000000000000000, ?ones = 100000000000000000000000, ?next = 22, ?more = 1111102210000101100000111100

- map(21, blue, 1111002210000101100000111100, 1111000000000000210000, 1000000100000000010001100000, 10100001000010000000)
- country(22, Estonia)
- digit(Estonia, 10000000000000000000000)
- ones(Estonia, 100000000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 22 = 21 + 1
- 22 \<= 27
- 22 = 22
- ?red must be a number
- ?digit must be a number
- mod(1111002210000101100000111100, 10 \* 10000000000000000000000) \< 10000000000000000000000
- ?ones must be a number
- 1111102210000101100000111100 = 1111002210000101100000111100 + 100000000000000000000000

### digit(Estonia, 10000000000000000000000)

Clause 68, line 98:

?number = 22, ?country = Estonia, ?digit = 10000000000000000000000

- country(22, Estonia)
- ?number must be a number
- 10000000000000000000000 = 10 ^ 22

### ones(Estonia, 100000000000000000000000)

Clause 69, line 103:

?number = 22, ?country = Estonia, ?digit = ?A, ?other = ?B, `List0` = \[100000000000000000000000\], ?ones = 100000000000000000000000

- country(22, Estonia)
- every ?A for border(Estonia, ?B), digit(?B, ?A), ?digit must be a number: \[100000000000000000000000\]
- 100000000000000000000000 = sum(\[100000000000000000000000\])

### 100000000000000000000000 = sum(\[100000000000000000000000\])

Clause 274:

`L` = \[100000000000000000000000\], `N` = 100000000000000000000000

- md:added(\[100000000000000000000000\], 0, none, 100000000000000000000000)

### question 1(Latvia, green)

Clause 78, line 190:

?country = Latvia, ?colour = green

- coloured(Latvia, green)

### coloured(Latvia, green)

Clause 75, line 170:

?number = 23, ?country = Latvia, ?colour = green, ?red = 1111102210000101100000111100, ?green = 1001111000000000000210000, ?blue = 1000000100000000010001100000, ?yellow = 10100001000010000000

- country(23, Latvia)
- map(23, green, 1111102210000101100000111100, 1001111000000000000210000, 1000000100000000010001100000, 10100001000010000000)

### map(23, green, 1111102210000101100000111100, 1001111000000000000210000, 1000000100000000010001100000, 10100001000010000000)

Clause 72, line 128:

?n = 22, ?last = red, ?red = 1111102210000101100000111100, ?green = 1111000000000000210000, ?blue = 1000000100000000010001100000, ?yellow = 10100001000010000000, ?number = 23, ?country = Latvia, ?digit = 100000000000000000000000, ?ones = 1000000000000000000000000, ?next = 23, ?more = 1001111000000000000210000

- map(22, red, 1111102210000101100000111100, 1111000000000000210000, 1000000100000000010001100000, 10100001000010000000)
- country(23, Latvia)
- digit(Latvia, 100000000000000000000000)
- ones(Latvia, 1000000000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 23 = 22 + 1
- 23 \<= 27
- 23 = 23
- ?red must be a number
- ?digit must be a number
- mod(1111102210000101100000111100, 10 \* 100000000000000000000000) \>= 100000000000000000000000
- ?green must be a number
- mod(1111000000000000210000, 10 \* 100000000000000000000000) \< 100000000000000000000000
- ?ones must be a number
- 1001111000000000000210000 = 1111000000000000210000 + 1000000000000000000000000

### digit(Latvia, 100000000000000000000000)

Clause 68, line 98:

?number = 23, ?country = Latvia, ?digit = 100000000000000000000000

- country(23, Latvia)
- ?number must be a number
- 100000000000000000000000 = 10 ^ 23

### ones(Latvia, 1000000000000000000000000)

Clause 69, line 103:

?number = 23, ?country = Latvia, ?digit = ?A, ?other = ?B, `List0` = \[1000000000000000000000000\], ?ones = 1000000000000000000000000

- country(23, Latvia)
- every ?A for border(Latvia, ?B), digit(?B, ?A), ?digit must be a number: \[1000000000000000000000000\]
- 1000000000000000000000000 = sum(\[1000000000000000000000000\])

### 1000000000000000000000000 = sum(\[1000000000000000000000000\])

Clause 274:

`L` = \[1000000000000000000000000\], `N` = 1000000000000000000000000

- md:added(\[1000000000000000000000000\], 0, none, 1000000000000000000000000)

### question 1(Lithuania, blue)

Clause 78, line 190:

?country = Lithuania, ?colour = blue

- coloured(Lithuania, blue)

### coloured(Lithuania, blue)

Clause 75, line 170:

?number = 24, ?country = Lithuania, ?colour = blue, ?red = 1111102210000101100000111100, ?green = 1001111000000000000210000, ?blue = 1000000100000000010001100000, ?yellow = 10100001000010000000

- country(24, Lithuania)
- map(24, blue, 1111102210000101100000111100, 1001111000000000000210000, 1000000100000000010001100000, 10100001000010000000)

### map(24, blue, 1111102210000101100000111100, 1001111000000000000210000, 1000000100000000010001100000, 10100001000010000000)

Clause 73, line 141:

?n = 23, ?last = green, ?red = 1111102210000101100000111100, ?green = 1001111000000000000210000, ?blue = 1000000100000000010001100000, ?yellow = 10100001000010000000, ?number = 24, ?country = Lithuania, ?digit = 1000000000000000000000000, ?ones = 0, ?next = 24, ?more = 1000000100000000010001100000

- map(23, green, 1111102210000101100000111100, 1001111000000000000210000, 1000000100000000010001100000, 10100001000010000000)
- country(24, Lithuania)
- digit(Lithuania, 1000000000000000000000000)
- ones(Lithuania, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 24 = 23 + 1
- 24 \<= 27
- 24 = 24
- ?red must be a number
- ?digit must be a number
- mod(1111102210000101100000111100, 10 \* 1000000000000000000000000) \>= 1000000000000000000000000
- ?green must be a number
- mod(1001111000000000000210000, 10 \* 1000000000000000000000000) \>= 1000000000000000000000000
- ?blue must be a number
- mod(1000000100000000010001100000, 10 \* 1000000000000000000000000) \< 1000000000000000000000000
- ?ones must be a number
- 1000000100000000010001100000 = 1000000100000000010001100000 + 0

### digit(Lithuania, 1000000000000000000000000)

Clause 68, line 98:

?number = 24, ?country = Lithuania, ?digit = 1000000000000000000000000

- country(24, Lithuania)
- ?number must be a number
- 1000000000000000000000000 = 10 ^ 24

### ones(Lithuania, 0)

Clause 69, line 103:

?number = 24, ?country = Lithuania, ?digit = ?A, ?other = ?B, `List0` = "\[\]", ?ones = 0

- country(24, Lithuania)
- every ?A for border(Lithuania, ?B), digit(?B, ?A), ?digit must be a number: \[\]
- 0 = sum(\[\])

### question 1(Bulgaria, green)

Clause 78, line 190:

?country = Bulgaria, ?colour = green

- coloured(Bulgaria, green)

### coloured(Bulgaria, green)

Clause 75, line 170:

?number = 25, ?country = Bulgaria, ?colour = green, ?red = 1111102210000101100000111100, ?green = 101001111000000000000210000, ?blue = 1000000100000000010001100000, ?yellow = 10100001000010000000

- country(25, Bulgaria)
- map(25, green, 1111102210000101100000111100, 101001111000000000000210000, 1000000100000000010001100000, 10100001000010000000)

### map(25, green, 1111102210000101100000111100, 101001111000000000000210000, 1000000100000000010001100000, 10100001000010000000)

Clause 72, line 128:

?n = 24, ?last = blue, ?red = 1111102210000101100000111100, ?green = 1001111000000000000210000, ?blue = 1000000100000000010001100000, ?yellow = 10100001000010000000, ?number = 25, ?country = Bulgaria, ?digit = 10000000000000000000000000, ?ones = 100000000000000000000000000, ?next = 25, ?more = 101001111000000000000210000

- map(24, blue, 1111102210000101100000111100, 1001111000000000000210000, 1000000100000000010001100000, 10100001000010000000)
- country(25, Bulgaria)
- digit(Bulgaria, 10000000000000000000000000)
- ones(Bulgaria, 100000000000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 25 = 24 + 1
- 25 \<= 27
- 25 = 25
- ?red must be a number
- ?digit must be a number
- mod(1111102210000101100000111100, 10 \* 10000000000000000000000000) \>= 10000000000000000000000000
- ?green must be a number
- mod(1001111000000000000210000, 10 \* 10000000000000000000000000) \< 10000000000000000000000000
- ?ones must be a number
- 101001111000000000000210000 = 1001111000000000000210000 + 100000000000000000000000000

### digit(Bulgaria, 10000000000000000000000000)

Clause 68, line 98:

?number = 25, ?country = Bulgaria, ?digit = 10000000000000000000000000

- country(25, Bulgaria)
- ?number must be a number
- 10000000000000000000000000 = 10 ^ 25

### ones(Bulgaria, 100000000000000000000000000)

Clause 69, line 103:

?number = 25, ?country = Bulgaria, ?digit = ?A, ?other = ?B, `List0` = \[100000000000000000000000000\], ?ones = 100000000000000000000000000

- country(25, Bulgaria)
- every ?A for border(Bulgaria, ?B), digit(?B, ?A), ?digit must be a number: \[100000000000000000000000000\]
- 100000000000000000000000000 = sum(\[100000000000000000000000000\])

### 100000000000000000000000000 = sum(\[100000000000000000000000000\])

Clause 274:

`L` = \[100000000000000000000000000\], `N` = 100000000000000000000000000

- md:added(\[100000000000000000000000000\], 0, none, 100000000000000000000000000)

### question 1(Romania, blue)

Clause 78, line 190:

?country = Romania, ?colour = blue

- coloured(Romania, blue)

### coloured(Romania, blue)

Clause 75, line 170:

?number = 26, ?country = Romania, ?colour = blue, ?red = 1111102210000101100000111100, ?green = 101001111000000000000210000, ?blue = 1000000100000000010001100000, ?yellow = 10100001000010000000

- country(26, Romania)
- map(26, blue, 1111102210000101100000111100, 101001111000000000000210000, 1000000100000000010001100000, 10100001000010000000)

### map(26, blue, 1111102210000101100000111100, 101001111000000000000210000, 1000000100000000010001100000, 10100001000010000000)

Clause 73, line 141:

?n = 25, ?last = green, ?red = 1111102210000101100000111100, ?green = 101001111000000000000210000, ?blue = 1000000100000000010001100000, ?yellow = 10100001000010000000, ?number = 26, ?country = Romania, ?digit = 100000000000000000000000000, ?ones = 0, ?next = 26, ?more = 1000000100000000010001100000

- map(25, green, 1111102210000101100000111100, 101001111000000000000210000, 1000000100000000010001100000, 10100001000010000000)
- country(26, Romania)
- digit(Romania, 100000000000000000000000000)
- ones(Romania, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 26 = 25 + 1
- 26 \<= 27
- 26 = 26
- ?red must be a number
- ?digit must be a number
- mod(1111102210000101100000111100, 10 \* 100000000000000000000000000) \>= 100000000000000000000000000
- ?green must be a number
- mod(101001111000000000000210000, 10 \* 100000000000000000000000000) \>= 100000000000000000000000000
- ?blue must be a number
- mod(1000000100000000010001100000, 10 \* 100000000000000000000000000) \< 100000000000000000000000000
- ?ones must be a number
- 1000000100000000010001100000 = 1000000100000000010001100000 + 0

### digit(Romania, 100000000000000000000000000)

Clause 68, line 98:

?number = 26, ?country = Romania, ?digit = 100000000000000000000000000

- country(26, Romania)
- ?number must be a number
- 100000000000000000000000000 = 10 ^ 26

### ones(Romania, 0)

Clause 69, line 103:

?number = 26, ?country = Romania, ?digit = ?A, ?other = ?B, `List0` = "\[\]", ?ones = 0

- country(26, Romania)
- every ?A for border(Romania, ?B), digit(?B, ?A), ?digit must be a number: \[\]
- 0 = sum(\[\])

### question 1(Croatia, green)

Clause 78, line 190:

?country = Croatia, ?colour = green

- coloured(Croatia, green)

### coloured(Croatia, green)

Clause 75, line 170:

?number = 27, ?country = Croatia, ?colour = green, ?red = 1111102210000101100000111100, ?green = 101001111000000000000210000, ?blue = 1000000100000000010001100000, ?yellow = 10100001000010000000

- country(27, Croatia)
- map(27, green, 1111102210000101100000111100, 101001111000000000000210000, 1000000100000000010001100000, 10100001000010000000)

### map(27, green, 1111102210000101100000111100, 101001111000000000000210000, 1000000100000000010001100000, 10100001000010000000)

Clause 72, line 128:

?n = 26, ?last = blue, ?red = 1111102210000101100000111100, ?green = 101001111000000000000210000, ?blue = 1000000100000000010001100000, ?yellow = 10100001000010000000, ?number = 27, ?country = Croatia, ?digit = 1000000000000000000000000000, ?ones = 0, ?next = 27, ?more = 101001111000000000000210000

- map(26, blue, 1111102210000101100000111100, 101001111000000000000210000, 1000000100000000010001100000, 10100001000010000000)
- country(27, Croatia)
- digit(Croatia, 1000000000000000000000000000)
- ones(Croatia, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 27 = 26 + 1
- 27 \<= 27
- 27 = 27
- ?red must be a number
- ?digit must be a number
- mod(1111102210000101100000111100, 10 \* 1000000000000000000000000000) \>= 1000000000000000000000000000
- ?green must be a number
- mod(101001111000000000000210000, 10 \* 1000000000000000000000000000) \< 1000000000000000000000000000
- ?ones must be a number
- 101001111000000000000210000 = 101001111000000000000210000 + 0

### digit(Croatia, 1000000000000000000000000000)

Clause 68, line 98:

?number = 27, ?country = Croatia, ?digit = 1000000000000000000000000000

- country(27, Croatia)
- ?number must be a number
- 1000000000000000000000000000 = 10 ^ 27

### ones(Croatia, 0)

Clause 69, line 103:

?number = 27, ?country = Croatia, ?digit = ?A, ?other = ?B, `List0` = "\[\]", ?ones = 0

- country(27, Croatia)
- every ?A for border(Croatia, ?B), digit(?B, ?A), ?digit must be a number: \[\]
- 0 = sum(\[\])

### question 2(red, 12)

Clause 80, line 191:

?colour = red, ?number = 12

- countries(red, 12)

### countries(red, 12)

Clause 76, line 175:

?colour = red, ?country = ?C, `List0` = \[Belgium, Cyprus, Denmark, Estonia, Greece, Hungary, Ireland, Italy, Malta, Poland, Spain, Sweden\], ?number = 12

- colour(red)
- every ?C for coloured(?C, red): \[Belgium, Cyprus, Denmark, Estonia, Greece, Hungary, Ireland, Italy, Malta, Poland, Spain, Sweden\]
- 12 = count(\[Belgium, Cyprus, Denmark, Estonia, Greece, Hungary, Ireland, Italy, Malta, Poland, Spain, Sweden\])

### colour(red)

Clause 64, line 80:

- first(1)

### question 2(green, 8)

Clause 80, line 191:

?colour = green, ?number = 8

- countries(green, 8)

### countries(green, 8)

Clause 76, line 175:

?colour = green, ?country = ?C, `List0` = \[Austria, Bulgaria, Croatia, Finland, Latvia, Luxembourg, Netherlands, Portugal\], ?number = 8

- colour(green)
- every ?C for coloured(?C, green): \[Austria, Bulgaria, Croatia, Finland, Latvia, Luxembourg, Netherlands, Portugal\]
- 8 = count(\[Austria, Bulgaria, Croatia, Finland, Latvia, Luxembourg, Netherlands, Portugal\])

### colour(green)

Clause 65, line 84:

- first(1)

### question 2(blue, 5)

Clause 80, line 191:

?colour = blue, ?number = 5

- countries(blue, 5)

### countries(blue, 5)

Clause 76, line 175:

?colour = blue, ?country = ?C, `List0` = \[Czechia, France, Lithuania, Romania, Slovenia\], ?number = 5

- colour(blue)
- every ?C for coloured(?C, blue): \[Czechia, France, Lithuania, Romania, Slovenia\]
- 5 = count(\[Czechia, France, Lithuania, Romania, Slovenia\])

### colour(blue)

Clause 66, line 88:

- first(1)

### question 2(yellow, 2)

Clause 80, line 191:

?colour = yellow, ?number = 2

- countries(yellow, 2)

### countries(yellow, 2)

Clause 76, line 175:

?colour = yellow, ?country = ?C, `List0` = \[Germany, Slovakia\], ?number = 2

- colour(yellow)
- every ?C for coloured(?C, yellow): \[Germany, Slovakia\]
- 2 = count(\[Germany, Slovakia\])

### colour(yellow)

Clause 67, line 92:

- first(1)

### check 1 holds(Belgium, red)

Clause 82, line 197:

?country = Belgium, ?colour = red, `List0` = "\[\]", `Total0` = 0

- coloured(Belgium, red)
- every "\[\]" for clash(Belgium): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Netherlands, green)

Clause 82, line 197:

?country = Netherlands, ?colour = green, `List0` = "\[\]", `Total0` = 0

- coloured(Netherlands, green)
- every "\[\]" for clash(Netherlands): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Luxembourg, green)

Clause 82, line 197:

?country = Luxembourg, ?colour = green, `List0` = "\[\]", `Total0` = 0

- coloured(Luxembourg, green)
- every "\[\]" for clash(Luxembourg): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(France, blue)

Clause 82, line 197:

?country = France, ?colour = blue, `List0` = "\[\]", `Total0` = 0

- coloured(France, blue)
- every "\[\]" for clash(France): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Germany, yellow)

Clause 82, line 197:

?country = Germany, ?colour = yellow, `List0` = "\[\]", `Total0` = 0

- coloured(Germany, yellow)
- every "\[\]" for clash(Germany): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Italy, red)

Clause 82, line 197:

?country = Italy, ?colour = red, `List0` = "\[\]", `Total0` = 0

- coloured(Italy, red)
- every "\[\]" for clash(Italy): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Denmark, red)

Clause 82, line 197:

?country = Denmark, ?colour = red, `List0` = "\[\]", `Total0` = 0

- coloured(Denmark, red)
- every "\[\]" for clash(Denmark): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Ireland, red)

Clause 82, line 197:

?country = Ireland, ?colour = red, `List0` = "\[\]", `Total0` = 0

- coloured(Ireland, red)
- every "\[\]" for clash(Ireland): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Greece, red)

Clause 82, line 197:

?country = Greece, ?colour = red, `List0` = "\[\]", `Total0` = 0

- coloured(Greece, red)
- every "\[\]" for clash(Greece): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Spain, red)

Clause 82, line 197:

?country = Spain, ?colour = red, `List0` = "\[\]", `Total0` = 0

- coloured(Spain, red)
- every "\[\]" for clash(Spain): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Portugal, green)

Clause 82, line 197:

?country = Portugal, ?colour = green, `List0` = "\[\]", `Total0` = 0

- coloured(Portugal, green)
- every "\[\]" for clash(Portugal): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Austria, green)

Clause 82, line 197:

?country = Austria, ?colour = green, `List0` = "\[\]", `Total0` = 0

- coloured(Austria, green)
- every "\[\]" for clash(Austria): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Sweden, red)

Clause 82, line 197:

?country = Sweden, ?colour = red, `List0` = "\[\]", `Total0` = 0

- coloured(Sweden, red)
- every "\[\]" for clash(Sweden): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Finland, green)

Clause 82, line 197:

?country = Finland, ?colour = green, `List0` = "\[\]", `Total0` = 0

- coloured(Finland, green)
- every "\[\]" for clash(Finland): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Cyprus, red)

Clause 82, line 197:

?country = Cyprus, ?colour = red, `List0` = "\[\]", `Total0` = 0

- coloured(Cyprus, red)
- every "\[\]" for clash(Cyprus): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Malta, red)

Clause 82, line 197:

?country = Malta, ?colour = red, `List0` = "\[\]", `Total0` = 0

- coloured(Malta, red)
- every "\[\]" for clash(Malta): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Poland, red)

Clause 82, line 197:

?country = Poland, ?colour = red, `List0` = "\[\]", `Total0` = 0

- coloured(Poland, red)
- every "\[\]" for clash(Poland): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Hungary, red)

Clause 82, line 197:

?country = Hungary, ?colour = red, `List0` = "\[\]", `Total0` = 0

- coloured(Hungary, red)
- every "\[\]" for clash(Hungary): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Czechia, blue)

Clause 82, line 197:

?country = Czechia, ?colour = blue, `List0` = "\[\]", `Total0` = 0

- coloured(Czechia, blue)
- every "\[\]" for clash(Czechia): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Slovakia, yellow)

Clause 82, line 197:

?country = Slovakia, ?colour = yellow, `List0` = "\[\]", `Total0` = 0

- coloured(Slovakia, yellow)
- every "\[\]" for clash(Slovakia): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Slovenia, blue)

Clause 82, line 197:

?country = Slovenia, ?colour = blue, `List0` = "\[\]", `Total0` = 0

- coloured(Slovenia, blue)
- every "\[\]" for clash(Slovenia): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Estonia, red)

Clause 82, line 197:

?country = Estonia, ?colour = red, `List0` = "\[\]", `Total0` = 0

- coloured(Estonia, red)
- every "\[\]" for clash(Estonia): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Latvia, green)

Clause 82, line 197:

?country = Latvia, ?colour = green, `List0` = "\[\]", `Total0` = 0

- coloured(Latvia, green)
- every "\[\]" for clash(Latvia): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Lithuania, blue)

Clause 82, line 197:

?country = Lithuania, ?colour = blue, `List0` = "\[\]", `Total0` = 0

- coloured(Lithuania, blue)
- every "\[\]" for clash(Lithuania): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Bulgaria, green)

Clause 82, line 197:

?country = Bulgaria, ?colour = green, `List0` = "\[\]", `Total0` = 0

- coloured(Bulgaria, green)
- every "\[\]" for clash(Bulgaria): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Romania, blue)

Clause 82, line 197:

?country = Romania, ?colour = blue, `List0` = "\[\]", `Total0` = 0

- coloured(Romania, blue)
- every "\[\]" for clash(Romania): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Croatia, green)

Clause 82, line 197:

?country = Croatia, ?colour = green, `List0` = "\[\]", `Total0` = 0

- coloured(Croatia, green)
- every "\[\]" for clash(Croatia): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(1, Belgium)

Clause 86, line 203:

?number = 1, ?country = Belgium, ?colour = ?D, `List0` = \[red\], `Total0` = 1

- country(1, Belgium)
- every ?D for coloured(Belgium, ?D): \[red\]
- 1 = count(\[red\])
- 1 = 1

### check 2 holds(2, Netherlands)

Clause 86, line 203:

?number = 2, ?country = Netherlands, ?colour = ?D, `List0` = \[green\], `Total0` = 1

- country(2, Netherlands)
- every ?D for coloured(Netherlands, ?D): \[green\]
- 1 = count(\[green\])
- 1 = 1

### check 2 holds(3, Luxembourg)

Clause 86, line 203:

?number = 3, ?country = Luxembourg, ?colour = ?D, `List0` = \[green\], `Total0` = 1

- country(3, Luxembourg)
- every ?D for coloured(Luxembourg, ?D): \[green\]
- 1 = count(\[green\])
- 1 = 1

### check 2 holds(4, France)

Clause 86, line 203:

?number = 4, ?country = France, ?colour = ?D, `List0` = \[blue\], `Total0` = 1

- country(4, France)
- every ?D for coloured(France, ?D): \[blue\]
- 1 = count(\[blue\])
- 1 = 1

### check 2 holds(5, Germany)

Clause 86, line 203:

?number = 5, ?country = Germany, ?colour = ?D, `List0` = \[yellow\], `Total0` = 1

- country(5, Germany)
- every ?D for coloured(Germany, ?D): \[yellow\]
- 1 = count(\[yellow\])
- 1 = 1

### check 2 holds(6, Italy)

Clause 86, line 203:

?number = 6, ?country = Italy, ?colour = ?D, `List0` = \[red\], `Total0` = 1

- country(6, Italy)
- every ?D for coloured(Italy, ?D): \[red\]
- 1 = count(\[red\])
- 1 = 1

### check 2 holds(7, Denmark)

Clause 86, line 203:

?number = 7, ?country = Denmark, ?colour = ?D, `List0` = \[red\], `Total0` = 1

- country(7, Denmark)
- every ?D for coloured(Denmark, ?D): \[red\]
- 1 = count(\[red\])
- 1 = 1

### check 2 holds(8, Ireland)

Clause 86, line 203:

?number = 8, ?country = Ireland, ?colour = ?D, `List0` = \[red\], `Total0` = 1

- country(8, Ireland)
- every ?D for coloured(Ireland, ?D): \[red\]
- 1 = count(\[red\])
- 1 = 1

### check 2 holds(9, Greece)

Clause 86, line 203:

?number = 9, ?country = Greece, ?colour = ?D, `List0` = \[red\], `Total0` = 1

- country(9, Greece)
- every ?D for coloured(Greece, ?D): \[red\]
- 1 = count(\[red\])
- 1 = 1

### check 2 holds(10, Spain)

Clause 86, line 203:

?number = 10, ?country = Spain, ?colour = ?D, `List0` = \[red\], `Total0` = 1

- country(10, Spain)
- every ?D for coloured(Spain, ?D): \[red\]
- 1 = count(\[red\])
- 1 = 1

### check 2 holds(11, Portugal)

Clause 86, line 203:

?number = 11, ?country = Portugal, ?colour = ?D, `List0` = \[green\], `Total0` = 1

- country(11, Portugal)
- every ?D for coloured(Portugal, ?D): \[green\]
- 1 = count(\[green\])
- 1 = 1

### check 2 holds(12, Austria)

Clause 86, line 203:

?number = 12, ?country = Austria, ?colour = ?D, `List0` = \[green\], `Total0` = 1

- country(12, Austria)
- every ?D for coloured(Austria, ?D): \[green\]
- 1 = count(\[green\])
- 1 = 1

### check 2 holds(13, Sweden)

Clause 86, line 203:

?number = 13, ?country = Sweden, ?colour = ?D, `List0` = \[red\], `Total0` = 1

- country(13, Sweden)
- every ?D for coloured(Sweden, ?D): \[red\]
- 1 = count(\[red\])
- 1 = 1

### check 2 holds(14, Finland)

Clause 86, line 203:

?number = 14, ?country = Finland, ?colour = ?D, `List0` = \[green\], `Total0` = 1

- country(14, Finland)
- every ?D for coloured(Finland, ?D): \[green\]
- 1 = count(\[green\])
- 1 = 1

### check 2 holds(15, Cyprus)

Clause 86, line 203:

?number = 15, ?country = Cyprus, ?colour = ?D, `List0` = \[red\], `Total0` = 1

- country(15, Cyprus)
- every ?D for coloured(Cyprus, ?D): \[red\]
- 1 = count(\[red\])
- 1 = 1

### check 2 holds(16, Malta)

Clause 86, line 203:

?number = 16, ?country = Malta, ?colour = ?D, `List0` = \[red\], `Total0` = 1

- country(16, Malta)
- every ?D for coloured(Malta, ?D): \[red\]
- 1 = count(\[red\])
- 1 = 1

### check 2 holds(17, Poland)

Clause 86, line 203:

?number = 17, ?country = Poland, ?colour = ?D, `List0` = \[red\], `Total0` = 1

- country(17, Poland)
- every ?D for coloured(Poland, ?D): \[red\]
- 1 = count(\[red\])
- 1 = 1

### check 2 holds(18, Hungary)

Clause 86, line 203:

?number = 18, ?country = Hungary, ?colour = ?D, `List0` = \[red\], `Total0` = 1

- country(18, Hungary)
- every ?D for coloured(Hungary, ?D): \[red\]
- 1 = count(\[red\])
- 1 = 1

### check 2 holds(19, Czechia)

Clause 86, line 203:

?number = 19, ?country = Czechia, ?colour = ?D, `List0` = \[blue\], `Total0` = 1

- country(19, Czechia)
- every ?D for coloured(Czechia, ?D): \[blue\]
- 1 = count(\[blue\])
- 1 = 1

### check 2 holds(20, Slovakia)

Clause 86, line 203:

?number = 20, ?country = Slovakia, ?colour = ?D, `List0` = \[yellow\], `Total0` = 1

- country(20, Slovakia)
- every ?D for coloured(Slovakia, ?D): \[yellow\]
- 1 = count(\[yellow\])
- 1 = 1

### check 2 holds(21, Slovenia)

Clause 86, line 203:

?number = 21, ?country = Slovenia, ?colour = ?D, `List0` = \[blue\], `Total0` = 1

- country(21, Slovenia)
- every ?D for coloured(Slovenia, ?D): \[blue\]
- 1 = count(\[blue\])
- 1 = 1

### check 2 holds(22, Estonia)

Clause 86, line 203:

?number = 22, ?country = Estonia, ?colour = ?D, `List0` = \[red\], `Total0` = 1

- country(22, Estonia)
- every ?D for coloured(Estonia, ?D): \[red\]
- 1 = count(\[red\])
- 1 = 1

### check 2 holds(23, Latvia)

Clause 86, line 203:

?number = 23, ?country = Latvia, ?colour = ?D, `List0` = \[green\], `Total0` = 1

- country(23, Latvia)
- every ?D for coloured(Latvia, ?D): \[green\]
- 1 = count(\[green\])
- 1 = 1

### check 2 holds(24, Lithuania)

Clause 86, line 203:

?number = 24, ?country = Lithuania, ?colour = ?D, `List0` = \[blue\], `Total0` = 1

- country(24, Lithuania)
- every ?D for coloured(Lithuania, ?D): \[blue\]
- 1 = count(\[blue\])
- 1 = 1

### check 2 holds(25, Bulgaria)

Clause 86, line 203:

?number = 25, ?country = Bulgaria, ?colour = ?D, `List0` = \[green\], `Total0` = 1

- country(25, Bulgaria)
- every ?D for coloured(Bulgaria, ?D): \[green\]
- 1 = count(\[green\])
- 1 = 1

### check 2 holds(26, Romania)

Clause 86, line 203:

?number = 26, ?country = Romania, ?colour = ?D, `List0` = \[blue\], `Total0` = 1

- country(26, Romania)
- every ?D for coloured(Romania, ?D): \[blue\]
- 1 = count(\[blue\])
- 1 = 1

### check 2 holds(27, Croatia)

Clause 86, line 203:

?number = 27, ?country = Croatia, ?colour = ?D, `List0` = \[green\], `Total0` = 1

- country(27, Croatia)
- every ?D for coloured(Croatia, ?D): \[green\]
- 1 = count(\[green\])
- 1 = 1

## Derived facts

### question 1(?E, ?F)

- question 1(Belgium, red)
- question 1(Netherlands, green)
- question 1(Luxembourg, green)
- question 1(France, blue)
- question 1(Germany, yellow)
- question 1(Italy, red)
- question 1(Denmark, red)
- question 1(Ireland, red)
- question 1(Greece, red)
- question 1(Spain, red)
- question 1(Portugal, green)
- question 1(Austria, green)
- question 1(Sweden, red)
- question 1(Finland, green)
- question 1(Cyprus, red)
- question 1(Malta, red)
- question 1(Poland, red)
- question 1(Hungary, red)
- question 1(Czechia, blue)
- question 1(Slovakia, yellow)
- question 1(Slovenia, blue)
- question 1(Estonia, red)
- question 1(Latvia, green)
- question 1(Lithuania, blue)
- question 1(Bulgaria, green)
- question 1(Romania, blue)
- question 1(Croatia, green)

### coloured(?E, ?F)

- coloured(Belgium, red)
- coloured(Netherlands, green)
- coloured(Luxembourg, green)
- coloured(France, blue)
- coloured(Germany, yellow)
- coloured(Italy, red)
- coloured(Denmark, red)
- coloured(Ireland, red)
- coloured(Greece, red)
- coloured(Spain, red)
- coloured(Portugal, green)
- coloured(Austria, green)
- coloured(Sweden, red)
- coloured(Finland, green)
- coloured(Cyprus, red)
- coloured(Malta, red)
- coloured(Poland, red)
- coloured(Hungary, red)
- coloured(Czechia, blue)
- coloured(Slovakia, yellow)
- coloured(Slovenia, blue)
- coloured(Estonia, red)
- coloured(Latvia, green)
- coloured(Lithuania, blue)
- coloured(Bulgaria, green)
- coloured(Romania, blue)
- coloured(Croatia, green)

### map(?E, ?F, ?G, ?H, ?I, ?J)

- map(0, none, 0, 0, 0, 0)
- map(1, red, 111100, 0, 0, 0)
- map(2, green, 111100, 100000, 0, 0)
- map(3, green, 111100, 210000, 0, 0)
- map(4, blue, 111100, 210000, 10001100000, 0)
- map(5, yellow, 111100, 210000, 10001100000, 10100001000010000000)
- map(6, red, 1000000001000000111100, 210000, 10001100000, 10100001000010000000)
- map(7, red, 1000000001000000111100, 210000, 10001100000, 10100001000010000000)
- map(8, red, 1000000001000000111100, 210000, 10001100000, 10100001000010000000)
- map(9, red, 10001000000001000000111100, 210000, 10001100000, 10100001000010000000)
- map(10, red, 10001000000001100000111100, 210000, 10001100000, 10100001000010000000)
- map(11, green, 10001000000001100000111100, 210000, 10001100000, 10100001000010000000)
- map(12, green, 10001000000001100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)
- map(13, red, 10001000000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)
- map(14, green, 10001000000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)
- map(15, red, 10001000000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)
- map(16, red, 10001000000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)
- map(17, red, 11001110000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)
- map(18, red, 1111002210000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)
- map(19, blue, 1111002210000101100000111100, 1111000000000000210000, 100000000010001100000, 10100001000010000000)
- map(20, yellow, 1111002210000101100000111100, 1111000000000000210000, 100000000010001100000, 10100001000010000000)
- map(21, blue, 1111002210000101100000111100, 1111000000000000210000, 1000000100000000010001100000, 10100001000010000000)
- map(22, red, 1111102210000101100000111100, 1111000000000000210000, 1000000100000000010001100000, 10100001000010000000)
- map(23, green, 1111102210000101100000111100, 1001111000000000000210000, 1000000100000000010001100000, 10100001000010000000)
- map(24, blue, 1111102210000101100000111100, 1001111000000000000210000, 1000000100000000010001100000, 10100001000010000000)
- map(25, green, 1111102210000101100000111100, 101001111000000000000210000, 1000000100000000010001100000, 10100001000010000000)
- map(26, blue, 1111102210000101100000111100, 101001111000000000000210000, 1000000100000000010001100000, 10100001000010000000)
- map(27, green, 1111102210000101100000111100, 101001111000000000000210000, 1000000100000000010001100000, 10100001000010000000)

### digit(?E, ?F)

- digit(Belgium, 10)
- digit(Netherlands, 100)
- digit(Luxembourg, 1000)
- digit(France, 10000)
- digit(Germany, 100000)
- digit(Italy, 1000000)
- digit(Denmark, 10000000)
- digit(Ireland, 100000000)
- digit(Greece, 1000000000)
- digit(Spain, 10000000000)
- digit(Portugal, 100000000000)
- digit(Austria, 1000000000000)
- digit(Sweden, 10000000000000)
- digit(Finland, 100000000000000)
- digit(Cyprus, 1000000000000000)
- digit(Malta, 10000000000000000)
- digit(Poland, 100000000000000000)
- digit(Hungary, 1000000000000000000)
- digit(Czechia, 10000000000000000000)
- digit(Slovakia, 100000000000000000000)
- digit(Slovenia, 1000000000000000000000)
- digit(Estonia, 10000000000000000000000)
- digit(Latvia, 100000000000000000000000)
- digit(Lithuania, 1000000000000000000000000)
- digit(Bulgaria, 10000000000000000000000000)
- digit(Romania, 100000000000000000000000000)
- digit(Croatia, 1000000000000000000000000000)

### ones(?E, ?F)

- ones(Belgium, 111100)
- ones(Netherlands, 100000)
- ones(Luxembourg, 110000)
- ones(France, 10001100000)
- ones(Germany, 10100001000010000000)
- ones(Italy, 1000000001000000000000)
- ones(Denmark, 0)
- ones(Ireland, 0)
- ones(Greece, 10000000000000000000000000)
- ones(Spain, 100000000000)
- ones(Portugal, 0)
- ones(Austria, 1111000000000000000000)
- ones(Sweden, 100000000000000)
- ones(Finland, 0)
- ones(Cyprus, 0)
- ones(Malta, 0)
- ones(Poland, 1000110000000000000000000)
- ones(Hungary, 1100001100000000000000000000)
- ones(Czechia, 100000000000000000000)
- ones(Slovakia, 0)
- ones(Slovenia, 1000000000000000000000000000)
- ones(Estonia, 100000000000000000000000)
- ones(Latvia, 1000000000000000000000000)
- ones(Lithuania, 0)
- ones(Bulgaria, 100000000000000000000000000)
- ones(Romania, 0)
- ones(Croatia, 0)

### question 2(?E, ?F)

- question 2(red, 12)
- question 2(green, 8)
- question 2(blue, 5)
- question 2(yellow, 2)

### countries(?E, ?F)

- countries(red, 12)
- countries(green, 8)
- countries(blue, 5)
- countries(yellow, 2)

### colour(?E)

- colour(red)
- colour(green)
- colour(blue)
- colour(yellow)

### check 1 holds(?E, ?F)

- check 1 holds(Belgium, red)
- check 1 holds(Netherlands, green)
- check 1 holds(Luxembourg, green)
- check 1 holds(France, blue)
- check 1 holds(Germany, yellow)
- check 1 holds(Italy, red)
- check 1 holds(Denmark, red)
- check 1 holds(Ireland, red)
- check 1 holds(Greece, red)
- check 1 holds(Spain, red)
- check 1 holds(Portugal, green)
- check 1 holds(Austria, green)
- check 1 holds(Sweden, red)
- check 1 holds(Finland, green)
- check 1 holds(Cyprus, red)
- check 1 holds(Malta, red)
- check 1 holds(Poland, red)
- check 1 holds(Hungary, red)
- check 1 holds(Czechia, blue)
- check 1 holds(Slovakia, yellow)
- check 1 holds(Slovenia, blue)
- check 1 holds(Estonia, red)
- check 1 holds(Latvia, green)
- check 1 holds(Lithuania, blue)
- check 1 holds(Bulgaria, green)
- check 1 holds(Romania, blue)
- check 1 holds(Croatia, green)

### clash(?E)

No answers.

### check 1 fails(?E, ?F)

No answers.

### check 2 holds(?E, ?F)

- check 2 holds(1, Belgium)
- check 2 holds(2, Netherlands)
- check 2 holds(3, Luxembourg)
- check 2 holds(4, France)
- check 2 holds(5, Germany)
- check 2 holds(6, Italy)
- check 2 holds(7, Denmark)
- check 2 holds(8, Ireland)
- check 2 holds(9, Greece)
- check 2 holds(10, Spain)
- check 2 holds(11, Portugal)
- check 2 holds(12, Austria)
- check 2 holds(13, Sweden)
- check 2 holds(14, Finland)
- check 2 holds(15, Cyprus)
- check 2 holds(16, Malta)
- check 2 holds(17, Poland)
- check 2 holds(18, Hungary)
- check 2 holds(19, Czechia)
- check 2 holds(20, Slovakia)
- check 2 holds(21, Slovenia)
- check 2 holds(22, Estonia)
- check 2 holds(23, Latvia)
- check 2 holds(24, Lithuania)
- check 2 holds(25, Bulgaria)
- check 2 holds(26, Romania)
- check 2 holds(27, Croatia)

### check 2 fails(?E, ?F)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(Belgium, red)
- question 1(Netherlands, green)
- question 1(Luxembourg, green)
- question 1(France, blue)
- question 1(Germany, yellow)
- question 1(Italy, red)
- question 1(Denmark, red)
- question 1(Ireland, red)
- question 1(Greece, red)
- question 1(Spain, red)
- question 1(Portugal, green)
- question 1(Austria, green)
- question 1(Sweden, red)
- question 1(Finland, green)
- question 1(Cyprus, red)
- question 1(Malta, red)
- question 1(Poland, red)
- question 1(Hungary, red)
- question 1(Czechia, blue)
- question 1(Slovakia, yellow)
- question 1(Slovenia, blue)
- question 1(Estonia, red)
- question 1(Latvia, green)
- question 1(Lithuania, blue)
- question 1(Bulgaria, green)
- question 1(Romania, blue)
- question 1(Croatia, green)

### coloured(?C, ?D)

- coloured(Belgium, red)
- coloured(Netherlands, green)
- coloured(Luxembourg, green)
- coloured(France, blue)
- coloured(Germany, yellow)
- coloured(Italy, red)
- coloured(Denmark, red)
- coloured(Ireland, red)
- coloured(Greece, red)
- coloured(Spain, red)
- coloured(Portugal, green)
- coloured(Austria, green)
- coloured(Sweden, red)
- coloured(Finland, green)
- coloured(Cyprus, red)
- coloured(Malta, red)
- coloured(Poland, red)
- coloured(Hungary, red)
- coloured(Czechia, blue)
- coloured(Slovakia, yellow)
- coloured(Slovenia, blue)
- coloured(Estonia, red)
- coloured(Latvia, green)
- coloured(Lithuania, blue)
- coloured(Bulgaria, green)
- coloured(Romania, blue)
- coloured(Croatia, green)

### map(1, ?E, ?F, ?G, ?H, ?I)

- map(1, red, 111100, 0, 0, 0)

### map(2, ?E, ?F, ?G, ?H, ?I)

- map(2, green, 111100, 100000, 0, 0)

### map(3, ?E, ?F, ?G, ?H, ?I)

- map(3, green, 111100, 210000, 0, 0)

### map(4, ?E, ?F, ?G, ?H, ?I)

- map(4, blue, 111100, 210000, 10001100000, 0)

### map(5, ?E, ?F, ?G, ?H, ?I)

- map(5, yellow, 111100, 210000, 10001100000, 10100001000010000000)

### map(6, ?E, ?F, ?G, ?H, ?I)

- map(6, red, 1000000001000000111100, 210000, 10001100000, 10100001000010000000)

### map(7, ?E, ?F, ?G, ?H, ?I)

- map(7, red, 1000000001000000111100, 210000, 10001100000, 10100001000010000000)

### map(8, ?E, ?F, ?G, ?H, ?I)

- map(8, red, 1000000001000000111100, 210000, 10001100000, 10100001000010000000)

### map(9, ?E, ?F, ?G, ?H, ?I)

- map(9, red, 10001000000001000000111100, 210000, 10001100000, 10100001000010000000)

### map(10, ?E, ?F, ?G, ?H, ?I)

- map(10, red, 10001000000001100000111100, 210000, 10001100000, 10100001000010000000)

### map(11, ?E, ?F, ?G, ?H, ?I)

- map(11, green, 10001000000001100000111100, 210000, 10001100000, 10100001000010000000)

### map(12, ?E, ?F, ?G, ?H, ?I)

- map(12, green, 10001000000001100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)

### map(13, ?E, ?F, ?G, ?H, ?I)

- map(13, red, 10001000000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)

### map(14, ?E, ?F, ?G, ?H, ?I)

- map(14, green, 10001000000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)

### map(15, ?E, ?F, ?G, ?H, ?I)

- map(15, red, 10001000000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)

### map(16, ?E, ?F, ?G, ?H, ?I)

- map(16, red, 10001000000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)

### map(17, ?E, ?F, ?G, ?H, ?I)

- map(17, red, 11001110000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)

### map(18, ?E, ?F, ?G, ?H, ?I)

- map(18, red, 1111002210000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)

### map(19, ?E, ?F, ?G, ?H, ?I)

- map(19, blue, 1111002210000101100000111100, 1111000000000000210000, 100000000010001100000, 10100001000010000000)

### map(20, ?E, ?F, ?G, ?H, ?I)

- map(20, yellow, 1111002210000101100000111100, 1111000000000000210000, 100000000010001100000, 10100001000010000000)

### map(21, ?E, ?F, ?G, ?H, ?I)

- map(21, blue, 1111002210000101100000111100, 1111000000000000210000, 1000000100000000010001100000, 10100001000010000000)

### map(22, ?E, ?F, ?G, ?H, ?I)

- map(22, red, 1111102210000101100000111100, 1111000000000000210000, 1000000100000000010001100000, 10100001000010000000)

### map(23, ?E, ?F, ?G, ?H, ?I)

- map(23, green, 1111102210000101100000111100, 1001111000000000000210000, 1000000100000000010001100000, 10100001000010000000)

### map(24, ?E, ?F, ?G, ?H, ?I)

- map(24, blue, 1111102210000101100000111100, 1001111000000000000210000, 1000000100000000010001100000, 10100001000010000000)

### map(25, ?E, ?F, ?G, ?H, ?I)

- map(25, green, 1111102210000101100000111100, 101001111000000000000210000, 1000000100000000010001100000, 10100001000010000000)

### map(26, ?E, ?F, ?G, ?H, ?I)

- map(26, blue, 1111102210000101100000111100, 101001111000000000000210000, 1000000100000000010001100000, 10100001000010000000)

### map(27, ?E, ?F, ?G, ?H, ?I)

- map(27, green, 1111102210000101100000111100, 101001111000000000000210000, 1000000100000000010001100000, 10100001000010000000)

### map(?J, ?K, ?L, ?M, ?N, ?O)

- map(0, none, 0, 0, 0, 0)
- map(1, red, 111100, 0, 0, 0)
- map(2, green, 111100, 100000, 0, 0)
- map(3, green, 111100, 210000, 0, 0)
- map(4, blue, 111100, 210000, 10001100000, 0)
- map(5, yellow, 111100, 210000, 10001100000, 10100001000010000000)
- map(6, red, 1000000001000000111100, 210000, 10001100000, 10100001000010000000)
- map(7, red, 1000000001000000111100, 210000, 10001100000, 10100001000010000000)
- map(8, red, 1000000001000000111100, 210000, 10001100000, 10100001000010000000)
- map(9, red, 10001000000001000000111100, 210000, 10001100000, 10100001000010000000)
- map(10, red, 10001000000001100000111100, 210000, 10001100000, 10100001000010000000)
- map(11, green, 10001000000001100000111100, 210000, 10001100000, 10100001000010000000)
- map(12, green, 10001000000001100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)
- map(13, red, 10001000000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)
- map(14, green, 10001000000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)
- map(15, red, 10001000000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)
- map(16, red, 10001000000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)
- map(17, red, 11001110000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)
- map(18, red, 1111002210000101100000111100, 1111000000000000210000, 10001100000, 10100001000010000000)
- map(19, blue, 1111002210000101100000111100, 1111000000000000210000, 100000000010001100000, 10100001000010000000)
- map(20, yellow, 1111002210000101100000111100, 1111000000000000210000, 100000000010001100000, 10100001000010000000)
- map(21, blue, 1111002210000101100000111100, 1111000000000000210000, 1000000100000000010001100000, 10100001000010000000)
- map(22, red, 1111102210000101100000111100, 1111000000000000210000, 1000000100000000010001100000, 10100001000010000000)
- map(23, green, 1111102210000101100000111100, 1001111000000000000210000, 1000000100000000010001100000, 10100001000010000000)
- map(24, blue, 1111102210000101100000111100, 1001111000000000000210000, 1000000100000000010001100000, 10100001000010000000)
- map(25, green, 1111102210000101100000111100, 101001111000000000000210000, 1000000100000000010001100000, 10100001000010000000)
- map(26, blue, 1111102210000101100000111100, 101001111000000000000210000, 1000000100000000010001100000, 10100001000010000000)
- map(27, green, 1111102210000101100000111100, 101001111000000000000210000, 1000000100000000010001100000, 10100001000010000000)

### digit(Belgium, ?P)

- digit(Belgium, 10)

### ones(Belgium, ?Q)

- ones(Belgium, 111100)

### md:number(0)

Yes.

### md:is(?R, md:native(`add(0, 1)`, \[0\]))

- md:is(1, md:native(`add(0, 1)`, \[0\]))

### md:eval(md:native(`add(0, 1)`, \[0\]), ?S)

- md:eval(md:native(`add(0, 1)`, \[0\]), 1)

### md:all\_native(\[0\])

Yes.

### md:compare(le, 1, 27)

Yes.

### md:order(1, 27, ?T)

- md:order(1, 27, "\<")

### md:srl\_compare(1, 27, ?U)

- md:srl\_compare(1, 27, "\<")

### md:number(10)

Yes.

### md:compare(lt, md:native(`mod(0, mul(10, 10))`, \[0, 10\]), 10)

Yes.

### md:eval(md:native(`mod(0, mul(10, 10))`, \[0, 10\]), ?V)

- md:eval(md:native(`mod(0, mul(10, 10))`, \[0, 10\]), 0)

### md:all\_native(\[0, 10\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:order(0, 10, ?W)

- md:order(0, 10, "\<")

### md:srl\_compare(0, 10, ?X)

- md:srl\_compare(0, 10, "\<")

### md:number(111100)

Yes.

### md:is(?Y, md:native(`add(0, 111100)`, \[0, 111100\]))

- md:is(111100, md:native(`add(0, 111100)`, \[0, 111100\]))

### md:eval(md:native(`add(0, 111100)`, \[0, 111100\]), ?Z)

- md:eval(md:native(`add(0, 111100)`, \[0, 111100\]), 111100)

### md:all\_native(\[0, 111100\])

Yes.

### digit(Netherlands, ?P)

- digit(Netherlands, 100)

### ones(Netherlands, ?Q)

- ones(Netherlands, 100000)

### digit(Luxembourg, ?P)

- digit(Luxembourg, 1000)

### ones(Luxembourg, ?Q)

- ones(Luxembourg, 110000)

### digit(France, ?P)

- digit(France, 10000)

### ones(France, ?Q)

- ones(France, 10001100000)

### digit(Germany, ?P)

- digit(Germany, 100000)

### ones(Germany, ?Q)

- ones(Germany, 10100001000010000000)

### digit(Italy, ?P)

- digit(Italy, 1000000)

### ones(Italy, ?Q)

- ones(Italy, 1000000001000000000000)

### digit(Denmark, ?P)

- digit(Denmark, 10000000)

### ones(Denmark, ?Q)

- ones(Denmark, 0)

### digit(Ireland, ?P)

- digit(Ireland, 100000000)

### ones(Ireland, ?Q)

- ones(Ireland, 0)

### digit(Greece, ?P)

- digit(Greece, 1000000000)

### ones(Greece, ?Q)

- ones(Greece, 10000000000000000000000000)

### digit(Spain, ?P)

- digit(Spain, 10000000000)

### ones(Spain, ?Q)

- ones(Spain, 100000000000)

### digit(Portugal, ?P)

- digit(Portugal, 100000000000)

### ones(Portugal, ?Q)

- ones(Portugal, 0)

### digit(Austria, ?P)

- digit(Austria, 1000000000000)

### ones(Austria, ?Q)

- ones(Austria, 1111000000000000000000)

### digit(Sweden, ?P)

- digit(Sweden, 10000000000000)

### ones(Sweden, ?Q)

- ones(Sweden, 100000000000000)

### digit(Finland, ?P)

- digit(Finland, 100000000000000)

### ones(Finland, ?Q)

- ones(Finland, 0)

### digit(Cyprus, ?P)

- digit(Cyprus, 1000000000000000)

### ones(Cyprus, ?Q)

- ones(Cyprus, 0)

### digit(Malta, ?P)

- digit(Malta, 10000000000000000)

### ones(Malta, ?Q)

- ones(Malta, 0)

### digit(Poland, ?P)

- digit(Poland, 100000000000000000)

### ones(Poland, ?Q)

- ones(Poland, 1000110000000000000000000)

### digit(Hungary, ?P)

- digit(Hungary, 1000000000000000000)

### ones(Hungary, ?Q)

- ones(Hungary, 1100001100000000000000000000)

### digit(Czechia, ?P)

- digit(Czechia, 10000000000000000000)

### ones(Czechia, ?Q)

- ones(Czechia, 100000000000000000000)

### digit(Slovakia, ?P)

- digit(Slovakia, 100000000000000000000)

### ones(Slovakia, ?Q)

- ones(Slovakia, 0)

### digit(Slovenia, ?P)

- digit(Slovenia, 1000000000000000000000)

### ones(Slovenia, ?Q)

- ones(Slovenia, 1000000000000000000000000000)

### digit(Estonia, ?P)

- digit(Estonia, 10000000000000000000000)

### ones(Estonia, ?Q)

- ones(Estonia, 100000000000000000000000)

### digit(Latvia, ?P)

- digit(Latvia, 100000000000000000000000)

### ones(Latvia, ?Q)

- ones(Latvia, 1000000000000000000000000)

### digit(Lithuania, ?P)

- digit(Lithuania, 1000000000000000000000000)

### ones(Lithuania, ?Q)

- ones(Lithuania, 0)

### digit(Bulgaria, ?P)

- digit(Bulgaria, 10000000000000000000000000)

### ones(Bulgaria, ?Q)

- ones(Bulgaria, 100000000000000000000000000)

### digit(Romania, ?P)

- digit(Romania, 100000000000000000000000000)

### ones(Romania, ?Q)

- ones(Romania, 0)

### digit(Croatia, ?P)

- digit(Croatia, 1000000000000000000000000000)

### ones(Croatia, ?Q)

- ones(Croatia, 0)

### md:number(1)

Yes.

### md:is(?R, md:native(`add(1, 1)`, \[1\]))

- md:is(2, md:native(`add(1, 1)`, \[1\]))

### md:eval(md:native(`add(1, 1)`, \[1\]), ?A1)

- md:eval(md:native(`add(1, 1)`, \[1\]), 2)

### md:all\_native(\[1\])

Yes.

### md:compare(le, 2, 27)

Yes.

### md:order(2, 27, ?B1)

- md:order(2, 27, "\<")

### md:srl\_compare(2, 27, ?C1)

- md:srl\_compare(2, 27, "\<")

### md:number(100)

Yes.

### md:compare(lt, md:native(`mod(111100, mul(10, 100))`, \[111100, 100\]), 100)

No.

### md:eval(md:native(`mod(111100, mul(10, 100))`, \[111100, 100\]), ?D1)

- md:eval(md:native(`mod(111100, mul(10, 100))`, \[111100, 100\]), 100)

### md:all\_native(\[111100, 100\])

Yes.

### md:order(100, 100, ?E1)

- md:order(100, 100, "=")

### md:srl\_compare(100, 100, ?F1)

- md:srl\_compare(100, 100, "=")

### md:number(2)

Yes.

### md:is(?R, md:native(`add(2, 1)`, \[2\]))

- md:is(3, md:native(`add(2, 1)`, \[2\]))

### md:eval(md:native(`add(2, 1)`, \[2\]), ?G1)

- md:eval(md:native(`add(2, 1)`, \[2\]), 3)

### md:all\_native(\[2\])

Yes.

### md:compare(le, 3, 27)

Yes.

### md:order(3, 27, ?H1)

- md:order(3, 27, "\<")

### md:srl\_compare(3, 27, ?I1)

- md:srl\_compare(3, 27, "\<")

### md:number(1000)

Yes.

### md:compare(lt, md:native(`mod(111100, mul(10, 1000))`, \[111100, 1000\]), 1000)

No.

### md:eval(md:native(`mod(111100, mul(10, 1000))`, \[111100, 1000\]), ?J1)

- md:eval(md:native(`mod(111100, mul(10, 1000))`, \[111100, 1000\]), 1100)

### md:all\_native(\[111100, 1000\])

Yes.

### md:order(1100, 1000, ?K1)

- md:order(1100, 1000, "\>")

### md:srl\_compare(1100, 1000, ?L1)

- md:srl\_compare(1100, 1000, "\>")

### md:number(3)

Yes.

### md:is(?R, md:native(`add(3, 1)`, \[3\]))

- md:is(4, md:native(`add(3, 1)`, \[3\]))

### md:eval(md:native(`add(3, 1)`, \[3\]), ?M1)

- md:eval(md:native(`add(3, 1)`, \[3\]), 4)

### md:all\_native(\[3\])

Yes.

### md:compare(le, 4, 27)

Yes.

### md:order(4, 27, ?N1)

- md:order(4, 27, "\<")

### md:srl\_compare(4, 27, ?O1)

- md:srl\_compare(4, 27, "\<")

### md:number(10000)

Yes.

### md:compare(lt, md:native(`mod(111100, mul(10, 10000))`, \[111100, 10000\]), 10000)

No.

### md:eval(md:native(`mod(111100, mul(10, 10000))`, \[111100, 10000\]), ?P1)

- md:eval(md:native(`mod(111100, mul(10, 10000))`, \[111100, 10000\]), 11100)

### md:all\_native(\[111100, 10000\])

Yes.

### md:order(11100, 10000, ?Q1)

- md:order(11100, 10000, "\>")

### md:srl\_compare(11100, 10000, ?R1)

- md:srl\_compare(11100, 10000, "\>")

### md:number(4)

Yes.

### md:is(?R, md:native(`add(4, 1)`, \[4\]))

- md:is(5, md:native(`add(4, 1)`, \[4\]))

### md:eval(md:native(`add(4, 1)`, \[4\]), ?S1)

- md:eval(md:native(`add(4, 1)`, \[4\]), 5)

### md:all\_native(\[4\])

Yes.

### md:compare(le, 5, 27)

Yes.

### md:order(5, 27, ?T1)

- md:order(5, 27, "\<")

### md:srl\_compare(5, 27, ?U1)

- md:srl\_compare(5, 27, "\<")

### md:number(100000)

Yes.

### md:compare(lt, md:native(`mod(111100, mul(10, 100000))`, \[111100, 100000\]), 100000)

No.

### md:eval(md:native(`mod(111100, mul(10, 100000))`, \[111100, 100000\]), ?V1)

- md:eval(md:native(`mod(111100, mul(10, 100000))`, \[111100, 100000\]), 111100)

### md:all\_native(\[111100, 100000\])

Yes.

### md:order(111100, 100000, ?W1)

- md:order(111100, 100000, "\>")

### md:srl\_compare(111100, 100000, ?X1)

- md:srl\_compare(111100, 100000, "\>")

### md:number(5)

Yes.

### md:is(?R, md:native(`add(5, 1)`, \[5\]))

- md:is(6, md:native(`add(5, 1)`, \[5\]))

### md:eval(md:native(`add(5, 1)`, \[5\]), ?Y1)

- md:eval(md:native(`add(5, 1)`, \[5\]), 6)

### md:all\_native(\[5\])

Yes.

### md:compare(le, 6, 27)

Yes.

### md:order(6, 27, ?Z1)

- md:order(6, 27, "\<")

### md:srl\_compare(6, 27, ?A2)

- md:srl\_compare(6, 27, "\<")

### md:number(1000000)

Yes.

### md:compare(lt, md:native(`mod(111100, mul(10, 1000000))`, \[111100, 1000000\]), 1000000)

Yes.

### md:eval(md:native(`mod(111100, mul(10, 1000000))`, \[111100, 1000000\]), ?B2)

- md:eval(md:native(`mod(111100, mul(10, 1000000))`, \[111100, 1000000\]), 111100)

### md:all\_native(\[111100, 1000000\])

Yes.

### md:order(111100, 1000000, ?C2)

- md:order(111100, 1000000, "\<")

### md:srl\_compare(111100, 1000000, ?D2)

- md:srl\_compare(111100, 1000000, "\<")

### md:number(1000000001000000000000)

Yes.

### md:is(?Y, md:native(`add(111100, 1000000001000000000000)`, \[111100, 1000000001000000000000\]))

- md:is(1000000001000000111100, md:native(`add(111100, 1000000001000000000000)`, \[111100, 1000000001000000000000\]))

### md:eval(md:native(`add(111100, 1000000001000000000000)`, \[111100, 1000000001000000000000\]), ?E2)

- md:eval(md:native(`add(111100, 1000000001000000000000)`, \[111100, 1000000001000000000000\]), 1000000001000000111100)

### md:all\_native(\[111100, 1000000001000000000000\])

Yes.

### md:number(6)

Yes.

### md:is(?R, md:native(`add(6, 1)`, \[6\]))

- md:is(7, md:native(`add(6, 1)`, \[6\]))

### md:eval(md:native(`add(6, 1)`, \[6\]), ?F2)

- md:eval(md:native(`add(6, 1)`, \[6\]), 7)

### md:all\_native(\[6\])

Yes.

### md:compare(le, 7, 27)

Yes.

### md:order(7, 27, ?G2)

- md:order(7, 27, "\<")

### md:srl\_compare(7, 27, ?H2)

- md:srl\_compare(7, 27, "\<")

### md:number(1000000001000000111100)

Yes.

### md:number(10000000)

Yes.

### md:compare(lt, md:native(`mod(1000000001000000111100, mul(10, 10000000))`, \[1000000001000000111100, 10000000\]), 10000000)

Yes.

### md:eval(md:native(`mod(1000000001000000111100, mul(10, 10000000))`, \[1000000001000000111100, 10000000\]), ?I2)

- md:eval(md:native(`mod(1000000001000000111100, mul(10, 10000000))`, \[1000000001000000111100, 10000000\]), 111100)

### md:all\_native(\[1000000001000000111100, 10000000\])

Yes.

### md:order(111100, 10000000, ?J2)

- md:order(111100, 10000000, "\<")

### md:srl\_compare(111100, 10000000, ?K2)

- md:srl\_compare(111100, 10000000, "\<")

### md:is(?Y, md:native(`add(1000000001000000111100, 0)`, \[1000000001000000111100, 0\]))

- md:is(1000000001000000111100, md:native(`add(1000000001000000111100, 0)`, \[1000000001000000111100, 0\]))

### md:eval(md:native(`add(1000000001000000111100, 0)`, \[1000000001000000111100, 0\]), ?L2)

- md:eval(md:native(`add(1000000001000000111100, 0)`, \[1000000001000000111100, 0\]), 1000000001000000111100)

### md:all\_native(\[1000000001000000111100, 0\])

Yes.

### md:number(7)

Yes.

### md:is(?R, md:native(`add(7, 1)`, \[7\]))

- md:is(8, md:native(`add(7, 1)`, \[7\]))

### md:eval(md:native(`add(7, 1)`, \[7\]), ?M2)

- md:eval(md:native(`add(7, 1)`, \[7\]), 8)

### md:all\_native(\[7\])

Yes.

### md:compare(le, 8, 27)

Yes.

### md:order(8, 27, ?N2)

- md:order(8, 27, "\<")

### md:srl\_compare(8, 27, ?O2)

- md:srl\_compare(8, 27, "\<")

### md:number(100000000)

Yes.

### md:compare(lt, md:native(`mod(1000000001000000111100, mul(10, 100000000))`, \[1000000001000000111100, 100000000\]), 100000000)

Yes.

### md:eval(md:native(`mod(1000000001000000111100, mul(10, 100000000))`, \[1000000001000000111100, 100000000\]), ?P2)

- md:eval(md:native(`mod(1000000001000000111100, mul(10, 100000000))`, \[1000000001000000111100, 100000000\]), 111100)

### md:all\_native(\[1000000001000000111100, 100000000\])

Yes.

### md:order(111100, 100000000, ?Q2)

- md:order(111100, 100000000, "\<")

### md:srl\_compare(111100, 100000000, ?R2)

- md:srl\_compare(111100, 100000000, "\<")

### md:number(8)

Yes.

### md:is(?R, md:native(`add(8, 1)`, \[8\]))

- md:is(9, md:native(`add(8, 1)`, \[8\]))

### md:eval(md:native(`add(8, 1)`, \[8\]), ?S2)

- md:eval(md:native(`add(8, 1)`, \[8\]), 9)

### md:all\_native(\[8\])

Yes.

### md:compare(le, 9, 27)

Yes.

### md:order(9, 27, ?T2)

- md:order(9, 27, "\<")

### md:srl\_compare(9, 27, ?U2)

- md:srl\_compare(9, 27, "\<")

### md:number(1000000000)

Yes.

### md:compare(lt, md:native(`mod(1000000001000000111100, mul(10, 1000000000))`, \[1000000001000000111100, 1000000000\]), 1000000000)

Yes.

### md:eval(md:native(`mod(1000000001000000111100, mul(10, 1000000000))`, \[1000000001000000111100, 1000000000\]), ?V2)

- md:eval(md:native(`mod(1000000001000000111100, mul(10, 1000000000))`, \[1000000001000000111100, 1000000000\]), 111100)

### md:all\_native(\[1000000001000000111100, 1000000000\])

Yes.

### md:order(111100, 1000000000, ?W2)

- md:order(111100, 1000000000, "\<")

### md:srl\_compare(111100, 1000000000, ?X2)

- md:srl\_compare(111100, 1000000000, "\<")

### md:number(10000000000000000000000000)

Yes.

### md:is(?Y, md:native(`add(1000000001000000111100, 10000000000000000000000000)`, \[1000000001000000111100, 10000000000000000000000000\]))

- md:is(10001000000001000000111100, md:native(`add(1000000001000000111100, 10000000000000000000000000)`, \[1000000001000000111100, 10000000000000000000000000\]))

### md:eval(md:native(`add(1000000001000000111100, 10000000000000000000000000)`, \[1000000001000000111100, 10000000000000000000000000\]), ?Y2)

- md:eval(md:native(`add(1000000001000000111100, 10000000000000000000000000)`, \[1000000001000000111100, 10000000000000000000000000\]), 10001000000001000000111100)

### md:all\_native(\[1000000001000000111100, 10000000000000000000000000\])

Yes.

### md:number(9)

Yes.

### md:is(?R, md:native(`add(9, 1)`, \[9\]))

- md:is(10, md:native(`add(9, 1)`, \[9\]))

### md:eval(md:native(`add(9, 1)`, \[9\]), ?Z2)

- md:eval(md:native(`add(9, 1)`, \[9\]), 10)

### md:all\_native(\[9\])

Yes.

### md:compare(le, 10, 27)

Yes.

### md:order(10, 27, ?A3)

- md:order(10, 27, "\<")

### md:srl\_compare(10, 27, ?B3)

- md:srl\_compare(10, 27, "\<")

### md:number(10001000000001000000111100)

Yes.

### md:number(10000000000)

Yes.

### md:compare(lt, md:native(`mod(10001000000001000000111100, mul(10, 10000000000))`, \[10001000000001000000111100, 10000000000\]), 10000000000)

Yes.

### md:eval(md:native(`mod(10001000000001000000111100, mul(10, 10000000000))`, \[10001000000001000000111100, 10000000000\]), ?C3)

- md:eval(md:native(`mod(10001000000001000000111100, mul(10, 10000000000))`, \[10001000000001000000111100, 10000000000\]), 111100)

### md:all\_native(\[10001000000001000000111100, 10000000000\])

Yes.

### md:order(111100, 10000000000, ?D3)

- md:order(111100, 10000000000, "\<")

### md:srl\_compare(111100, 10000000000, ?E3)

- md:srl\_compare(111100, 10000000000, "\<")

### md:number(100000000000)

Yes.

### md:is(?Y, md:native(`add(10001000000001000000111100, 100000000000)`, \[10001000000001000000111100, 100000000000\]))

- md:is(10001000000001100000111100, md:native(`add(10001000000001000000111100, 100000000000)`, \[10001000000001000000111100, 100000000000\]))

### md:eval(md:native(`add(10001000000001000000111100, 100000000000)`, \[10001000000001000000111100, 100000000000\]), ?F3)

- md:eval(md:native(`add(10001000000001000000111100, 100000000000)`, \[10001000000001000000111100, 100000000000\]), 10001000000001100000111100)

### md:all\_native(\[10001000000001000000111100, 100000000000\])

Yes.

### md:is(?R, md:native(`add(10, 1)`, \[10\]))

- md:is(11, md:native(`add(10, 1)`, \[10\]))

### md:eval(md:native(`add(10, 1)`, \[10\]), ?G3)

- md:eval(md:native(`add(10, 1)`, \[10\]), 11)

### md:all\_native(\[10\])

Yes.

### md:compare(le, 11, 27)

Yes.

### md:order(11, 27, ?H3)

- md:order(11, 27, "\<")

### md:srl\_compare(11, 27, ?I3)

- md:srl\_compare(11, 27, "\<")

### md:number(10001000000001100000111100)

Yes.

### md:compare(lt, md:native(`mod(10001000000001100000111100, mul(10, 100000000000))`, \[10001000000001100000111100, 100000000000\]), 100000000000)

No.

### md:eval(md:native(`mod(10001000000001100000111100, mul(10, 100000000000))`, \[10001000000001100000111100, 100000000000\]), ?J3)

- md:eval(md:native(`mod(10001000000001100000111100, mul(10, 100000000000))`, \[10001000000001100000111100, 100000000000\]), 100000111100)

### md:all\_native(\[10001000000001100000111100, 100000000000\])

Yes.

### md:order(100000111100, 100000000000, ?K3)

- md:order(100000111100, 100000000000, "\>")

### md:srl\_compare(100000111100, 100000000000, ?L3)

- md:srl\_compare(100000111100, 100000000000, "\>")

### md:number(11)

Yes.

### md:is(?R, md:native(`add(11, 1)`, \[11\]))

- md:is(12, md:native(`add(11, 1)`, \[11\]))

### md:eval(md:native(`add(11, 1)`, \[11\]), ?M3)

- md:eval(md:native(`add(11, 1)`, \[11\]), 12)

### md:all\_native(\[11\])

Yes.

### md:compare(le, 12, 27)

Yes.

### md:order(12, 27, ?N3)

- md:order(12, 27, "\<")

### md:srl\_compare(12, 27, ?O3)

- md:srl\_compare(12, 27, "\<")

### md:number(1000000000000)

Yes.

### md:compare(lt, md:native(`mod(10001000000001100000111100, mul(10, 1000000000000))`, \[10001000000001100000111100, 1000000000000\]), 1000000000000)

No.

### md:eval(md:native(`mod(10001000000001100000111100, mul(10, 1000000000000))`, \[10001000000001100000111100, 1000000000000\]), ?P3)

- md:eval(md:native(`mod(10001000000001100000111100, mul(10, 1000000000000))`, \[10001000000001100000111100, 1000000000000\]), 1100000111100)

### md:all\_native(\[10001000000001100000111100, 1000000000000\])

Yes.

### md:order(1100000111100, 1000000000000, ?Q3)

- md:order(1100000111100, 1000000000000, "\>")

### md:srl\_compare(1100000111100, 1000000000000, ?R3)

- md:srl\_compare(1100000111100, 1000000000000, "\>")

### md:number(12)

Yes.

### md:is(?R, md:native(`add(12, 1)`, \[12\]))

- md:is(13, md:native(`add(12, 1)`, \[12\]))

### md:eval(md:native(`add(12, 1)`, \[12\]), ?S3)

- md:eval(md:native(`add(12, 1)`, \[12\]), 13)

### md:all\_native(\[12\])

Yes.

### md:compare(le, 13, 27)

Yes.

### md:order(13, 27, ?T3)

- md:order(13, 27, "\<")

### md:srl\_compare(13, 27, ?U3)

- md:srl\_compare(13, 27, "\<")

### md:number(10000000000000)

Yes.

### md:compare(lt, md:native(`mod(10001000000001100000111100, mul(10, 10000000000000))`, \[10001000000001100000111100, 10000000000000\]), 10000000000000)

Yes.

### md:eval(md:native(`mod(10001000000001100000111100, mul(10, 10000000000000))`, \[10001000000001100000111100, 10000000000000\]), ?V3)

- md:eval(md:native(`mod(10001000000001100000111100, mul(10, 10000000000000))`, \[10001000000001100000111100, 10000000000000\]), 1100000111100)

### md:all\_native(\[10001000000001100000111100, 10000000000000\])

Yes.

### md:order(1100000111100, 10000000000000, ?W3)

- md:order(1100000111100, 10000000000000, "\<")

### md:srl\_compare(1100000111100, 10000000000000, ?X3)

- md:srl\_compare(1100000111100, 10000000000000, "\<")

### md:number(100000000000000)

Yes.

### md:is(?Y, md:native(`add(10001000000001100000111100, 100000000000000)`, \[10001000000001100000111100, 100000000000000\]))

- md:is(10001000000101100000111100, md:native(`add(10001000000001100000111100, 100000000000000)`, \[10001000000001100000111100, 100000000000000\]))

### md:eval(md:native(`add(10001000000001100000111100, 100000000000000)`, \[10001000000001100000111100, 100000000000000\]), ?Y3)

- md:eval(md:native(`add(10001000000001100000111100, 100000000000000)`, \[10001000000001100000111100, 100000000000000\]), 10001000000101100000111100)

### md:all\_native(\[10001000000001100000111100, 100000000000000\])

Yes.

### md:number(13)

Yes.

### md:is(?R, md:native(`add(13, 1)`, \[13\]))

- md:is(14, md:native(`add(13, 1)`, \[13\]))

### md:eval(md:native(`add(13, 1)`, \[13\]), ?Z3)

- md:eval(md:native(`add(13, 1)`, \[13\]), 14)

### md:all\_native(\[13\])

Yes.

### md:compare(le, 14, 27)

Yes.

### md:order(14, 27, ?A4)

- md:order(14, 27, "\<")

### md:srl\_compare(14, 27, ?B4)

- md:srl\_compare(14, 27, "\<")

### md:number(10001000000101100000111100)

Yes.

### md:compare(lt, md:native(`mod(10001000000101100000111100, mul(10, 100000000000000))`, \[10001000000101100000111100, 100000000000000\]), 100000000000000)

No.

### md:eval(md:native(`mod(10001000000101100000111100, mul(10, 100000000000000))`, \[10001000000101100000111100, 100000000000000\]), ?C4)

- md:eval(md:native(`mod(10001000000101100000111100, mul(10, 100000000000000))`, \[10001000000101100000111100, 100000000000000\]), 101100000111100)

### md:all\_native(\[10001000000101100000111100, 100000000000000\])

Yes.

### md:order(101100000111100, 100000000000000, ?D4)

- md:order(101100000111100, 100000000000000, "\>")

### md:srl\_compare(101100000111100, 100000000000000, ?E4)

- md:srl\_compare(101100000111100, 100000000000000, "\>")

### md:number(14)

Yes.

### md:is(?R, md:native(`add(14, 1)`, \[14\]))

- md:is(15, md:native(`add(14, 1)`, \[14\]))

### md:eval(md:native(`add(14, 1)`, \[14\]), ?F4)

- md:eval(md:native(`add(14, 1)`, \[14\]), 15)

### md:all\_native(\[14\])

Yes.

### md:compare(le, 15, 27)

Yes.

### md:order(15, 27, ?G4)

- md:order(15, 27, "\<")

### md:srl\_compare(15, 27, ?H4)

- md:srl\_compare(15, 27, "\<")

### md:number(1000000000000000)

Yes.

### md:compare(lt, md:native(`mod(10001000000101100000111100, mul(10, 1000000000000000))`, \[10001000000101100000111100, 1000000000000000\]), 1000000000000000)

Yes.

### md:eval(md:native(`mod(10001000000101100000111100, mul(10, 1000000000000000))`, \[10001000000101100000111100, 1000000000000000\]), ?I4)

- md:eval(md:native(`mod(10001000000101100000111100, mul(10, 1000000000000000))`, \[10001000000101100000111100, 1000000000000000\]), 101100000111100)

### md:all\_native(\[10001000000101100000111100, 1000000000000000\])

Yes.

### md:order(101100000111100, 1000000000000000, ?J4)

- md:order(101100000111100, 1000000000000000, "\<")

### md:srl\_compare(101100000111100, 1000000000000000, ?K4)

- md:srl\_compare(101100000111100, 1000000000000000, "\<")

### md:is(?Y, md:native(`add(10001000000101100000111100, 0)`, \[10001000000101100000111100, 0\]))

- md:is(10001000000101100000111100, md:native(`add(10001000000101100000111100, 0)`, \[10001000000101100000111100, 0\]))

### md:eval(md:native(`add(10001000000101100000111100, 0)`, \[10001000000101100000111100, 0\]), ?L4)

- md:eval(md:native(`add(10001000000101100000111100, 0)`, \[10001000000101100000111100, 0\]), 10001000000101100000111100)

### md:all\_native(\[10001000000101100000111100, 0\])

Yes.

### md:number(15)

Yes.

### md:is(?R, md:native(`add(15, 1)`, \[15\]))

- md:is(16, md:native(`add(15, 1)`, \[15\]))

### md:eval(md:native(`add(15, 1)`, \[15\]), ?M4)

- md:eval(md:native(`add(15, 1)`, \[15\]), 16)

### md:all\_native(\[15\])

Yes.

### md:compare(le, 16, 27)

Yes.

### md:order(16, 27, ?N4)

- md:order(16, 27, "\<")

### md:srl\_compare(16, 27, ?O4)

- md:srl\_compare(16, 27, "\<")

### md:number(10000000000000000)

Yes.

### md:compare(lt, md:native(`mod(10001000000101100000111100, mul(10, 10000000000000000))`, \[10001000000101100000111100, 10000000000000000\]), 10000000000000000)

Yes.

### md:eval(md:native(`mod(10001000000101100000111100, mul(10, 10000000000000000))`, \[10001000000101100000111100, 10000000000000000\]), ?P4)

- md:eval(md:native(`mod(10001000000101100000111100, mul(10, 10000000000000000))`, \[10001000000101100000111100, 10000000000000000\]), 101100000111100)

### md:all\_native(\[10001000000101100000111100, 10000000000000000\])

Yes.

### md:order(101100000111100, 10000000000000000, ?Q4)

- md:order(101100000111100, 10000000000000000, "\<")

### md:srl\_compare(101100000111100, 10000000000000000, ?R4)

- md:srl\_compare(101100000111100, 10000000000000000, "\<")

### md:number(16)

Yes.

### md:is(?R, md:native(`add(16, 1)`, \[16\]))

- md:is(17, md:native(`add(16, 1)`, \[16\]))

### md:eval(md:native(`add(16, 1)`, \[16\]), ?S4)

- md:eval(md:native(`add(16, 1)`, \[16\]), 17)

### md:all\_native(\[16\])

Yes.

### md:compare(le, 17, 27)

Yes.

### md:order(17, 27, ?T4)

- md:order(17, 27, "\<")

### md:srl\_compare(17, 27, ?U4)

- md:srl\_compare(17, 27, "\<")

### md:number(100000000000000000)

Yes.

### md:compare(lt, md:native(`mod(10001000000101100000111100, mul(10, 100000000000000000))`, \[10001000000101100000111100, 100000000000000000\]), 100000000000000000)

Yes.

### md:eval(md:native(`mod(10001000000101100000111100, mul(10, 100000000000000000))`, \[10001000000101100000111100, 100000000000000000\]), ?V4)

- md:eval(md:native(`mod(10001000000101100000111100, mul(10, 100000000000000000))`, \[10001000000101100000111100, 100000000000000000\]), 101100000111100)

### md:all\_native(\[10001000000101100000111100, 100000000000000000\])

Yes.

### md:order(101100000111100, 100000000000000000, ?W4)

- md:order(101100000111100, 100000000000000000, "\<")

### md:srl\_compare(101100000111100, 100000000000000000, ?X4)

- md:srl\_compare(101100000111100, 100000000000000000, "\<")

### md:number(1000110000000000000000000)

Yes.

### md:is(?Y, md:native(`add(10001000000101100000111100, 1000110000000000000000000)`, \[10001000000101100000111100, 1000110000000000000000000\]))

- md:is(11001110000101100000111100, md:native(`add(10001000000101100000111100, 1000110000000000000000000)`, \[10001000000101100000111100, 1000110000000000000000000\]))

### md:eval(md:native(`add(10001000000101100000111100, 1000110000000000000000000)`, \[10001000000101100000111100, 1000110000000000000000000\]), ?Y4)

- md:eval(md:native(`add(10001000000101100000111100, 1000110000000000000000000)`, \[10001000000101100000111100, 1000110000000000000000000\]), 11001110000101100000111100)

### md:all\_native(\[10001000000101100000111100, 1000110000000000000000000\])

Yes.

### md:number(17)

Yes.

### md:is(?R, md:native(`add(17, 1)`, \[17\]))

- md:is(18, md:native(`add(17, 1)`, \[17\]))

### md:eval(md:native(`add(17, 1)`, \[17\]), ?Z4)

- md:eval(md:native(`add(17, 1)`, \[17\]), 18)

### md:all\_native(\[17\])

Yes.

### md:compare(le, 18, 27)

Yes.

### md:order(18, 27, ?A5)

- md:order(18, 27, "\<")

### md:srl\_compare(18, 27, ?B5)

- md:srl\_compare(18, 27, "\<")

### md:number(11001110000101100000111100)

Yes.

### md:number(1000000000000000000)

Yes.

### md:compare(lt, md:native(`mod(11001110000101100000111100, mul(10, 1000000000000000000))`, \[11001110000101100000111100, 1000000000000000000\]), 1000000000000000000)

Yes.

### md:eval(md:native(`mod(11001110000101100000111100, mul(10, 1000000000000000000))`, \[11001110000101100000111100, 1000000000000000000\]), ?C5)

- md:eval(md:native(`mod(11001110000101100000111100, mul(10, 1000000000000000000))`, \[11001110000101100000111100, 1000000000000000000\]), 101100000111100)

### md:all\_native(\[11001110000101100000111100, 1000000000000000000\])

Yes.

### md:order(101100000111100, 1000000000000000000, ?D5)

- md:order(101100000111100, 1000000000000000000, "\<")

### md:srl\_compare(101100000111100, 1000000000000000000, ?E5)

- md:srl\_compare(101100000111100, 1000000000000000000, "\<")

### md:number(1100001100000000000000000000)

Yes.

### md:is(?Y, md:native(`add(11001110000101100000111100, 1100001100000000000000000000)`, \[11001110000101100000111100, 1100001100000000000000000000\]))

- md:is(1111002210000101100000111100, md:native(`add(11001110000101100000111100, 1100001100000000000000000000)`, \[11001110000101100000111100, 1100001100000000000000000000\]))

### md:eval(md:native(`add(11001110000101100000111100, 1100001100000000000000000000)`, \[11001110000101100000111100, 1100001100000000000000000000\]), ?F5)

- md:eval(md:native(`add(11001110000101100000111100, 1100001100000000000000000000)`, \[11001110000101100000111100, 1100001100000000000000000000\]), 1111002210000101100000111100)

### md:all\_native(\[11001110000101100000111100, 1100001100000000000000000000\])

Yes.

### md:number(18)

Yes.

### md:is(?R, md:native(`add(18, 1)`, \[18\]))

- md:is(19, md:native(`add(18, 1)`, \[18\]))

### md:eval(md:native(`add(18, 1)`, \[18\]), ?G5)

- md:eval(md:native(`add(18, 1)`, \[18\]), 19)

### md:all\_native(\[18\])

Yes.

### md:compare(le, 19, 27)

Yes.

### md:order(19, 27, ?H5)

- md:order(19, 27, "\<")

### md:srl\_compare(19, 27, ?I5)

- md:srl\_compare(19, 27, "\<")

### md:number(1111002210000101100000111100)

Yes.

### md:number(10000000000000000000)

Yes.

### md:compare(lt, md:native(`mod(1111002210000101100000111100, mul(10, 10000000000000000000))`, \[1111002210000101100000111100, 10000000000000000000\]), 10000000000000000000)

No.

### md:eval(md:native(`mod(1111002210000101100000111100, mul(10, 10000000000000000000))`, \[1111002210000101100000111100, 10000000000000000000\]), ?J5)

- md:eval(md:native(`mod(1111002210000101100000111100, mul(10, 10000000000000000000))`, \[1111002210000101100000111100, 10000000000000000000\]), 10000101100000111100)

### md:all\_native(\[1111002210000101100000111100, 10000000000000000000\])

Yes.

### md:order(10000101100000111100, 10000000000000000000, ?K5)

- md:order(10000101100000111100, 10000000000000000000, "\>")

### md:srl\_compare(10000101100000111100, 10000000000000000000, ?L5)

- md:srl\_compare(10000101100000111100, 10000000000000000000, "\>")

### md:number(19)

Yes.

### md:is(?R, md:native(`add(19, 1)`, \[19\]))

- md:is(20, md:native(`add(19, 1)`, \[19\]))

### md:eval(md:native(`add(19, 1)`, \[19\]), ?M5)

- md:eval(md:native(`add(19, 1)`, \[19\]), 20)

### md:all\_native(\[19\])

Yes.

### md:compare(le, 20, 27)

Yes.

### md:order(20, 27, ?N5)

- md:order(20, 27, "\<")

### md:srl\_compare(20, 27, ?O5)

- md:srl\_compare(20, 27, "\<")

### md:number(100000000000000000000)

Yes.

### md:compare(lt, md:native(`mod(1111002210000101100000111100, mul(10, 100000000000000000000))`, \[1111002210000101100000111100, 100000000000000000000\]), 100000000000000000000)

No.

### md:eval(md:native(`mod(1111002210000101100000111100, mul(10, 100000000000000000000))`, \[1111002210000101100000111100, 100000000000000000000\]), ?P5)

- md:eval(md:native(`mod(1111002210000101100000111100, mul(10, 100000000000000000000))`, \[1111002210000101100000111100, 100000000000000000000\]), 210000101100000111100)

### md:all\_native(\[1111002210000101100000111100, 100000000000000000000\])

Yes.

### md:order(210000101100000111100, 100000000000000000000, ?Q5)

- md:order(210000101100000111100, 100000000000000000000, "\>")

### md:srl\_compare(210000101100000111100, 100000000000000000000, ?R5)

- md:srl\_compare(210000101100000111100, 100000000000000000000, "\>")

### md:number(20)

Yes.

### md:is(?R, md:native(`add(20, 1)`, \[20\]))

- md:is(21, md:native(`add(20, 1)`, \[20\]))

### md:eval(md:native(`add(20, 1)`, \[20\]), ?S5)

- md:eval(md:native(`add(20, 1)`, \[20\]), 21)

### md:all\_native(\[20\])

Yes.

### md:compare(le, 21, 27)

Yes.

### md:order(21, 27, ?T5)

- md:order(21, 27, "\<")

### md:srl\_compare(21, 27, ?U5)

- md:srl\_compare(21, 27, "\<")

### md:number(1000000000000000000000)

Yes.

### md:compare(lt, md:native(`mod(1111002210000101100000111100, mul(10, 1000000000000000000000))`, \[1111002210000101100000111100, 1000000000000000000000\]), 1000000000000000000000)

No.

### md:eval(md:native(`mod(1111002210000101100000111100, mul(10, 1000000000000000000000))`, \[1111002210000101100000111100, 1000000000000000000000\]), ?V5)

- md:eval(md:native(`mod(1111002210000101100000111100, mul(10, 1000000000000000000000))`, \[1111002210000101100000111100, 1000000000000000000000\]), 2210000101100000111100)

### md:all\_native(\[1111002210000101100000111100, 1000000000000000000000\])

Yes.

### md:order(2210000101100000111100, 1000000000000000000000, ?W5)

- md:order(2210000101100000111100, 1000000000000000000000, "\>")

### md:srl\_compare(2210000101100000111100, 1000000000000000000000, ?X5)

- md:srl\_compare(2210000101100000111100, 1000000000000000000000, "\>")

### md:number(21)

Yes.

### md:is(?R, md:native(`add(21, 1)`, \[21\]))

- md:is(22, md:native(`add(21, 1)`, \[21\]))

### md:eval(md:native(`add(21, 1)`, \[21\]), ?Y5)

- md:eval(md:native(`add(21, 1)`, \[21\]), 22)

### md:all\_native(\[21\])

Yes.

### md:compare(le, 22, 27)

Yes.

### md:order(22, 27, ?Z5)

- md:order(22, 27, "\<")

### md:srl\_compare(22, 27, ?A6)

- md:srl\_compare(22, 27, "\<")

### md:number(10000000000000000000000)

Yes.

### md:compare(lt, md:native(`mod(1111002210000101100000111100, mul(10, 10000000000000000000000))`, \[1111002210000101100000111100, 10000000000000000000000\]), 10000000000000000000000)

Yes.

### md:eval(md:native(`mod(1111002210000101100000111100, mul(10, 10000000000000000000000))`, \[1111002210000101100000111100, 10000000000000000000000\]), ?B6)

- md:eval(md:native(`mod(1111002210000101100000111100, mul(10, 10000000000000000000000))`, \[1111002210000101100000111100, 10000000000000000000000\]), 2210000101100000111100)

### md:all\_native(\[1111002210000101100000111100, 10000000000000000000000\])

Yes.

### md:order(2210000101100000111100, 10000000000000000000000, ?C6)

- md:order(2210000101100000111100, 10000000000000000000000, "\<")

### md:srl\_compare(2210000101100000111100, 10000000000000000000000, ?D6)

- md:srl\_compare(2210000101100000111100, 10000000000000000000000, "\<")

### md:number(100000000000000000000000)

Yes.

### md:is(?Y, md:native(`add(1111002210000101100000111100, 100000000000000000000000)`, \[1111002210000101100000111100, 100000000000000000000000\]))

- md:is(1111102210000101100000111100, md:native(`add(1111002210000101100000111100, 100000000000000000000000)`, \[1111002210000101100000111100, 100000000000000000000000\]))

### md:eval(md:native(`add(1111002210000101100000111100, 100000000000000000000000)`, \[1111002210000101100000111100, 100000000000000000000000\]), ?E6)

- md:eval(md:native(`add(1111002210000101100000111100, 100000000000000000000000)`, \[1111002210000101100000111100, 100000000000000000000000\]), 1111102210000101100000111100)

### md:all\_native(\[1111002210000101100000111100, 100000000000000000000000\])

Yes.

### md:number(22)

Yes.

### md:is(?R, md:native(`add(22, 1)`, \[22\]))

- md:is(23, md:native(`add(22, 1)`, \[22\]))

### md:eval(md:native(`add(22, 1)`, \[22\]), ?F6)

- md:eval(md:native(`add(22, 1)`, \[22\]), 23)

### md:all\_native(\[22\])

Yes.

### md:compare(le, 23, 27)

Yes.

### md:order(23, 27, ?G6)

- md:order(23, 27, "\<")

### md:srl\_compare(23, 27, ?H6)

- md:srl\_compare(23, 27, "\<")

### md:number(1111102210000101100000111100)

Yes.

### md:compare(lt, md:native(`mod(1111102210000101100000111100, mul(10, 100000000000000000000000))`, \[1111102210000101100000111100, 100000000000000000000000\]), 100000000000000000000000)

No.

### md:eval(md:native(`mod(1111102210000101100000111100, mul(10, 100000000000000000000000))`, \[1111102210000101100000111100, 100000000000000000000000\]), ?I6)

- md:eval(md:native(`mod(1111102210000101100000111100, mul(10, 100000000000000000000000))`, \[1111102210000101100000111100, 100000000000000000000000\]), 102210000101100000111100)

### md:all\_native(\[1111102210000101100000111100, 100000000000000000000000\])

Yes.

### md:order(102210000101100000111100, 100000000000000000000000, ?J6)

- md:order(102210000101100000111100, 100000000000000000000000, "\>")

### md:srl\_compare(102210000101100000111100, 100000000000000000000000, ?K6)

- md:srl\_compare(102210000101100000111100, 100000000000000000000000, "\>")

### md:number(23)

Yes.

### md:is(?R, md:native(`add(23, 1)`, \[23\]))

- md:is(24, md:native(`add(23, 1)`, \[23\]))

### md:eval(md:native(`add(23, 1)`, \[23\]), ?L6)

- md:eval(md:native(`add(23, 1)`, \[23\]), 24)

### md:all\_native(\[23\])

Yes.

### md:compare(le, 24, 27)

Yes.

### md:order(24, 27, ?M6)

- md:order(24, 27, "\<")

### md:srl\_compare(24, 27, ?N6)

- md:srl\_compare(24, 27, "\<")

### md:number(1000000000000000000000000)

Yes.

### md:compare(lt, md:native(`mod(1111102210000101100000111100, mul(10, 1000000000000000000000000))`, \[1111102210000101100000111100, 1000000000000000000000000\]), 1000000000000000000000000)

No.

### md:eval(md:native(`mod(1111102210000101100000111100, mul(10, 1000000000000000000000000))`, \[1111102210000101100000111100, 1000000000000000000000000\]), ?O6)

- md:eval(md:native(`mod(1111102210000101100000111100, mul(10, 1000000000000000000000000))`, \[1111102210000101100000111100, 1000000000000000000000000\]), 1102210000101100000111100)

### md:all\_native(\[1111102210000101100000111100, 1000000000000000000000000\])

Yes.

### md:order(1102210000101100000111100, 1000000000000000000000000, ?P6)

- md:order(1102210000101100000111100, 1000000000000000000000000, "\>")

### md:srl\_compare(1102210000101100000111100, 1000000000000000000000000, ?Q6)

- md:srl\_compare(1102210000101100000111100, 1000000000000000000000000, "\>")

### md:number(24)

Yes.

### md:is(?R, md:native(`add(24, 1)`, \[24\]))

- md:is(25, md:native(`add(24, 1)`, \[24\]))

### md:eval(md:native(`add(24, 1)`, \[24\]), ?R6)

- md:eval(md:native(`add(24, 1)`, \[24\]), 25)

### md:all\_native(\[24\])

Yes.

### md:compare(le, 25, 27)

Yes.

### md:order(25, 27, ?S6)

- md:order(25, 27, "\<")

### md:srl\_compare(25, 27, ?T6)

- md:srl\_compare(25, 27, "\<")

### md:compare(lt, md:native(`mod(1111102210000101100000111100, mul(10, 10000000000000000000000000))`, \[1111102210000101100000111100, 10000000000000000000000000\]), 10000000000000000000000000)

No.

### md:eval(md:native(`mod(1111102210000101100000111100, mul(10, 10000000000000000000000000))`, \[1111102210000101100000111100, 10000000000000000000000000\]), ?U6)

- md:eval(md:native(`mod(1111102210000101100000111100, mul(10, 10000000000000000000000000))`, \[1111102210000101100000111100, 10000000000000000000000000\]), 11102210000101100000111100)

### md:all\_native(\[1111102210000101100000111100, 10000000000000000000000000\])

Yes.

### md:order(11102210000101100000111100, 10000000000000000000000000, ?V6)

- md:order(11102210000101100000111100, 10000000000000000000000000, "\>")

### md:srl\_compare(11102210000101100000111100, 10000000000000000000000000, ?W6)

- md:srl\_compare(11102210000101100000111100, 10000000000000000000000000, "\>")

### md:number(25)

Yes.

### md:is(?R, md:native(`add(25, 1)`, \[25\]))

- md:is(26, md:native(`add(25, 1)`, \[25\]))

### md:eval(md:native(`add(25, 1)`, \[25\]), ?X6)

- md:eval(md:native(`add(25, 1)`, \[25\]), 26)

### md:all\_native(\[25\])

Yes.

### md:compare(le, 26, 27)

Yes.

### md:order(26, 27, ?Y6)

- md:order(26, 27, "\<")

### md:srl\_compare(26, 27, ?Z6)

- md:srl\_compare(26, 27, "\<")

### md:number(100000000000000000000000000)

Yes.

### md:compare(lt, md:native(`mod(1111102210000101100000111100, mul(10, 100000000000000000000000000))`, \[1111102210000101100000111100, 100000000000000000000000000\]), 100000000000000000000000000)

No.

### md:eval(md:native(`mod(1111102210000101100000111100, mul(10, 100000000000000000000000000))`, \[1111102210000101100000111100, 100000000000000000000000000\]), ?A7)

- md:eval(md:native(`mod(1111102210000101100000111100, mul(10, 100000000000000000000000000))`, \[1111102210000101100000111100, 100000000000000000000000000\]), 111102210000101100000111100)

### md:all\_native(\[1111102210000101100000111100, 100000000000000000000000000\])

Yes.

### md:order(111102210000101100000111100, 100000000000000000000000000, ?B7)

- md:order(111102210000101100000111100, 100000000000000000000000000, "\>")

### md:srl\_compare(111102210000101100000111100, 100000000000000000000000000, ?C7)

- md:srl\_compare(111102210000101100000111100, 100000000000000000000000000, "\>")

### md:number(26)

Yes.

### md:is(?R, md:native(`add(26, 1)`, \[26\]))

- md:is(27, md:native(`add(26, 1)`, \[26\]))

### md:eval(md:native(`add(26, 1)`, \[26\]), ?D7)

- md:eval(md:native(`add(26, 1)`, \[26\]), 27)

### md:all\_native(\[26\])

Yes.

### md:compare(le, 27, 27)

Yes.

### md:order(27, 27, ?E7)

- md:order(27, 27, "=")

### md:srl\_compare(27, 27, ?F7)

- md:srl\_compare(27, 27, "=")

### md:number(1000000000000000000000000000)

Yes.

### md:compare(lt, md:native(`mod(1111102210000101100000111100, mul(10, 1000000000000000000000000000))`, \[1111102210000101100000111100, 1000000000000000000000000000\]), 1000000000000000000000000000)

No.

### md:eval(md:native(`mod(1111102210000101100000111100, mul(10, 1000000000000000000000000000))`, \[1111102210000101100000111100, 1000000000000000000000000000\]), ?G7)

- md:eval(md:native(`mod(1111102210000101100000111100, mul(10, 1000000000000000000000000000))`, \[1111102210000101100000111100, 1000000000000000000000000000\]), 1111102210000101100000111100)

### md:all\_native(\[1111102210000101100000111100, 1000000000000000000000000000\])

Yes.

### md:order(1111102210000101100000111100, 1000000000000000000000000000, ?H7)

- md:order(1111102210000101100000111100, 1000000000000000000000000000, "\>")

### md:srl\_compare(1111102210000101100000111100, 1000000000000000000000000000, ?I7)

- md:srl\_compare(1111102210000101100000111100, 1000000000000000000000000000, "\>")

### md:number(27)

Yes.

### md:is(?R, md:native(`add(27, 1)`, \[27\]))

- md:is(28, md:native(`add(27, 1)`, \[27\]))

### md:eval(md:native(`add(27, 1)`, \[27\]), ?J7)

- md:eval(md:native(`add(27, 1)`, \[27\]), 28)

### md:all\_native(\[27\])

Yes.

### md:compare(le, 28, 27)

No.

### md:order(28, 27, ?K7)

- md:order(28, 27, "\>")

### md:srl\_compare(28, 27, ?L7)

- md:srl\_compare(28, 27, "\>")

### md:compare(ge, md:native(`mod(0, mul(10, 10))`, \[0, 10\]), 10)

No.

### md:compare(ge, md:native(`mod(111100, mul(10, 100))`, \[111100, 100\]), 100)

Yes.

### md:compare(lt, md:native(`mod(0, mul(10, 100))`, \[0, 100\]), 100)

Yes.

### md:eval(md:native(`mod(0, mul(10, 100))`, \[0, 100\]), ?M7)

- md:eval(md:native(`mod(0, mul(10, 100))`, \[0, 100\]), 0)

### md:all\_native(\[0, 100\])

Yes.

### md:order(0, 100, ?N7)

- md:order(0, 100, "\<")

### md:srl\_compare(0, 100, ?O7)

- md:srl\_compare(0, 100, "\<")

### md:is(?P7, md:native(`add(0, 100000)`, \[0, 100000\]))

- md:is(100000, md:native(`add(0, 100000)`, \[0, 100000\]))

### md:eval(md:native(`add(0, 100000)`, \[0, 100000\]), ?Q7)

- md:eval(md:native(`add(0, 100000)`, \[0, 100000\]), 100000)

### md:all\_native(\[0, 100000\])

Yes.

### md:compare(ge, md:native(`mod(111100, mul(10, 1000))`, \[111100, 1000\]), 1000)

Yes.

### md:compare(lt, md:native(`mod(100000, mul(10, 1000))`, \[100000, 1000\]), 1000)

Yes.

### md:eval(md:native(`mod(100000, mul(10, 1000))`, \[100000, 1000\]), ?R7)

- md:eval(md:native(`mod(100000, mul(10, 1000))`, \[100000, 1000\]), 0)

### md:all\_native(\[100000, 1000\])

Yes.

### md:order(0, 1000, ?S7)

- md:order(0, 1000, "\<")

### md:srl\_compare(0, 1000, ?T7)

- md:srl\_compare(0, 1000, "\<")

### md:number(110000)

Yes.

### md:is(?P7, md:native(`add(100000, 110000)`, \[100000, 110000\]))

- md:is(210000, md:native(`add(100000, 110000)`, \[100000, 110000\]))

### md:eval(md:native(`add(100000, 110000)`, \[100000, 110000\]), ?U7)

- md:eval(md:native(`add(100000, 110000)`, \[100000, 110000\]), 210000)

### md:all\_native(\[100000, 110000\])

Yes.

### md:compare(ge, md:native(`mod(111100, mul(10, 10000))`, \[111100, 10000\]), 10000)

Yes.

### md:number(210000)

Yes.

### md:compare(lt, md:native(`mod(210000, mul(10, 10000))`, \[210000, 10000\]), 10000)

No.

### md:eval(md:native(`mod(210000, mul(10, 10000))`, \[210000, 10000\]), ?V7)

- md:eval(md:native(`mod(210000, mul(10, 10000))`, \[210000, 10000\]), 10000)

### md:all\_native(\[210000, 10000\])

Yes.

### md:order(10000, 10000, ?W7)

- md:order(10000, 10000, "=")

### md:srl\_compare(10000, 10000, ?X7)

- md:srl\_compare(10000, 10000, "=")

### md:compare(ge, md:native(`mod(111100, mul(10, 100000))`, \[111100, 100000\]), 100000)

Yes.

### md:compare(lt, md:native(`mod(210000, mul(10, 100000))`, \[210000, 100000\]), 100000)

No.

### md:eval(md:native(`mod(210000, mul(10, 100000))`, \[210000, 100000\]), ?Y7)

- md:eval(md:native(`mod(210000, mul(10, 100000))`, \[210000, 100000\]), 210000)

### md:all\_native(\[210000, 100000\])

Yes.

### md:order(210000, 100000, ?Z7)

- md:order(210000, 100000, "\>")

### md:srl\_compare(210000, 100000, ?A8)

- md:srl\_compare(210000, 100000, "\>")

### md:compare(ge, md:native(`mod(111100, mul(10, 1000000))`, \[111100, 1000000\]), 1000000)

No.

### md:compare(ge, md:native(`mod(1000000001000000111100, mul(10, 10000000))`, \[1000000001000000111100, 10000000\]), 10000000)

No.

### md:compare(ge, md:native(`mod(1000000001000000111100, mul(10, 100000000))`, \[1000000001000000111100, 100000000\]), 100000000)

No.

### md:compare(ge, md:native(`mod(1000000001000000111100, mul(10, 1000000000))`, \[1000000001000000111100, 1000000000\]), 1000000000)

No.

### md:compare(ge, md:native(`mod(10001000000001000000111100, mul(10, 10000000000))`, \[10001000000001000000111100, 10000000000\]), 10000000000)

No.

### md:compare(ge, md:native(`mod(10001000000001100000111100, mul(10, 100000000000))`, \[10001000000001100000111100, 100000000000\]), 100000000000)

Yes.

### md:compare(lt, md:native(`mod(210000, mul(10, 100000000000))`, \[210000, 100000000000\]), 100000000000)

Yes.

### md:eval(md:native(`mod(210000, mul(10, 100000000000))`, \[210000, 100000000000\]), ?B8)

- md:eval(md:native(`mod(210000, mul(10, 100000000000))`, \[210000, 100000000000\]), 210000)

### md:all\_native(\[210000, 100000000000\])

Yes.

### md:order(210000, 100000000000, ?C8)

- md:order(210000, 100000000000, "\<")

### md:srl\_compare(210000, 100000000000, ?D8)

- md:srl\_compare(210000, 100000000000, "\<")

### md:is(?P7, md:native(`add(210000, 0)`, \[210000, 0\]))

- md:is(210000, md:native(`add(210000, 0)`, \[210000, 0\]))

### md:eval(md:native(`add(210000, 0)`, \[210000, 0\]), ?E8)

- md:eval(md:native(`add(210000, 0)`, \[210000, 0\]), 210000)

### md:all\_native(\[210000, 0\])

Yes.

### md:compare(ge, md:native(`mod(10001000000001100000111100, mul(10, 1000000000000))`, \[10001000000001100000111100, 1000000000000\]), 1000000000000)

Yes.

### md:compare(lt, md:native(`mod(210000, mul(10, 1000000000000))`, \[210000, 1000000000000\]), 1000000000000)

Yes.

### md:eval(md:native(`mod(210000, mul(10, 1000000000000))`, \[210000, 1000000000000\]), ?F8)

- md:eval(md:native(`mod(210000, mul(10, 1000000000000))`, \[210000, 1000000000000\]), 210000)

### md:all\_native(\[210000, 1000000000000\])

Yes.

### md:order(210000, 1000000000000, ?G8)

- md:order(210000, 1000000000000, "\<")

### md:srl\_compare(210000, 1000000000000, ?H8)

- md:srl\_compare(210000, 1000000000000, "\<")

### md:number(1111000000000000000000)

Yes.

### md:is(?P7, md:native(`add(210000, 1111000000000000000000)`, \[210000, 1111000000000000000000\]))

- md:is(1111000000000000210000, md:native(`add(210000, 1111000000000000000000)`, \[210000, 1111000000000000000000\]))

### md:eval(md:native(`add(210000, 1111000000000000000000)`, \[210000, 1111000000000000000000\]), ?I8)

- md:eval(md:native(`add(210000, 1111000000000000000000)`, \[210000, 1111000000000000000000\]), 1111000000000000210000)

### md:all\_native(\[210000, 1111000000000000000000\])

Yes.

### md:compare(ge, md:native(`mod(10001000000001100000111100, mul(10, 10000000000000))`, \[10001000000001100000111100, 10000000000000\]), 10000000000000)

No.

### md:compare(ge, md:native(`mod(10001000000101100000111100, mul(10, 100000000000000))`, \[10001000000101100000111100, 100000000000000\]), 100000000000000)

Yes.

### md:number(1111000000000000210000)

Yes.

### md:compare(lt, md:native(`mod(1111000000000000210000, mul(10, 100000000000000))`, \[1111000000000000210000, 100000000000000\]), 100000000000000)

Yes.

### md:eval(md:native(`mod(1111000000000000210000, mul(10, 100000000000000))`, \[1111000000000000210000, 100000000000000\]), ?J8)

- md:eval(md:native(`mod(1111000000000000210000, mul(10, 100000000000000))`, \[1111000000000000210000, 100000000000000\]), 210000)

### md:all\_native(\[1111000000000000210000, 100000000000000\])

Yes.

### md:order(210000, 100000000000000, ?K8)

- md:order(210000, 100000000000000, "\<")

### md:srl\_compare(210000, 100000000000000, ?L8)

- md:srl\_compare(210000, 100000000000000, "\<")

### md:is(?P7, md:native(`add(1111000000000000210000, 0)`, \[1111000000000000210000, 0\]))

- md:is(1111000000000000210000, md:native(`add(1111000000000000210000, 0)`, \[1111000000000000210000, 0\]))

### md:eval(md:native(`add(1111000000000000210000, 0)`, \[1111000000000000210000, 0\]), ?M8)

- md:eval(md:native(`add(1111000000000000210000, 0)`, \[1111000000000000210000, 0\]), 1111000000000000210000)

### md:all\_native(\[1111000000000000210000, 0\])

Yes.

### md:compare(ge, md:native(`mod(10001000000101100000111100, mul(10, 1000000000000000))`, \[10001000000101100000111100, 1000000000000000\]), 1000000000000000)

No.

### md:compare(ge, md:native(`mod(10001000000101100000111100, mul(10, 10000000000000000))`, \[10001000000101100000111100, 10000000000000000\]), 10000000000000000)

No.

### md:compare(ge, md:native(`mod(10001000000101100000111100, mul(10, 100000000000000000))`, \[10001000000101100000111100, 100000000000000000\]), 100000000000000000)

No.

### md:compare(ge, md:native(`mod(11001110000101100000111100, mul(10, 1000000000000000000))`, \[11001110000101100000111100, 1000000000000000000\]), 1000000000000000000)

No.

### md:compare(ge, md:native(`mod(1111002210000101100000111100, mul(10, 10000000000000000000))`, \[1111002210000101100000111100, 10000000000000000000\]), 10000000000000000000)

Yes.

### md:compare(lt, md:native(`mod(1111000000000000210000, mul(10, 10000000000000000000))`, \[1111000000000000210000, 10000000000000000000\]), 10000000000000000000)

No.

### md:eval(md:native(`mod(1111000000000000210000, mul(10, 10000000000000000000))`, \[1111000000000000210000, 10000000000000000000\]), ?N8)

- md:eval(md:native(`mod(1111000000000000210000, mul(10, 10000000000000000000))`, \[1111000000000000210000, 10000000000000000000\]), 11000000000000210000)

### md:all\_native(\[1111000000000000210000, 10000000000000000000\])

Yes.

### md:order(11000000000000210000, 10000000000000000000, ?O8)

- md:order(11000000000000210000, 10000000000000000000, "\>")

### md:srl\_compare(11000000000000210000, 10000000000000000000, ?P8)

- md:srl\_compare(11000000000000210000, 10000000000000000000, "\>")

### md:compare(ge, md:native(`mod(1111002210000101100000111100, mul(10, 100000000000000000000))`, \[1111002210000101100000111100, 100000000000000000000\]), 100000000000000000000)

Yes.

### md:compare(lt, md:native(`mod(1111000000000000210000, mul(10, 100000000000000000000))`, \[1111000000000000210000, 100000000000000000000\]), 100000000000000000000)

No.

### md:eval(md:native(`mod(1111000000000000210000, mul(10, 100000000000000000000))`, \[1111000000000000210000, 100000000000000000000\]), ?Q8)

- md:eval(md:native(`mod(1111000000000000210000, mul(10, 100000000000000000000))`, \[1111000000000000210000, 100000000000000000000\]), 111000000000000210000)

### md:all\_native(\[1111000000000000210000, 100000000000000000000\])

Yes.

### md:order(111000000000000210000, 100000000000000000000, ?R8)

- md:order(111000000000000210000, 100000000000000000000, "\>")

### md:srl\_compare(111000000000000210000, 100000000000000000000, ?S8)

- md:srl\_compare(111000000000000210000, 100000000000000000000, "\>")

### md:compare(ge, md:native(`mod(1111002210000101100000111100, mul(10, 1000000000000000000000))`, \[1111002210000101100000111100, 1000000000000000000000\]), 1000000000000000000000)

Yes.

### md:compare(lt, md:native(`mod(1111000000000000210000, mul(10, 1000000000000000000000))`, \[1111000000000000210000, 1000000000000000000000\]), 1000000000000000000000)

No.

### md:eval(md:native(`mod(1111000000000000210000, mul(10, 1000000000000000000000))`, \[1111000000000000210000, 1000000000000000000000\]), ?T8)

- md:eval(md:native(`mod(1111000000000000210000, mul(10, 1000000000000000000000))`, \[1111000000000000210000, 1000000000000000000000\]), 1111000000000000210000)

### md:all\_native(\[1111000000000000210000, 1000000000000000000000\])

Yes.

### md:order(1111000000000000210000, 1000000000000000000000, ?U8)

- md:order(1111000000000000210000, 1000000000000000000000, "\>")

### md:srl\_compare(1111000000000000210000, 1000000000000000000000, ?V8)

- md:srl\_compare(1111000000000000210000, 1000000000000000000000, "\>")

### md:compare(ge, md:native(`mod(1111002210000101100000111100, mul(10, 10000000000000000000000))`, \[1111002210000101100000111100, 10000000000000000000000\]), 10000000000000000000000)

No.

### md:compare(ge, md:native(`mod(1111102210000101100000111100, mul(10, 100000000000000000000000))`, \[1111102210000101100000111100, 100000000000000000000000\]), 100000000000000000000000)

Yes.

### md:compare(lt, md:native(`mod(1111000000000000210000, mul(10, 100000000000000000000000))`, \[1111000000000000210000, 100000000000000000000000\]), 100000000000000000000000)

Yes.

### md:eval(md:native(`mod(1111000000000000210000, mul(10, 100000000000000000000000))`, \[1111000000000000210000, 100000000000000000000000\]), ?W8)

- md:eval(md:native(`mod(1111000000000000210000, mul(10, 100000000000000000000000))`, \[1111000000000000210000, 100000000000000000000000\]), 1111000000000000210000)

### md:all\_native(\[1111000000000000210000, 100000000000000000000000\])

Yes.

### md:order(1111000000000000210000, 100000000000000000000000, ?X8)

- md:order(1111000000000000210000, 100000000000000000000000, "\<")

### md:srl\_compare(1111000000000000210000, 100000000000000000000000, ?Y8)

- md:srl\_compare(1111000000000000210000, 100000000000000000000000, "\<")

### md:is(?P7, md:native(`add(1111000000000000210000, 1000000000000000000000000)`, \[1111000000000000210000, 1000000000000000000000000\]))

- md:is(1001111000000000000210000, md:native(`add(1111000000000000210000, 1000000000000000000000000)`, \[1111000000000000210000, 1000000000000000000000000\]))

### md:eval(md:native(`add(1111000000000000210000, 1000000000000000000000000)`, \[1111000000000000210000, 1000000000000000000000000\]), ?Z8)

- md:eval(md:native(`add(1111000000000000210000, 1000000000000000000000000)`, \[1111000000000000210000, 1000000000000000000000000\]), 1001111000000000000210000)

### md:all\_native(\[1111000000000000210000, 1000000000000000000000000\])

Yes.

### md:compare(ge, md:native(`mod(1111102210000101100000111100, mul(10, 1000000000000000000000000))`, \[1111102210000101100000111100, 1000000000000000000000000\]), 1000000000000000000000000)

Yes.

### md:number(1001111000000000000210000)

Yes.

### md:compare(lt, md:native(`mod(1001111000000000000210000, mul(10, 1000000000000000000000000))`, \[1001111000000000000210000, 1000000000000000000000000\]), 1000000000000000000000000)

No.

### md:eval(md:native(`mod(1001111000000000000210000, mul(10, 1000000000000000000000000))`, \[1001111000000000000210000, 1000000000000000000000000\]), ?A9)

- md:eval(md:native(`mod(1001111000000000000210000, mul(10, 1000000000000000000000000))`, \[1001111000000000000210000, 1000000000000000000000000\]), 1001111000000000000210000)

### md:all\_native(\[1001111000000000000210000, 1000000000000000000000000\])

Yes.

### md:order(1001111000000000000210000, 1000000000000000000000000, ?B9)

- md:order(1001111000000000000210000, 1000000000000000000000000, "\>")

### md:srl\_compare(1001111000000000000210000, 1000000000000000000000000, ?C9)

- md:srl\_compare(1001111000000000000210000, 1000000000000000000000000, "\>")

### md:compare(ge, md:native(`mod(1111102210000101100000111100, mul(10, 10000000000000000000000000))`, \[1111102210000101100000111100, 10000000000000000000000000\]), 10000000000000000000000000)

Yes.

### md:compare(lt, md:native(`mod(1001111000000000000210000, mul(10, 10000000000000000000000000))`, \[1001111000000000000210000, 10000000000000000000000000\]), 10000000000000000000000000)

Yes.

### md:eval(md:native(`mod(1001111000000000000210000, mul(10, 10000000000000000000000000))`, \[1001111000000000000210000, 10000000000000000000000000\]), ?D9)

- md:eval(md:native(`mod(1001111000000000000210000, mul(10, 10000000000000000000000000))`, \[1001111000000000000210000, 10000000000000000000000000\]), 1001111000000000000210000)

### md:all\_native(\[1001111000000000000210000, 10000000000000000000000000\])

Yes.

### md:order(1001111000000000000210000, 10000000000000000000000000, ?E9)

- md:order(1001111000000000000210000, 10000000000000000000000000, "\<")

### md:srl\_compare(1001111000000000000210000, 10000000000000000000000000, ?F9)

- md:srl\_compare(1001111000000000000210000, 10000000000000000000000000, "\<")

### md:is(?P7, md:native(`add(1001111000000000000210000, 100000000000000000000000000)`, \[1001111000000000000210000, 100000000000000000000000000\]))

- md:is(101001111000000000000210000, md:native(`add(1001111000000000000210000, 100000000000000000000000000)`, \[1001111000000000000210000, 100000000000000000000000000\]))

### md:eval(md:native(`add(1001111000000000000210000, 100000000000000000000000000)`, \[1001111000000000000210000, 100000000000000000000000000\]), ?G9)

- md:eval(md:native(`add(1001111000000000000210000, 100000000000000000000000000)`, \[1001111000000000000210000, 100000000000000000000000000\]), 101001111000000000000210000)

### md:all\_native(\[1001111000000000000210000, 100000000000000000000000000\])

Yes.

### md:compare(ge, md:native(`mod(1111102210000101100000111100, mul(10, 100000000000000000000000000))`, \[1111102210000101100000111100, 100000000000000000000000000\]), 100000000000000000000000000)

Yes.

### md:number(101001111000000000000210000)

Yes.

### md:compare(lt, md:native(`mod(101001111000000000000210000, mul(10, 100000000000000000000000000))`, \[101001111000000000000210000, 100000000000000000000000000\]), 100000000000000000000000000)

No.

### md:eval(md:native(`mod(101001111000000000000210000, mul(10, 100000000000000000000000000))`, \[101001111000000000000210000, 100000000000000000000000000\]), ?H9)

- md:eval(md:native(`mod(101001111000000000000210000, mul(10, 100000000000000000000000000))`, \[101001111000000000000210000, 100000000000000000000000000\]), 101001111000000000000210000)

### md:all\_native(\[101001111000000000000210000, 100000000000000000000000000\])

Yes.

### md:order(101001111000000000000210000, 100000000000000000000000000, ?I9)

- md:order(101001111000000000000210000, 100000000000000000000000000, "\>")

### md:srl\_compare(101001111000000000000210000, 100000000000000000000000000, ?J9)

- md:srl\_compare(101001111000000000000210000, 100000000000000000000000000, "\>")

### md:compare(ge, md:native(`mod(1111102210000101100000111100, mul(10, 1000000000000000000000000000))`, \[1111102210000101100000111100, 1000000000000000000000000000\]), 1000000000000000000000000000)

Yes.

### md:compare(lt, md:native(`mod(101001111000000000000210000, mul(10, 1000000000000000000000000000))`, \[101001111000000000000210000, 1000000000000000000000000000\]), 1000000000000000000000000000)

Yes.

### md:eval(md:native(`mod(101001111000000000000210000, mul(10, 1000000000000000000000000000))`, \[101001111000000000000210000, 1000000000000000000000000000\]), ?K9)

- md:eval(md:native(`mod(101001111000000000000210000, mul(10, 1000000000000000000000000000))`, \[101001111000000000000210000, 1000000000000000000000000000\]), 101001111000000000000210000)

### md:all\_native(\[101001111000000000000210000, 1000000000000000000000000000\])

Yes.

### md:order(101001111000000000000210000, 1000000000000000000000000000, ?L9)

- md:order(101001111000000000000210000, 1000000000000000000000000000, "\<")

### md:srl\_compare(101001111000000000000210000, 1000000000000000000000000000, ?M9)

- md:srl\_compare(101001111000000000000210000, 1000000000000000000000000000, "\<")

### md:is(?P7, md:native(`add(101001111000000000000210000, 0)`, \[101001111000000000000210000, 0\]))

- md:is(101001111000000000000210000, md:native(`add(101001111000000000000210000, 0)`, \[101001111000000000000210000, 0\]))

### md:eval(md:native(`add(101001111000000000000210000, 0)`, \[101001111000000000000210000, 0\]), ?N9)

- md:eval(md:native(`add(101001111000000000000210000, 0)`, \[101001111000000000000210000, 0\]), 101001111000000000000210000)

### md:all\_native(\[101001111000000000000210000, 0\])

Yes.

### md:compare(ge, md:native(`mod(0, mul(10, 100))`, \[0, 100\]), 100)

No.

### md:compare(ge, md:native(`mod(100000, mul(10, 1000))`, \[100000, 1000\]), 1000)

No.

### md:compare(ge, md:native(`mod(210000, mul(10, 10000))`, \[210000, 10000\]), 10000)

Yes.

### md:compare(lt, md:native(`mod(0, mul(10, 10000))`, \[0, 10000\]), 10000)

Yes.

### md:eval(md:native(`mod(0, mul(10, 10000))`, \[0, 10000\]), ?O9)

- md:eval(md:native(`mod(0, mul(10, 10000))`, \[0, 10000\]), 0)

### md:all\_native(\[0, 10000\])

Yes.

### md:order(0, 10000, ?P9)

- md:order(0, 10000, "\<")

### md:srl\_compare(0, 10000, ?Q9)

- md:srl\_compare(0, 10000, "\<")

### md:number(10001100000)

Yes.

### md:is(?R9, md:native(`add(0, 10001100000)`, \[0, 10001100000\]))

- md:is(10001100000, md:native(`add(0, 10001100000)`, \[0, 10001100000\]))

### md:eval(md:native(`add(0, 10001100000)`, \[0, 10001100000\]), ?S9)

- md:eval(md:native(`add(0, 10001100000)`, \[0, 10001100000\]), 10001100000)

### md:all\_native(\[0, 10001100000\])

Yes.

### md:compare(ge, md:native(`mod(210000, mul(10, 100000))`, \[210000, 100000\]), 100000)

Yes.

### md:compare(lt, md:native(`mod(10001100000, mul(10, 100000))`, \[10001100000, 100000\]), 100000)

No.

### md:eval(md:native(`mod(10001100000, mul(10, 100000))`, \[10001100000, 100000\]), ?T9)

- md:eval(md:native(`mod(10001100000, mul(10, 100000))`, \[10001100000, 100000\]), 100000)

### md:all\_native(\[10001100000, 100000\])

Yes.

### md:order(100000, 100000, ?U9)

- md:order(100000, 100000, "=")

### md:srl\_compare(100000, 100000, ?V9)

- md:srl\_compare(100000, 100000, "=")

### md:compare(ge, md:native(`mod(210000, mul(10, 100000000000))`, \[210000, 100000000000\]), 100000000000)

No.

### md:compare(ge, md:native(`mod(210000, mul(10, 1000000000000))`, \[210000, 1000000000000\]), 1000000000000)

No.

### md:compare(ge, md:native(`mod(1111000000000000210000, mul(10, 100000000000000))`, \[1111000000000000210000, 100000000000000\]), 100000000000000)

No.

### md:compare(ge, md:native(`mod(1111000000000000210000, mul(10, 10000000000000000000))`, \[1111000000000000210000, 10000000000000000000\]), 10000000000000000000)

Yes.

### md:compare(lt, md:native(`mod(10001100000, mul(10, 10000000000000000000))`, \[10001100000, 10000000000000000000\]), 10000000000000000000)

Yes.

### md:eval(md:native(`mod(10001100000, mul(10, 10000000000000000000))`, \[10001100000, 10000000000000000000\]), ?W9)

- md:eval(md:native(`mod(10001100000, mul(10, 10000000000000000000))`, \[10001100000, 10000000000000000000\]), 10001100000)

### md:all\_native(\[10001100000, 10000000000000000000\])

Yes.

### md:order(10001100000, 10000000000000000000, ?X9)

- md:order(10001100000, 10000000000000000000, "\<")

### md:srl\_compare(10001100000, 10000000000000000000, ?Y9)

- md:srl\_compare(10001100000, 10000000000000000000, "\<")

### md:is(?R9, md:native(`add(10001100000, 100000000000000000000)`, \[10001100000, 100000000000000000000\]))

- md:is(100000000010001100000, md:native(`add(10001100000, 100000000000000000000)`, \[10001100000, 100000000000000000000\]))

### md:eval(md:native(`add(10001100000, 100000000000000000000)`, \[10001100000, 100000000000000000000\]), ?Z9)

- md:eval(md:native(`add(10001100000, 100000000000000000000)`, \[10001100000, 100000000000000000000\]), 100000000010001100000)

### md:all\_native(\[10001100000, 100000000000000000000\])

Yes.

### md:compare(ge, md:native(`mod(1111000000000000210000, mul(10, 100000000000000000000))`, \[1111000000000000210000, 100000000000000000000\]), 100000000000000000000)

Yes.

### md:number(100000000010001100000)

Yes.

### md:compare(lt, md:native(`mod(100000000010001100000, mul(10, 100000000000000000000))`, \[100000000010001100000, 100000000000000000000\]), 100000000000000000000)

No.

### md:eval(md:native(`mod(100000000010001100000, mul(10, 100000000000000000000))`, \[100000000010001100000, 100000000000000000000\]), ?A10)

- md:eval(md:native(`mod(100000000010001100000, mul(10, 100000000000000000000))`, \[100000000010001100000, 100000000000000000000\]), 100000000010001100000)

### md:all\_native(\[100000000010001100000, 100000000000000000000\])

Yes.

### md:order(100000000010001100000, 100000000000000000000, ?B10)

- md:order(100000000010001100000, 100000000000000000000, "\>")

### md:srl\_compare(100000000010001100000, 100000000000000000000, ?C10)

- md:srl\_compare(100000000010001100000, 100000000000000000000, "\>")

### md:compare(ge, md:native(`mod(1111000000000000210000, mul(10, 1000000000000000000000))`, \[1111000000000000210000, 1000000000000000000000\]), 1000000000000000000000)

Yes.

### md:compare(lt, md:native(`mod(100000000010001100000, mul(10, 1000000000000000000000))`, \[100000000010001100000, 1000000000000000000000\]), 1000000000000000000000)

Yes.

### md:eval(md:native(`mod(100000000010001100000, mul(10, 1000000000000000000000))`, \[100000000010001100000, 1000000000000000000000\]), ?D10)

- md:eval(md:native(`mod(100000000010001100000, mul(10, 1000000000000000000000))`, \[100000000010001100000, 1000000000000000000000\]), 100000000010001100000)

### md:all\_native(\[100000000010001100000, 1000000000000000000000\])

Yes.

### md:order(100000000010001100000, 1000000000000000000000, ?E10)

- md:order(100000000010001100000, 1000000000000000000000, "\<")

### md:srl\_compare(100000000010001100000, 1000000000000000000000, ?F10)

- md:srl\_compare(100000000010001100000, 1000000000000000000000, "\<")

### md:is(?R9, md:native(`add(100000000010001100000, 1000000000000000000000000000)`, \[100000000010001100000, 1000000000000000000000000000\]))

- md:is(1000000100000000010001100000, md:native(`add(100000000010001100000, 1000000000000000000000000000)`, \[100000000010001100000, 1000000000000000000000000000\]))

### md:eval(md:native(`add(100000000010001100000, 1000000000000000000000000000)`, \[100000000010001100000, 1000000000000000000000000000\]), ?G10)

- md:eval(md:native(`add(100000000010001100000, 1000000000000000000000000000)`, \[100000000010001100000, 1000000000000000000000000000\]), 1000000100000000010001100000)

### md:all\_native(\[100000000010001100000, 1000000000000000000000000000\])

Yes.

### md:compare(ge, md:native(`mod(1111000000000000210000, mul(10, 100000000000000000000000))`, \[1111000000000000210000, 100000000000000000000000\]), 100000000000000000000000)

No.

### md:compare(ge, md:native(`mod(1001111000000000000210000, mul(10, 1000000000000000000000000))`, \[1001111000000000000210000, 1000000000000000000000000\]), 1000000000000000000000000)

Yes.

### md:number(1000000100000000010001100000)

Yes.

### md:compare(lt, md:native(`mod(1000000100000000010001100000, mul(10, 1000000000000000000000000))`, \[1000000100000000010001100000, 1000000000000000000000000\]), 1000000000000000000000000)

Yes.

### md:eval(md:native(`mod(1000000100000000010001100000, mul(10, 1000000000000000000000000))`, \[1000000100000000010001100000, 1000000000000000000000000\]), ?H10)

- md:eval(md:native(`mod(1000000100000000010001100000, mul(10, 1000000000000000000000000))`, \[1000000100000000010001100000, 1000000000000000000000000\]), 100000000010001100000)

### md:all\_native(\[1000000100000000010001100000, 1000000000000000000000000\])

Yes.

### md:order(100000000010001100000, 1000000000000000000000000, ?I10)

- md:order(100000000010001100000, 1000000000000000000000000, "\<")

### md:srl\_compare(100000000010001100000, 1000000000000000000000000, ?J10)

- md:srl\_compare(100000000010001100000, 1000000000000000000000000, "\<")

### md:is(?R9, md:native(`add(1000000100000000010001100000, 0)`, \[1000000100000000010001100000, 0\]))

- md:is(1000000100000000010001100000, md:native(`add(1000000100000000010001100000, 0)`, \[1000000100000000010001100000, 0\]))

### md:eval(md:native(`add(1000000100000000010001100000, 0)`, \[1000000100000000010001100000, 0\]), ?K10)

- md:eval(md:native(`add(1000000100000000010001100000, 0)`, \[1000000100000000010001100000, 0\]), 1000000100000000010001100000)

### md:all\_native(\[1000000100000000010001100000, 0\])

Yes.

### md:compare(ge, md:native(`mod(1001111000000000000210000, mul(10, 10000000000000000000000000))`, \[1001111000000000000210000, 10000000000000000000000000\]), 10000000000000000000000000)

No.

### md:compare(ge, md:native(`mod(101001111000000000000210000, mul(10, 100000000000000000000000000))`, \[101001111000000000000210000, 100000000000000000000000000\]), 100000000000000000000000000)

Yes.

### md:compare(lt, md:native(`mod(1000000100000000010001100000, mul(10, 100000000000000000000000000))`, \[1000000100000000010001100000, 100000000000000000000000000\]), 100000000000000000000000000)

Yes.

### md:eval(md:native(`mod(1000000100000000010001100000, mul(10, 100000000000000000000000000))`, \[1000000100000000010001100000, 100000000000000000000000000\]), ?L10)

- md:eval(md:native(`mod(1000000100000000010001100000, mul(10, 100000000000000000000000000))`, \[1000000100000000010001100000, 100000000000000000000000000\]), 100000000010001100000)

### md:all\_native(\[1000000100000000010001100000, 100000000000000000000000000\])

Yes.

### md:order(100000000010001100000, 100000000000000000000000000, ?M10)

- md:order(100000000010001100000, 100000000000000000000000000, "\<")

### md:srl\_compare(100000000010001100000, 100000000000000000000000000, ?N10)

- md:srl\_compare(100000000010001100000, 100000000000000000000000000, "\<")

### md:compare(ge, md:native(`mod(101001111000000000000210000, mul(10, 1000000000000000000000000000))`, \[101001111000000000000210000, 1000000000000000000000000000\]), 1000000000000000000000000000)

No.

### md:compare(ge, md:native(`mod(0, mul(10, 10000))`, \[0, 10000\]), 10000)

No.

### md:compare(ge, md:native(`mod(10001100000, mul(10, 100000))`, \[10001100000, 100000\]), 100000)

Yes.

### md:compare(lt, md:native(`mod(0, mul(10, 100000))`, \[0, 100000\]), 100000)

Yes.

### md:eval(md:native(`mod(0, mul(10, 100000))`, \[0, 100000\]), ?O10)

- md:eval(md:native(`mod(0, mul(10, 100000))`, \[0, 100000\]), 0)

### md:order(0, 100000, ?P10)

- md:order(0, 100000, "\<")

### md:srl\_compare(0, 100000, ?Q10)

- md:srl\_compare(0, 100000, "\<")

### md:number(10100001000010000000)

Yes.

### md:is(?R10, md:native(`add(0, 10100001000010000000)`, \[0, 10100001000010000000\]))

- md:is(10100001000010000000, md:native(`add(0, 10100001000010000000)`, \[0, 10100001000010000000\]))

### md:eval(md:native(`add(0, 10100001000010000000)`, \[0, 10100001000010000000\]), ?S10)

- md:eval(md:native(`add(0, 10100001000010000000)`, \[0, 10100001000010000000\]), 10100001000010000000)

### md:all\_native(\[0, 10100001000010000000\])

Yes.

### md:compare(ge, md:native(`mod(10001100000, mul(10, 10000000000000000000))`, \[10001100000, 10000000000000000000\]), 10000000000000000000)

No.

### md:compare(ge, md:native(`mod(100000000010001100000, mul(10, 100000000000000000000))`, \[100000000010001100000, 100000000000000000000\]), 100000000000000000000)

Yes.

### md:compare(lt, md:native(`mod(10100001000010000000, mul(10, 100000000000000000000))`, \[10100001000010000000, 100000000000000000000\]), 100000000000000000000)

Yes.

### md:eval(md:native(`mod(10100001000010000000, mul(10, 100000000000000000000))`, \[10100001000010000000, 100000000000000000000\]), ?T10)

- md:eval(md:native(`mod(10100001000010000000, mul(10, 100000000000000000000))`, \[10100001000010000000, 100000000000000000000\]), 10100001000010000000)

### md:all\_native(\[10100001000010000000, 100000000000000000000\])

Yes.

### md:order(10100001000010000000, 100000000000000000000, ?U10)

- md:order(10100001000010000000, 100000000000000000000, "\<")

### md:srl\_compare(10100001000010000000, 100000000000000000000, ?V10)

- md:srl\_compare(10100001000010000000, 100000000000000000000, "\<")

### md:is(?R10, md:native(`add(10100001000010000000, 0)`, \[10100001000010000000, 0\]))

- md:is(10100001000010000000, md:native(`add(10100001000010000000, 0)`, \[10100001000010000000, 0\]))

### md:eval(md:native(`add(10100001000010000000, 0)`, \[10100001000010000000, 0\]), ?W10)

- md:eval(md:native(`add(10100001000010000000, 0)`, \[10100001000010000000, 0\]), 10100001000010000000)

### md:all\_native(\[10100001000010000000, 0\])

Yes.

### md:compare(ge, md:native(`mod(100000000010001100000, mul(10, 1000000000000000000000))`, \[100000000010001100000, 1000000000000000000000\]), 1000000000000000000000)

No.

### md:compare(ge, md:native(`mod(1000000100000000010001100000, mul(10, 1000000000000000000000000))`, \[1000000100000000010001100000, 1000000000000000000000000\]), 1000000000000000000000000)

No.

### md:compare(ge, md:native(`mod(1000000100000000010001100000, mul(10, 100000000000000000000000000))`, \[1000000100000000010001100000, 100000000000000000000000000\]), 100000000000000000000000000)

No.

### md:is(?X10, `pow(10, 1)`)

- md:is(10, `pow(10, 1)`)

### md:eval(`pow(10, 1)`, ?Y10)

- md:eval(`pow(10, 1)`, 10)

### md:eval\_args(\[10, 1\], ?Z10)

- md:eval\_args(\[10, 1\], \[10, 1\])

### md:apply(pow, \[10, 1\], ?A11)

- md:apply(pow, \[10, 1\], 10)

### md:calculate(pow, \[10, 1\], ?B11)

- md:calculate(pow, \[10, 1\], 10)

### md:shortest(10, 0, ?C11)

- md:shortest(10, 0, 10)

### md:is(?X10, `pow(10, 2)`)

- md:is(100, `pow(10, 2)`)

### md:eval(`pow(10, 2)`, ?D11)

- md:eval(`pow(10, 2)`, 100)

### md:eval\_args(\[10, 2\], ?E11)

- md:eval\_args(\[10, 2\], \[10, 2\])

### md:apply(pow, \[10, 2\], ?F11)

- md:apply(pow, \[10, 2\], 100)

### md:calculate(pow, \[10, 2\], ?G11)

- md:calculate(pow, \[10, 2\], 100)

### md:shortest(100, 0, ?H11)

- md:shortest(100, 0, 100)

### md:is(?X10, `pow(10, 3)`)

- md:is(1000, `pow(10, 3)`)

### md:eval(`pow(10, 3)`, ?I11)

- md:eval(`pow(10, 3)`, 1000)

### md:eval\_args(\[10, 3\], ?J11)

- md:eval\_args(\[10, 3\], \[10, 3\])

### md:apply(pow, \[10, 3\], ?K11)

- md:apply(pow, \[10, 3\], 1000)

### md:calculate(pow, \[10, 3\], ?L11)

- md:calculate(pow, \[10, 3\], 1000)

### md:shortest(1000, 0, ?M11)

- md:shortest(1000, 0, 1000)

### md:is(?X10, `pow(10, 4)`)

- md:is(10000, `pow(10, 4)`)

### md:eval(`pow(10, 4)`, ?N11)

- md:eval(`pow(10, 4)`, 10000)

### md:eval\_args(\[10, 4\], ?O11)

- md:eval\_args(\[10, 4\], \[10, 4\])

### md:apply(pow, \[10, 4\], ?P11)

- md:apply(pow, \[10, 4\], 10000)

### md:calculate(pow, \[10, 4\], ?Q11)

- md:calculate(pow, \[10, 4\], 10000)

### md:shortest(10000, 0, ?R11)

- md:shortest(10000, 0, 10000)

### md:is(?X10, `pow(10, 5)`)

- md:is(100000, `pow(10, 5)`)

### md:eval(`pow(10, 5)`, ?S11)

- md:eval(`pow(10, 5)`, 100000)

### md:eval\_args(\[10, 5\], ?T11)

- md:eval\_args(\[10, 5\], \[10, 5\])

### md:apply(pow, \[10, 5\], ?U11)

- md:apply(pow, \[10, 5\], 100000)

### md:calculate(pow, \[10, 5\], ?V11)

- md:calculate(pow, \[10, 5\], 100000)

### md:shortest(100000, 0, ?W11)

- md:shortest(100000, 0, 100000)

### md:is(?X10, `pow(10, 6)`)

- md:is(1000000, `pow(10, 6)`)

### md:eval(`pow(10, 6)`, ?X11)

- md:eval(`pow(10, 6)`, 1000000)

### md:eval\_args(\[10, 6\], ?Y11)

- md:eval\_args(\[10, 6\], \[10, 6\])

### md:apply(pow, \[10, 6\], ?Z11)

- md:apply(pow, \[10, 6\], 1000000)

### md:calculate(pow, \[10, 6\], ?A12)

- md:calculate(pow, \[10, 6\], 1000000)

### md:shortest(1000000, 0, ?B12)

- md:shortest(1000000, 0, 1000000)

### md:is(?X10, `pow(10, 7)`)

- md:is(10000000, `pow(10, 7)`)

### md:eval(`pow(10, 7)`, ?C12)

- md:eval(`pow(10, 7)`, 10000000)

### md:eval\_args(\[10, 7\], ?D12)

- md:eval\_args(\[10, 7\], \[10, 7\])

### md:apply(pow, \[10, 7\], ?E12)

- md:apply(pow, \[10, 7\], 10000000)

### md:calculate(pow, \[10, 7\], ?F12)

- md:calculate(pow, \[10, 7\], 10000000)

### md:shortest(10000000, 0, ?G12)

- md:shortest(10000000, 0, 10000000)

### md:is(?X10, `pow(10, 8)`)

- md:is(100000000, `pow(10, 8)`)

### md:eval(`pow(10, 8)`, ?H12)

- md:eval(`pow(10, 8)`, 100000000)

### md:eval\_args(\[10, 8\], ?I12)

- md:eval\_args(\[10, 8\], \[10, 8\])

### md:apply(pow, \[10, 8\], ?J12)

- md:apply(pow, \[10, 8\], 100000000)

### md:calculate(pow, \[10, 8\], ?K12)

- md:calculate(pow, \[10, 8\], 100000000)

### md:shortest(100000000, 0, ?L12)

- md:shortest(100000000, 0, 100000000)

### md:is(?X10, `pow(10, 9)`)

- md:is(1000000000, `pow(10, 9)`)

### md:eval(`pow(10, 9)`, ?M12)

- md:eval(`pow(10, 9)`, 1000000000)

### md:eval\_args(\[10, 9\], ?N12)

- md:eval\_args(\[10, 9\], \[10, 9\])

### md:apply(pow, \[10, 9\], ?O12)

- md:apply(pow, \[10, 9\], 1000000000)

### md:calculate(pow, \[10, 9\], ?P12)

- md:calculate(pow, \[10, 9\], 1000000000)

### md:shortest(1000000000, 0, ?Q12)

- md:shortest(1000000000, 0, 1000000000)

### md:is(?X10, `pow(10, 10)`)

- md:is(10000000000, `pow(10, 10)`)

### md:eval(`pow(10, 10)`, ?R12)

- md:eval(`pow(10, 10)`, 10000000000)

### md:eval\_args(\[10, 10\], ?S12)

- md:eval\_args(\[10, 10\], \[10, 10\])

### md:apply(pow, \[10, 10\], ?T12)

- md:apply(pow, \[10, 10\], 10000000000)

### md:calculate(pow, \[10, 10\], ?U12)

- md:calculate(pow, \[10, 10\], 10000000000)

### md:shortest(10000000000, 0, ?V12)

- md:shortest(10000000000, 0, 10000000000)

### md:is(?X10, `pow(10, 11)`)

- md:is(100000000000, `pow(10, 11)`)

### md:eval(`pow(10, 11)`, ?W12)

- md:eval(`pow(10, 11)`, 100000000000)

### md:eval\_args(\[10, 11\], ?X12)

- md:eval\_args(\[10, 11\], \[10, 11\])

### md:apply(pow, \[10, 11\], ?Y12)

- md:apply(pow, \[10, 11\], 100000000000)

### md:calculate(pow, \[10, 11\], ?Z12)

- md:calculate(pow, \[10, 11\], 100000000000)

### md:shortest(100000000000, 0, ?A13)

- md:shortest(100000000000, 0, 100000000000)

### md:is(?X10, `pow(10, 12)`)

- md:is(1000000000000, `pow(10, 12)`)

### md:eval(`pow(10, 12)`, ?B13)

- md:eval(`pow(10, 12)`, 1000000000000)

### md:eval\_args(\[10, 12\], ?C13)

- md:eval\_args(\[10, 12\], \[10, 12\])

### md:apply(pow, \[10, 12\], ?D13)

- md:apply(pow, \[10, 12\], 1000000000000)

### md:calculate(pow, \[10, 12\], ?E13)

- md:calculate(pow, \[10, 12\], 1000000000000)

### md:shortest(1000000000000, 0, ?F13)

- md:shortest(1000000000000, 0, 1000000000000)

### md:is(?X10, `pow(10, 13)`)

- md:is(10000000000000, `pow(10, 13)`)

### md:eval(`pow(10, 13)`, ?G13)

- md:eval(`pow(10, 13)`, 10000000000000)

### md:eval\_args(\[10, 13\], ?H13)

- md:eval\_args(\[10, 13\], \[10, 13\])

### md:apply(pow, \[10, 13\], ?I13)

- md:apply(pow, \[10, 13\], 10000000000000)

### md:calculate(pow, \[10, 13\], ?J13)

- md:calculate(pow, \[10, 13\], 10000000000000)

### md:shortest(10000000000000, 0, ?K13)

- md:shortest(10000000000000, 0, 10000000000000)

### md:is(?X10, `pow(10, 14)`)

- md:is(100000000000000, `pow(10, 14)`)

### md:eval(`pow(10, 14)`, ?L13)

- md:eval(`pow(10, 14)`, 100000000000000)

### md:eval\_args(\[10, 14\], ?M13)

- md:eval\_args(\[10, 14\], \[10, 14\])

### md:apply(pow, \[10, 14\], ?N13)

- md:apply(pow, \[10, 14\], 100000000000000)

### md:calculate(pow, \[10, 14\], ?O13)

- md:calculate(pow, \[10, 14\], 100000000000000)

### md:shortest(100000000000000, 0, ?P13)

- md:shortest(100000000000000, 0, 100000000000000)

### md:is(?X10, `pow(10, 15)`)

- md:is(1000000000000000, `pow(10, 15)`)

### md:eval(`pow(10, 15)`, ?Q13)

- md:eval(`pow(10, 15)`, 1000000000000000)

### md:eval\_args(\[10, 15\], ?R13)

- md:eval\_args(\[10, 15\], \[10, 15\])

### md:apply(pow, \[10, 15\], ?S13)

- md:apply(pow, \[10, 15\], 1000000000000000)

### md:calculate(pow, \[10, 15\], ?T13)

- md:calculate(pow, \[10, 15\], 1000000000000000)

### md:shortest(1000000000000000, 0, ?U13)

- md:shortest(1000000000000000, 0, 1000000000000000)

### md:is(?X10, `pow(10, 16)`)

- md:is(10000000000000000, `pow(10, 16)`)

### md:eval(`pow(10, 16)`, ?V13)

- md:eval(`pow(10, 16)`, 10000000000000000)

### md:eval\_args(\[10, 16\], ?W13)

- md:eval\_args(\[10, 16\], \[10, 16\])

### md:apply(pow, \[10, 16\], ?X13)

- md:apply(pow, \[10, 16\], 10000000000000000)

### md:calculate(pow, \[10, 16\], ?Y13)

- md:calculate(pow, \[10, 16\], 10000000000000000)

### md:shortest(10000000000000000, 0, ?Z13)

- md:shortest(10000000000000000, 0, 10000000000000000)

### md:is(?X10, `pow(10, 17)`)

- md:is(100000000000000000, `pow(10, 17)`)

### md:eval(`pow(10, 17)`, ?A14)

- md:eval(`pow(10, 17)`, 100000000000000000)

### md:eval\_args(\[10, 17\], ?B14)

- md:eval\_args(\[10, 17\], \[10, 17\])

### md:apply(pow, \[10, 17\], ?C14)

- md:apply(pow, \[10, 17\], 100000000000000000)

### md:calculate(pow, \[10, 17\], ?D14)

- md:calculate(pow, \[10, 17\], 100000000000000000)

### md:shortest(100000000000000000, 0, ?E14)

- md:shortest(100000000000000000, 0, 100000000000000000)

### md:is(?X10, `pow(10, 18)`)

- md:is(1000000000000000000, `pow(10, 18)`)

### md:eval(`pow(10, 18)`, ?F14)

- md:eval(`pow(10, 18)`, 1000000000000000000)

### md:eval\_args(\[10, 18\], ?G14)

- md:eval\_args(\[10, 18\], \[10, 18\])

### md:apply(pow, \[10, 18\], ?H14)

- md:apply(pow, \[10, 18\], 1000000000000000000)

### md:calculate(pow, \[10, 18\], ?I14)

- md:calculate(pow, \[10, 18\], 1000000000000000000)

### md:shortest(1000000000000000000, 0, ?J14)

- md:shortest(1000000000000000000, 0, 1000000000000000000)

### md:is(?X10, `pow(10, 19)`)

- md:is(10000000000000000000, `pow(10, 19)`)

### md:eval(`pow(10, 19)`, ?K14)

- md:eval(`pow(10, 19)`, 10000000000000000000)

### md:eval\_args(\[10, 19\], ?L14)

- md:eval\_args(\[10, 19\], \[10, 19\])

### md:apply(pow, \[10, 19\], ?M14)

- md:apply(pow, \[10, 19\], 10000000000000000000)

### md:calculate(pow, \[10, 19\], ?N14)

- md:calculate(pow, \[10, 19\], 10000000000000000000)

### md:shortest(10000000000000000000, 0, ?O14)

- md:shortest(10000000000000000000, 0, 10000000000000000000)

### md:is(?X10, `pow(10, 20)`)

- md:is(100000000000000000000, `pow(10, 20)`)

### md:eval(`pow(10, 20)`, ?P14)

- md:eval(`pow(10, 20)`, 100000000000000000000)

### md:eval\_args(\[10, 20\], ?Q14)

- md:eval\_args(\[10, 20\], \[10, 20\])

### md:apply(pow, \[10, 20\], ?R14)

- md:apply(pow, \[10, 20\], 100000000000000000000)

### md:calculate(pow, \[10, 20\], ?S14)

- md:calculate(pow, \[10, 20\], 100000000000000000000)

### md:shortest(100000000000000000000, 0, ?T14)

- md:shortest(100000000000000000000, 0, 100000000000000000000)

### md:is(?X10, `pow(10, 21)`)

- md:is(1000000000000000000000, `pow(10, 21)`)

### md:eval(`pow(10, 21)`, ?U14)

- md:eval(`pow(10, 21)`, 1000000000000000000000)

### md:eval\_args(\[10, 21\], ?V14)

- md:eval\_args(\[10, 21\], \[10, 21\])

### md:apply(pow, \[10, 21\], ?W14)

- md:apply(pow, \[10, 21\], 1000000000000000000000)

### md:calculate(pow, \[10, 21\], ?X14)

- md:calculate(pow, \[10, 21\], 1000000000000000000000)

### md:shortest(1000000000000000000000, 0, ?Y14)

- md:shortest(1000000000000000000000, 0, 1000000000000000000000)

### md:is(?X10, `pow(10, 22)`)

- md:is(10000000000000000000000, `pow(10, 22)`)

### md:eval(`pow(10, 22)`, ?Z14)

- md:eval(`pow(10, 22)`, 10000000000000000000000)

### md:eval\_args(\[10, 22\], ?A15)

- md:eval\_args(\[10, 22\], \[10, 22\])

### md:apply(pow, \[10, 22\], ?B15)

- md:apply(pow, \[10, 22\], 10000000000000000000000)

### md:calculate(pow, \[10, 22\], ?C15)

- md:calculate(pow, \[10, 22\], 10000000000000000000000)

### md:shortest(10000000000000000000000, 0, ?D15)

- md:shortest(10000000000000000000000, 0, 10000000000000000000000)

### md:is(?X10, `pow(10, 23)`)

- md:is(100000000000000000000000, `pow(10, 23)`)

### md:eval(`pow(10, 23)`, ?E15)

- md:eval(`pow(10, 23)`, 100000000000000000000000)

### md:eval\_args(\[10, 23\], ?F15)

- md:eval\_args(\[10, 23\], \[10, 23\])

### md:apply(pow, \[10, 23\], ?G15)

- md:apply(pow, \[10, 23\], 100000000000000000000000)

### md:calculate(pow, \[10, 23\], ?H15)

- md:calculate(pow, \[10, 23\], 100000000000000000000000)

### md:shortest(100000000000000000000000, 0, ?I15)

- md:shortest(100000000000000000000000, 0, 100000000000000000000000)

### md:is(?X10, `pow(10, 24)`)

- md:is(1000000000000000000000000, `pow(10, 24)`)

### md:eval(`pow(10, 24)`, ?J15)

- md:eval(`pow(10, 24)`, 1000000000000000000000000)

### md:eval\_args(\[10, 24\], ?K15)

- md:eval\_args(\[10, 24\], \[10, 24\])

### md:apply(pow, \[10, 24\], ?L15)

- md:apply(pow, \[10, 24\], 1000000000000000000000000)

### md:calculate(pow, \[10, 24\], ?M15)

- md:calculate(pow, \[10, 24\], 1000000000000000000000000)

### md:shortest(1000000000000000000000000, 0, ?N15)

- md:shortest(1000000000000000000000000, 0, 1000000000000000000000000)

### md:is(?X10, `pow(10, 25)`)

- md:is(10000000000000000000000000, `pow(10, 25)`)

### md:eval(`pow(10, 25)`, ?O15)

- md:eval(`pow(10, 25)`, 10000000000000000000000000)

### md:eval\_args(\[10, 25\], ?P15)

- md:eval\_args(\[10, 25\], \[10, 25\])

### md:apply(pow, \[10, 25\], ?Q15)

- md:apply(pow, \[10, 25\], 10000000000000000000000000)

### md:calculate(pow, \[10, 25\], ?R15)

- md:calculate(pow, \[10, 25\], 10000000000000000000000000)

### md:shortest(10000000000000000000000000, 0, ?S15)

- md:shortest(10000000000000000000000000, 0, 10000000000000000000000000)

### md:is(?X10, `pow(10, 26)`)

- md:is(100000000000000000000000000, `pow(10, 26)`)

### md:eval(`pow(10, 26)`, ?T15)

- md:eval(`pow(10, 26)`, 100000000000000000000000000)

### md:eval\_args(\[10, 26\], ?U15)

- md:eval\_args(\[10, 26\], \[10, 26\])

### md:apply(pow, \[10, 26\], ?V15)

- md:apply(pow, \[10, 26\], 100000000000000000000000000)

### md:calculate(pow, \[10, 26\], ?W15)

- md:calculate(pow, \[10, 26\], 100000000000000000000000000)

### md:shortest(100000000000000000000000000, 0, ?X15)

- md:shortest(100000000000000000000000000, 0, 100000000000000000000000000)

### md:is(?X10, `pow(10, 27)`)

- md:is(1000000000000000000000000000, `pow(10, 27)`)

### md:eval(`pow(10, 27)`, ?Y15)

- md:eval(`pow(10, 27)`, 1000000000000000000000000000)

### md:eval\_args(\[10, 27\], ?Z15)

- md:eval\_args(\[10, 27\], \[10, 27\])

### md:apply(pow, \[10, 27\], ?A16)

- md:apply(pow, \[10, 27\], 1000000000000000000000000000)

### md:calculate(pow, \[10, 27\], ?B16)

- md:calculate(pow, \[10, 27\], 1000000000000000000000000000)

### md:shortest(1000000000000000000000000000, 0, ?C16)

- md:shortest(1000000000000000000000000000, 0, 1000000000000000000000000000)

### md:sum(\[100, 1000, 10000, 100000\], ?D16)

- md:sum(\[100, 1000, 10000, 100000\], 111100)

### md:sum(\[100000\], ?D16)

- md:sum(\[100000\], 100000)

### md:sum(\[10000, 100000\], ?D16)

- md:sum(\[10000, 100000\], 110000)

### md:sum(\[100000, 1000000, 10000000000\], ?D16)

- md:sum(\[100000, 1000000, 10000000000\], 10001100000)

### md:sum(\[10000000, 1000000000000, 100000000000000000, 10000000000000000000\], ?D16)

- md:sum(\[10000000, 1000000000000, 100000000000000000, 10000000000000000000\], 10100001000010000000)

### md:sum(\[1000000000000, 1000000000000000000000\], ?D16)

- md:sum(\[1000000000000, 1000000000000000000000\], 1000000001000000000000)

### md:sum("\[\]", ?D16)

- md:sum("\[\]", 0)

### md:sum(\[10000000000000000000000000\], ?D16)

- md:sum(\[10000000000000000000000000\], 10000000000000000000000000)

### md:sum(\[100000000000\], ?D16)

- md:sum(\[100000000000\], 100000000000)

### md:sum(\[1000000000000000000, 10000000000000000000, 100000000000000000000, 1000000000000000000000\], ?D16)

- md:sum(\[1000000000000000000, 10000000000000000000, 100000000000000000000, 1000000000000000000000\], 1111000000000000000000)

### md:sum(\[100000000000000\], ?D16)

- md:sum(\[100000000000000\], 100000000000000)

### md:sum(\[10000000000000000000, 100000000000000000000, 1000000000000000000000000\], ?D16)

- md:sum(\[10000000000000000000, 100000000000000000000, 1000000000000000000000000\], 1000110000000000000000000)

### md:sum(\[100000000000000000000, 1000000000000000000000, 100000000000000000000000000, 1000000000000000000000000000\], ?D16)

- md:sum(\[100000000000000000000, 1000000000000000000000, 100000000000000000000000000, 1000000000000000000000000000\], 1100001100000000000000000000)

### md:sum(\[100000000000000000000\], ?D16)

- md:sum(\[100000000000000000000\], 100000000000000000000)

### md:sum(\[1000000000000000000000000000\], ?D16)

- md:sum(\[1000000000000000000000000000\], 1000000000000000000000000000)

### md:sum(\[100000000000000000000000\], ?D16)

- md:sum(\[100000000000000000000000\], 100000000000000000000000)

### md:sum(\[1000000000000000000000000\], ?D16)

- md:sum(\[1000000000000000000000000\], 1000000000000000000000000)

### md:sum(\[100000000000000000000000000\], ?D16)

- md:sum(\[100000000000000000000000000\], 100000000000000000000000000)

### md:added(\[100000000000000000000000000\], 0, none, ?E16)

- md:added(\[100000000000000000000000000\], 0, none, 100000000000000000000000000)

### md:run(sum, \[100000000000000000000000000\], ?F16, ?G16)

No answers.

### md:exactly(0, 100000000000000000000000000, ?H16)

- md:exactly(0, 100000000000000000000000000, 100000000000000000000000000)

### md:added("\[\]", 100000000000000000000000000, none, ?I16)

- md:added("\[\]", 100000000000000000000000000, none, 100000000000000000000000000)

### md:added(\[1000000000000000000000000\], 0, none, ?J16)

- md:added(\[1000000000000000000000000\], 0, none, 1000000000000000000000000)

### md:run(sum, \[1000000000000000000000000\], ?K16, ?L16)

No answers.

### md:exactly(0, 1000000000000000000000000, ?M16)

- md:exactly(0, 1000000000000000000000000, 1000000000000000000000000)

### md:added("\[\]", 1000000000000000000000000, none, ?N16)

- md:added("\[\]", 1000000000000000000000000, none, 1000000000000000000000000)

### md:added(\[100000000000000000000000\], 0, none, ?O16)

- md:added(\[100000000000000000000000\], 0, none, 100000000000000000000000)

### md:run(sum, \[100000000000000000000000\], ?P16, ?Q16)

No answers.

### md:exactly(0, 100000000000000000000000, ?R16)

- md:exactly(0, 100000000000000000000000, 100000000000000000000000)

### md:added("\[\]", 100000000000000000000000, none, ?S16)

- md:added("\[\]", 100000000000000000000000, none, 100000000000000000000000)

### md:added(\[1000000000000000000000000000\], 0, none, ?T16)

- md:added(\[1000000000000000000000000000\], 0, none, 1000000000000000000000000000)

### md:run(sum, \[1000000000000000000000000000\], ?U16, ?V16)

No answers.

### md:exactly(0, 1000000000000000000000000000, ?W16)

- md:exactly(0, 1000000000000000000000000000, 1000000000000000000000000000)

### md:added("\[\]", 1000000000000000000000000000, none, ?X16)

- md:added("\[\]", 1000000000000000000000000000, none, 1000000000000000000000000000)

### md:added(\[100000000000000000000\], 0, none, ?Y16)

- md:added(\[100000000000000000000\], 0, none, 100000000000000000000)

### md:run(sum, \[100000000000000000000\], ?Z16, ?A17)

No answers.

### md:exactly(0, 100000000000000000000, ?B17)

- md:exactly(0, 100000000000000000000, 100000000000000000000)

### md:added("\[\]", 100000000000000000000, none, ?C17)

- md:added("\[\]", 100000000000000000000, none, 100000000000000000000)

### md:added(\[100000000000000000000, 1000000000000000000000, 100000000000000000000000000, 1000000000000000000000000000\], 0, none, ?D17)

- md:added(\[100000000000000000000, 1000000000000000000000, 100000000000000000000000000, 1000000000000000000000000000\], 0, none, 1100001100000000000000000000)

### md:run(sum, \[100000000000000000000, 1000000000000000000000, 100000000000000000000000000, 1000000000000000000000000000\], ?E17, ?F17)

No answers.

### md:added(\[1000000000000000000000, 100000000000000000000000000, 1000000000000000000000000000\], 100000000000000000000, none, ?G17)

- md:added(\[1000000000000000000000, 100000000000000000000000000, 1000000000000000000000000000\], 100000000000000000000, none, 1100001100000000000000000000)

### md:run(sum, \[1000000000000000000000, 100000000000000000000000000, 1000000000000000000000000000\], ?H17, ?I17)

No answers.

### md:exactly(100000000000000000000, 1000000000000000000000, ?J17)

- md:exactly(100000000000000000000, 1000000000000000000000, 1100000000000000000000)

### md:added(\[100000000000000000000000000, 1000000000000000000000000000\], 1100000000000000000000, none, ?K17)

- md:added(\[100000000000000000000000000, 1000000000000000000000000000\], 1100000000000000000000, none, 1100001100000000000000000000)

### md:run(sum, \[100000000000000000000000000, 1000000000000000000000000000\], ?L17, ?M17)

No answers.

### md:exactly(1100000000000000000000, 100000000000000000000000000, ?N17)

- md:exactly(1100000000000000000000, 100000000000000000000000000, 100001100000000000000000000)

### md:added(\[1000000000000000000000000000\], 100001100000000000000000000, none, ?O17)

- md:added(\[1000000000000000000000000000\], 100001100000000000000000000, none, 1100001100000000000000000000)

### md:exactly(100001100000000000000000000, 1000000000000000000000000000, ?P17)

- md:exactly(100001100000000000000000000, 1000000000000000000000000000, 1100001100000000000000000000)

### md:added("\[\]", 1100001100000000000000000000, none, ?Q17)

- md:added("\[\]", 1100001100000000000000000000, none, 1100001100000000000000000000)

### md:added(\[10000000000000000000, 100000000000000000000, 1000000000000000000000000\], 0, none, ?R17)

- md:added(\[10000000000000000000, 100000000000000000000, 1000000000000000000000000\], 0, none, 1000110000000000000000000)

### md:run(sum, \[10000000000000000000, 100000000000000000000, 1000000000000000000000000\], ?S17, ?T17)

No answers.

### md:exactly(0, 10000000000000000000, ?U17)

- md:exactly(0, 10000000000000000000, 10000000000000000000)

### md:added(\[100000000000000000000, 1000000000000000000000000\], 10000000000000000000, none, ?V17)

- md:added(\[100000000000000000000, 1000000000000000000000000\], 10000000000000000000, none, 1000110000000000000000000)

### md:run(sum, \[100000000000000000000, 1000000000000000000000000\], ?W17, ?X17)

No answers.

### md:exactly(10000000000000000000, 100000000000000000000, ?Y17)

- md:exactly(10000000000000000000, 100000000000000000000, 110000000000000000000)

### md:added(\[1000000000000000000000000\], 110000000000000000000, none, ?Z17)

- md:added(\[1000000000000000000000000\], 110000000000000000000, none, 1000110000000000000000000)

### md:exactly(110000000000000000000, 1000000000000000000000000, ?A18)

- md:exactly(110000000000000000000, 1000000000000000000000000, 1000110000000000000000000)

### md:added("\[\]", 1000110000000000000000000, none, ?B18)

- md:added("\[\]", 1000110000000000000000000, none, 1000110000000000000000000)

### md:added(\[100000000000000\], 0, none, ?C18)

- md:added(\[100000000000000\], 0, none, 100000000000000)

### md:run(sum, \[100000000000000\], ?D18, ?E18)

No answers.

### md:exactly(0, 100000000000000, ?F18)

- md:exactly(0, 100000000000000, 100000000000000)

### md:added("\[\]", 100000000000000, none, ?G18)

- md:added("\[\]", 100000000000000, none, 100000000000000)

### md:added(\[1000000000000000000, 10000000000000000000, 100000000000000000000, 1000000000000000000000\], 0, none, ?H18)

- md:added(\[1000000000000000000, 10000000000000000000, 100000000000000000000, 1000000000000000000000\], 0, none, 1111000000000000000000)

### md:run(sum, \[1000000000000000000, 10000000000000000000, 100000000000000000000, 1000000000000000000000\], ?I18, ?J18)

No answers.

### md:exactly(0, 1000000000000000000, ?K18)

- md:exactly(0, 1000000000000000000, 1000000000000000000)

### md:added(\[10000000000000000000, 100000000000000000000, 1000000000000000000000\], 1000000000000000000, none, ?L18)

- md:added(\[10000000000000000000, 100000000000000000000, 1000000000000000000000\], 1000000000000000000, none, 1111000000000000000000)

### md:run(sum, \[10000000000000000000, 100000000000000000000, 1000000000000000000000\], ?M18, ?N18)

No answers.

### md:exactly(1000000000000000000, 10000000000000000000, ?O18)

- md:exactly(1000000000000000000, 10000000000000000000, 11000000000000000000)

### md:added(\[100000000000000000000, 1000000000000000000000\], 11000000000000000000, none, ?P18)

- md:added(\[100000000000000000000, 1000000000000000000000\], 11000000000000000000, none, 1111000000000000000000)

### md:run(sum, \[100000000000000000000, 1000000000000000000000\], ?Q18, ?R18)

No answers.

### md:exactly(11000000000000000000, 100000000000000000000, ?S18)

- md:exactly(11000000000000000000, 100000000000000000000, 111000000000000000000)

### md:added(\[1000000000000000000000\], 111000000000000000000, none, ?T18)

- md:added(\[1000000000000000000000\], 111000000000000000000, none, 1111000000000000000000)

### md:run(sum, \[1000000000000000000000\], ?U18, ?V18)

No answers.

### md:exactly(111000000000000000000, 1000000000000000000000, ?W18)

- md:exactly(111000000000000000000, 1000000000000000000000, 1111000000000000000000)

### md:added("\[\]", 1111000000000000000000, none, ?X18)

- md:added("\[\]", 1111000000000000000000, none, 1111000000000000000000)

### md:added(\[100000000000\], 0, none, ?Y18)

- md:added(\[100000000000\], 0, none, 100000000000)

### md:run(sum, \[100000000000\], ?Z18, ?A19)

No answers.

### md:exactly(0, 100000000000, ?B19)

- md:exactly(0, 100000000000, 100000000000)

### md:added("\[\]", 100000000000, none, ?C19)

- md:added("\[\]", 100000000000, none, 100000000000)

### md:added(\[10000000000000000000000000\], 0, none, ?D19)

- md:added(\[10000000000000000000000000\], 0, none, 10000000000000000000000000)

### md:run(sum, \[10000000000000000000000000\], ?E19, ?F19)

No answers.

### md:exactly(0, 10000000000000000000000000, ?G19)

- md:exactly(0, 10000000000000000000000000, 10000000000000000000000000)

### md:added("\[\]", 10000000000000000000000000, none, ?H19)

- md:added("\[\]", 10000000000000000000000000, none, 10000000000000000000000000)

### md:added("\[\]", 0, none, ?I19)

- md:added("\[\]", 0, none, 0)

### md:added(\[1000000000000, 1000000000000000000000\], 0, none, ?J19)

- md:added(\[1000000000000, 1000000000000000000000\], 0, none, 1000000001000000000000)

### md:run(sum, \[1000000000000, 1000000000000000000000\], ?K19, ?L19)

No answers.

### md:exactly(0, 1000000000000, ?M19)

- md:exactly(0, 1000000000000, 1000000000000)

### md:added(\[1000000000000000000000\], 1000000000000, none, ?N19)

- md:added(\[1000000000000000000000\], 1000000000000, none, 1000000001000000000000)

### md:exactly(1000000000000, 1000000000000000000000, ?O19)

- md:exactly(1000000000000, 1000000000000000000000, 1000000001000000000000)

### md:added("\[\]", 1000000001000000000000, none, ?P19)

- md:added("\[\]", 1000000001000000000000, none, 1000000001000000000000)

### md:added(\[10000000, 1000000000000, 100000000000000000, 10000000000000000000\], 0, none, ?Q19)

- md:added(\[10000000, 1000000000000, 100000000000000000, 10000000000000000000\], 0, none, 10100001000010000000)

### md:run(sum, \[10000000, 1000000000000, 100000000000000000, 10000000000000000000\], ?R19, ?S19)

No answers.

### md:exactly(0, 10000000, ?T19)

- md:exactly(0, 10000000, 10000000)

### md:added(\[1000000000000, 100000000000000000, 10000000000000000000\], 10000000, none, ?U19)

- md:added(\[1000000000000, 100000000000000000, 10000000000000000000\], 10000000, none, 10100001000010000000)

### md:run(sum, \[1000000000000, 100000000000000000, 10000000000000000000\], ?V19, ?W19)

No answers.

### md:exactly(10000000, 1000000000000, ?X19)

- md:exactly(10000000, 1000000000000, 1000010000000)

### md:added(\[100000000000000000, 10000000000000000000\], 1000010000000, none, ?Y19)

- md:added(\[100000000000000000, 10000000000000000000\], 1000010000000, none, 10100001000010000000)

### md:run(sum, \[100000000000000000, 10000000000000000000\], ?Z19, ?A20)

No answers.

### md:exactly(1000010000000, 100000000000000000, ?B20)

- md:exactly(1000010000000, 100000000000000000, 100001000010000000)

### md:added(\[10000000000000000000\], 100001000010000000, none, ?C20)

- md:added(\[10000000000000000000\], 100001000010000000, none, 10100001000010000000)

### md:run(sum, \[10000000000000000000\], ?D20, ?E20)

No answers.

### md:exactly(100001000010000000, 10000000000000000000, ?F20)

- md:exactly(100001000010000000, 10000000000000000000, 10100001000010000000)

### md:added("\[\]", 10100001000010000000, none, ?G20)

- md:added("\[\]", 10100001000010000000, none, 10100001000010000000)

### md:added(\[100000, 1000000, 10000000000\], 0, none, ?H20)

- md:added(\[100000, 1000000, 10000000000\], 0, none, 10001100000)

### md:run(sum, \[100000, 1000000, 10000000000\], ?I20, ?J20)

No answers.

### md:exactly(0, 100000, ?K20)

- md:exactly(0, 100000, 100000)

### md:added(\[1000000, 10000000000\], 100000, none, ?L20)

- md:added(\[1000000, 10000000000\], 100000, none, 10001100000)

### md:run(sum, \[1000000, 10000000000\], ?M20, ?N20)

No answers.

### md:exactly(100000, 1000000, ?O20)

- md:exactly(100000, 1000000, 1100000)

### md:added(\[10000000000\], 1100000, none, ?P20)

- md:added(\[10000000000\], 1100000, none, 10001100000)

### md:run(sum, \[10000000000\], ?Q20, ?R20)

No answers.

### md:exactly(1100000, 10000000000, ?S20)

- md:exactly(1100000, 10000000000, 10001100000)

### md:added("\[\]", 10001100000, none, ?T20)

- md:added("\[\]", 10001100000, none, 10001100000)

### md:added(\[10000, 100000\], 0, none, ?U20)

- md:added(\[10000, 100000\], 0, none, 110000)

### md:run(sum, \[10000, 100000\], ?V20, ?W20)

No answers.

### md:exactly(0, 10000, ?X20)

- md:exactly(0, 10000, 10000)

### md:added(\[100000\], 10000, none, ?Y20)

- md:added(\[100000\], 10000, none, 110000)

### md:run(sum, \[100000\], ?Z20, ?A21)

No answers.

### md:exactly(10000, 100000, ?B21)

- md:exactly(10000, 100000, 110000)

### md:added("\[\]", 110000, none, ?C21)

- md:added("\[\]", 110000, none, 110000)

### md:added(\[100000\], 0, none, ?D21)

- md:added(\[100000\], 0, none, 100000)

### md:added("\[\]", 100000, none, ?E21)

- md:added("\[\]", 100000, none, 100000)

### md:added(\[100, 1000, 10000, 100000\], 0, none, ?F21)

- md:added(\[100, 1000, 10000, 100000\], 0, none, 111100)

### md:run(sum, \[100, 1000, 10000, 100000\], ?G21, ?H21)

No answers.

### md:exactly(0, 100, ?I21)

- md:exactly(0, 100, 100)

### md:added(\[1000, 10000, 100000\], 100, none, ?J21)

- md:added(\[1000, 10000, 100000\], 100, none, 111100)

### md:run(sum, \[1000, 10000, 100000\], ?K21, ?L21)

No answers.

### md:exactly(100, 1000, ?M21)

- md:exactly(100, 1000, 1100)

### md:added(\[10000, 100000\], 1100, none, ?N21)

- md:added(\[10000, 100000\], 1100, none, 111100)

### md:exactly(1100, 10000, ?O21)

- md:exactly(1100, 10000, 11100)

### md:added(\[100000\], 11100, none, ?P21)

- md:added(\[100000\], 11100, none, 111100)

### md:exactly(11100, 100000, ?Q21)

- md:exactly(11100, 100000, 111100)

### md:added("\[\]", 111100, none, ?R21)

- md:added("\[\]", 111100, none, 111100)

### question 2(?S21, ?T21)

- question 2(red, 12)
- question 2(green, 8)
- question 2(blue, 5)
- question 2(yellow, 2)

### countries(?U21, ?V21)

- countries(red, 12)
- countries(green, 8)
- countries(blue, 5)
- countries(yellow, 2)

### colour(?W21)

- colour(red)
- colour(green)
- colour(blue)
- colour(yellow)

### coloured(?X21, red)

- coloured(Belgium, red)
- coloured(Italy, red)
- coloured(Denmark, red)
- coloured(Ireland, red)
- coloured(Greece, red)
- coloured(Spain, red)
- coloured(Sweden, red)
- coloured(Cyprus, red)
- coloured(Malta, red)
- coloured(Poland, red)
- coloured(Hungary, red)
- coloured(Estonia, red)

### md:count(\[Belgium, Cyprus, Denmark, Estonia, Greece, Hungary, Ireland, Italy, Malta, Poland, Spain, Sweden\], ?Y21)

- md:count(\[Belgium, Cyprus, Denmark, Estonia, Greece, Hungary, Ireland, Italy, Malta, Poland, Spain, Sweden\], 12)

### coloured(?X21, green)

- coloured(Netherlands, green)
- coloured(Luxembourg, green)
- coloured(Portugal, green)
- coloured(Austria, green)
- coloured(Finland, green)
- coloured(Latvia, green)
- coloured(Bulgaria, green)
- coloured(Croatia, green)

### md:count(\[Austria, Bulgaria, Croatia, Finland, Latvia, Luxembourg, Netherlands, Portugal\], ?Y21)

- md:count(\[Austria, Bulgaria, Croatia, Finland, Latvia, Luxembourg, Netherlands, Portugal\], 8)

### coloured(?X21, blue)

- coloured(France, blue)
- coloured(Czechia, blue)
- coloured(Slovenia, blue)
- coloured(Lithuania, blue)
- coloured(Romania, blue)

### md:count(\[Czechia, France, Lithuania, Romania, Slovenia\], ?Y21)

- md:count(\[Czechia, France, Lithuania, Romania, Slovenia\], 5)

### coloured(?X21, yellow)

- coloured(Germany, yellow)
- coloured(Slovakia, yellow)

### md:count(\[Germany, Slovakia\], ?Y21)

- md:count(\[Germany, Slovakia\], 2)

### check 1 holds(?Z21, ?A22)

- check 1 holds(Belgium, red)
- check 1 holds(Netherlands, green)
- check 1 holds(Luxembourg, green)
- check 1 holds(France, blue)
- check 1 holds(Germany, yellow)
- check 1 holds(Italy, red)
- check 1 holds(Denmark, red)
- check 1 holds(Ireland, red)
- check 1 holds(Greece, red)
- check 1 holds(Spain, red)
- check 1 holds(Portugal, green)
- check 1 holds(Austria, green)
- check 1 holds(Sweden, red)
- check 1 holds(Finland, green)
- check 1 holds(Cyprus, red)
- check 1 holds(Malta, red)
- check 1 holds(Poland, red)
- check 1 holds(Hungary, red)
- check 1 holds(Czechia, blue)
- check 1 holds(Slovakia, yellow)
- check 1 holds(Slovenia, blue)
- check 1 holds(Estonia, red)
- check 1 holds(Latvia, green)
- check 1 holds(Lithuania, blue)
- check 1 holds(Bulgaria, green)
- check 1 holds(Romania, blue)
- check 1 holds(Croatia, green)

### clash(Belgium)

No.

### md:count("\[\]", ?B22)

- md:count("\[\]", 0)

### md:compare(eq, 0, 0)

Yes.

### md:order(0, 0, ?C22)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?D22)

- md:srl\_compare(0, 0, "=")

### clash(Netherlands)

No.

### clash(Luxembourg)

No.

### clash(France)

No.

### clash(Germany)

No.

### clash(Italy)

No.

### clash(Denmark)

No.

### clash(Ireland)

No.

### clash(Greece)

No.

### clash(Spain)

No.

### clash(Portugal)

No.

### clash(Austria)

No.

### clash(Sweden)

No.

### clash(Finland)

No.

### clash(Cyprus)

No.

### clash(Malta)

No.

### clash(Poland)

No.

### clash(Hungary)

No.

### clash(Czechia)

No.

### clash(Slovakia)

No.

### clash(Slovenia)

No.

### clash(Estonia)

No.

### clash(Latvia)

No.

### clash(Lithuania)

No.

### clash(Bulgaria)

No.

### clash(Romania)

No.

### clash(Croatia)

No.

### coloured(Belgium, ?E22)

- coloured(Belgium, red)

### coloured(Netherlands, red)

No.

### coloured(Luxembourg, red)

No.

### coloured(France, red)

No.

### coloured(Germany, red)

No.

### coloured(Netherlands, ?E22)

- coloured(Netherlands, green)

### coloured(Germany, green)

No.

### coloured(Luxembourg, ?E22)

- coloured(Luxembourg, green)

### coloured(France, green)

No.

### coloured(France, ?E22)

- coloured(France, blue)

### coloured(Germany, blue)

No.

### coloured(Italy, blue)

No.

### coloured(Spain, blue)

No.

### coloured(Germany, ?E22)

- coloured(Germany, yellow)

### coloured(Denmark, yellow)

No.

### coloured(Austria, yellow)

No.

### coloured(Poland, yellow)

No.

### coloured(Czechia, yellow)

No.

### coloured(Italy, ?E22)

- coloured(Italy, red)

### coloured(Austria, red)

No.

### coloured(Slovenia, red)

No.

### coloured(Greece, ?E22)

- coloured(Greece, red)

### coloured(Bulgaria, red)

No.

### coloured(Spain, ?E22)

- coloured(Spain, red)

### coloured(Portugal, red)

No.

### coloured(Austria, ?E22)

- coloured(Austria, green)

### coloured(Hungary, green)

No.

### coloured(Czechia, green)

No.

### coloured(Slovakia, green)

No.

### coloured(Slovenia, green)

No.

### coloured(Sweden, ?E22)

- coloured(Sweden, red)

### coloured(Finland, red)

No.

### coloured(Poland, ?E22)

- coloured(Poland, red)

### coloured(Czechia, red)

No.

### coloured(Slovakia, red)

No.

### coloured(Lithuania, red)

No.

### coloured(Hungary, ?E22)

- coloured(Hungary, red)

### coloured(Romania, red)

No.

### coloured(Croatia, red)

No.

### coloured(Czechia, ?E22)

- coloured(Czechia, blue)

### coloured(Slovakia, blue)

No.

### coloured(Slovenia, ?E22)

- coloured(Slovenia, blue)

### coloured(Croatia, blue)

No.

### coloured(Estonia, ?E22)

- coloured(Estonia, red)

### coloured(Latvia, red)

No.

### coloured(Latvia, ?E22)

- coloured(Latvia, green)

### coloured(Lithuania, green)

No.

### coloured(Bulgaria, ?E22)

- coloured(Bulgaria, green)

### coloured(Romania, green)

No.

### check 1 fails(?F22, ?G22)

No answers.

### check 1 holds(Belgium, red)

Yes.

### check 1 holds(Netherlands, green)

Yes.

### check 1 holds(Luxembourg, green)

Yes.

### check 1 holds(France, blue)

Yes.

### check 1 holds(Germany, yellow)

Yes.

### check 1 holds(Italy, red)

Yes.

### check 1 holds(Denmark, red)

Yes.

### check 1 holds(Ireland, red)

Yes.

### check 1 holds(Greece, red)

Yes.

### check 1 holds(Spain, red)

Yes.

### check 1 holds(Portugal, green)

Yes.

### check 1 holds(Austria, green)

Yes.

### check 1 holds(Sweden, red)

Yes.

### check 1 holds(Finland, green)

Yes.

### check 1 holds(Cyprus, red)

Yes.

### check 1 holds(Malta, red)

Yes.

### check 1 holds(Poland, red)

Yes.

### check 1 holds(Hungary, red)

Yes.

### check 1 holds(Czechia, blue)

Yes.

### check 1 holds(Slovakia, yellow)

Yes.

### check 1 holds(Slovenia, blue)

Yes.

### check 1 holds(Estonia, red)

Yes.

### check 1 holds(Latvia, green)

Yes.

### check 1 holds(Lithuania, blue)

Yes.

### check 1 holds(Bulgaria, green)

Yes.

### check 1 holds(Romania, blue)

Yes.

### check 1 holds(Croatia, green)

Yes.

### check 2 holds(?H22, ?I22)

- check 2 holds(1, Belgium)
- check 2 holds(2, Netherlands)
- check 2 holds(3, Luxembourg)
- check 2 holds(4, France)
- check 2 holds(5, Germany)
- check 2 holds(6, Italy)
- check 2 holds(7, Denmark)
- check 2 holds(8, Ireland)
- check 2 holds(9, Greece)
- check 2 holds(10, Spain)
- check 2 holds(11, Portugal)
- check 2 holds(12, Austria)
- check 2 holds(13, Sweden)
- check 2 holds(14, Finland)
- check 2 holds(15, Cyprus)
- check 2 holds(16, Malta)
- check 2 holds(17, Poland)
- check 2 holds(18, Hungary)
- check 2 holds(19, Czechia)
- check 2 holds(20, Slovakia)
- check 2 holds(21, Slovenia)
- check 2 holds(22, Estonia)
- check 2 holds(23, Latvia)
- check 2 holds(24, Lithuania)
- check 2 holds(25, Bulgaria)
- check 2 holds(26, Romania)
- check 2 holds(27, Croatia)

### md:count(\[red\], ?J22)

- md:count(\[red\], 1)

### md:compare(eq, 1, 1)

Yes.

### md:order(1, 1, ?K22)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?L22)

- md:srl\_compare(1, 1, "=")

### md:count(\[green\], ?J22)

- md:count(\[green\], 1)

### md:count(\[blue\], ?J22)

- md:count(\[blue\], 1)

### md:count(\[yellow\], ?J22)

- md:count(\[yellow\], 1)

### coloured(Denmark, ?M22)

- coloured(Denmark, red)

### coloured(Ireland, ?M22)

- coloured(Ireland, red)

### coloured(Portugal, ?M22)

- coloured(Portugal, green)

### coloured(Finland, ?M22)

- coloured(Finland, green)

### coloured(Cyprus, ?M22)

- coloured(Cyprus, red)

### coloured(Malta, ?M22)

- coloured(Malta, red)

### coloured(Slovakia, ?M22)

- coloured(Slovakia, yellow)

### coloured(Lithuania, ?M22)

- coloured(Lithuania, blue)

### coloured(Romania, ?M22)

- coloured(Romania, blue)

### coloured(Croatia, ?M22)

- coloured(Croatia, green)

### check 2 fails(?N22, ?O22)

No answers.

### check 2 holds(1, Belgium)

Yes.

### check 2 holds(2, Netherlands)

Yes.

### check 2 holds(3, Luxembourg)

Yes.

### check 2 holds(4, France)

Yes.

### check 2 holds(5, Germany)

Yes.

### check 2 holds(6, Italy)

Yes.

### check 2 holds(7, Denmark)

Yes.

### check 2 holds(8, Ireland)

Yes.

### check 2 holds(9, Greece)

Yes.

### check 2 holds(10, Spain)

Yes.

### check 2 holds(11, Portugal)

Yes.

### check 2 holds(12, Austria)

Yes.

### check 2 holds(13, Sweden)

Yes.

### check 2 holds(14, Finland)

Yes.

### check 2 holds(15, Cyprus)

Yes.

### check 2 holds(16, Malta)

Yes.

### check 2 holds(17, Poland)

Yes.

### check 2 holds(18, Hungary)

Yes.

### check 2 holds(19, Czechia)

Yes.

### check 2 holds(20, Slovakia)

Yes.

### check 2 holds(21, Slovenia)

Yes.

### check 2 holds(22, Estonia)

Yes.

### check 2 holds(23, Latvia)

Yes.

### check 2 holds(24, Lithuania)

Yes.

### check 2 holds(25, Bulgaria)

Yes.

### check 2 holds(26, Romania)

Yes.

### check 2 holds(27, Croatia)

Yes.

### coloured(Belgium, red)

Yes.

### coloured(Germany, yellow)

Yes.

### countries(red, 12)

Yes.

### countries(green, 8)

Yes.

### countries(blue, 5)

Yes.

### countries(yellow, 2)

Yes.

### md:added(\[100000000000000000000000000\], 0, none, 100000000000000000000000000)

Yes.

### md:added("\[\]", 100000000000000000000000000, none, 100000000000000000000000000)

Yes.

### md:added(\[1000000000000000000000000\], 0, none, 1000000000000000000000000)

Yes.

### md:added("\[\]", 1000000000000000000000000, none, 1000000000000000000000000)

Yes.

### md:added(\[100000000000000000000000\], 0, none, 100000000000000000000000)

Yes.

### md:added("\[\]", 100000000000000000000000, none, 100000000000000000000000)

Yes.

### md:added(\[1000000000000000000000000000\], 0, none, 1000000000000000000000000000)

Yes.

### md:added("\[\]", 1000000000000000000000000000, none, 1000000000000000000000000000)

Yes.

### md:added(\[100000000000000000000\], 0, none, 100000000000000000000)

Yes.

### md:added("\[\]", 100000000000000000000, none, 100000000000000000000)

Yes.

### md:added(\[100000000000000000000, 1000000000000000000000, 100000000000000000000000000, 1000000000000000000000000000\], 0, none, 1100001100000000000000000000)

Yes.

### md:added(\[1000000000000000000000, 100000000000000000000000000, 1000000000000000000000000000\], 100000000000000000000, none, 1100001100000000000000000000)

Yes.

### md:added(\[100000000000000000000000000, 1000000000000000000000000000\], 1100000000000000000000, none, 1100001100000000000000000000)

Yes.

### md:added(\[1000000000000000000000000000\], 100001100000000000000000000, none, 1100001100000000000000000000)

Yes.

### md:added("\[\]", 1100001100000000000000000000, none, 1100001100000000000000000000)

Yes.

### md:added(\[10000000000000000000, 100000000000000000000, 1000000000000000000000000\], 0, none, 1000110000000000000000000)

Yes.

### md:added(\[100000000000000000000, 1000000000000000000000000\], 10000000000000000000, none, 1000110000000000000000000)

Yes.

### md:added(\[1000000000000000000000000\], 110000000000000000000, none, 1000110000000000000000000)

Yes.

### md:added("\[\]", 1000110000000000000000000, none, 1000110000000000000000000)

Yes.

### md:added(\[100000000000000\], 0, none, 100000000000000)

Yes.

### md:added("\[\]", 100000000000000, none, 100000000000000)

Yes.

### md:added(\[1000000000000000000, 10000000000000000000, 100000000000000000000, 1000000000000000000000\], 0, none, 1111000000000000000000)

Yes.

### md:added(\[10000000000000000000, 100000000000000000000, 1000000000000000000000\], 1000000000000000000, none, 1111000000000000000000)

Yes.

### md:added(\[100000000000000000000, 1000000000000000000000\], 11000000000000000000, none, 1111000000000000000000)

Yes.

### md:added(\[1000000000000000000000\], 111000000000000000000, none, 1111000000000000000000)

Yes.

### md:added("\[\]", 1111000000000000000000, none, 1111000000000000000000)

Yes.

### md:added(\[100000000000\], 0, none, 100000000000)

Yes.

### md:added("\[\]", 100000000000, none, 100000000000)

Yes.

### md:added(\[10000000000000000000000000\], 0, none, 10000000000000000000000000)

Yes.

### md:added("\[\]", 10000000000000000000000000, none, 10000000000000000000000000)

Yes.

### md:added("\[\]", 0, none, 0)

Yes.

### md:added(\[1000000000000, 1000000000000000000000\], 0, none, 1000000001000000000000)

Yes.

### md:added(\[1000000000000000000000\], 1000000000000, none, 1000000001000000000000)

Yes.

### md:added("\[\]", 1000000001000000000000, none, 1000000001000000000000)

Yes.

### md:added(\[10000000, 1000000000000, 100000000000000000, 10000000000000000000\], 0, none, 10100001000010000000)

Yes.

### md:added(\[1000000000000, 100000000000000000, 10000000000000000000\], 10000000, none, 10100001000010000000)

Yes.

### md:added(\[100000000000000000, 10000000000000000000\], 1000010000000, none, 10100001000010000000)

Yes.

### md:added(\[10000000000000000000\], 100001000010000000, none, 10100001000010000000)

Yes.

### md:added("\[\]", 10100001000010000000, none, 10100001000010000000)

Yes.

### md:added(\[100000, 1000000, 10000000000\], 0, none, 10001100000)

Yes.

### md:added(\[1000000, 10000000000\], 100000, none, 10001100000)

Yes.

### md:added(\[10000000000\], 1100000, none, 10001100000)

Yes.

### md:added("\[\]", 10001100000, none, 10001100000)

Yes.

### md:added(\[10000, 100000\], 0, none, 110000)

Yes.

### md:added(\[100000\], 10000, none, 110000)

Yes.

### md:added("\[\]", 110000, none, 110000)

Yes.

### md:added(\[100000\], 0, none, 100000)

Yes.

### md:added("\[\]", 100000, none, 100000)

Yes.

### md:added(\[100, 1000, 10000, 100000\], 0, none, 111100)

Yes.

### md:added(\[1000, 10000, 100000\], 100, none, 111100)

Yes.

### md:added(\[10000, 100000\], 1100, none, 111100)

Yes.

### md:added(\[100000\], 11100, none, 111100)

Yes.

### md:added("\[\]", 111100, none, 111100)

Yes.
