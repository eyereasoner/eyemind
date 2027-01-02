# Preparing a public library catalog in Logic Markdown

*Publish a card for each public item, and leave a line out when there is nothing to fill in.*

[public-catalog-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/public-catalog-md.md) · [data/public-catalog-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/public-catalog-md.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/public-catalog-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/public-catalog-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/public-catalog-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=public-catalog-md)

## The question

A library wants to publish its public local history and oral history items.
Each item should have a title and, where available, the address of its
online copy.

## Intuitive answer

Two items qualify, the harbor map and the dockside interview, and only the map gets a link. Think of a card to be
filled in for each public item. The title is always there. The web address is filled in if there is one, and otherwise
that line is left out. A missing address is no reason to drop the card.

## Historical background

The first SPARQL Query Language Recommendation in 2008 included CONSTRUCT, a
query form that creates an RDF graph from matches in another graph. That makes
it possible to publish a view of selected records. This page publishes such a
view with rules: one for the card, and one for each line on it.
[W3C, 2008 SPARQL Recommendation](https://www.w3.org/TR/2008/REC-rdf-sparql-query-20080115/#construct)

## What we tell eyemind

The rule `card` has everything that must be there. What may be missing, the web address, has a rule of its own.

```markdown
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
```

## What eyemind concludes

```text
### card(?item, ?title)

- card([interview], Dockside interview)
- card([harbor map], Harbor map)

### address(?item, ?address)

- address([harbor map], [the copy])
```

The harbor map and the dockside interview get a card, and only the map has an address. The field notes are not public, and the star chart is from another collection.

## What the proof establishes

The verdict is **checked**. The checker follows each card to its record. The two records that stay in show that the choice was made on both demands.

## Try it

```sh
node bin/eyemind.js examples/public-catalog-md.md examples/data/public-catalog-md.ttl
node bin/eyemind.js --prove-and-check --to md examples/public-catalog-md.md examples/data/public-catalog-md.ttl
```

Add `- chosen([astronomy])`, and remove the checks and the expectations. Now the star chart has a card too.
