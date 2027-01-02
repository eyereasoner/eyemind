## Answers

### grandparent(?old, ?young)

- grandparent([Alice], [Carol])

### child(?child, ?parent)

- child([Bob], [Alice])
- child([Carol], [Bob])

## Check results

- [x] grandparent(?old, ?young): holds for 1 answer, shares only parent
- [x] child(?child, ?parent): holds for 2 answers, shares the rules of child

[Alice]: http://example.org/property-paths#alice
[Carol]: http://example.org/property-paths#carol
[Bob]: http://example.org/property-paths#bob
