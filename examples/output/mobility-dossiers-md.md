## Answers

### verdict(?who, ?provision, ?verdict)

- verdict(Milan, disability card, incomplete)
- verdict(Milan, parking, yes)
- verdict(Samira, disability card, yes)
- verdict(Samira, parking, no)
- verdict(Zoë, disability card, no)
- verdict(Zoë, parking, yes)

### lacks(?who, ?provision, ?part)

- lacks(Milan, disability card, transport)

### low(?who, ?provision, ?part)

- low(Samira, parking, walking)
- low(Zoë, disability card, transport)

## Check results

- [x] verdict(?who, ?provision, ?verdict): holds for 6 answers, shares the rules of verdict, incomplete, short, lacks, low and known
- [x] lacks(?who, ?provision, ?part): holds for 1 answer, shares the rules of lacks and known
