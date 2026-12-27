<!-- Two black umbrellas wait at a lost property office. Neither has a web
     address or a number. A link to #name gives each a name in this file, and
     the rules match them with the people who lost one. -->

# Whose umbrella is this?

Two **black umbrellas** came in today. They look the same in a table, so
each one needs a name of its own.

## Facts

A link that starts with `#` names a thing on this page.

### found

| Item | Kind | Colour | Place |
| --- | --- | --- | --- |
| [umbrella with a wooden handle](#umbrella-1) | umbrella | black | bus 5 |
| [umbrella with a torn edge](#umbrella-2) | umbrella | black | library |
| [scarf](#scarf) | scarf | red | library |

### lost

| Person | Kind | Colour | Place |
| --- | --- | --- | --- |
| Nora | umbrella | black | bus 5 |
| Omar | umbrella | black | library |
| Lea | umbrella | black | library |

## Rules

### candidate(?item, ?person)

- found(?item, ?kind, ?colour, ?place)
- lost(?person, ?kind, ?colour, ?place)

Two candidates for one item means that somebody has to look closer.

### disputed(?item)

- candidate(?item, ?one)
- candidate(?item, ?other)
- ?one != ?other

### handBack(?item, ?person)

- candidate(?item, ?person)
- not disputed(?item)

### claimed(?item)

- candidate(?item, ?person)

### keep(?item)

- found(?item, ?kind, ?colour, ?place)
- not claimed(?item)

## Questions

- handBack(?item, ?person)
- disputed(?item)
- keep(?item)

## Expectations

A name on this page is the same thing under any label.

- [x] handBack([the first umbrella](#umbrella-1), Nora)
- [x] disputed([the second umbrella](#umbrella-2))
- [ ] handBack([the second umbrella](#umbrella-2), Omar)
