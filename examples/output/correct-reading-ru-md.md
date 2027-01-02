## Answers

### current(?station, ?reading)

- current([north], 18)
- current([south], 21)

### history(?station, ?reading)

- history([north], 19)

### replaced(?station)

- replaced([north])

## Check results

- [x] current(?station, ?reading): holds for 2 answers, shares the rules of current, changed and replaced
- [x] history(?station, ?reading): holds for 1 answer, shares the rules of changed

[north]: https://example.org/stations/north
[south]: https://example.org/stations/south
