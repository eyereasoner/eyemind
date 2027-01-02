<!-- The puzzle with five houses in a row. Shows how a large search becomes small when each rule uses the clues as soon as it
     can, and `not in` for houses that are taken. -->

# Who owns the zebra?

Five houses stand in a row, numbered from left to right. Every colour, person, pet, drink and brand lives in **one house only**.

## Facts

- house(1)
- house(2)
- house(3)
- house(4)
- house(5)

- beside(1, 2)
- beside(2, 1)
- beside(2, 3)
- beside(3, 2)
- beside(3, 4)
- beside(4, 3)
- beside(4, 5)
- beside(5, 4)

## Rules

Green is just to the right of ivory. The Norwegian lives in the first house, next to the blue one.

### colours(?red, ?green, ?ivory, ?yellow, ?blue) if

- beside(1, ?blue)
- house(?ivory)
- ?ivory != ?blue
- ?green = ?ivory + 1
- house(?green)
- ?green != ?blue
- house(?red)
- ?red not in (?green, ?ivory, ?blue)
- house(?yellow)
- ?yellow not in (?red, ?green, ?ivory, ?blue)

The person from England lives in the red house. The other people take the houses that are left.

### people(?english, ?spanish, ?ukrainian, 1, ?japanese) if

- colours(?english, ?green, ?ivory, ?yellow, ?blue)
- ?english != 1
- house(?spanish)
- ?spanish not in (1, ?english)
- house(?ukrainian)
- ?ukrainian not in (1, ?english, ?spanish)
- house(?japanese)
- ?japanese not in (1, ?english, ?spanish, ?ukrainian)

Coffee is for the green house, tea for the Ukrainian person, and milk for the middle house.

### drinks((?english, ?coffee, ?ivory, ?yellow, ?blue), (?english, ?spanish, ?tea, ?norwegian, ?japanese), (?coffee, ?tea, 3, ?juice, ?water)) if

- colours(?english, ?coffee, ?ivory, ?yellow, ?blue)
- people(?english, ?spanish, ?tea, ?norwegian, ?japanese)
- ?coffee != 3
- ?tea not in (3, ?coffee)
- house(?juice)
- ?juice not in (3, ?coffee, ?tea)
- house(?water)
- ?water not in (3, ?coffee, ?tea, ?juice)

Kools are for the yellow house, Lucky Strike goes with orange juice, and Parliaments are for the Japanese person.

### brands((?english, ?spanish, ?ukrainian, ?norwegian, ?parliaments), (?coffee, ?tea, ?milk, ?lucky, ?water), (?gold, ?kools, ?chesterfields, ?lucky, ?parliaments)) if

- drinks((?red, ?green, ?ivory, ?kools, ?blue), (?english, ?spanish, ?ukrainian, ?norwegian, ?parliaments), (?coffee, ?tea, ?milk, ?lucky, ?water))
- ?kools not in (?lucky, ?parliaments)
- ?lucky != ?parliaments
- house(?gold)
- ?gold not in (?kools, ?lucky, ?parliaments)
- house(?chesterfields)
- ?chesterfields not in (?gold, ?kools, ?lucky, ?parliaments)

The dog lives with the Spanish person, and the snails with who smokes Old Gold. The fox is next to Chesterfields, and the horse next to Kools.

### street((?english, ?dog, ?ukrainian, ?norwegian, ?japanese), ?drinks, (?dog, ?snail, ?fox, ?horse, ?zebra)) if

- brands((?english, ?dog, ?ukrainian, ?norwegian, ?japanese), ?drinks, (?snail, ?kools, ?chesterfields, ?lucky, ?parliaments))
- ?dog != ?snail
- beside(?chesterfields, ?fox)
- ?fox not in (?dog, ?snail)
- beside(?kools, ?horse)
- ?horse not in (?dog, ?snail, ?fox)
- house(?zebra)
- ?zebra not in (?dog, ?snail, ?fox, ?horse)

Names for the answer.

### lives((?a, ?b, ?c, ?d, ?e), English, ?a) if

- street((?a, ?b, ?c, ?d, ?e), ?drinks, ?pets)

### lives((?a, ?b, ?c, ?d, ?e), Spanish, ?b) if

- street((?a, ?b, ?c, ?d, ?e), ?drinks, ?pets)

### lives((?a, ?b, ?c, ?d, ?e), Ukrainian, ?c) if

- street((?a, ?b, ?c, ?d, ?e), ?drinks, ?pets)

### lives((?a, ?b, ?c, ?d, ?e), Norwegian, ?d) if

- street((?a, ?b, ?c, ?d, ?e), ?drinks, ?pets)

### lives((?a, ?b, ?c, ?d, ?e), Japanese, ?e) if

- street((?a, ?b, ?c, ?d, ?e), ?drinks, ?pets)

### answer(?water, ?zebra) if

- street(?people, (?coffee, ?tea, ?milk, ?juice, ?glass), (?dog, ?snail, ?fox, ?horse, ?stripes))
- lives(?people, ?water, ?glass)
- lives(?people, ?zebra, ?stripes)

## Questions

- answer(?water, ?zebra)
- street(?people, ?drinks, ?pets)

## Checks

There is only one street that fits, and no house is used twice.

### street(?people, ?drinks, ?pets) only if

- count(street(?a, ?b, ?c)) = 1
- 1 in ?pets
- 2 in ?pets
- 3 in ?pets
- 4 in ?pets
- 5 in ?pets

## Expectations

- [x] answer(Norwegian, Japanese)
- [ ] answer(English, English)
- [x] street((3, 4, 2, 1, 5), (5, 2, 3, 4, 1), (4, 3, 1, 2, 5))
