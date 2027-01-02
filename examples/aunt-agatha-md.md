<!-- The Dreadbury Mansion puzzle, problem 55 of F. J. Pelletier's "Seventy-five Problems for Testing Automatic Theorem
     Provers" (1986). Shows `or` and `never` for what the clues leave open, and `certain` for what
     holds in every case. -->

# Who killed Aunt Agatha?

Somebody in the house did it. The clues do not say who hates whom in every detail. **Is the killer certain all the same?**

## Facts

- lives(Agatha)
- lives(butler)
- lives(Charles)

## Rules

One of the three did it.

### killed(Agatha) or killed(butler) or killed(Charles)

A killer hates the victim.

### hates(?killer, Agatha) if

- killed(?killer)

And a killer is never richer than the victim.

### never richer(?killer) if

- killed(?killer)

Charles hates nobody whom Agatha hates.

### never hates(Charles, ?who) if

- hates(Agatha, ?who)

Agatha hates everybody except the butler.

### hates(Agatha, Agatha) if

- lives(Agatha)

### hates(Agatha, Charles) if

- lives(Charles)

The butler hates everybody who is not richer than Agatha.

### richer(?who) or hates(butler, ?who) if

- lives(?who)

The butler hates everybody whom Agatha hates.

### hates(butler, ?who) if

- hates(Agatha, ?who)

Nobody hates everybody.

### never if

- hates(?who, Agatha)
- hates(?who, butler)
- hates(?who, Charles)

## Questions

- certain killed(?who)
- certain never killed(?who)
- certain richer(?who)
- open richer(?who)

## Checks

### lives(?who) only if

- certain hates(butler, Agatha)
- certain richer(butler)
- certain never hates(Charles, Agatha)

## Expectations

- [x] certain killed(Agatha)
- [x] certain never killed(butler)
- [x] certain never killed(Charles)
- [ ] certain richer(Agatha)
