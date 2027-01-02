## Answers

### raised(?assay, ?value)

- raised(assay1, 90)

### rate(?assay, ?inhibitor, ?rate)

- rate(assay1, with, 42.85714285714285714285714285714286)
- rate(assay1, without, 75)

### slower(?assay, ?percent)

- slower(assay1, 42.9)

### significant(?assay)

- significant(assay1)

## Check results

- [x] rate(?assay, without, ?rate): holds for 1 answer, shares only fastest, substrate and km
- [x] rate(?assay, with, ?rate): holds for 1 answer, shares the rules of raised
