<!-- Packets of seven bits, of which three are for checking. Shows how three counts of ones give the place of a wrong bit, and how the packet
     is repaired. -->

# Which bit flipped?

Seven bits arrive, and one of them may be wrong. Three checks tell not only **that**, but also **where**.

## Facts

- received(damaged, (1, 0, 1, 1, 1, 1, 0))
- received(intact, (1, 0, 1, 1, 0, 1, 0))
- received("last bit", (0, 0, 0, 0, 0, 0, 1))

Each check looks at four places, and its number of ones should be even.

- looks(1, 1)
- looks(1, 3)
- looks(1, 5)
- looks(1, 7)
- looks(2, 2)
- looks(2, 3)
- looks(2, 6)
- looks(2, 7)
- looks(4, 4)
- looks(4, 5)
- looks(4, 6)
- looks(4, 7)

## Rules

Take the packet apart.

### rest(?name, ?bits) if

- received(?name, ?bits)

### rest(?name, ?others) if

- rest(?name, (?first, ...?others))

### bit(?name, ?place, ?bit) if

- rest(?name, (?bit, ...?others))
- ?place = 7 - length(?others)

A check is 1 when it sees an odd number of ones.

### one(?name, ?check, ?place) if

- looks(?check, ?place)
- bit(?name, ?place, 1)

### odd(?name, ?check, ?odd) if

- received(?name, ?bits)
- looks(?check, ?check)
- ?odd = mod(count(one(?name, ?check, ?place)), 2)

Add the numbers of the odd checks. That is the place of the wrong bit, and 0 means that all is well.

### wrong(?name, ?place) if

- odd(?name, 1, ?a)
- odd(?name, 2, ?b)
- odd(?name, 4, ?c)
- ?place = ?a + 2 * ?b + 4 * ?c

Turn that bit around and keep the others.

### right(?name, ?place, ?bit) if

- wrong(?name, ?place)
- bit(?name, ?place, ?old)
- ?bit = 1 - ?old

### right(?name, ?place, ?bit) if

- bit(?name, ?place, ?bit)
- wrong(?name, ?other)
- ?other != ?place

### repaired(?name, (?a, ?b, ?c, ?d, ?e, ?f, ?g)) if

- right(?name, 1, ?a)
- right(?name, 2, ?b)
- right(?name, 3, ?c)
- right(?name, 4, ?d)
- right(?name, 5, ?e)
- right(?name, 6, ?f)
- right(?name, 7, ?g)

The message itself is at places 3, 5, 6 and 7.

### message(?name, (?c, ?e, ?f, ?g)) if

- repaired(?name, (?a, ?b, ?c, ?d, ?e, ?f, ?g))

## Questions

- wrong(?name, ?place)
- repaired(?name, ?bits)
- message(?name, ?bits)

## Checks

After the repair each check sees an even number of ones.

### repaired(?name, (?a, ?b, ?c, ?d, ?e, ?f, ?g)) only if

- mod(?a + ?c + ?e + ?g, 2) = 0
- mod(?b + ?c + ?f + ?g, 2) = 0
- mod(?d + ?e + ?f + ?g, 2) = 0

## Expectations

- [x] wrong(damaged, 5)
- [x] wrong(intact, 0)
- [x] wrong("last bit", 7)
- [x] repaired(intact, (1, 0, 1, 1, 0, 1, 0))
- [x] message(damaged, (1, 0, 1, 0))
- [x] message("last bit", (0, 0, 0, 0))
