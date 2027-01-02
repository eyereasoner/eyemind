# A tree near the boundary in Logic Markdown

*A local rule brings a tree one meter from the boundary, and elsewhere it stays two.*

[amsterdam-property-boundary-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/amsterdam-property-boundary-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/amsterdam-property-boundary-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/amsterdam-property-boundary-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/amsterdam-property-boundary-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=amsterdam-property-boundary-md)

## The question

One file concerns a tree in postcode area 1012. A second file lies in 1019. Which minimum distance to the property boundary does the model give, and which data are needed for the follow-up questions?

## Intuitive answer

One metre for the tree in 1012 and two metres for the one in 1019. The law gives two metres, unless a local rule says
otherwise. The local rule in this example holds only in 1012. So first ask whether the special rule applies, and fall
back on the general one if not. For the follow-up questions something is missing, and each file names the first item.

## Historical background

The Netherlands got its own Civil Code in 1838, with a strong French
influence. The present Book 5, on property, came into force on 1 January
1992. Its Article 42 keeps trees two metres from the boundary and lets a
local rule allow less. That last clause is why a file about an Amsterdam
tree starts with its address. The postcode areas and the Amsterdam rule in
the example are fictional.
[Burgerlijk Wetboek](https://nl.wikipedia.org/wiki/Burgerlijk_Wetboek_(Nederland)) · [Dutch Civil Code Book 5, article 42](https://wetten.overheid.nl/BWBR0005288/2024-01-01#Boek5_Titeldeel4_Artikel42)

## What we tell eyemind

The local rule is a fact with its postcodes and its first day. The general rule speaks only where no local one does.

```markdown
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
```

## What eyemind concludes

```text
### distance(?file, ?centimeters, ?article)

- distance(center tree, 100, local rule 2.75)
- distance(outer tree, 200, BW 5:42)

### meters(?file, ?meters)

- meters(center tree, 1)
- meters(outer tree, 2)

### lacks(?file, ?question, ?item)

- lacks(center tree, can they object, height of the wall)
- lacks(center tree, may it stay, consent of the neighbor)
- lacks(center tree, who pays for damage, day of the notice)
- lacks(outer tree, can they object, height of the wall)
- lacks(outer tree, may it stay, consent of the neighbor)
- lacks(outer tree, who pays for damage, day of the notice)
```

The tree in 1012 must stand one meter from the boundary, and the one in 1019 two. Both files still miss the first item for all three further questions.

## What the proof establishes

The verdict is **checked**. For the outer tree the checker confirms that no local rule applies.

## Try it

```sh
node bin/eyemind.js examples/amsterdam-property-boundary-md.md
node bin/eyemind.js --prove-and-check --to md examples/amsterdam-property-boundary-md.md
```

Change the day of the center tree to 2023-06-01 and remove the expectations. The local rule was not there yet, and the tree must stay two meters away.
