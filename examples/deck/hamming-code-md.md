# Recover four data bits after one bit flips in Logic Markdown

*Three questions point at the one bit that flipped on the way.*

[hamming-code-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/hamming-code-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/hamming-code-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/hamming-code-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/hamming-code-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=hamming-code-md)

## The question

Bits sent over a wire or stored on a disk sometimes flip: a 0 arrives as a
1, or the other way round. A **Hamming(7,4) code** protects four data bits
by sending seven. Data sits at positions 3, 5, 6 and 7. Positions 1, 2 and
4 hold **parity bits**: extra bits chosen so that certain groups of bits add
up to an even number. If one bit flips, some groups become odd, and *which*
groups are odd tells exactly which bit flipped.

Three packets arrive. The first, `[1, 0, 1, 1, 1, 1, 0]`, is damaged.

**Can we find the single flipped bit in each packet and recover the
original four data bits?**

## Intuitive answer

Yes, it is the fifth, and the four data bits are 1, 0, 1, 0. It works like a guessing game with three questions. Each
question looks at another group of bits and asks whether the number of ones is still even. The three answers together
point at one position. If all three say "even", nothing flipped.

## Historical background

In 1950 Richard Hamming published a systematic way to use parity checks to
locate and repair a single erroneous bit. The seven-position code in this
example uses the position number to decide which of the three parity checks a
bit participates in. A flipped bit changes exactly the checks that encode its
position.
[Hamming, Error Detecting and Error Correcting Codes](https://doi.org/10.1002/j.1538-7305.1950.tb00463.x)

## What we tell eyemind

Each place is watched by its own group of checks. Place 5 is watched by check 1 and check 4, and 1 + 4 is 5. So the odd checks add up to the place.

```markdown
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
```

## What eyemind concludes

```text
### wrong(?name, ?place)

- wrong(damaged, 5)
- wrong(intact, 0)
- wrong(last bit, 7)

### repaired(?name, ?bits)

- repaired(damaged, (1, 0, 1, 1, 0, 1, 0))
- repaired(intact, (1, 0, 1, 1, 0, 1, 0))
- repaired(last bit, (0, 0, 0, 0, 0, 0, 0))

### message(?name, ?bits)

- message(damaged, (1, 0, 1, 0))
- message(intact, (1, 0, 1, 0))
- message(last bit, (0, 0, 0, 0))
```

In the damaged packet bit 5 is wrong, and the message is 1, 0, 1, 0. The intact packet has the same message. In the last packet bit 7 flipped.

## What the proof establishes

The verdict is **checked**. The check counts the ones again after the repair. This works for one wrong bit, and two wrong bits would mislead it.

## Try it

```sh
node bin/eyemind.js examples/hamming-code-md.md
node bin/eyemind.js --prove-and-check --to md examples/hamming-code-md.md
```

Add `- received(twice, (0, 0, 1, 1, 1, 1, 0))`, which is the intact packet with bits 1 and 5 wrong. The page points at place 4, and the message it gives is wrong.
