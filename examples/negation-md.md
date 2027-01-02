<!-- Players can join a game when nothing on the page says that they need rest. Shows `not`, which waits
     until the rules it depends on are finished. Absent means absent on this page. -->

# Who is ready to play?

Milo, Luna and Rex want to play. Luna is tired.

## Facts

- player(Milo)
- player(Luna)
- player(Rex)

- tired(Luna)

## Rules

### ready(?who) if

- player(?who)
- not needs(?who, rest)

### needs(?who, rest) if

- tired(?who)

### eager(?who) if

- player(?who)
- not tired(?who)

### team(?number) if

- ?number = count(ready(?who))

## Questions

- ready(?who)
- eager(?who)
- team(?number)

## Checks

Nobody who plays is tired.

### ready(?who) only if

- player(?who)
- not tired(?who)

### eager(?who) only if

- ready(?who)

## Expectations

- [ ] needs(Milo, rest)
- [x] needs(Luna, rest)
- [ ] ready(Luna)
- [x] team(2)
