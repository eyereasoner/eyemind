<!-- Five pigeons need a whole place each and four holes offer one each. Adding
     up the unknown shares shows that some hole is crowded. -->

# Five pigeons and four holes

Every pigeon sleeps in one of the holes, or divides its night over several.
Nobody tells us who sleeps where. Is some hole crowded?

## Facts

### pigeon

| Pigeon |
| --- |
| Ada |
| Bas |
| Cleo |
| Dirk |
| Eva |

### hole

| Hole |
| --- |
| north |
| east |
| south |
| west |

## Rules

A share says how much of a pigeon is in a hole. No table gives it.

### share(?pigeon, ?hole) >= 0

- pigeon(?pigeon)
- hole(?hole)

All of the pigeon is somewhere.

### share(?pigeon, north) + share(?pigeon, east) + share(?pigeon, south) + share(?pigeon, west) = 1

- pigeon(?pigeon)

A hole holds one pigeon at most, or the loft is crowded.

### share(Ada, ?hole) + share(Bas, ?hole) + share(Cleo, ?hole) + share(Dirk, ?hole) + share(Eva, ?hole) <= 1 or crowded(loft)

- hole(?hole)

## Questions

- certain crowded(?place)

## Expectations

- [x] certain crowded(loft)
