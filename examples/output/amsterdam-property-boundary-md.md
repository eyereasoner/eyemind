## Answers

### distance(?file, ?centimeters, ?article)

- distance(center tree, 100, local rule 2.75)
- distance(outer tree, 200, BW 5:42)

### meters(?file, ?meters)

- meters(center tree, 1)
- meters(outer tree, 2)

### lacks(?file, ?question, ?item)

- lacks(center tree, can they object, height of the wall)
- lacks(center tree, may it stay, consent of the neighbor)
- lacks(center tree, who pays for damage, day of the notice)
- lacks(outer tree, can they object, height of the wall)
- lacks(outer tree, may it stay, consent of the neighbor)
- lacks(outer tree, who pays for damage, day of the notice)

## Check results

- [x] distance(?file, ?distance, ?article): holds for 2 answers, shares the rules of distance, nearby and special
- [x] meters(?file, ?meters): holds for 2 answers, shares the rules of distance, nearby and special
- [x] lacks(?file, ?question, ?item): holds for 6 answers, shares only needs and received
