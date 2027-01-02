# Names with digits and numbers in Logic Markdown

*A sensor called 0042 reads 42, and a sign, a letter or nothing at all is refused.*

[text-processing-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/text-processing-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/text-processing-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/text-processing-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/text-processing-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=text-processing-md)

## The question

A sensor reading arrives as the characters 0, 0, 4, 2. What name does the sensor get, and what number does it read? Does reading reject
empty text, signs and letters?

## Intuitive answer

The name keeps all four digits, and the number is 42. The zeros matter in a name and not in a number, as with a house key numbered 007.
Empty text, a sign or a letter is not a digit, so it is refused.

## Historical background

Computers keep text as numbers, one for each character. The Unicode Standard 1.0
was published in October 1991 as a 16-bit code. Unicode 2.0, of July 1996, made room
for more characters. In such a code the digit 0 is a character like any other, and
it takes a calculation to make a number out of a row of digits. This page shows that calculation.
[Unicode](https://en.wikipedia.org/wiki/Unicode)

## What we tell eyemind

The list goes in from the left. The rule needs a digit at every step, so it stops at anything else, and then there is no number.

```markdown
<!-- A sensor sends its reading as single characters. Shows a list of digits that becomes a number, while the name
     keeps its zeros, and readings that are refused because one character is no digit. -->

# What does 0042 mean?

In a name the zeros matter. In a number they do not.

## Facts

- reading(first, (0, 0, 4, 2))
- reading(second, (7))
- reading(signed, ("-", 4, 2))
- reading(letters, (4, x))
- reading(empty, ())

- digit(0)
- digit(1)
- digit(2)
- digit(3)
- digit(4)
- digit(5)
- digit(6)
- digit(7)
- digit(8)
- digit(9)

## Rules

Each next digit makes the number ten times as large, and adds itself.

### read(?sensor, 1, ?rest, ?digit) if

- reading(?sensor, (?digit, ...?rest))
- digit(?digit)

### read(?sensor, ?next, ?rest, ?number) if

- read(?sensor, ?n, (?digit, ...?rest), ?before)
- digit(?digit)
- ?next = ?n + 1
- ?next <= 20
- ?number = 10 * ?before + ?digit

### number(?sensor, ?number) if

- read(?sensor, ?n, (), ?number)

The name keeps every digit.

### name(?sensor, (sensor, ...?digits)) if

- number(?sensor, ?number)
- reading(?sensor, ?digits)

### good(?sensor) if

- number(?sensor, ?number)

### refused(?sensor) if

- reading(?sensor, ?characters)
- not good(?sensor)

## Questions

- name(?sensor, ?name)
- number(?sensor, ?number)
- refused(?sensor)

## Checks

A number is smaller than 1 with as many zeros as there are digits.

### number(?sensor, ?number) only if

- reading(?sensor, ?digits)
- ?number >= 0
- ?number < 10 ^ length(?digits)

### name(?sensor, (sensor, ...?digits)) only if

- reading(?sensor, ?digits)

## Expectations

- [x] name(first, (sensor, 0, 0, 4, 2))
- [x] number(first, 42)
- [x] number(second, 7)
- [x] refused(signed)
- [x] refused(letters)
- [x] refused(empty)
- [ ] refused(first)
- [ ] name(empty, (sensor))
```

## What eyemind concludes

```text
### name(?sensor, ?name)

- name(first, (sensor, 0, 0, 4, 2))
- name(second, (sensor, 7))

### number(?sensor, ?number)

- number(first, 42)
- number(second, 7)

### refused(?sensor)

- refused(empty)
- refused(letters)
- refused(signed)
```

The first sensor has the name 0042 and the number 42. Three readings are refused.

## What the proof establishes

The verdict is **checked**. The checker follows each digit. For a refused reading it confirms that no number comes out.

## Try it

```sh
node bin/eyemind.js examples/text-processing-md.md
node bin/eyemind.js --prove-and-check --to md examples/text-processing-md.md
```

Add `- reading(third, (4, 2))`. It gives the same number 42, and another name.
