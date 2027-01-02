<!-- Two kinds of fruit with a price and a quantity. Shows a report with a heading, a line for each fruit and a total, each with a number
     that puts it in its place. -->

# How do you put a report in order?

Rules find lines in any order. So write a **number** on each line, as on loose sheets.

## Facts

Position, fruit, price and quantity.

- item(1, pear, 0.75, 4)
- item(2, apple, 0.50, 6)

## Rules

### cost(?position, ?fruit, ?cost) if

- item(?position, ?fruit, ?price, ?quantity)
- ?cost = ?price * ?quantity

### line(0, (fruit, number, each, together)) if

- item(?position, ?fruit, ?price, ?quantity)

### line(?position, (?fruit, ?quantity, ?price, ?cost)) if

- item(?position, ?fruit, ?price, ?quantity)
- cost(?position, ?fruit, ?cost)

The total comes after the last item.

### line(?last, (total, "", "", ?total)) if

- ?last = count(item(?position, ?fruit, ?price, ?quantity)) + 1
- ?total = sum(?cost for cost(?position, ?fruit, ?cost))

## Questions

- line(?number, ?text)

## Checks

Each number is used once, and no line is missing.

### line(?number, ?text) only if

- count(line(?number, ?any)) = 1
- ?number < count(line(?n, ?any))
- length(?text) = 4

## Expectations

- [x] line(1, (pear, 4, 0.75, 3))
- [x] line(2, (apple, 6, 0.50, 3))
- [x] line(3, (total, "", "", 6))
