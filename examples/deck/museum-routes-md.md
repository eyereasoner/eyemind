# Every route leads to the exhibit in Logic Markdown

*Nobody knows which way Alex goes, and still it is certain that Alex sees the exhibit.*

[museum-routes-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/museum-routes-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/museum-routes-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/museum-routes-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/museum-routes-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=museum-routes-md)

## The question

Alex holds a day pass for Monday and for Tuesday. From the entrance, the route can lead through the courtyard or the gallery. Both can lead to the west hall, while the courtyard can also
lead to the east hall and the gallery can also lead to the atrium. On Tuesday the door of the atrium is closed. Does every possible route give Alex access to the exhibit?

## Intuitive answer

Yes, as long as all doors are open. Reason back from the exhibit. From all three rooms at the end you can go in. The
courtyard and the gallery lead only to those rooms, so they are good as well. Then the entrance is good too, whichever
way you turn. Close one door, and it is no longer certain: you *may* still get there, but it is not promised.

## Historical background

The Stoic philosopher Chrysippus held that a dog can reason. When the scent
leads to a place where the path divides, it sniffs at the other ways, finds
nothing, and runs down the last one. Alex's situation is the reverse. No
route is ruled out, so access is certain only if every one of them leads to
the exhibit. Gerhard Gentzen made that proof by cases a rule of logic in
1935.
[Chrysippus](https://en.wikipedia.org/wiki/Chrysippus) · [Gentzen, *Untersuchungen über das logische Schließen I*](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## What we tell eyemind

Each rule with `or` leaves a choice open. `certain` asks what holds whatever the choice, and `open` what still depends on it.

```markdown
<!-- A museum has forks, and nobody says which way a visitor takes. Shows `or` inside `or`, and `certain` for what holds on every
     route. See https://en.wikipedia.org/wiki/Disjunction_elimination -->

# Will Alex see the exhibit?

From the entrance you go to the courtyard **or** to the gallery. Each of them has a fork again.

## Facts

- pass(Alex, Monday)
- pass(Alex, Tuesday)

Halls with an open door to the exhibit.

- door(Monday, "east hall")
- door(Monday, "west hall")
- door(Monday, atrium)

On Tuesday the door of the atrium is closed.

- door(Tuesday, "east hall")
- door(Tuesday, "west hall")

## Rules

### visits(?who, ?day, courtyard) or visits(?who, ?day, gallery) if

- pass(?who, ?day)

### enters(?who, ?day, "east hall") or enters(?who, ?day, "west hall") if

- visits(?who, ?day, courtyard)

### enters(?who, ?day, "west hall") or enters(?who, ?day, atrium) if

- visits(?who, ?day, gallery)

### sees(?who, ?day, exhibit) if

- enters(?who, ?day, ?hall)
- door(?day, ?hall)

## Questions

- certain sees(Alex, ?day, exhibit)
- open sees(Alex, ?day, exhibit)
- open enters(Alex, Monday, ?hall)

## Checks

### pass(?who, Monday) only if

- certain sees(?who, Monday, exhibit)

On Tuesday something can go wrong.

### pass(?who, Tuesday) only if

- not certain sees(?who, Tuesday, exhibit)

## Expectations

- [x] certain sees(Alex, Monday, exhibit)
- [ ] certain sees(Alex, Tuesday, exhibit)
- [x] open visits(Alex, Monday, gallery)
- [x] open enters(Alex, Monday, "west hall")
```

## What eyemind concludes

```text
### certain sees(Alex, ?day, exhibit)

- certain sees(Alex, Monday, exhibit)

### open sees(Alex, ?day, exhibit)

- open sees(Alex, Tuesday, exhibit): enters(Alex, Tuesday, atrium), visits(Alex, Tuesday, gallery), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never sees(Alex, Tuesday, exhibit), never visits(Alex, Tuesday, courtyard)

### open enters(Alex, Monday, ?hall)

- open enters(Alex, Monday, atrium): enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard), never enters(Alex, Monday, atrium)
- open enters(Alex, Monday, east hall): enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard), never enters(Alex, Monday, east hall)
- open enters(Alex, Monday, west hall): enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard), never enters(Alex, Monday, west hall)
```

On Monday Alex sees the exhibit for certain, although every hall on the way is open. On Tuesday Alex may still get there, but it is not promised.

## What the proof establishes

The verdict is **checked**. The checker goes through every route. It says nothing about which one Alex will take.

## Try it

```sh
node bin/eyemind.js examples/museum-routes-md.md
node bin/eyemind.js --prove-and-check --to md examples/museum-routes-md.md
```

Add `- door(Tuesday, atrium)` and remove the checks and expectations. All doors are open again, and Tuesday is as certain as Monday.
