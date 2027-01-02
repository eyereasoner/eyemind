<!-- A map of 27 countries. Shows a counted rule that colours one country after another, and large numbers that remember, digit by digit, which
     colours are no longer free. -->

# Are four colours enough for Europe?

Neighbours need different colours. Take the countries **one by one**, and give each the first colour that is still free.

## Facts

- country(1, Belgium)
- country(2, Netherlands)
- country(3, Luxembourg)
- country(4, France)
- country(5, Germany)
- country(6, Italy)
- country(7, Denmark)
- country(8, Ireland)
- country(9, Greece)
- country(10, Spain)
- country(11, Portugal)
- country(12, Austria)
- country(13, Sweden)
- country(14, Finland)
- country(15, Cyprus)
- country(16, Malta)
- country(17, Poland)
- country(18, Hungary)
- country(19, Czechia)
- country(20, Slovakia)
- country(21, Slovenia)
- country(22, Estonia)
- country(23, Latvia)
- country(24, Lithuania)
- country(25, Bulgaria)
- country(26, Romania)
- country(27, Croatia)

Each border once, with the country that comes first in the list in front.

- border(Belgium, Netherlands)
- border(Belgium, Luxembourg)
- border(Belgium, France)
- border(Belgium, Germany)
- border(Netherlands, Germany)
- border(Luxembourg, France)
- border(Luxembourg, Germany)
- border(France, Germany)
- border(France, Italy)
- border(France, Spain)
- border(Germany, Denmark)
- border(Germany, Austria)
- border(Germany, Poland)
- border(Germany, Czechia)
- border(Italy, Austria)
- border(Italy, Slovenia)
- border(Greece, Bulgaria)
- border(Spain, Portugal)
- border(Austria, Hungary)
- border(Austria, Czechia)
- border(Austria, Slovakia)
- border(Austria, Slovenia)
- border(Sweden, Finland)
- border(Poland, Czechia)
- border(Poland, Slovakia)
- border(Poland, Lithuania)
- border(Hungary, Slovakia)
- border(Hungary, Slovenia)
- border(Hungary, Romania)
- border(Hungary, Croatia)
- border(Czechia, Slovakia)
- border(Slovenia, Croatia)
- border(Estonia, Latvia)
- border(Latvia, Lithuania)
- border(Bulgaria, Romania)

- first(1)

## Rules

### colour(red) if

- first(1)

### colour(green) if

- first(1)

### colour(blue) if

- first(1)

### colour(yellow) if

- first(1)

Every country has its own digit in a large number: 10, 100, 1000 and so on. Put a 1 at the digit of each neighbour that still has to come.

### digit(?country, ?digit) if

- country(?number, ?country)
- ?digit = 10 ^ ?number

### ones(?country, ?ones) if

- country(?number, ?country)
- ?ones = sum(?digit for border(?country, ?other), digit(?other, ?digit))

Keep four such numbers, one for each colour. A digit tells how many neighbours of that country have the colour already.

### map(0, none, 0, 0, 0, 0) if

- first(1)

Red if its digit there is 0, else green, else blue, else yellow.

### map(?next, red, ?more, ?green, ?blue, ?yellow) if

- map(?n, ?last, ?red, ?green, ?blue, ?yellow)
- country(?number, ?country)
- digit(?country, ?digit)
- ones(?country, ?ones)
- ?next = ?n + 1
- ?next <= 27
- ?number = ?next
- mod(?red, 10 * ?digit) < ?digit
- ?more = ?red + ?ones

### map(?next, green, ?red, ?more, ?blue, ?yellow) if

- map(?n, ?last, ?red, ?green, ?blue, ?yellow)
- country(?number, ?country)
- digit(?country, ?digit)
- ones(?country, ?ones)
- ?next = ?n + 1
- ?next <= 27
- ?number = ?next
- mod(?red, 10 * ?digit) >= ?digit
- mod(?green, 10 * ?digit) < ?digit
- ?more = ?green + ?ones

### map(?next, blue, ?red, ?green, ?more, ?yellow) if

- map(?n, ?last, ?red, ?green, ?blue, ?yellow)
- country(?number, ?country)
- digit(?country, ?digit)
- ones(?country, ?ones)
- ?next = ?n + 1
- ?next <= 27
- ?number = ?next
- mod(?red, 10 * ?digit) >= ?digit
- mod(?green, 10 * ?digit) >= ?digit
- mod(?blue, 10 * ?digit) < ?digit
- ?more = ?blue + ?ones

### map(?next, yellow, ?red, ?green, ?blue, ?more) if

- map(?n, ?last, ?red, ?green, ?blue, ?yellow)
- country(?number, ?country)
- digit(?country, ?digit)
- ones(?country, ?ones)
- ?next = ?n + 1
- ?next <= 27
- ?number = ?next
- mod(?red, 10 * ?digit) >= ?digit
- mod(?green, 10 * ?digit) >= ?digit
- mod(?blue, 10 * ?digit) >= ?digit
- mod(?yellow, 10 * ?digit) < ?digit
- ?more = ?yellow + ?ones

### coloured(?country, ?colour) if

- country(?number, ?country)
- map(?number, ?colour, ?red, ?green, ?blue, ?yellow)

### countries(?colour, ?number) if

- colour(?colour)
- ?number = count(coloured(?country, ?colour))

For the check: neighbours with one colour.

### clash(?country) if

- border(?country, ?other)
- coloured(?country, ?colour)
- coloured(?other, ?colour)

## Questions

- coloured(?country, ?colour)
- countries(?colour, ?number)

## Checks

No neighbour has the same colour.

### coloured(?country, ?colour) only if

- count(clash(?country)) = 0

Every country has one colour.

### country(?number, ?country) only if

- count(coloured(?country, ?colour)) = 1

## Expectations

- [x] coloured(Belgium, red)
- [x] coloured(Germany, yellow)
- [x] countries(red, 12)
- [x] countries(green, 8)
- [x] countries(blue, 5)
- [x] countries(yellow, 2)
