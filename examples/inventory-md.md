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
