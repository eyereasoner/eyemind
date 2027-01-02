<!-- Milo likes Luna, and Luna is a cat. On this page a friend is someone who likes a cat.
     Shows a rule that joins two facts, and that liking goes in one direction only. -->

# Who is a friend?

A friend is someone who likes a cat. Milo likes Luna. Is Luna a friend too?

## Facts

- likes(Milo, Luna)
- cat(Luna)

## Rules

### friend(?person) if

- likes(?person, ?pet)
- cat(?pet)

## Questions

- friend(?person)
- friend(Luna)
- likes(?person, Luna)
- likes(Milo, ?pet)

## Checks

Here no cat likes a cat, so no cat is a friend.

### friend(?person) only if

- likes(?person, ?pet)
- not cat(?person)

## Expectations

- [x] friend(Milo)
- [ ] friend(Luna)
