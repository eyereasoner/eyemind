# French cities in Logic Markdown

*Walk back from Nantes along one-way roads, and find the four cities that can reach it.*

[french-cities-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/french-cities-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/french-cities-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/french-cities-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/french-cities-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=french-cities-md)

## The question

Ten one-way roads connect ten French cities. Which cities can reach Nantes,
and do five others really stay cut off from it?

## Intuitive answer

Paris, Chartres, Le Mans and Angers can reach Nantes. Start in Nantes and walk back along the arrows: first Angers,
then Le Mans, Chartres and Paris. The other cities never turn up on that walk. Their roads go somewhere else, and the
arrows work in one direction only.

## Historical background

Four generations of the Cassini family worked for more than six decades on
the first map of the whole of France based on triangulation. Before that,
the distance between two towns was often estimated from the length of the
journey. The roads on the map are precise enough to match a satellite photo.
This example needs far less of France: only which city leads directly to
which, and what follows from that.
[Cassini map](https://en.wikipedia.org/wiki/Cassini_map)

## What we tell eyemind

Two rules make a path: one road, or a road and then a path. The rule with `never if` has no conclusion. It guards the page.

```markdown
<!-- One-way roads between French cities. Shows a path of any length, and fuses: a rule with `never if` stops the page when a city
     that should not reach Nantes does. -->

# Who can get to Nantes?

All roads go one way. **Start in Nantes and walk back.**

## Facts

- road(Paris, Orléans)
- road(Paris, Chartres)
- road(Paris, Amiens)
- road(Orléans, Blois)
- road(Orléans, Bourges)
- road(Blois, Tours)
- road(Chartres, Le Mans)
- road(Le Mans, Angers)
- road(Le Mans, Tours)
- road(Angers, Nantes)

According to the map, these cities have no way to Nantes.

- apart(Orléans)
- apart(Amiens)
- apart(Bourges)
- apart(Blois)
- apart(Tours)

## Rules

### path(?from, ?to) if

- road(?from, ?to)

### path(?from, ?to) if

- road(?from, ?next)
- path(?next, ?to)

If one of them does get there, the map or the list is wrong.

### never if

- path(?city, Nantes)
- apart(?city)

## Questions

- path(?city, Nantes)

## Checks

From Nantes no road leads back.

### path(?city, Nantes) only if

- count(path(Nantes, ?city)) = 0
- road(?city, ?next)

## Expectations

- [x] path(Paris, Nantes)
- [x] path(Chartres, Nantes)
- [x] path(Le Mans, Nantes)
- [x] path(Angers, Nantes)
- [ ] path(Tours, Nantes)
```

## What eyemind concludes

```text
### path(?city, Nantes)

- path(Angers, Nantes)
- path(Chartres, Nantes)
- path(Le Mans, Nantes)
- path(Paris, Nantes)
```

Angers, Le Mans, Chartres and Paris can reach Nantes. No fuse blew, so the five other cities are cut off from it.

## What the proof establishes

The verdict is **checked**. The checker follows the roads to Nantes, and confirms that no other path ends there.

## Try it

```sh
node bin/eyemind.js examples/french-cities-md.md
node bin/eyemind.js --prove-and-check --to md examples/french-cities-md.md
```

Add `- road(Tours, Angers)`. The page stops, and says that a city that should be apart has a path to Nantes.
