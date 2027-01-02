<!-- Birds normally fly, but penguins are abnormal birds. Tweety is a bird and Polly a
     penguin. Shows `not` as a default that new knowledge can defeat, and a second
     rule that waits until the first is settled. -->

# Does it fly?

Birds normally fly, and penguins do not.

## Facts

- bird(Tweety)
- penguin(Polly)

## Rules

A penguin is a bird, and not a normal one.

### bird(?bird) if

- penguin(?bird)

### abnormal(?bird) if

- penguin(?bird)

A bird flies unless we know that it is abnormal.

### flies(?bird) if

- bird(?bird)
- not abnormal(?bird)

Only then do we know which birds stay on the ground.

### grounded(?bird) if

- bird(?bird)
- not flies(?bird)

## Questions

- flies(?bird)
- grounded(?bird)

## Checks

No bird does both.

### flies(?bird) only if

- bird(?bird)
- not penguin(?bird)
- not grounded(?bird)

## Expectations

- [x] flies(Tweety)
- [x] grounded(Polly)
- [ ] flies(Polly)
