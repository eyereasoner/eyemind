<!-- A library publishes some of its records. Shows how to choose records, and how to add something that is not always there: with a rule
     of its own. -->

# Which cards can we publish?

Make a card for each public item. No web address? Then **leave that line out**, and keep the card.

## Data

- collection(?item, ?collection) is [collection](https://example.org/catalog#collection)
- title(?item, ?title) is [title](https://example.org/catalog#title)
- public(?item, ?value) is [public](https://example.org/catalog#public)
- copy(?item, ?address) is [online copy](https://example.org/catalog#onlineCopy)

## Facts

- chosen([local history])
- chosen([oral history])

## Rules

### card(?item, ?title) if

- collection(?item, ?collection)
- chosen(?collection)
- public(?item, true)
- title(?item, ?title)

### address(?item, ?address) if

- card(?item, ?title)
- copy(?item, ?address)

## Questions

- card(?item, ?title)
- address(?item, ?address)

## Checks

Nothing that is not public gets out.

### card(?item, ?title) only if

- count(public(?item, false)) = 0
- count(collection(?item, [astronomy])) = 0

### address(?item, ?address) only if

- count(public(?item, false)) = 0

## Expectations

- [x] card([harbor map], Harbor map)
- [x] card([interview], Dockside interview)
- [ ] card([star chart], Star chart)
- [x] address([harbor map], [the copy])

[local history]: https://example.org/catalog#localHistory
[oral history]: https://example.org/catalog#oralHistory
[astronomy]: https://example.org/catalog#astronomy
[harbor map]: https://example.org/catalog#harborMap
[interview]: https://example.org/catalog#dockInterview
[star chart]: https://example.org/catalog#starChart
[the copy]: https://example.org/library/harbor-map
