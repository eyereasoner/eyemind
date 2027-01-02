<!-- How far from the neighbors must a tree stand? Shows a local rule that goes before the general one, and a list of what a file
     still needs. The general rule is art. 5:42 of the Dutch Civil Code. The local rule is made up. -->

# How far from the boundary must the tree stand?

The law says **two meters**, unless a local rule says less.

## Facts

File, what is planted, the day and the postcode.

- file("center tree", tree, 2024-06-01, 1012)
- file("outer tree", tree, 2024-06-01, 1019)

- general(tree, 200, "BW 5:42")

Centimeters in the postcodes from and until, since a day.

- local(tree, 100, 1011, 1018, 2024-01-01, "local rule 2.75")

What each further question needs first.

- needs("may it stay", "consent of the neighbor")
- needs("can they object", "height of the wall")
- needs("who pays for damage", "day of the notice")

- received("outer tree", "a drawing")

## Rules

### nearby(?file, ?distance, ?article) if

- file(?file, ?plant, ?day, ?code)
- local(?plant, ?distance, ?from, ?until, ?since, ?article)
- ?since <= ?day
- ?code >= ?from
- ?code <= ?until

### special(?file) if

- nearby(?file, ?distance, ?article)

### distance(?file, ?distance, ?article) if

- nearby(?file, ?distance, ?article)

### distance(?file, ?distance, ?article) if

- file(?file, ?plant, ?day, ?code)
- general(?plant, ?distance, ?article)
- not special(?file)

### meters(?file, ?meters) if

- distance(?file, ?distance, ?article)
- ?meters = ?distance / 100

### lacks(?file, ?question, ?item) if

- file(?file, ?plant, ?day, ?code)
- needs(?question, ?item)
- not received(?file, ?item)

## Questions

- distance(?file, ?centimeters, ?article)
- meters(?file, ?meters)
- lacks(?file, ?question, ?item)

## Checks

Each file has one distance, and never more than the general one.

### distance(?file, ?distance, ?article) only if

- count(distance(?file, ?any, ?some)) = 1
- general(tree, ?most, ?law)
- ?distance <= ?most

### meters(?file, ?meters) only if

- distance(?file, ?distance, ?article)
- ?meters * 100 = ?distance

### lacks(?file, ?question, ?item) only if

- needs(?question, ?item)
- count(received(?file, ?item)) = 0

## Expectations

- [x] distance("center tree", 100, "local rule 2.75")
- [x] distance("outer tree", 200, "BW 5:42")
- [x] meters("center tree", 1)
- [x] lacks("center tree", "may it stay", "consent of the neighbor")
- [x] lacks("outer tree", "who pays for damage", "day of the notice")
