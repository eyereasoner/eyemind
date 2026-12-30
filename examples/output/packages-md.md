## Answers

### mayUse(?person, ?machine)

- mayUse([Alice], [laser cutter])
- mayUse([Carol], [laser cutter])

### mayNotUse(?person, ?machine)

- mayNotUse([Bob], [laser cutter])
- mayNotUse([Dave], [laser cutter])
- mayNotUse([Erin], [laser cutter])

### unused(?number, ?reason)

- unused(4, not meant for access to machines)
- unused(5, changed after it was signed)
- unused(6, signed with a key that nobody else has checked)

[Alice]: https://example.org/workshop#alice
[laser cutter]: https://example.org/workshop#laserCutter
[Carol]: https://example.org/workshop#carol
[Bob]: https://example.org/workshop#bob
[Dave]: https://example.org/workshop#dave
[Erin]: https://example.org/workshop#erin
