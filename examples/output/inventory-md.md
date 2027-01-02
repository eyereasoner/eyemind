## Answers

### stock(?product, ?places, ?total, ?smallest, ?largest)

- stock([bolt], 2, 200, 80, 120)
- stock([nut], 1, 500, 500, 500)

### missing(?product)

- missing([gear])

## Check results

- [x] stock(?product, ?places, ?total, ?smallest, ?largest): holds for 2 answers, shares only of

[bolt]: http://example.org/inventory#bolt
[nut]: http://example.org/inventory#nut
[gear]: http://example.org/inventory#gear
