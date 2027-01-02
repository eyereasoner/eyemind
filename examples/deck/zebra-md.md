# Zebra in Logic Markdown

*Fifteen clues, five houses, and one owner of a zebra.*

[zebra-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/zebra-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/zebra-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/zebra-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/zebra-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=zebra-md)

## The question

Five houses stand in a row. Each has its own colour, and its owner has a
nationality, a pet, a favourite drink and a brand of cigarettes. Fifteen
clues follow (the first is simply "there are five houses"), such as:

- The Englishman lives in the red house.
- The green house is immediately to the right of the ivory house.
- Milk is drunk in the middle house.

**Who drinks water, and who owns the zebra?**

## Intuitive answer

The Norwegian drinks water and the Japanese owns the zebra. Draw five empty houses and fill in the clues. Each clue
leaves fewer places for the next. When two clues clash, go back and put one elsewhere. In the end there is only one
way to fill the street.

## Historical background

This puzzle, often called *Einstein's riddle*, appeared in *Life International*
on 17 December 1962. The published puzzle's two questions are who drinks water
and who owns the zebra. That pair identifies the version used here.
[Original printing reproduced by Dylan and John Vassberg](https://www.researchgate.net/publication/341189675)

## What we tell eyemind

Each rule fills in one kind of thing, and uses its clues at once. What does not fit never reaches the next rule.

```markdown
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
```

## What eyemind concludes

```text
### answer(?water, ?zebra)

- answer(Norwegian, Japanese)

### street(?people, ?drinks, ?pets)

- street((3, 4, 2, 1, 5), (5, 2, 3, 4, 1), (4, 3, 1, 2, 5))
```

Water is for the Norwegian person in house 1, and the zebra lives in house 5, with the Japanese person. The lists give house numbers, in the order of the rules.

## What the proof establishes

The verdict is **checked**. The checker confirms the complete list of possibilities after each rule. In the end one street is left.

## Try it

```sh
node bin/eyemind.js examples/zebra-md.md
node bin/eyemind.js --prove-and-check --to md examples/zebra-md.md
```

Take the clue about the horse away: change `beside(?kools, ?horse)` to `house(?horse)`, and remove the expectations. The check then reports that there is more than one street.
