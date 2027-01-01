# Four colours for the EU map

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/four-color.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/four-color.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/four-color.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/four-color.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/four-color.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=four-color)

## The question

Can the 27 member states of the European Union be coloured red, green,
blue and yellow so that no two countries sharing a land border have the
same colour? And which colouring does a search find first when it visits
the countries from the end of the list and tries the colours in order?

## Intuitive answer

Yes, and even two yellow countries are enough. Colour the map one country at a time, and give each the first colour
that no neighbour has. If you get stuck, go back and change your last choice. Belgium and Austria sit between so many
neighbours that in this colouring red, green and blue are used up.

## Historical background

Kenneth Appel and Wolfgang Haken announced in 1976 that every planar map
can be coloured with four colours, and published the proof in two parts in
the Illinois Journal of Mathematics in 1977. Its reducibility part checked
configurations one by one by computer, in over a thousand hours. This
example makes a much smaller claim, about one map: a recorded search finds
a colouring, and the proof checker confirms every step of that search.
[Appel and Haken, Every Planar Map Is Four Colorable. Part I: Discharging](https://doi.org/10.1215/ijm/1256049011) ·
[Four color theorem](https://en.wikipedia.org/wiki/Four_color_theorem)

## What we tell eyemind

The JSON-LD data gives the map two RDF lists, written with `@list`: the
countries in their usual order and the palette. Each country's land
neighbours are `neighbour` triples; Ireland, Cyprus and Malta have none.
Backward rules walk the cells of the country list, `rdf:first` and
`rdf:rest`, to reverse it, and walk the palette's cells to try each colour,
the end of the list, `rdf:nil`, reporting `failed` to the previous choice.
The colouring so far is a logical list of country and colour pairs. A colour
conflicts when a coloured country that has it is a neighbour, a graph goal
in `and`; `once` skips a conflicting colour and `not` accepts a free one.
The query turns the first complete colouring into one `color` triple per
country.
[Logic Script version](https://eyereasoner.github.io/eyemind/examples/deck/four-color)

## What eyemind concludes

The colouring is the one of the Logic Script example, pair for pair. Only
Belgium and Austria need yellow; red, green and blue cover the other 25.

```js
result_rdf(iri('http://example.org/map#Belgium'), iri('http://example.org/map#color'), iri('http://example.org/map#yellow'), 'default_graph')
result_rdf(iri('http://example.org/map#Netherlands'), iri('http://example.org/map#color'), iri('http://example.org/map#green'), 'default_graph')
result_rdf(iri('http://example.org/map#Austria'), iri('http://example.org/map#color'), iri('http://example.org/map#yellow'), 'default_graph')
```

## What the proof establishes

Every rule is a backward rule, so the proof is a certificate of call
tables: the list walks, each colour tried, each conflict test and each
failed attempt. An empty `conflict` table is why `not` accepted a colour.
The checker answers every table again from the program and the map's
triples, and the report ends with `verdict('checked')`. It checks one
colouring of one map, not the four colour theorem.

## Try it

```sh
node bin/eyemind.js examples/four-color.jsonld examples/data/four-color.jsonld
node bin/eyemind.js --proof examples/four-color.jsonld examples/data/four-color.jsonld
node bin/eyemind.js --check-proof examples/proof/four-color.jsonld examples/four-color.jsonld examples/data/four-color.jsonld
```
