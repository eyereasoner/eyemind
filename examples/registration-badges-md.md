<!-- Every visitor who is registered gets a badge. Shows a list as the name of a new thing, next to `some`, which makes a new thing
     without a name. -->

# Whose badge is this?

The badge **has the name in it**. So no two visitors share one.

## Facts

- registered(Alice)
- registered(Bob)

- comes(Alice, Monday)
- comes(Bob, Tuesday)

- seen("a walk-in")

## Rules

### badge(?visitor, (badge, ?visitor)) if

- registered(?visitor)

The desk puts the badges of the day ready.

### ready(?day, ?badge) if

- comes(?visitor, ?day)
- badge(?visitor, ?badge)

A visitor without a name gets a badge too, and we cannot say which.

### spare(?visitor, ?badge) if

- seen(?visitor)
- some ?badge

## Questions

- badge(?visitor, ?badge)
- badge(Alice, blue)
- badge(?visitor, (badge, Bob))
- ready(?day, ?badge)
- spare(?visitor, ?badge)

## Checks

A badge belongs to one visitor, and a visitor has one badge.

### badge(?visitor, ?badge) only if

- registered(?visitor)
- ?visitor in ?badge
- count(badge(?other, ?badge)) = 1
- count(badge(?visitor, ?any)) = 1

### spare(?visitor, ?badge) only if

- seen(?visitor)

## Expectations

- [x] badge(Alice, (badge, Alice))
- [x] badge(Bob, (badge, Bob))
- [x] ready(Monday, (badge, Alice))
- [ ] ready(Monday, (badge, Bob))
- [ ] badge(Alice, blue)
- [ ] badge(Alice, (badge, Bob))
