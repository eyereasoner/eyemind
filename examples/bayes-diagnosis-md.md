<!-- Three possible faults, with made-up percentages. Shows weights that are multiplied, a total, and each weight as a part of
     that total. -->

# What is wrong with the printer?

It reports a paper jam **and** it is offline. Power problems happen most often. But do they look like this?

## Facts

Fault, how often it happens, how often it then reports a jam, and how often it is then offline. All in percent, and made up.

- fault("paper jam", 20, 90, 10)
- fault("network loss", 30, 5, 95)
- fault("power loss", 50, 1, 99)

## Rules

Of all printers, how many have this fault and show both signs?

### weight(?fault, ?weight) if

- fault(?fault, ?often, ?jam, ?offline)
- ?weight = ?often * ?jam * ?offline

### total(?total) if

- ?total = sum(?weight for weight(?fault, ?weight))

The chance is its part of the total.

### chance(?fault, ?weight, ?total, ?chance) if

- weight(?fault, ?weight)
- total(?total)
- ?chance = round(1000000 * ?weight / ?total) / 1000000

### likely(?fault) if

- weight(?fault, ?weight)
- ?weight = max(?any for weight(?other, ?any))

For the check.

### beaten(?fault) if

- weight(?fault, ?weight)
- weight(?other, ?more)
- ?more > ?weight

## Questions

- chance(?fault, ?weight, ?total, ?chance)
- likely(?fault)

## Checks

All chances together are 1, and the percentages of the faults make 100.

### total(?total) only if

- abs(sum(?chance for chance(?fault, ?weight, ?total, ?chance)) - 1) < 0.00001
- sum(?often for fault(?fault, ?often, ?jam, ?offline)) = 100

No fault is more likely than the first choice.

### likely(?fault) only if

- count(beaten(?fault)) = 0

## Expectations

- [x] chance("paper jam", 18000, 37200, 0.483871)
- [x] chance("network loss", 14250, 37200, 0.383065)
- [x] chance("power loss", 4950, 37200, 0.133065)
- [x] likely("paper jam")
