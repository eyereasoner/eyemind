<!-- Two black umbrellas wait at a lost property office. Neither has a web
     address or a number. A link to #name gives each a name in this file, and
     the rules match them with the people who lost one. -->

# Whose umbrella is this?

Two **black umbrellas** came in today. They look the same on paper, so
each one needs a name of its own.

## Facts

The addresses at the end start with `#`, so they name things on this page.

Each thing has a kind, a colour and the place where it was found or lost.

- found([umbrella with a wooden handle], umbrella, black, bus 5)
- found([umbrella with a torn edge], umbrella, black, library)
- found([scarf], scarf, red, library)

- lost(Nora, umbrella, black, bus 5)
- lost(Omar, umbrella, black, library)
- lost(Lea, umbrella, black, library)

## Rules

### candidate(?item, ?person) if

- found(?item, ?kind, ?colour, ?place)
- lost(?person, ?kind, ?colour, ?place)

Two candidates for one item means that somebody has to look closer.

### disputed(?item) if

- candidate(?item, ?one)
- candidate(?item, ?other)
- ?one != ?other

### handBack(?item, ?person) if

- candidate(?item, ?person)
- not disputed(?item)

### claimed(?item) if

- candidate(?item, ?person)

### keep(?item) if

- found(?item, ?kind, ?colour, ?place)
- not claimed(?item)

## Questions

- handBack(?item, ?person)
- disputed(?item)
- keep(?item)

## Checks

Count the people for each thing: one when we hand it back, and none when we
keep it.

### handBack(?item, ?person) only if

- 1 = count(candidate(?item, ?anybody))

### keep(?item) only if

- 0 = count(candidate(?item, ?anybody))

Everything that came in is handed back, disputed or kept, and never two of these.

### found(?item, ?kind, ?colour, ?place) only if

- 1 = count(handBack(?item, ?person)) + count(disputed(?item)) + count(keep(?item))

## Expectations

A name on this page is the same thing under any label.

- [x] handBack([the first umbrella], Nora)
- [x] disputed([the second umbrella])
- [ ] handBack([the second umbrella], Omar)

[umbrella with a wooden handle]: #umbrella-1
[umbrella with a torn edge]: #umbrella-2
[scarf]: #scarf
[the first umbrella]: #umbrella-1
[the second umbrella]: #umbrella-2
