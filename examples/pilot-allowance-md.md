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
