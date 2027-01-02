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
