# Four colours for the EU map in Logic Markdown

*Colour the 27 countries of the European Union with four colours.*

[four-color-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/four-color-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/four-color-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/four-color-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/four-color-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=four-color-md)

## The question

Can the 27 member states of the European Union be coloured red, green,
blue and yellow so that no two countries sharing a land border have the
same colour? And is it enough to go through the list once, and to give each country the first colour that is free?

## Intuitive answer

Yes, and even two yellow countries are enough. Colour the map one country at a time, and give each the first colour
that no neighbour has. With this list you never get stuck. That is a bit of luck: in another order you may have to go back and change
your last choice. Germany sits between so many neighbours that red, green and blue are used up when its turn comes.

## Historical background

Kenneth Appel and Wolfgang Haken announced in 1976 that every planar map
can be coloured with four colours, and published the proof in two parts in
the Illinois Journal of Mathematics in 1977. Its reducibility part checked
configurations one by one by computer, in over a thousand hours. This
page makes a much smaller claim, about one map: it gives
a colouring, and the proof checker confirms every step.
[Appel and Haken, Every Planar Map Is Four Colorable. Part I: Discharging](https://doi.org/10.1215/ijm/1256049011) ·
[Four color theorem](https://en.wikipedia.org/wiki/Four_color_theorem)

## What we tell eyemind

Each of the four rules tries one colour, and looks at what is gone. So for each country exactly one rule works.

```markdown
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
```

## What eyemind concludes

```text
### coloured(?country, ?colour)

- coloured(Austria, green)
- coloured(Belgium, red)
- coloured(Bulgaria, green)
- coloured(Croatia, green)
- coloured(Cyprus, red)
- coloured(Czechia, blue)
- coloured(Denmark, red)
- coloured(Estonia, red)
- coloured(Finland, green)
- coloured(France, blue)
- coloured(Germany, yellow)
- coloured(Greece, red)
- coloured(Hungary, red)
- coloured(Ireland, red)
- coloured(Italy, red)
- coloured(Latvia, green)
- coloured(Lithuania, blue)
- coloured(Luxembourg, green)
- coloured(Malta, red)
- coloured(Netherlands, green)
- coloured(Poland, red)
- coloured(Portugal, green)
- coloured(Romania, blue)
- coloured(Slovakia, yellow)
- coloured(Slovenia, blue)
- coloured(Spain, red)
- coloured(Sweden, red)

### countries(?colour, ?number)

- countries(blue, 5)
- countries(green, 8)
- countries(red, 12)
- countries(yellow, 2)
```

All 27 countries have a colour. Only Germany and Slovakia are yellow: red, green and blue were gone when their turn came.

## What the proof establishes

The verdict is **checked**. The proof has one step for each country. The first check looks at all the borders again.

## Try it

```sh
node bin/eyemind.js examples/four-color-md.md
node bin/eyemind.js --prove-and-check --to md examples/four-color-md.md
```

Put `- border(Ireland, Malta)` at the end of the borders. Ireland and Malta are no neighbours, of course. Malta becomes green, and the rest stays as it is.
