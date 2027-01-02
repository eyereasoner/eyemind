## Answers

### far(?word, ?wide)

- far([cycling], [travel])

### synonym([cycling], ?other)

- synonym([cycling], [bike travel])
- synonym([cycling], <https://example.org/transport#biking>)

### place(?text, ?wide, ?collection)

- place(Cycling, [travel], [active modes])

## Check results

- [x] far(?word, ?wide): holds for 1 answer, shares only next and wider
- [x] synonym(?word, ?other): holds for 6 answers, shares the rules of synonym

[cycling]: https://example.org/transport#cycling
[travel]: https://example.org/transport#travel
[bike travel]: https://example.org/transport#bikeTravel
[active modes]: https://example.org/transport#activeModes
