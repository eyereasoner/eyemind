# A supplement up to a threshold in Logic Markdown

*Whoever earns less than the limit gets the difference, and at the limit nothing.*

[pilot-allowance-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/pilot-allowance-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/pilot-allowance-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/pilot-allowance-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/pilot-allowance-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=pilot-allowance-md)

## The question

How much does the pilot pay below the income threshold, and what happens at the threshold?

## Intuitive answer

Whoever stays below the threshold gets the difference, here 12,345.68 euro cents, and at the threshold nothing. It
works like filling a glass up to a line: what is missing is poured in. If the glass is already full to the line, there
is nothing to pour, and the request is refused. eyemind counts in hundredths of a cent, so nothing is lost by
rounding.

## Historical background

The Dutch Participation Act introduced in 2015 uses an income supplement up to a social minimum. This fictional pilot illustrates a fixed threshold with the same arithmetic. [Participatiewet](https://nl.wikipedia.org/wiki/Participatiewet)

## What we tell eyemind

`max(0, ...)` keeps the supplement from going below zero. The decimals are exact, so nothing is lost by rounding.

```markdown
<!-- A made-up pilot tops up an income to a limit. Shows exact decimals and `max`, and what happens exactly at the limit. -->

# How much is missing?

Fill the glass up to **the line**. If it is full, nothing goes in.

## Facts

Cents, with decimals.

- limit(200000)

- income("first application", 187654.32)
- income("at the line", 200000)

## Rules

### verdict(?who, granted) if

- income(?who, ?income)
- limit(?limit)
- ?income < ?limit

### verdict(?who, refused) if

- income(?who, ?income)
- limit(?limit)
- ?income >= ?limit

### supplement(?who, ?cents) if

- income(?who, ?income)
- limit(?limit)
- ?cents = max(0, ?limit - ?income)

## Questions

- verdict(?who, ?verdict)
- supplement(?who, ?cents)

## Checks

With the supplement everybody comes at least to the line.

### supplement(?who, ?cents) only if

- income(?who, ?income)
- ?cents + ?income >= 200000
- count(verdict(?who, ?any)) = 1

### verdict(?who, granted) only if

- supplement(?who, ?cents)
- ?cents > 0

## Expectations

- [x] verdict("first application", granted)
- [x] supplement("first application", 12345.68)
- [x] verdict("at the line", refused)
- [x] supplement("at the line", 0)
```

## What eyemind concludes

```text
### verdict(?who, ?verdict)

- verdict(at the line, refused)
- verdict(first application, granted)

### supplement(?who, ?cents)

- supplement(at the line, 0)
- supplement(first application, 12345.68)
```

The first application gets 12345.68 cents. The one at the line gets nothing, and is refused.

## What the proof establishes

The verdict is **checked**. The checker subtracts again, without rounding.

## Try it

```sh
node bin/eyemind.js examples/pilot-allowance-md.md
node bin/eyemind.js --prove-and-check --to md examples/pilot-allowance-md.md
```

Add `- income(rich, 250000)`. The supplement is 0 and not below it.
