<!-- Three generations of a family, with parent links only. Shows two ways to walk over links: two steps in a row, and
     one step back. -->

# How far does one link lead?

A link is a road. You can go on to the next one, and you can **go back**.

## Data

- parent(?parent, ?child) is [parent of](http://example.org/property-paths#parentOf)

## Rules

Two steps in a row.

### grandparent(?old, ?young) if

- parent(?old, ?between)
- parent(?between, ?young)

One step back.

### child(?child, ?parent) if

- parent(?parent, ?child)

## Questions

- grandparent(?old, ?young)
- child(?child, ?parent)

## Checks

Now walk back from the grandchild.

### grandparent(?old, ?young) only if

- child(?young, ?between)
- child(?between, ?old)

There are as many steps back as there are links.

### child(?child, ?parent) only if

- parent(?parent, ?child)
- count(child(?a, ?b)) = count(parent(?c, ?d))

## Expectations

- [x] grandparent([Alice], [Carol])
- [x] child([Carol], [Bob])

[Alice]: http://example.org/property-paths#alice
[Bob]: http://example.org/property-paths#bob
[Carol]: http://example.org/property-paths#carol
