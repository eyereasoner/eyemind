# Stock across locations in Logic Markdown

*Stock records per product give the number of places, the total, and the smallest and largest amount.*

[inventory-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/inventory-md.md) · [data/inventory-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/inventory-md.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/inventory-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/inventory-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/inventory-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=inventory-md)

## The question

How many locations hold each product, how many units are there in total,
and what are the smallest and largest recorded stock quantities?

## Intuitive answer

Bolts lie in two places, 80 and 120 of them, so 200 in all. Nuts lie in one place, 500 of them. It is like sorting the
stock cards into one pile per product and then counting each pile. For gears there is no card, so there is no pile and
nothing to report.

## Historical background

Counting stock is older than writing. In the ancient Near East small clay
tokens stood for amounts of livestock and goods, and they were in use from
the ninth millennium BC. Later the tokens were pressed into clay envelopes
and then into flat tablets, and out of those marks came cuneiform. The
question has not changed: how much is there of each product, and in how many
places?
[Cuneiform](https://en.wikipedia.org/wiki/Cuneiform) · [SPARQL 1.1 aggregates](https://www.w3.org/TR/2013/REC-sparql11-query-20130321/#aggregates)

## What we tell eyemind

Each total says what it adds up, and for which product. The rule `recorded` keeps products without a record out of it.

```markdown
<!-- A warehouse keeps stock records as RDF. This page sums them up for each product. Shows count, sum, min
     and max over RDF data, and a product without any record. -->

# What is in stock?

Each record says which product lies where, and how much of it. Make **one line per product**.

## Data

- product(?product) is a [Product](http://example.org/inventory#Product)
- of(?record, ?product) is [product](http://example.org/inventory#product)
- place(?record, ?place) is [location](http://example.org/inventory#location)
- quantity(?record, ?quantity) is [quantity](http://example.org/inventory#quantity)

## Rules

### stored(?product, ?place) if

- of(?record, ?product)
- place(?record, ?place)

### recorded(?product) if

- of(?record, ?product)

A product with two records in one place has one place.

### stock(?product, ?places, ?total, ?smallest, ?largest) if

- recorded(?product)
- product(?product)
- ?places = count(stored(?product, ?place))
- ?total = sum(?n for of(?record, ?product), quantity(?record, ?n))
- ?smallest = min(?n for of(?record, ?product), quantity(?record, ?n))
- ?largest = max(?n for of(?record, ?product), quantity(?record, ?n))

### missing(?product) if

- product(?product)
- not recorded(?product)

## Questions

- stock(?product, ?places, ?total, ?smallest, ?largest)
- missing(?product)

## Checks

The total lies between the number of records times the smallest and times the largest amount.

### stock(?product, ?places, ?total, ?smallest, ?largest) only if

- ?total >= count(of(?record, ?product)) * ?smallest
- ?total <= count(of(?record, ?product)) * ?largest
- ?places <= count(of(?record, ?product))

## Expectations

- [x] stock([bolt], 2, 200, 80, 120)
- [x] stock([nut], 1, 500, 500, 500)
- [x] missing([gear])
- [ ] missing([nut])

[bolt]: http://example.org/inventory#bolt
[nut]: http://example.org/inventory#nut
[gear]: http://example.org/inventory#gear
```

## What eyemind concludes

```text
### stock(?product, ?places, ?total, ?smallest, ?largest)

- stock([bolt], 2, 200, 80, 120)
- stock([nut], 1, 500, 500, 500)

### missing(?product)

- missing([gear])
```

Bolts lie in two places, 200 in all. Nuts lie in one place. For gears there is no record, and the page says so.

## What the proof establishes

The verdict is **checked**. The checker confirms that the totals use every record of a product, and that no record is about gears.

## Try it

```sh
node bin/eyemind.js examples/inventory-md.md examples/data/inventory-md.ttl
node bin/eyemind.js --prove-and-check --to md examples/inventory-md.md examples/data/inventory-md.ttl
```

Add a record to the data: `:s4 :product :gear ; :location :lyon ; :quantity 7 .`, and remove the expectations. Now gears have a line too.
