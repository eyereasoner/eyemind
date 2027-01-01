# Property boundary in Amsterdam in Logical English

[Source](https://github.com/eyereasoner/eyemind/blob/main/examples/amsterdam-property-boundary-en.le) · [Answers](https://github.com/eyereasoner/eyemind/blob/main/examples/output/amsterdam-property-boundary-en.le) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/amsterdam-property-boundary-en-le.jsonld) · [Check report](https://github.com/eyereasoner/eyemind/blob/main/examples/check/amsterdam-property-boundary-en-le.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=amsterdam-property-boundary-en-le)

[All language versions](https://eyereasoner.github.io/eyemind/examples/deck/amsterdam-property-boundary-nl-le)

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

The fictional rule applies from 1 January 2024 to trees in the municipality of Amsterdam with postcodes 1011 up to and including 1018. Where that rule applies, it supplies the distance; otherwise eyemind uses the national distance. The follow-up questions ask for consent, the height relative to the party wall and the date of the notice.

## What eyemind concludes

In 1012 the fictional rule gives **100 centimetres**. In 1019 article 42 gives **200 centimetres**. For the other assessments eyemind names the first missing item of each file.

```text
centre-tree gets a minimum distance of 100 centimetres under fictieve APV 2.75.
outer-tree gets a minimum distance of 200 centimetres under BW 5:42 lid 2.
centre-tree gets a minimum distance in metres of 1.
outer-tree gets a minimum distance in metres of 2.
centre-tree lacks for permissibility the item neighbour-consent.
centre-tree lacks for right-to-object the item higher-than-party-wall.
centre-tree lacks for damages the item notice-date.
outer-tree lacks for permissibility the item neighbour-consent.
outer-tree lacks for right-to-object the item higher-than-party-wall.
outer-tree lacks for damages the item notice-date.
```

## What the proof establishes

The verdict **checked** confirms that the fictional rule fits the first file’s municipality, reference date and postcode, and that the second file lies outside its postcode area. The missing items follow from the facts given for each file.

## Try it

```sh
node bin/eyemind.js examples/amsterdam-property-boundary-en.le
node bin/eyemind.js --check-proof examples/proof/amsterdam-property-boundary-en-le.jsonld examples/amsterdam-property-boundary-en.le
```

Change the postcode of `outer-tree` from 1019 to 1018. The local distance of one metre then applies to both files.
