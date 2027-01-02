<!-- Rules about animals can point in opposite directions. Shows yes and no as two separate facts, so that a conflict
     becomes a conclusion of its own and spoils nothing else. After Nuel Belnap, "A Useful Four-Valued
     Logic" (1977). -->

# Does Tweety fly?

Birds fly. Penguins do not. Tweety is a bird **and** a penguin.

## Facts

- is(Tweety, bird)
- is(Tweety, penguin)
- is(Falco, bird)
- is(Opus, penguin)
- is(Batsy, mammal)
- is(Batsy, bat)
- is(Nemo, fish)
- is(Mythic, bird)

Somebody saw that Mythic does not fly.

- seen(Mythic, flies, no)

What we think of each kind of animal.

- usual(bird, flies, yes)
- usual(bird, "has wings", yes)
- usual(penguin, flies, no)
- usual(mammal, "has wings", no)
- usual(bat, flies, yes)
- usual(bat, "has wings", yes)
- usual(fish, swims, yes)
- usual(fish, "has wings", no)

## Rules

### evidence(?animal, ?what, ?answer) if

- is(?animal, ?kind)
- usual(?kind, ?what, ?answer)

### evidence(?animal, ?what, ?answer) if

- seen(?animal, ?what, ?answer)

### conflict(?animal, ?what) if

- evidence(?animal, ?what, yes)
- evidence(?animal, ?what, no)

Without a conflict we can rely on the answer.

### safely(?animal, ?what, ?answer) if

- evidence(?animal, ?what, ?answer)
- not conflict(?animal, ?what)

### moves(?animal, flying) if

- safely(?animal, flies, yes)

### moves(?animal, walking) if

- safely(?animal, flies, no)

## Questions

- conflict(?animal, ?what)
- safely(?animal, ?what, ?answer)
- moves(?animal, ?how)

## Checks

What is safe has one answer, and a conflict has two.

### safely(?animal, ?what, ?answer) only if

- is(?animal, ?kind)
- count(evidence(?animal, ?what, ?any)) = 1

### conflict(?animal, ?what) only if

- count(evidence(?animal, ?what, ?any)) = 2

### moves(?animal, ?how) only if

- count(moves(?animal, ?any)) = 1
- not conflict(?animal, flies)

## Expectations

- [x] conflict(Tweety, flies)
- [x] conflict(Mythic, flies)
- [x] conflict(Batsy, "has wings")
- [x] safely(Falco, flies, yes)
- [x] safely(Tweety, "has wings", yes)
- [x] moves(Opus, walking)
- [x] moves(Batsy, flying)
- [ ] moves(Tweety, walking)
- [ ] safely(Nemo, flies, no)
