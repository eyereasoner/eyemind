# Proof in Logic Markdown

## Answers

### certain crowded(?place)

| place |
| --- |
| loft |

## Steps

### question 1(loft)

Clause 14, line 53:

| ?place |
| --- |
| loft |

- certain crowded(loft)

### certain crowded(loft)

Clause 205:

| `A` | `Cs` |
| --- | --- |
| crowded(loft) | \[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Ada, east) \>= 0\], \[share(Ada, north) \>= 0\], \[share(Ada, south) \>= 0\], \[share(Ada, west) \>= 0\], \[share(Bas, east) \>= 0\], \[share(Bas, north) \>= 0\], \[share(Bas, south) \>= 0\], \[share(Bas, west) \>= 0\], \[share(Cleo, east) \>= 0\], \[share(Cleo, north) \>= 0\], \[share(Cleo, south) \>= 0\], \[share(Cleo, west) \>= 0\], \[share(Dirk, east) \>= 0\], \[share(Dirk, north) \>= 0\], \[share(Dirk, south) \>= 0\], \[share(Dirk, west) \>= 0\], \[share(Eva, east) \>= 0\], \[share(Eva, north) \>= 0\], \[share(Eva, south) \>= 0\], \[share(Eva, west) \>= 0\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\]\] |

- cases:possible(crowded(loft))
- cases:connected(crowded(loft), \[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Ada, east) \>= 0\], \[share(Ada, north) \>= 0\], \[share(Ada, south) \>= 0\], \[share(Ada, west) \>= 0\], \[share(Bas, east) \>= 0\], \[share(Bas, north) \>= 0\], \[share(Bas, south) \>= 0\], \[share(Bas, west) \>= 0\], \[share(Cleo, east) \>= 0\], \[share(Cleo, north) \>= 0\], \[share(Cleo, south) \>= 0\], \[share(Cleo, west) \>= 0\], \[share(Dirk, east) \>= 0\], \[share(Dirk, north) \>= 0\], \[share(Dirk, south) \>= 0\], \[share(Dirk, west) \>= 0\], \[share(Eva, east) \>= 0\], \[share(Eva, north) \>= 0\], \[share(Eva, south) \>= 0\], \[share(Eva, west) \>= 0\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\]\])
- cases:solve(\[\[never crowded(loft)\], \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Ada, east) \>= 0\], \[share(Ada, north) \>= 0\], \[share(Ada, south) \>= 0\], \[share(Ada, west) \>= 0\], \[share(Bas, east) \>= 0\], \[share(Bas, north) \>= 0\], \[share(Bas, south) \>= 0\], \[share(Bas, west) \>= 0\], \[share(Cleo, east) \>= 0\], \[share(Cleo, north) \>= 0\], \[share(Cleo, south) \>= 0\], \[share(Cleo, west) \>= 0\], \[share(Dirk, east) \>= 0\], \[share(Dirk, north) \>= 0\], \[share(Dirk, south) \>= 0\], \[share(Dirk, west) \>= 0\], \[share(Eva, east) \>= 0\], \[share(Eva, north) \>= 0\], \[share(Eva, south) \>= 0\], \[share(Eva, west) \>= 0\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\]\], none)

### cases:possible(crowded(loft))

Clause 13, line 47:

| ?hole | `K0` | `T0` |
| --- | --- | --- |
| north | 1 | sum:terms(sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north))) |

- hole(north)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north)), sum:of(0, "1")), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1)

### cases:connected(crowded(loft), \[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Ada, east) \>= 0\], \[share(Ada, north) \>= 0\], \[share(Ada, south) \>= 0\], \[share(Ada, west) \>= 0\], \[share(Bas, east) \>= 0\], \[share(Bas, north) \>= 0\], \[share(Bas, south) \>= 0\], \[share(Bas, west) \>= 0\], \[share(Cleo, east) \>= 0\], \[share(Cleo, north) \>= 0\], \[share(Cleo, south) \>= 0\], \[share(Cleo, west) \>= 0\], \[share(Dirk, east) \>= 0\], \[share(Dirk, north) \>= 0\], \[share(Dirk, south) \>= 0\], \[share(Dirk, west) \>= 0\], \[share(Eva, east) \>= 0\], \[share(Eva, north) \>= 0\], \[share(Eva, south) \>= 0\], \[share(Eva, west) \>= 0\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\]\])

Clause 210:

| `A` | `Cs` | `C` | `Cs0` | `All17` | `Item20` | `_#0` | `Arity22` | `I18` | `H19` | `Before21` | `Start` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| crowded(loft) | \[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Ada, east) \>= 0\], \[share(Ada, north) \>= 0\], \[share(Ada, south) \>= 0\], \[share(Ada, west) \>= 0\], \[share(Bas, east) \>= 0\], \[share(Bas, north) \>= 0\], \[share(Bas, south) \>= 0\], \[share(Bas, west) \>= 0\], \[share(Cleo, east) \>= 0\], \[share(Cleo, north) \>= 0\], \[share(Cleo, south) \>= 0\], \[share(Cleo, west) \>= 0\], \[share(Dirk, east) \>= 0\], \[share(Dirk, north) \>= 0\], \[share(Dirk, south) \>= 0\], \[share(Dirk, west) \>= 0\], \[share(Eva, east) \>= 0\], \[share(Eva, north) \>= 0\], \[share(Eva, south) \>= 0\], \[share(Eva, west) \>= 0\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\]\] | ?A | \[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\]\] | `all([struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))])` | ?B | ?C | ?D | ?E | ?F | ?G | \[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\]\] |

- `findall_sorted(A, or(struct('cases:clause', struct('$md:crowded', 'loft'), A), struct('cases:clause', never(struct('$md:crowded', 'loft')), A)), [[struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))]])`
- `univ(all([struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))]), ['all', [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))]])`
- `findall(B, and(functor(all([struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))]), C, D), struct('amounts:upto', D, E), arg(E, all([struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))]), B), once(or(eq(E, 1), and(is(F, sub(E, 1)), arg(F, all([struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))]), G), not_identical(B, G))))), [[struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))]])`
- cases:grow(\[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\]\], \[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Ada, east) \>= 0\], \[share(Ada, north) \>= 0\], \[share(Ada, south) \>= 0\], \[share(Ada, west) \>= 0\], \[share(Bas, east) \>= 0\], \[share(Bas, north) \>= 0\], \[share(Bas, south) \>= 0\], \[share(Bas, west) \>= 0\], \[share(Cleo, east) \>= 0\], \[share(Cleo, north) \>= 0\], \[share(Cleo, south) \>= 0\], \[share(Cleo, west) \>= 0\], \[share(Dirk, east) \>= 0\], \[share(Dirk, north) \>= 0\], \[share(Dirk, south) \>= 0\], \[share(Dirk, west) \>= 0\], \[share(Eva, east) \>= 0\], \[share(Eva, north) \>= 0\], \[share(Eva, south) \>= 0\], \[share(Eva, west) \>= 0\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\]\])

### cases:grow(\[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\]\], \[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Ada, east) \>= 0\], \[share(Ada, north) \>= 0\], \[share(Ada, south) \>= 0\], \[share(Ada, west) \>= 0\], \[share(Bas, east) \>= 0\], \[share(Bas, north) \>= 0\], \[share(Bas, south) \>= 0\], \[share(Bas, west) \>= 0\], \[share(Cleo, east) \>= 0\], \[share(Cleo, north) \>= 0\], \[share(Cleo, south) \>= 0\], \[share(Cleo, west) \>= 0\], \[share(Dirk, east) \>= 0\], \[share(Dirk, north) \>= 0\], \[share(Dirk, south) \>= 0\], \[share(Dirk, west) \>= 0\], \[share(Eva, east) \>= 0\], \[share(Eva, north) \>= 0\], \[share(Eva, south) \>= 0\], \[share(Eva, west) \>= 0\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\]\])

Clause 211:

| `Cs` | `Ds` | `All` | `A` | `_#0` | `Arity23` | `I` | `C` | `Parts` | `_#1` | `Arity24` | `J` | `L` | `B` | `_#2` | `T` | `_#3` | `Arity25` | `H` | `_#4` | `As0` | `All26` | `Item29` | `_#5` | `Arity31` | `I27` | `H28` | `Before30` | `As` | `Atoms` | `_#6` | `Arity32` | `Next0` | `All33` | `Item36` | `_#7` | `Arity38` | `I34` | `H35` | `Before37` | `Next` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\]\] | \[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Ada, east) \>= 0\], \[share(Ada, north) \>= 0\], \[share(Ada, south) \>= 0\], \[share(Ada, west) \>= 0\], \[share(Bas, east) \>= 0\], \[share(Bas, north) \>= 0\], \[share(Bas, south) \>= 0\], \[share(Bas, west) \>= 0\], \[share(Cleo, east) \>= 0\], \[share(Cleo, north) \>= 0\], \[share(Cleo, south) \>= 0\], \[share(Cleo, west) \>= 0\], \[share(Dirk, east) \>= 0\], \[share(Dirk, north) \>= 0\], \[share(Dirk, south) \>= 0\], \[share(Dirk, west) \>= 0\], \[share(Eva, east) \>= 0\], \[share(Eva, north) \>= 0\], \[share(Eva, south) \>= 0\], \[share(Eva, west) \>= 0\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\]\] | `all([struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))])` | ?H | ?I | ?J | ?K | ?L | ?M | ?N | ?O | ?P | ?Q | ?R | ?S | ?T | ?U | ?V | ?W | ?X | \[crowded(loft), crowded(loft), crowded(loft), crowded(loft), amount:share(Ada, east), amount:share(Ada, north), amount:share(Ada, south), amount:share(Ada, west), amount:share(Bas, east), amount:share(Bas, north), amount:share(Bas, south), amount:share(Bas, west), amount:share(Cleo, east), amount:share(Cleo, north), amount:share(Cleo, south), amount:share(Cleo, west), amount:share(Dirk, east), amount:share(Dirk, north), amount:share(Dirk, south), amount:share(Dirk, west), amount:share(Eva, east), amount:share(Eva, north), amount:share(Eva, south), amount:share(Eva, west), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\] | `all(struct('$md:crowded', 'loft'), struct('$md:crowded', 'loft'), struct('$md:crowded', 'loft'), struct('$md:crowded', 'loft'), struct('$amount:share', 'Ada', 'east'), struct('$amount:share', 'Ada', 'north'), struct('$amount:share', 'Ada', 'south'), struct('$amount:share', 'Ada', 'west'), struct('$amount:share', 'Bas', 'east'), struct('$amount:share', 'Bas', 'north'), struct('$amount:share', 'Bas', 'south'), struct('$amount:share', 'Bas', 'west'), struct('$amount:share', 'Cleo', 'east'), struct('$amount:share', 'Cleo', 'north'), struct('$amount:share', 'Cleo', 'south'), struct('$amount:share', 'Cleo', 'west'), struct('$amount:share', 'Dirk', 'east'), struct('$amount:share', 'Dirk', 'north'), struct('$amount:share', 'Dirk', 'south'), struct('$amount:share', 'Dirk', 'west'), struct('$amount:share', 'Eva', 'east'), struct('$amount:share', 'Eva', 'north'), struct('$amount:share', 'Eva', 'south'), struct('$amount:share', 'Eva', 'west'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west')))))` | ?Y | ?Z | ?A1 | ?B1 | ?C1 | ?D1 | \[crowded(loft), amount:share(Ada, east), amount:share(Ada, north), amount:share(Ada, south), amount:share(Ada, west), amount:share(Bas, east), amount:share(Bas, north), amount:share(Bas, south), amount:share(Bas, west), amount:share(Cleo, east), amount:share(Cleo, north), amount:share(Cleo, south), amount:share(Cleo, west), amount:share(Dirk, east), amount:share(Dirk, north), amount:share(Dirk, south), amount:share(Dirk, west), amount:share(Eva, east), amount:share(Eva, north), amount:share(Eva, south), amount:share(Eva, west), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\] | `atoms(struct('$md:crowded', 'loft'), struct('$amount:share', 'Ada', 'east'), struct('$amount:share', 'Ada', 'north'), struct('$amount:share', 'Ada', 'south'), struct('$amount:share', 'Ada', 'west'), struct('$amount:share', 'Bas', 'east'), struct('$amount:share', 'Bas', 'north'), struct('$amount:share', 'Bas', 'south'), struct('$amount:share', 'Bas', 'west'), struct('$amount:share', 'Cleo', 'east'), struct('$amount:share', 'Cleo', 'north'), struct('$amount:share', 'Cleo', 'south'), struct('$amount:share', 'Cleo', 'west'), struct('$amount:share', 'Dirk', 'east'), struct('$amount:share', 'Dirk', 'north'), struct('$amount:share', 'Dirk', 'south'), struct('$amount:share', 'Dirk', 'west'), struct('$amount:share', 'Eva', 'east'), struct('$amount:share', 'Eva', 'north'), struct('$amount:share', 'Eva', 'south'), struct('$amount:share', 'Eva', 'west'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west')))))` | ?E1 | ?F1 | \[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Ada, east) \>= 0\], \[share(Ada, north) \>= 0\], \[share(Ada, south) \>= 0\], \[share(Ada, west) \>= 0\], \[share(Bas, east) \>= 0\], \[share(Bas, north) \>= 0\], \[share(Bas, south) \>= 0\], \[share(Bas, west) \>= 0\], \[share(Cleo, east) \>= 0\], \[share(Cleo, north) \>= 0\], \[share(Cleo, south) \>= 0\], \[share(Cleo, west) \>= 0\], \[share(Dirk, east) \>= 0\], \[share(Dirk, north) \>= 0\], \[share(Dirk, south) \>= 0\], \[share(Dirk, west) \>= 0\], \[share(Eva, east) \>= 0\], \[share(Eva, north) \>= 0\], \[share(Eva, south) \>= 0\], \[share(Eva, west) \>= 0\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\]\] | `all([struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))])` | ?G1 | ?H1 | ?I1 | ?J1 | ?K1 | ?L1 | \[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Ada, east) \>= 0\], \[share(Ada, north) \>= 0\], \[share(Ada, south) \>= 0\], \[share(Ada, west) \>= 0\], \[share(Bas, east) \>= 0\], \[share(Bas, north) \>= 0\], \[share(Bas, south) \>= 0\], \[share(Bas, west) \>= 0\], \[share(Cleo, east) \>= 0\], \[share(Cleo, north) \>= 0\], \[share(Cleo, south) \>= 0\], \[share(Cleo, west) \>= 0\], \[share(Dirk, east) \>= 0\], \[share(Dirk, north) \>= 0\], \[share(Dirk, south) \>= 0\], \[share(Dirk, west) \>= 0\], \[share(Eva, east) \>= 0\], \[share(Eva, north) \>= 0\], \[share(Eva, south) \>= 0\], \[share(Eva, west) \>= 0\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\]\] |

- `univ(all([struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))]), ['all', [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))]])`
- `findall_sorted(H, and(functor(all([struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))]), I, J), struct('amounts:upto', J, K), arg(K, all([struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))]), L), univ(M, ['c', ...L]), functor(M, N, O), struct('amounts:upto', O, P), arg(P, M, Q), once(or(unify(Q, never(R)), unify(Q, R))), or(unify(H, R), and(unify(R, struct('$sum', S, T)), functor(T, U, V), struct('amounts:upto', V, W), arg(W, T, of(X, H))))), [struct('$md:crowded', 'loft'), struct('$md:crowded', 'loft'), struct('$md:crowded', 'loft'), struct('$md:crowded', 'loft'), struct('$amount:share', 'Ada', 'east'), struct('$amount:share', 'Ada', 'north'), struct('$amount:share', 'Ada', 'south'), struct('$amount:share', 'Ada', 'west'), struct('$amount:share', 'Bas', 'east'), struct('$amount:share', 'Bas', 'north'), struct('$amount:share', 'Bas', 'south'), struct('$amount:share', 'Bas', 'west'), struct('$amount:share', 'Cleo', 'east'), struct('$amount:share', 'Cleo', 'north'), struct('$amount:share', 'Cleo', 'south'), struct('$amount:share', 'Cleo', 'west'), struct('$amount:share', 'Dirk', 'east'), struct('$amount:share', 'Dirk', 'north'), struct('$amount:share', 'Dirk', 'south'), struct('$amount:share', 'Dirk', 'west'), struct('$amount:share', 'Eva', 'east'), struct('$amount:share', 'Eva', 'north'), struct('$amount:share', 'Eva', 'south'), struct('$amount:share', 'Eva', 'west'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))])`
- `univ(all(struct('$md:crowded', 'loft'), struct('$md:crowded', 'loft'), struct('$md:crowded', 'loft'), struct('$md:crowded', 'loft'), struct('$amount:share', 'Ada', 'east'), struct('$amount:share', 'Ada', 'north'), struct('$amount:share', 'Ada', 'south'), struct('$amount:share', 'Ada', 'west'), struct('$amount:share', 'Bas', 'east'), struct('$amount:share', 'Bas', 'north'), struct('$amount:share', 'Bas', 'south'), struct('$amount:share', 'Bas', 'west'), struct('$amount:share', 'Cleo', 'east'), struct('$amount:share', 'Cleo', 'north'), struct('$amount:share', 'Cleo', 'south'), struct('$amount:share', 'Cleo', 'west'), struct('$amount:share', 'Dirk', 'east'), struct('$amount:share', 'Dirk', 'north'), struct('$amount:share', 'Dirk', 'south'), struct('$amount:share', 'Dirk', 'west'), struct('$amount:share', 'Eva', 'east'), struct('$amount:share', 'Eva', 'north'), struct('$amount:share', 'Eva', 'south'), struct('$amount:share', 'Eva', 'west'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))), ['all', struct('$md:crowded', 'loft'), struct('$md:crowded', 'loft'), struct('$md:crowded', 'loft'), struct('$md:crowded', 'loft'), struct('$amount:share', 'Ada', 'east'), struct('$amount:share', 'Ada', 'north'), struct('$amount:share', 'Ada', 'south'), struct('$amount:share', 'Ada', 'west'), struct('$amount:share', 'Bas', 'east'), struct('$amount:share', 'Bas', 'north'), struct('$amount:share', 'Bas', 'south'), struct('$amount:share', 'Bas', 'west'), struct('$amount:share', 'Cleo', 'east'), struct('$amount:share', 'Cleo', 'north'), struct('$amount:share', 'Cleo', 'south'), struct('$amount:share', 'Cleo', 'west'), struct('$amount:share', 'Dirk', 'east'), struct('$amount:share', 'Dirk', 'north'), struct('$amount:share', 'Dirk', 'south'), struct('$amount:share', 'Dirk', 'west'), struct('$amount:share', 'Eva', 'east'), struct('$amount:share', 'Eva', 'north'), struct('$amount:share', 'Eva', 'south'), struct('$amount:share', 'Eva', 'west'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))])`
- `findall(Y, and(functor(all(struct('$md:crowded', 'loft'), struct('$md:crowded', 'loft'), struct('$md:crowded', 'loft'), struct('$md:crowded', 'loft'), struct('$amount:share', 'Ada', 'east'), struct('$amount:share', 'Ada', 'north'), struct('$amount:share', 'Ada', 'south'), struct('$amount:share', 'Ada', 'west'), struct('$amount:share', 'Bas', 'east'), struct('$amount:share', 'Bas', 'north'), struct('$amount:share', 'Bas', 'south'), struct('$amount:share', 'Bas', 'west'), struct('$amount:share', 'Cleo', 'east'), struct('$amount:share', 'Cleo', 'north'), struct('$amount:share', 'Cleo', 'south'), struct('$amount:share', 'Cleo', 'west'), struct('$amount:share', 'Dirk', 'east'), struct('$amount:share', 'Dirk', 'north'), struct('$amount:share', 'Dirk', 'south'), struct('$amount:share', 'Dirk', 'west'), struct('$amount:share', 'Eva', 'east'), struct('$amount:share', 'Eva', 'north'), struct('$amount:share', 'Eva', 'south'), struct('$amount:share', 'Eva', 'west'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))), Z, A1), struct('amounts:upto', A1, B1), arg(B1, all(struct('$md:crowded', 'loft'), struct('$md:crowded', 'loft'), struct('$md:crowded', 'loft'), struct('$md:crowded', 'loft'), struct('$amount:share', 'Ada', 'east'), struct('$amount:share', 'Ada', 'north'), struct('$amount:share', 'Ada', 'south'), struct('$amount:share', 'Ada', 'west'), struct('$amount:share', 'Bas', 'east'), struct('$amount:share', 'Bas', 'north'), struct('$amount:share', 'Bas', 'south'), struct('$amount:share', 'Bas', 'west'), struct('$amount:share', 'Cleo', 'east'), struct('$amount:share', 'Cleo', 'north'), struct('$amount:share', 'Cleo', 'south'), struct('$amount:share', 'Cleo', 'west'), struct('$amount:share', 'Dirk', 'east'), struct('$amount:share', 'Dirk', 'north'), struct('$amount:share', 'Dirk', 'south'), struct('$amount:share', 'Dirk', 'west'), struct('$amount:share', 'Eva', 'east'), struct('$amount:share', 'Eva', 'north'), struct('$amount:share', 'Eva', 'south'), struct('$amount:share', 'Eva', 'west'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))), Y), once(or(eq(B1, 1), and(is(C1, sub(B1, 1)), arg(C1, all(struct('$md:crowded', 'loft'), struct('$md:crowded', 'loft'), struct('$md:crowded', 'loft'), struct('$md:crowded', 'loft'), struct('$amount:share', 'Ada', 'east'), struct('$amount:share', 'Ada', 'north'), struct('$amount:share', 'Ada', 'south'), struct('$amount:share', 'Ada', 'west'), struct('$amount:share', 'Bas', 'east'), struct('$amount:share', 'Bas', 'north'), struct('$amount:share', 'Bas', 'south'), struct('$amount:share', 'Bas', 'west'), struct('$amount:share', 'Cleo', 'east'), struct('$amount:share', 'Cleo', 'north'), struct('$amount:share', 'Cleo', 'south'), struct('$amount:share', 'Cleo', 'west'), struct('$amount:share', 'Dirk', 'east'), struct('$amount:share', 'Dirk', 'north'), struct('$amount:share', 'Dirk', 'south'), struct('$amount:share', 'Dirk', 'west'), struct('$amount:share', 'Eva', 'east'), struct('$amount:share', 'Eva', 'north'), struct('$amount:share', 'Eva', 'south'), struct('$amount:share', 'Eva', 'west'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))), D1), not_identical(Y, D1))))), [struct('$md:crowded', 'loft'), struct('$amount:share', 'Ada', 'east'), struct('$amount:share', 'Ada', 'north'), struct('$amount:share', 'Ada', 'south'), struct('$amount:share', 'Ada', 'west'), struct('$amount:share', 'Bas', 'east'), struct('$amount:share', 'Bas', 'north'), struct('$amount:share', 'Bas', 'south'), struct('$amount:share', 'Bas', 'west'), struct('$amount:share', 'Cleo', 'east'), struct('$amount:share', 'Cleo', 'north'), struct('$amount:share', 'Cleo', 'south'), struct('$amount:share', 'Cleo', 'west'), struct('$amount:share', 'Dirk', 'east'), struct('$amount:share', 'Dirk', 'north'), struct('$amount:share', 'Dirk', 'south'), struct('$amount:share', 'Dirk', 'west'), struct('$amount:share', 'Eva', 'east'), struct('$amount:share', 'Eva', 'north'), struct('$amount:share', 'Eva', 'south'), struct('$amount:share', 'Eva', 'west'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))])`
- `univ(atoms(struct('$md:crowded', 'loft'), struct('$amount:share', 'Ada', 'east'), struct('$amount:share', 'Ada', 'north'), struct('$amount:share', 'Ada', 'south'), struct('$amount:share', 'Ada', 'west'), struct('$amount:share', 'Bas', 'east'), struct('$amount:share', 'Bas', 'north'), struct('$amount:share', 'Bas', 'south'), struct('$amount:share', 'Bas', 'west'), struct('$amount:share', 'Cleo', 'east'), struct('$amount:share', 'Cleo', 'north'), struct('$amount:share', 'Cleo', 'south'), struct('$amount:share', 'Cleo', 'west'), struct('$amount:share', 'Dirk', 'east'), struct('$amount:share', 'Dirk', 'north'), struct('$amount:share', 'Dirk', 'south'), struct('$amount:share', 'Dirk', 'west'), struct('$amount:share', 'Eva', 'east'), struct('$amount:share', 'Eva', 'north'), struct('$amount:share', 'Eva', 'south'), struct('$amount:share', 'Eva', 'west'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))), ['atoms', struct('$md:crowded', 'loft'), struct('$amount:share', 'Ada', 'east'), struct('$amount:share', 'Ada', 'north'), struct('$amount:share', 'Ada', 'south'), struct('$amount:share', 'Ada', 'west'), struct('$amount:share', 'Bas', 'east'), struct('$amount:share', 'Bas', 'north'), struct('$amount:share', 'Bas', 'south'), struct('$amount:share', 'Bas', 'west'), struct('$amount:share', 'Cleo', 'east'), struct('$amount:share', 'Cleo', 'north'), struct('$amount:share', 'Cleo', 'south'), struct('$amount:share', 'Cleo', 'west'), struct('$amount:share', 'Dirk', 'east'), struct('$amount:share', 'Dirk', 'north'), struct('$amount:share', 'Dirk', 'south'), struct('$amount:share', 'Dirk', 'west'), struct('$amount:share', 'Eva', 'east'), struct('$amount:share', 'Eva', 'north'), struct('$amount:share', 'Eva', 'south'), struct('$amount:share', 'Eva', 'west'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))])`
- `findall_sorted(L, and(functor(atoms(struct('$md:crowded', 'loft'), struct('$amount:share', 'Ada', 'east'), struct('$amount:share', 'Ada', 'north'), struct('$amount:share', 'Ada', 'south'), struct('$amount:share', 'Ada', 'west'), struct('$amount:share', 'Bas', 'east'), struct('$amount:share', 'Bas', 'north'), struct('$amount:share', 'Bas', 'south'), struct('$amount:share', 'Bas', 'west'), struct('$amount:share', 'Cleo', 'east'), struct('$amount:share', 'Cleo', 'north'), struct('$amount:share', 'Cleo', 'south'), struct('$amount:share', 'Cleo', 'west'), struct('$amount:share', 'Dirk', 'east'), struct('$amount:share', 'Dirk', 'north'), struct('$amount:share', 'Dirk', 'south'), struct('$amount:share', 'Dirk', 'west'), struct('$amount:share', 'Eva', 'east'), struct('$amount:share', 'Eva', 'north'), struct('$amount:share', 'Eva', 'south'), struct('$amount:share', 'Eva', 'west'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))), E1, F1), struct('amounts:upto', F1, K), arg(K, atoms(struct('$md:crowded', 'loft'), struct('$amount:share', 'Ada', 'east'), struct('$amount:share', 'Ada', 'north'), struct('$amount:share', 'Ada', 'south'), struct('$amount:share', 'Ada', 'west'), struct('$amount:share', 'Bas', 'east'), struct('$amount:share', 'Bas', 'north'), struct('$amount:share', 'Bas', 'south'), struct('$amount:share', 'Bas', 'west'), struct('$amount:share', 'Cleo', 'east'), struct('$amount:share', 'Cleo', 'north'), struct('$amount:share', 'Cleo', 'south'), struct('$amount:share', 'Cleo', 'west'), struct('$amount:share', 'Dirk', 'east'), struct('$amount:share', 'Dirk', 'north'), struct('$amount:share', 'Dirk', 'south'), struct('$amount:share', 'Dirk', 'west'), struct('$amount:share', 'Eva', 'east'), struct('$amount:share', 'Eva', 'north'), struct('$amount:share', 'Eva', 'south'), struct('$amount:share', 'Eva', 'west'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))), H), or(struct('cases:clause', H, L), struct('cases:clause', never(H), L))), [[struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))]])`
- `univ(all([struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))]), ['all', [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))]])`
- `findall(G1, and(functor(all([struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))]), H1, I1), struct('amounts:upto', I1, J1), arg(J1, all([struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))]), G1), once(or(eq(J1, 1), and(is(K1, sub(J1, 1)), arg(K1, all([struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))]), L1), not_identical(G1, L1))))), [[struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))]])`
- `or(and(identical([[struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))]], [[struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))]]), unify([[struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))]], [[struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))]])), struct('cases:grow', [[struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))]], [[struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))]]))`

### cases:possible(share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1)

Clause 13, line 47:

| ?hole | `K0` | `T0` |
| --- | --- | --- |
| north | 1 | sum:terms(sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north))) |

- hole(north)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north)), sum:of(0, "1")), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1)

### cases:possible(share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1)

Clause 13, line 47:

| ?hole | `K0` | `T0` |
| --- | --- | --- |
| east | 1 | sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Eva, east))) |

- hole(east)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Eva, east)), sum:of(0, "1")), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1)

### cases:possible(share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1)

Clause 13, line 47:

| ?hole | `K0` | `T0` |
| --- | --- | --- |
| south | 1 | sum:terms(sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Eva, south))) |

- hole(south)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Eva, south)), sum:of(0, "1")), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1)

### cases:possible(share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1)

Clause 13, line 47:

| ?hole | `K0` | `T0` |
| --- | --- | --- |
| west | 1 | sum:terms(sum:of(-1, amount:share(Ada, west)), sum:of(-1, amount:share(Bas, west)), sum:of(-1, amount:share(Cleo, west)), sum:of(-1, amount:share(Dirk, west)), sum:of(-1, amount:share(Eva, west))) |

- hole(west)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, west)), sum:of(-1, amount:share(Bas, west)), sum:of(-1, amount:share(Cleo, west)), sum:of(-1, amount:share(Dirk, west)), sum:of(-1, amount:share(Eva, west)), sum:of(0, "1")), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1)

### cases:possible(share(Ada, north) \>= 0)

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Ada, north))) |

- share(Ada, north) \>= 0

### share(Ada, north) \>= 0

Clause 10, line 34:

| ?pigeon | ?hole | `K0` | `T0` |
| --- | --- | --- | --- |
| Ada | north | 0 | sum:terms(sum:of(1, amount:share(Ada, north))) |

- pigeon(Ada)
- hole(north)
- amounts:atom(sum:products(sum:of(1, amount:share(Ada, north)), sum:of(0, "1"), sum:of(0, "1")), share(Ada, north) \>= 0)

### cases:possible(share(Ada, east) \>= 0)

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Ada, east))) |

- share(Ada, east) \>= 0

### share(Ada, east) \>= 0

Clause 10, line 34:

| ?pigeon | ?hole | `K0` | `T0` |
| --- | --- | --- | --- |
| Ada | east | 0 | sum:terms(sum:of(1, amount:share(Ada, east))) |

- pigeon(Ada)
- hole(east)
- amounts:atom(sum:products(sum:of(1, amount:share(Ada, east)), sum:of(0, "1"), sum:of(0, "1")), share(Ada, east) \>= 0)

### cases:possible(share(Ada, south) \>= 0)

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Ada, south))) |

- share(Ada, south) \>= 0

### share(Ada, south) \>= 0

Clause 10, line 34:

| ?pigeon | ?hole | `K0` | `T0` |
| --- | --- | --- | --- |
| Ada | south | 0 | sum:terms(sum:of(1, amount:share(Ada, south))) |

- pigeon(Ada)
- hole(south)
- amounts:atom(sum:products(sum:of(1, amount:share(Ada, south)), sum:of(0, "1"), sum:of(0, "1")), share(Ada, south) \>= 0)

### cases:possible(share(Ada, west) \>= 0)

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Ada, west))) |

- share(Ada, west) \>= 0

### share(Ada, west) \>= 0

Clause 10, line 34:

| ?pigeon | ?hole | `K0` | `T0` |
| --- | --- | --- | --- |
| Ada | west | 0 | sum:terms(sum:of(1, amount:share(Ada, west))) |

- pigeon(Ada)
- hole(west)
- amounts:atom(sum:products(sum:of(1, amount:share(Ada, west)), sum:of(0, "1"), sum:of(0, "1")), share(Ada, west) \>= 0)

### cases:possible(share(Bas, north) \>= 0)

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Bas, north))) |

- share(Bas, north) \>= 0

### share(Bas, north) \>= 0

Clause 10, line 34:

| ?pigeon | ?hole | `K0` | `T0` |
| --- | --- | --- | --- |
| Bas | north | 0 | sum:terms(sum:of(1, amount:share(Bas, north))) |

- pigeon(Bas)
- hole(north)
- amounts:atom(sum:products(sum:of(1, amount:share(Bas, north)), sum:of(0, "1"), sum:of(0, "1")), share(Bas, north) \>= 0)

### cases:possible(share(Bas, east) \>= 0)

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Bas, east))) |

- share(Bas, east) \>= 0

### share(Bas, east) \>= 0

Clause 10, line 34:

| ?pigeon | ?hole | `K0` | `T0` |
| --- | --- | --- | --- |
| Bas | east | 0 | sum:terms(sum:of(1, amount:share(Bas, east))) |

- pigeon(Bas)
- hole(east)
- amounts:atom(sum:products(sum:of(1, amount:share(Bas, east)), sum:of(0, "1"), sum:of(0, "1")), share(Bas, east) \>= 0)

### cases:possible(share(Bas, south) \>= 0)

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Bas, south))) |

- share(Bas, south) \>= 0

### share(Bas, south) \>= 0

Clause 10, line 34:

| ?pigeon | ?hole | `K0` | `T0` |
| --- | --- | --- | --- |
| Bas | south | 0 | sum:terms(sum:of(1, amount:share(Bas, south))) |

- pigeon(Bas)
- hole(south)
- amounts:atom(sum:products(sum:of(1, amount:share(Bas, south)), sum:of(0, "1"), sum:of(0, "1")), share(Bas, south) \>= 0)

### cases:possible(share(Bas, west) \>= 0)

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Bas, west))) |

- share(Bas, west) \>= 0

### share(Bas, west) \>= 0

Clause 10, line 34:

| ?pigeon | ?hole | `K0` | `T0` |
| --- | --- | --- | --- |
| Bas | west | 0 | sum:terms(sum:of(1, amount:share(Bas, west))) |

- pigeon(Bas)
- hole(west)
- amounts:atom(sum:products(sum:of(1, amount:share(Bas, west)), sum:of(0, "1"), sum:of(0, "1")), share(Bas, west) \>= 0)

### cases:possible(share(Cleo, north) \>= 0)

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, north))) |

- share(Cleo, north) \>= 0

### share(Cleo, north) \>= 0

Clause 10, line 34:

| ?pigeon | ?hole | `K0` | `T0` |
| --- | --- | --- | --- |
| Cleo | north | 0 | sum:terms(sum:of(1, amount:share(Cleo, north))) |

- pigeon(Cleo)
- hole(north)
- amounts:atom(sum:products(sum:of(1, amount:share(Cleo, north)), sum:of(0, "1"), sum:of(0, "1")), share(Cleo, north) \>= 0)

### cases:possible(share(Cleo, east) \>= 0)

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, east))) |

- share(Cleo, east) \>= 0

### share(Cleo, east) \>= 0

Clause 10, line 34:

| ?pigeon | ?hole | `K0` | `T0` |
| --- | --- | --- | --- |
| Cleo | east | 0 | sum:terms(sum:of(1, amount:share(Cleo, east))) |

- pigeon(Cleo)
- hole(east)
- amounts:atom(sum:products(sum:of(1, amount:share(Cleo, east)), sum:of(0, "1"), sum:of(0, "1")), share(Cleo, east) \>= 0)

### cases:possible(share(Cleo, south) \>= 0)

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, south))) |

- share(Cleo, south) \>= 0

### share(Cleo, south) \>= 0

Clause 10, line 34:

| ?pigeon | ?hole | `K0` | `T0` |
| --- | --- | --- | --- |
| Cleo | south | 0 | sum:terms(sum:of(1, amount:share(Cleo, south))) |

- pigeon(Cleo)
- hole(south)
- amounts:atom(sum:products(sum:of(1, amount:share(Cleo, south)), sum:of(0, "1"), sum:of(0, "1")), share(Cleo, south) \>= 0)

### cases:possible(share(Cleo, west) \>= 0)

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, west))) |

- share(Cleo, west) \>= 0

### share(Cleo, west) \>= 0

Clause 10, line 34:

| ?pigeon | ?hole | `K0` | `T0` |
| --- | --- | --- | --- |
| Cleo | west | 0 | sum:terms(sum:of(1, amount:share(Cleo, west))) |

- pigeon(Cleo)
- hole(west)
- amounts:atom(sum:products(sum:of(1, amount:share(Cleo, west)), sum:of(0, "1"), sum:of(0, "1")), share(Cleo, west) \>= 0)

### cases:possible(share(Dirk, north) \>= 0)

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, north))) |

- share(Dirk, north) \>= 0

### share(Dirk, north) \>= 0

Clause 10, line 34:

| ?pigeon | ?hole | `K0` | `T0` |
| --- | --- | --- | --- |
| Dirk | north | 0 | sum:terms(sum:of(1, amount:share(Dirk, north))) |

- pigeon(Dirk)
- hole(north)
- amounts:atom(sum:products(sum:of(1, amount:share(Dirk, north)), sum:of(0, "1"), sum:of(0, "1")), share(Dirk, north) \>= 0)

### cases:possible(share(Dirk, east) \>= 0)

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, east))) |

- share(Dirk, east) \>= 0

### share(Dirk, east) \>= 0

Clause 10, line 34:

| ?pigeon | ?hole | `K0` | `T0` |
| --- | --- | --- | --- |
| Dirk | east | 0 | sum:terms(sum:of(1, amount:share(Dirk, east))) |

- pigeon(Dirk)
- hole(east)
- amounts:atom(sum:products(sum:of(1, amount:share(Dirk, east)), sum:of(0, "1"), sum:of(0, "1")), share(Dirk, east) \>= 0)

### cases:possible(share(Dirk, south) \>= 0)

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, south))) |

- share(Dirk, south) \>= 0

### share(Dirk, south) \>= 0

Clause 10, line 34:

| ?pigeon | ?hole | `K0` | `T0` |
| --- | --- | --- | --- |
| Dirk | south | 0 | sum:terms(sum:of(1, amount:share(Dirk, south))) |

- pigeon(Dirk)
- hole(south)
- amounts:atom(sum:products(sum:of(1, amount:share(Dirk, south)), sum:of(0, "1"), sum:of(0, "1")), share(Dirk, south) \>= 0)

### cases:possible(share(Dirk, west) \>= 0)

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, west))) |

- share(Dirk, west) \>= 0

### share(Dirk, west) \>= 0

Clause 10, line 34:

| ?pigeon | ?hole | `K0` | `T0` |
| --- | --- | --- | --- |
| Dirk | west | 0 | sum:terms(sum:of(1, amount:share(Dirk, west))) |

- pigeon(Dirk)
- hole(west)
- amounts:atom(sum:products(sum:of(1, amount:share(Dirk, west)), sum:of(0, "1"), sum:of(0, "1")), share(Dirk, west) \>= 0)

### cases:possible(share(Eva, north) \>= 0)

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Eva, north))) |

- share(Eva, north) \>= 0

### share(Eva, north) \>= 0

Clause 10, line 34:

| ?pigeon | ?hole | `K0` | `T0` |
| --- | --- | --- | --- |
| Eva | north | 0 | sum:terms(sum:of(1, amount:share(Eva, north))) |

- pigeon(Eva)
- hole(north)
- amounts:atom(sum:products(sum:of(1, amount:share(Eva, north)), sum:of(0, "1"), sum:of(0, "1")), share(Eva, north) \>= 0)

### cases:possible(share(Eva, east) \>= 0)

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Eva, east))) |

- share(Eva, east) \>= 0

### share(Eva, east) \>= 0

Clause 10, line 34:

| ?pigeon | ?hole | `K0` | `T0` |
| --- | --- | --- | --- |
| Eva | east | 0 | sum:terms(sum:of(1, amount:share(Eva, east))) |

- pigeon(Eva)
- hole(east)
- amounts:atom(sum:products(sum:of(1, amount:share(Eva, east)), sum:of(0, "1"), sum:of(0, "1")), share(Eva, east) \>= 0)

### cases:possible(share(Eva, south) \>= 0)

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Eva, south))) |

- share(Eva, south) \>= 0

### share(Eva, south) \>= 0

Clause 10, line 34:

| ?pigeon | ?hole | `K0` | `T0` |
| --- | --- | --- | --- |
| Eva | south | 0 | sum:terms(sum:of(1, amount:share(Eva, south))) |

- pigeon(Eva)
- hole(south)
- amounts:atom(sum:products(sum:of(1, amount:share(Eva, south)), sum:of(0, "1"), sum:of(0, "1")), share(Eva, south) \>= 0)

### cases:possible(share(Eva, west) \>= 0)

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Eva, west))) |

- share(Eva, west) \>= 0

### share(Eva, west) \>= 0

Clause 10, line 34:

| ?pigeon | ?hole | `K0` | `T0` |
| --- | --- | --- | --- |
| Eva | west | 0 | sum:terms(sum:of(1, amount:share(Eva, west))) |

- pigeon(Eva)
- hole(west)
- amounts:atom(sum:products(sum:of(1, amount:share(Eva, west)), sum:of(0, "1"), sum:of(0, "1")), share(Eva, west) \>= 0)

### cases:possible(share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1)

Clause 198:

| `A1` | `A2` |
| --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Ada, east)), sum:of(1, amount:share(Ada, north)), sum:of(1, amount:share(Ada, south)), sum:of(1, amount:share(Ada, west))) |

- share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1

### share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1

Clause 11, line 41:

| ?pigeon | `K0` | `T0` | `K1` | `T1` |
| --- | --- | --- | --- | --- |
| Ada | -1 | sum:terms(sum:of(1, amount:share(Ada, east)), sum:of(1, amount:share(Ada, north)), sum:of(1, amount:share(Ada, south)), sum:of(1, amount:share(Ada, west))) | 1 | sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Ada, west))) |

- pigeon(Ada)
- amounts:atom(sum:products(sum:of(1, amount:share(Ada, north)), sum:of(1, amount:share(Ada, east)), sum:of(1, amount:share(Ada, south)), sum:of(1, amount:share(Ada, west)), sum:of(-1, "1"), sum:of(0, "1")), share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Ada, west)), sum:of(0, "1")), share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1)

### cases:possible(share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1)

Clause 198:

| `A1` | `A2` |
| --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Bas, east)), sum:of(1, amount:share(Bas, north)), sum:of(1, amount:share(Bas, south)), sum:of(1, amount:share(Bas, west))) |

- share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1

### share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1

Clause 11, line 41:

| ?pigeon | `K0` | `T0` | `K1` | `T1` |
| --- | --- | --- | --- | --- |
| Bas | -1 | sum:terms(sum:of(1, amount:share(Bas, east)), sum:of(1, amount:share(Bas, north)), sum:of(1, amount:share(Bas, south)), sum:of(1, amount:share(Bas, west))) | 1 | sum:terms(sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Bas, west))) |

- pigeon(Bas)
- amounts:atom(sum:products(sum:of(1, amount:share(Bas, north)), sum:of(1, amount:share(Bas, east)), sum:of(1, amount:share(Bas, south)), sum:of(1, amount:share(Bas, west)), sum:of(-1, "1"), sum:of(0, "1")), share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Bas, west)), sum:of(0, "1")), share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1)

### cases:possible(share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1)

Clause 198:

| `A1` | `A2` |
| --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Cleo, east)), sum:of(1, amount:share(Cleo, north)), sum:of(1, amount:share(Cleo, south)), sum:of(1, amount:share(Cleo, west))) |

- share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1

### share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1

Clause 11, line 41:

| ?pigeon | `K0` | `T0` | `K1` | `T1` |
| --- | --- | --- | --- | --- |
| Cleo | -1 | sum:terms(sum:of(1, amount:share(Cleo, east)), sum:of(1, amount:share(Cleo, north)), sum:of(1, amount:share(Cleo, south)), sum:of(1, amount:share(Cleo, west))) | 1 | sum:terms(sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Cleo, west))) |

- pigeon(Cleo)
- amounts:atom(sum:products(sum:of(1, amount:share(Cleo, north)), sum:of(1, amount:share(Cleo, east)), sum:of(1, amount:share(Cleo, south)), sum:of(1, amount:share(Cleo, west)), sum:of(-1, "1"), sum:of(0, "1")), share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Cleo, west)), sum:of(0, "1")), share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1)

### cases:possible(share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1)

Clause 198:

| `A1` | `A2` |
| --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Dirk, east)), sum:of(1, amount:share(Dirk, north)), sum:of(1, amount:share(Dirk, south)), sum:of(1, amount:share(Dirk, west))) |

- share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1

### share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1

Clause 11, line 41:

| ?pigeon | `K0` | `T0` | `K1` | `T1` |
| --- | --- | --- | --- | --- |
| Dirk | -1 | sum:terms(sum:of(1, amount:share(Dirk, east)), sum:of(1, amount:share(Dirk, north)), sum:of(1, amount:share(Dirk, south)), sum:of(1, amount:share(Dirk, west))) | 1 | sum:terms(sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Dirk, west))) |

- pigeon(Dirk)
- amounts:atom(sum:products(sum:of(1, amount:share(Dirk, north)), sum:of(1, amount:share(Dirk, east)), sum:of(1, amount:share(Dirk, south)), sum:of(1, amount:share(Dirk, west)), sum:of(-1, "1"), sum:of(0, "1")), share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Dirk, west)), sum:of(0, "1")), share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1)

### cases:possible(share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1)

Clause 198:

| `A1` | `A2` |
| --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Eva, east)), sum:of(1, amount:share(Eva, north)), sum:of(1, amount:share(Eva, south)), sum:of(1, amount:share(Eva, west))) |

- share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1

### share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1

Clause 11, line 41:

| ?pigeon | `K0` | `T0` | `K1` | `T1` |
| --- | --- | --- | --- | --- |
| Eva | -1 | sum:terms(sum:of(1, amount:share(Eva, east)), sum:of(1, amount:share(Eva, north)), sum:of(1, amount:share(Eva, south)), sum:of(1, amount:share(Eva, west))) | 1 | sum:terms(sum:of(-1, amount:share(Eva, east)), sum:of(-1, amount:share(Eva, north)), sum:of(-1, amount:share(Eva, south)), sum:of(-1, amount:share(Eva, west))) |

- pigeon(Eva)
- amounts:atom(sum:products(sum:of(1, amount:share(Eva, north)), sum:of(1, amount:share(Eva, east)), sum:of(1, amount:share(Eva, south)), sum:of(1, amount:share(Eva, west)), sum:of(-1, "1"), sum:of(0, "1")), share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Eva, north)), sum:of(-1, amount:share(Eva, east)), sum:of(-1, amount:share(Eva, south)), sum:of(-1, amount:share(Eva, west)), sum:of(0, "1")), share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1)

### cases:possible(share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1)

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Ada, west))) |

- share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1

### share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1

Clause 12, line 41:

| ?pigeon | `K0` | `T0` | `K1` | `T1` |
| --- | --- | --- | --- | --- |
| Ada | -1 | sum:terms(sum:of(1, amount:share(Ada, east)), sum:of(1, amount:share(Ada, north)), sum:of(1, amount:share(Ada, south)), sum:of(1, amount:share(Ada, west))) | 1 | sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Ada, west))) |

- pigeon(Ada)
- amounts:atom(sum:products(sum:of(1, amount:share(Ada, north)), sum:of(1, amount:share(Ada, east)), sum:of(1, amount:share(Ada, south)), sum:of(1, amount:share(Ada, west)), sum:of(-1, "1"), sum:of(0, "1")), share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Ada, west)), sum:of(0, "1")), share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1)

### cases:possible(share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1)

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Bas, west))) |

- share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1

### share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1

Clause 12, line 41:

| ?pigeon | `K0` | `T0` | `K1` | `T1` |
| --- | --- | --- | --- | --- |
| Bas | -1 | sum:terms(sum:of(1, amount:share(Bas, east)), sum:of(1, amount:share(Bas, north)), sum:of(1, amount:share(Bas, south)), sum:of(1, amount:share(Bas, west))) | 1 | sum:terms(sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Bas, west))) |

- pigeon(Bas)
- amounts:atom(sum:products(sum:of(1, amount:share(Bas, north)), sum:of(1, amount:share(Bas, east)), sum:of(1, amount:share(Bas, south)), sum:of(1, amount:share(Bas, west)), sum:of(-1, "1"), sum:of(0, "1")), share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Bas, west)), sum:of(0, "1")), share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1)

### cases:possible(share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1)

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Cleo, west))) |

- share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1

### share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1

Clause 12, line 41:

| ?pigeon | `K0` | `T0` | `K1` | `T1` |
| --- | --- | --- | --- | --- |
| Cleo | -1 | sum:terms(sum:of(1, amount:share(Cleo, east)), sum:of(1, amount:share(Cleo, north)), sum:of(1, amount:share(Cleo, south)), sum:of(1, amount:share(Cleo, west))) | 1 | sum:terms(sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Cleo, west))) |

- pigeon(Cleo)
- amounts:atom(sum:products(sum:of(1, amount:share(Cleo, north)), sum:of(1, amount:share(Cleo, east)), sum:of(1, amount:share(Cleo, south)), sum:of(1, amount:share(Cleo, west)), sum:of(-1, "1"), sum:of(0, "1")), share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Cleo, west)), sum:of(0, "1")), share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1)

### cases:possible(share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1)

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Dirk, west))) |

- share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1

### share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1

Clause 12, line 41:

| ?pigeon | `K0` | `T0` | `K1` | `T1` |
| --- | --- | --- | --- | --- |
| Dirk | -1 | sum:terms(sum:of(1, amount:share(Dirk, east)), sum:of(1, amount:share(Dirk, north)), sum:of(1, amount:share(Dirk, south)), sum:of(1, amount:share(Dirk, west))) | 1 | sum:terms(sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Dirk, west))) |

- pigeon(Dirk)
- amounts:atom(sum:products(sum:of(1, amount:share(Dirk, north)), sum:of(1, amount:share(Dirk, east)), sum:of(1, amount:share(Dirk, south)), sum:of(1, amount:share(Dirk, west)), sum:of(-1, "1"), sum:of(0, "1")), share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Dirk, west)), sum:of(0, "1")), share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1)

### cases:possible(share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1)

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Eva, east)), sum:of(-1, amount:share(Eva, north)), sum:of(-1, amount:share(Eva, south)), sum:of(-1, amount:share(Eva, west))) |

- share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1

### share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1

Clause 12, line 41:

| ?pigeon | `K0` | `T0` | `K1` | `T1` |
| --- | --- | --- | --- | --- |
| Eva | -1 | sum:terms(sum:of(1, amount:share(Eva, east)), sum:of(1, amount:share(Eva, north)), sum:of(1, amount:share(Eva, south)), sum:of(1, amount:share(Eva, west))) | 1 | sum:terms(sum:of(-1, amount:share(Eva, east)), sum:of(-1, amount:share(Eva, north)), sum:of(-1, amount:share(Eva, south)), sum:of(-1, amount:share(Eva, west))) |

- pigeon(Eva)
- amounts:atom(sum:products(sum:of(1, amount:share(Eva, north)), sum:of(1, amount:share(Eva, east)), sum:of(1, amount:share(Eva, south)), sum:of(1, amount:share(Eva, west)), sum:of(-1, "1"), sum:of(0, "1")), share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Eva, north)), sum:of(-1, amount:share(Eva, east)), sum:of(-1, amount:share(Eva, south)), sum:of(-1, amount:share(Eva, west)), sum:of(0, "1")), share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1)

### cases:clause(crowded(loft), \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\])

Clause 13, line 47:

| ?hole | `K0` | `T0` |
| --- | --- | --- |
| north | 1 | sum:terms(sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north))) |

- hole(north)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north)), sum:of(0, "1")), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1)

### cases:clause(share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\])

Clause 13, line 47:

| ?hole | `K0` | `T0` |
| --- | --- | --- |
| north | 1 | sum:terms(sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north))) |

- hole(north)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north)), sum:of(0, "1")), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1)

### cases:clause(crowded(loft), \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\])

Clause 13, line 47:

| ?hole | `K0` | `T0` |
| --- | --- | --- |
| east | 1 | sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Eva, east))) |

- hole(east)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Eva, east)), sum:of(0, "1")), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1)

### cases:clause(share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\])

Clause 13, line 47:

| ?hole | `K0` | `T0` |
| --- | --- | --- |
| east | 1 | sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Eva, east))) |

- hole(east)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Eva, east)), sum:of(0, "1")), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1)

### cases:clause(crowded(loft), \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\])

Clause 13, line 47:

| ?hole | `K0` | `T0` |
| --- | --- | --- |
| south | 1 | sum:terms(sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Eva, south))) |

- hole(south)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Eva, south)), sum:of(0, "1")), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1)

### cases:clause(share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\])

Clause 13, line 47:

| ?hole | `K0` | `T0` |
| --- | --- | --- |
| south | 1 | sum:terms(sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Eva, south))) |

- hole(south)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Eva, south)), sum:of(0, "1")), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1)

### cases:clause(crowded(loft), \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\])

Clause 13, line 47:

| ?hole | `K0` | `T0` |
| --- | --- | --- |
| west | 1 | sum:terms(sum:of(-1, amount:share(Ada, west)), sum:of(-1, amount:share(Bas, west)), sum:of(-1, amount:share(Cleo, west)), sum:of(-1, amount:share(Dirk, west)), sum:of(-1, amount:share(Eva, west))) |

- hole(west)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, west)), sum:of(-1, amount:share(Bas, west)), sum:of(-1, amount:share(Cleo, west)), sum:of(-1, amount:share(Dirk, west)), sum:of(-1, amount:share(Eva, west)), sum:of(0, "1")), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1)

### cases:clause(share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1, \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\])

Clause 13, line 47:

| ?hole | `K0` | `T0` |
| --- | --- | --- |
| west | 1 | sum:terms(sum:of(-1, amount:share(Ada, west)), sum:of(-1, amount:share(Bas, west)), sum:of(-1, amount:share(Cleo, west)), sum:of(-1, amount:share(Dirk, west)), sum:of(-1, amount:share(Eva, west))) |

- hole(west)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, west)), sum:of(-1, amount:share(Bas, west)), sum:of(-1, amount:share(Cleo, west)), sum:of(-1, amount:share(Dirk, west)), sum:of(-1, amount:share(Eva, west)), sum:of(0, "1")), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1)

### share(Ada, north) \>= 0

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Ada, north))) |

- share(Ada, north) \>= 0

### share(Ada, east) \>= 0

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Ada, east))) |

- share(Ada, east) \>= 0

### share(Ada, south) \>= 0

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Ada, south))) |

- share(Ada, south) \>= 0

### share(Ada, west) \>= 0

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Ada, west))) |

- share(Ada, west) \>= 0

### share(Bas, north) \>= 0

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Bas, north))) |

- share(Bas, north) \>= 0

### share(Bas, east) \>= 0

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Bas, east))) |

- share(Bas, east) \>= 0

### share(Bas, south) \>= 0

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Bas, south))) |

- share(Bas, south) \>= 0

### share(Bas, west) \>= 0

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Bas, west))) |

- share(Bas, west) \>= 0

### share(Cleo, north) \>= 0

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, north))) |

- share(Cleo, north) \>= 0

### share(Cleo, east) \>= 0

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, east))) |

- share(Cleo, east) \>= 0

### share(Cleo, south) \>= 0

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, south))) |

- share(Cleo, south) \>= 0

### share(Cleo, west) \>= 0

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, west))) |

- share(Cleo, west) \>= 0

### share(Dirk, north) \>= 0

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, north))) |

- share(Dirk, north) \>= 0

### share(Dirk, east) \>= 0

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, east))) |

- share(Dirk, east) \>= 0

### share(Dirk, south) \>= 0

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, south))) |

- share(Dirk, south) \>= 0

### share(Dirk, west) \>= 0

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, west))) |

- share(Dirk, west) \>= 0

### share(Eva, north) \>= 0

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Eva, north))) |

- share(Eva, north) \>= 0

### share(Eva, east) \>= 0

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Eva, east))) |

- share(Eva, east) \>= 0

### share(Eva, south) \>= 0

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Eva, south))) |

- share(Eva, south) \>= 0

### share(Eva, west) \>= 0

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Eva, west))) |

- share(Eva, west) \>= 0

### share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1

Clause 198:

| `A1` | `A2` |
| --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Ada, east)), sum:of(1, amount:share(Ada, north)), sum:of(1, amount:share(Ada, south)), sum:of(1, amount:share(Ada, west))) |

- share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1

### share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1

Clause 198:

| `A1` | `A2` |
| --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Bas, east)), sum:of(1, amount:share(Bas, north)), sum:of(1, amount:share(Bas, south)), sum:of(1, amount:share(Bas, west))) |

- share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1

### share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1

Clause 198:

| `A1` | `A2` |
| --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Cleo, east)), sum:of(1, amount:share(Cleo, north)), sum:of(1, amount:share(Cleo, south)), sum:of(1, amount:share(Cleo, west))) |

- share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1

### share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1

Clause 198:

| `A1` | `A2` |
| --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Dirk, east)), sum:of(1, amount:share(Dirk, north)), sum:of(1, amount:share(Dirk, south)), sum:of(1, amount:share(Dirk, west))) |

- share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1

### share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1

Clause 198:

| `A1` | `A2` |
| --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Eva, east)), sum:of(1, amount:share(Eva, north)), sum:of(1, amount:share(Eva, south)), sum:of(1, amount:share(Eva, west))) |

- share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1

### share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Ada, west))) |

- share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1

### share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Bas, west))) |

- share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1

### share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Cleo, west))) |

- share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1

### share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Dirk, west))) |

- share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1

### share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1

Clause 198:

| `A1` | `A2` |
| --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Eva, east)), sum:of(-1, amount:share(Eva, north)), sum:of(-1, amount:share(Eva, south)), sum:of(-1, amount:share(Eva, west))) |

- share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1

### crowded(loft) or share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north))) | \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\] | terms | 5 | 1 | -1 | amount:share(Ada, north) |

- crowded(loft) or share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))), 'terms', 5)`
- amounts:upto(5, 1)
- `arg(1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))), of(-1, struct('$amount:share', 'Ada', 'north')))`

### crowded(loft) or share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north))) | \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\] | terms | 5 | 2 | -1 | amount:share(Bas, north) |

- crowded(loft) or share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))), 'terms', 5)`
- amounts:upto(5, 2)
- `arg(2, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))), of(-1, struct('$amount:share', 'Bas', 'north')))`

### crowded(loft) or share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north))) | \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\] | terms | 5 | 3 | -1 | amount:share(Cleo, north) |

- crowded(loft) or share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))), 'terms', 5)`
- amounts:upto(5, 3)
- `arg(3, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))), of(-1, struct('$amount:share', 'Cleo', 'north')))`

### crowded(loft) or share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north))) | \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\] | terms | 5 | 4 | -1 | amount:share(Dirk, north) |

- crowded(loft) or share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))), 'terms', 5)`
- amounts:upto(5, 4)
- `arg(4, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))), of(-1, struct('$amount:share', 'Dirk', 'north')))`

### crowded(loft) or share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north))) | \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\] | terms | 5 | 5 | -1 | amount:share(Eva, north) |

- crowded(loft) or share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))), 'terms', 5)`
- amounts:upto(5, 5)
- `arg(5, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))), of(-1, struct('$amount:share', 'Eva', 'north')))`

### crowded(loft) or share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Eva, east))) | \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\] | terms | 5 | 1 | -1 | amount:share(Ada, east) |

- crowded(loft) or share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))), 'terms', 5)`
- amounts:upto(5, 1)
- `arg(1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))), of(-1, struct('$amount:share', 'Ada', 'east')))`

### crowded(loft) or share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Eva, east))) | \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\] | terms | 5 | 2 | -1 | amount:share(Bas, east) |

- crowded(loft) or share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))), 'terms', 5)`
- amounts:upto(5, 2)
- `arg(2, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))), of(-1, struct('$amount:share', 'Bas', 'east')))`

### crowded(loft) or share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Eva, east))) | \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\] | terms | 5 | 3 | -1 | amount:share(Cleo, east) |

- crowded(loft) or share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))), 'terms', 5)`
- amounts:upto(5, 3)
- `arg(3, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))), of(-1, struct('$amount:share', 'Cleo', 'east')))`

### crowded(loft) or share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Eva, east))) | \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\] | terms | 5 | 4 | -1 | amount:share(Dirk, east) |

- crowded(loft) or share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))), 'terms', 5)`
- amounts:upto(5, 4)
- `arg(4, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))), of(-1, struct('$amount:share', 'Dirk', 'east')))`

### crowded(loft) or share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Eva, east))) | \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\] | terms | 5 | 5 | -1 | amount:share(Eva, east) |

- crowded(loft) or share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))), 'terms', 5)`
- amounts:upto(5, 5)
- `arg(5, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))), of(-1, struct('$amount:share', 'Eva', 'east')))`

### crowded(loft) or share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Eva, south))) | \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\] | terms | 5 | 1 | -1 | amount:share(Ada, south) |

- crowded(loft) or share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))), 'terms', 5)`
- amounts:upto(5, 1)
- `arg(1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))), of(-1, struct('$amount:share', 'Ada', 'south')))`

### crowded(loft) or share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Eva, south))) | \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\] | terms | 5 | 2 | -1 | amount:share(Bas, south) |

- crowded(loft) or share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))), 'terms', 5)`
- amounts:upto(5, 2)
- `arg(2, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))), of(-1, struct('$amount:share', 'Bas', 'south')))`

### crowded(loft) or share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Eva, south))) | \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\] | terms | 5 | 3 | -1 | amount:share(Cleo, south) |

- crowded(loft) or share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))), 'terms', 5)`
- amounts:upto(5, 3)
- `arg(3, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))), of(-1, struct('$amount:share', 'Cleo', 'south')))`

### crowded(loft) or share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Eva, south))) | \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\] | terms | 5 | 4 | -1 | amount:share(Dirk, south) |

- crowded(loft) or share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))), 'terms', 5)`
- amounts:upto(5, 4)
- `arg(4, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))), of(-1, struct('$amount:share', 'Dirk', 'south')))`

### crowded(loft) or share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Eva, south))) | \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\] | terms | 5 | 5 | -1 | amount:share(Eva, south) |

- crowded(loft) or share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))), 'terms', 5)`
- amounts:upto(5, 5)
- `arg(5, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))), of(-1, struct('$amount:share', 'Eva', 'south')))`

### crowded(loft) or share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, west)), sum:of(-1, amount:share(Bas, west)), sum:of(-1, amount:share(Cleo, west)), sum:of(-1, amount:share(Dirk, west)), sum:of(-1, amount:share(Eva, west))) | \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\] | terms | 5 | 1 | -1 | amount:share(Ada, west) |

- crowded(loft) or share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))), 'terms', 5)`
- amounts:upto(5, 1)
- `arg(1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))), of(-1, struct('$amount:share', 'Ada', 'west')))`

### crowded(loft) or share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, west)), sum:of(-1, amount:share(Bas, west)), sum:of(-1, amount:share(Cleo, west)), sum:of(-1, amount:share(Dirk, west)), sum:of(-1, amount:share(Eva, west))) | \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\] | terms | 5 | 2 | -1 | amount:share(Bas, west) |

- crowded(loft) or share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))), 'terms', 5)`
- amounts:upto(5, 2)
- `arg(2, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))), of(-1, struct('$amount:share', 'Bas', 'west')))`

### crowded(loft) or share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, west)), sum:of(-1, amount:share(Bas, west)), sum:of(-1, amount:share(Cleo, west)), sum:of(-1, amount:share(Dirk, west)), sum:of(-1, amount:share(Eva, west))) | \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\] | terms | 5 | 3 | -1 | amount:share(Cleo, west) |

- crowded(loft) or share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))), 'terms', 5)`
- amounts:upto(5, 3)
- `arg(3, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))), of(-1, struct('$amount:share', 'Cleo', 'west')))`

### crowded(loft) or share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, west)), sum:of(-1, amount:share(Bas, west)), sum:of(-1, amount:share(Cleo, west)), sum:of(-1, amount:share(Dirk, west)), sum:of(-1, amount:share(Eva, west))) | \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\] | terms | 5 | 4 | -1 | amount:share(Dirk, west) |

- crowded(loft) or share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))), 'terms', 5)`
- amounts:upto(5, 4)
- `arg(4, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))), of(-1, struct('$amount:share', 'Dirk', 'west')))`

### crowded(loft) or share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, west)), sum:of(-1, amount:share(Bas, west)), sum:of(-1, amount:share(Cleo, west)), sum:of(-1, amount:share(Dirk, west)), sum:of(-1, amount:share(Eva, west))) | \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\] | terms | 5 | 5 | -1 | amount:share(Eva, west) |

- crowded(loft) or share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))), 'terms', 5)`
- amounts:upto(5, 5)
- `arg(5, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))), of(-1, struct('$amount:share', 'Eva', 'west')))`

### share(Ada, north) \>= 0

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Ada, north))) | \[share(Ada, north) \>= 0\] | terms | 1 | 1 | 1 | amount:share(Ada, north) |

- share(Ada, north) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Ada', 'north'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Ada', 'north'))), of(1, struct('$amount:share', 'Ada', 'north')))`

### share(Ada, east) \>= 0

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Ada, east))) | \[share(Ada, east) \>= 0\] | terms | 1 | 1 | 1 | amount:share(Ada, east) |

- share(Ada, east) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Ada', 'east'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Ada', 'east'))), of(1, struct('$amount:share', 'Ada', 'east')))`

### share(Ada, south) \>= 0

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Ada, south))) | \[share(Ada, south) \>= 0\] | terms | 1 | 1 | 1 | amount:share(Ada, south) |

- share(Ada, south) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Ada', 'south'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Ada', 'south'))), of(1, struct('$amount:share', 'Ada', 'south')))`

### share(Ada, west) \>= 0

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Ada, west))) | \[share(Ada, west) \>= 0\] | terms | 1 | 1 | 1 | amount:share(Ada, west) |

- share(Ada, west) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Ada', 'west'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Ada', 'west'))), of(1, struct('$amount:share', 'Ada', 'west')))`

### share(Bas, north) \>= 0

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Bas, north))) | \[share(Bas, north) \>= 0\] | terms | 1 | 1 | 1 | amount:share(Bas, north) |

- share(Bas, north) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Bas', 'north'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Bas', 'north'))), of(1, struct('$amount:share', 'Bas', 'north')))`

### share(Bas, east) \>= 0

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Bas, east))) | \[share(Bas, east) \>= 0\] | terms | 1 | 1 | 1 | amount:share(Bas, east) |

- share(Bas, east) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Bas', 'east'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Bas', 'east'))), of(1, struct('$amount:share', 'Bas', 'east')))`

### share(Bas, south) \>= 0

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Bas, south))) | \[share(Bas, south) \>= 0\] | terms | 1 | 1 | 1 | amount:share(Bas, south) |

- share(Bas, south) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Bas', 'south'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Bas', 'south'))), of(1, struct('$amount:share', 'Bas', 'south')))`

### share(Bas, west) \>= 0

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Bas, west))) | \[share(Bas, west) \>= 0\] | terms | 1 | 1 | 1 | amount:share(Bas, west) |

- share(Bas, west) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Bas', 'west'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Bas', 'west'))), of(1, struct('$amount:share', 'Bas', 'west')))`

### share(Cleo, north) \>= 0

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, north))) | \[share(Cleo, north) \>= 0\] | terms | 1 | 1 | 1 | amount:share(Cleo, north) |

- share(Cleo, north) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Cleo', 'north'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Cleo', 'north'))), of(1, struct('$amount:share', 'Cleo', 'north')))`

### share(Cleo, east) \>= 0

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, east))) | \[share(Cleo, east) \>= 0\] | terms | 1 | 1 | 1 | amount:share(Cleo, east) |

- share(Cleo, east) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Cleo', 'east'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Cleo', 'east'))), of(1, struct('$amount:share', 'Cleo', 'east')))`

### share(Cleo, south) \>= 0

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, south))) | \[share(Cleo, south) \>= 0\] | terms | 1 | 1 | 1 | amount:share(Cleo, south) |

- share(Cleo, south) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Cleo', 'south'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Cleo', 'south'))), of(1, struct('$amount:share', 'Cleo', 'south')))`

### share(Cleo, west) \>= 0

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, west))) | \[share(Cleo, west) \>= 0\] | terms | 1 | 1 | 1 | amount:share(Cleo, west) |

- share(Cleo, west) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Cleo', 'west'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Cleo', 'west'))), of(1, struct('$amount:share', 'Cleo', 'west')))`

### share(Dirk, north) \>= 0

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, north))) | \[share(Dirk, north) \>= 0\] | terms | 1 | 1 | 1 | amount:share(Dirk, north) |

- share(Dirk, north) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Dirk', 'north'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Dirk', 'north'))), of(1, struct('$amount:share', 'Dirk', 'north')))`

### share(Dirk, east) \>= 0

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, east))) | \[share(Dirk, east) \>= 0\] | terms | 1 | 1 | 1 | amount:share(Dirk, east) |

- share(Dirk, east) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Dirk', 'east'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Dirk', 'east'))), of(1, struct('$amount:share', 'Dirk', 'east')))`

### share(Dirk, south) \>= 0

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, south))) | \[share(Dirk, south) \>= 0\] | terms | 1 | 1 | 1 | amount:share(Dirk, south) |

- share(Dirk, south) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Dirk', 'south'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Dirk', 'south'))), of(1, struct('$amount:share', 'Dirk', 'south')))`

### share(Dirk, west) \>= 0

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, west))) | \[share(Dirk, west) \>= 0\] | terms | 1 | 1 | 1 | amount:share(Dirk, west) |

- share(Dirk, west) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Dirk', 'west'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Dirk', 'west'))), of(1, struct('$amount:share', 'Dirk', 'west')))`

### share(Eva, north) \>= 0

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Eva, north))) | \[share(Eva, north) \>= 0\] | terms | 1 | 1 | 1 | amount:share(Eva, north) |

- share(Eva, north) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Eva', 'north'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Eva', 'north'))), of(1, struct('$amount:share', 'Eva', 'north')))`

### share(Eva, east) \>= 0

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Eva, east))) | \[share(Eva, east) \>= 0\] | terms | 1 | 1 | 1 | amount:share(Eva, east) |

- share(Eva, east) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Eva', 'east'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Eva', 'east'))), of(1, struct('$amount:share', 'Eva', 'east')))`

### share(Eva, south) \>= 0

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Eva, south))) | \[share(Eva, south) \>= 0\] | terms | 1 | 1 | 1 | amount:share(Eva, south) |

- share(Eva, south) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Eva', 'south'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Eva', 'south'))), of(1, struct('$amount:share', 'Eva', 'south')))`

### share(Eva, west) \>= 0

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Eva, west))) | \[share(Eva, west) \>= 0\] | terms | 1 | 1 | 1 | amount:share(Eva, west) |

- share(Eva, west) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Eva', 'west'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Eva', 'west'))), of(1, struct('$amount:share', 'Eva', 'west')))`

### share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Ada, east)), sum:of(1, amount:share(Ada, north)), sum:of(1, amount:share(Ada, south)), sum:of(1, amount:share(Ada, west))) | \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\] | terms | 4 | 1 | 1 | amount:share(Ada, east) |

- share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))), 'terms', 4)`
- amounts:upto(4, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))), of(1, struct('$amount:share', 'Ada', 'east')))`

### share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Ada, east)), sum:of(1, amount:share(Ada, north)), sum:of(1, amount:share(Ada, south)), sum:of(1, amount:share(Ada, west))) | \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\] | terms | 4 | 2 | 1 | amount:share(Ada, north) |

- share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))), 'terms', 4)`
- amounts:upto(4, 2)
- `arg(2, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))), of(1, struct('$amount:share', 'Ada', 'north')))`

### share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Ada, east)), sum:of(1, amount:share(Ada, north)), sum:of(1, amount:share(Ada, south)), sum:of(1, amount:share(Ada, west))) | \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\] | terms | 4 | 3 | 1 | amount:share(Ada, south) |

- share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))), 'terms', 4)`
- amounts:upto(4, 3)
- `arg(3, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))), of(1, struct('$amount:share', 'Ada', 'south')))`

### share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Ada, east)), sum:of(1, amount:share(Ada, north)), sum:of(1, amount:share(Ada, south)), sum:of(1, amount:share(Ada, west))) | \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\] | terms | 4 | 4 | 1 | amount:share(Ada, west) |

- share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))), 'terms', 4)`
- amounts:upto(4, 4)
- `arg(4, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))), of(1, struct('$amount:share', 'Ada', 'west')))`

### share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Bas, east)), sum:of(1, amount:share(Bas, north)), sum:of(1, amount:share(Bas, south)), sum:of(1, amount:share(Bas, west))) | \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\] | terms | 4 | 1 | 1 | amount:share(Bas, east) |

- share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))), 'terms', 4)`
- amounts:upto(4, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))), of(1, struct('$amount:share', 'Bas', 'east')))`

### share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Bas, east)), sum:of(1, amount:share(Bas, north)), sum:of(1, amount:share(Bas, south)), sum:of(1, amount:share(Bas, west))) | \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\] | terms | 4 | 2 | 1 | amount:share(Bas, north) |

- share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))), 'terms', 4)`
- amounts:upto(4, 2)
- `arg(2, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))), of(1, struct('$amount:share', 'Bas', 'north')))`

### share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Bas, east)), sum:of(1, amount:share(Bas, north)), sum:of(1, amount:share(Bas, south)), sum:of(1, amount:share(Bas, west))) | \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\] | terms | 4 | 3 | 1 | amount:share(Bas, south) |

- share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))), 'terms', 4)`
- amounts:upto(4, 3)
- `arg(3, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))), of(1, struct('$amount:share', 'Bas', 'south')))`

### share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Bas, east)), sum:of(1, amount:share(Bas, north)), sum:of(1, amount:share(Bas, south)), sum:of(1, amount:share(Bas, west))) | \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\] | terms | 4 | 4 | 1 | amount:share(Bas, west) |

- share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))), 'terms', 4)`
- amounts:upto(4, 4)
- `arg(4, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))), of(1, struct('$amount:share', 'Bas', 'west')))`

### share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Cleo, east)), sum:of(1, amount:share(Cleo, north)), sum:of(1, amount:share(Cleo, south)), sum:of(1, amount:share(Cleo, west))) | \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\] | terms | 4 | 1 | 1 | amount:share(Cleo, east) |

- share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))), 'terms', 4)`
- amounts:upto(4, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))), of(1, struct('$amount:share', 'Cleo', 'east')))`

### share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Cleo, east)), sum:of(1, amount:share(Cleo, north)), sum:of(1, amount:share(Cleo, south)), sum:of(1, amount:share(Cleo, west))) | \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\] | terms | 4 | 2 | 1 | amount:share(Cleo, north) |

- share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))), 'terms', 4)`
- amounts:upto(4, 2)
- `arg(2, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))), of(1, struct('$amount:share', 'Cleo', 'north')))`

### share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Cleo, east)), sum:of(1, amount:share(Cleo, north)), sum:of(1, amount:share(Cleo, south)), sum:of(1, amount:share(Cleo, west))) | \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\] | terms | 4 | 3 | 1 | amount:share(Cleo, south) |

- share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))), 'terms', 4)`
- amounts:upto(4, 3)
- `arg(3, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))), of(1, struct('$amount:share', 'Cleo', 'south')))`

### share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Cleo, east)), sum:of(1, amount:share(Cleo, north)), sum:of(1, amount:share(Cleo, south)), sum:of(1, amount:share(Cleo, west))) | \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\] | terms | 4 | 4 | 1 | amount:share(Cleo, west) |

- share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))), 'terms', 4)`
- amounts:upto(4, 4)
- `arg(4, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))), of(1, struct('$amount:share', 'Cleo', 'west')))`

### share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Dirk, east)), sum:of(1, amount:share(Dirk, north)), sum:of(1, amount:share(Dirk, south)), sum:of(1, amount:share(Dirk, west))) | \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\] | terms | 4 | 1 | 1 | amount:share(Dirk, east) |

- share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))), 'terms', 4)`
- amounts:upto(4, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))), of(1, struct('$amount:share', 'Dirk', 'east')))`

### share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Dirk, east)), sum:of(1, amount:share(Dirk, north)), sum:of(1, amount:share(Dirk, south)), sum:of(1, amount:share(Dirk, west))) | \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\] | terms | 4 | 2 | 1 | amount:share(Dirk, north) |

- share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))), 'terms', 4)`
- amounts:upto(4, 2)
- `arg(2, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))), of(1, struct('$amount:share', 'Dirk', 'north')))`

### share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Dirk, east)), sum:of(1, amount:share(Dirk, north)), sum:of(1, amount:share(Dirk, south)), sum:of(1, amount:share(Dirk, west))) | \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\] | terms | 4 | 3 | 1 | amount:share(Dirk, south) |

- share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))), 'terms', 4)`
- amounts:upto(4, 3)
- `arg(3, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))), of(1, struct('$amount:share', 'Dirk', 'south')))`

### share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Dirk, east)), sum:of(1, amount:share(Dirk, north)), sum:of(1, amount:share(Dirk, south)), sum:of(1, amount:share(Dirk, west))) | \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\] | terms | 4 | 4 | 1 | amount:share(Dirk, west) |

- share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))), 'terms', 4)`
- amounts:upto(4, 4)
- `arg(4, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))), of(1, struct('$amount:share', 'Dirk', 'west')))`

### share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Eva, east)), sum:of(1, amount:share(Eva, north)), sum:of(1, amount:share(Eva, south)), sum:of(1, amount:share(Eva, west))) | \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\] | terms | 4 | 1 | 1 | amount:share(Eva, east) |

- share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))), 'terms', 4)`
- amounts:upto(4, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))), of(1, struct('$amount:share', 'Eva', 'east')))`

### share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Eva, east)), sum:of(1, amount:share(Eva, north)), sum:of(1, amount:share(Eva, south)), sum:of(1, amount:share(Eva, west))) | \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\] | terms | 4 | 2 | 1 | amount:share(Eva, north) |

- share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))), 'terms', 4)`
- amounts:upto(4, 2)
- `arg(2, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))), of(1, struct('$amount:share', 'Eva', 'north')))`

### share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Eva, east)), sum:of(1, amount:share(Eva, north)), sum:of(1, amount:share(Eva, south)), sum:of(1, amount:share(Eva, west))) | \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\] | terms | 4 | 3 | 1 | amount:share(Eva, south) |

- share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))), 'terms', 4)`
- amounts:upto(4, 3)
- `arg(3, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))), of(1, struct('$amount:share', 'Eva', 'south')))`

### share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Eva, east)), sum:of(1, amount:share(Eva, north)), sum:of(1, amount:share(Eva, south)), sum:of(1, amount:share(Eva, west))) | \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\] | terms | 4 | 4 | 1 | amount:share(Eva, west) |

- share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))), 'terms', 4)`
- amounts:upto(4, 4)
- `arg(4, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))), of(1, struct('$amount:share', 'Eva', 'west')))`

### share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Ada, west))) | \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\] | terms | 4 | 1 | -1 | amount:share(Ada, east) |

- share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))), 'terms', 4)`
- amounts:upto(4, 1)
- `arg(1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))), of(-1, struct('$amount:share', 'Ada', 'east')))`

### share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Ada, west))) | \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\] | terms | 4 | 2 | -1 | amount:share(Ada, north) |

- share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))), 'terms', 4)`
- amounts:upto(4, 2)
- `arg(2, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))), of(-1, struct('$amount:share', 'Ada', 'north')))`

### share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Ada, west))) | \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\] | terms | 4 | 3 | -1 | amount:share(Ada, south) |

- share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))), 'terms', 4)`
- amounts:upto(4, 3)
- `arg(3, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))), of(-1, struct('$amount:share', 'Ada', 'south')))`

### share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Ada, west))) | \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\] | terms | 4 | 4 | -1 | amount:share(Ada, west) |

- share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))), 'terms', 4)`
- amounts:upto(4, 4)
- `arg(4, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))), of(-1, struct('$amount:share', 'Ada', 'west')))`

### share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Bas, west))) | \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\] | terms | 4 | 1 | -1 | amount:share(Bas, east) |

- share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))), 'terms', 4)`
- amounts:upto(4, 1)
- `arg(1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))), of(-1, struct('$amount:share', 'Bas', 'east')))`

### share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Bas, west))) | \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\] | terms | 4 | 2 | -1 | amount:share(Bas, north) |

- share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))), 'terms', 4)`
- amounts:upto(4, 2)
- `arg(2, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))), of(-1, struct('$amount:share', 'Bas', 'north')))`

### share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Bas, west))) | \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\] | terms | 4 | 3 | -1 | amount:share(Bas, south) |

- share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))), 'terms', 4)`
- amounts:upto(4, 3)
- `arg(3, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))), of(-1, struct('$amount:share', 'Bas', 'south')))`

### share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Bas, west))) | \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\] | terms | 4 | 4 | -1 | amount:share(Bas, west) |

- share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))), 'terms', 4)`
- amounts:upto(4, 4)
- `arg(4, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))), of(-1, struct('$amount:share', 'Bas', 'west')))`

### share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Cleo, west))) | \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\] | terms | 4 | 1 | -1 | amount:share(Cleo, east) |

- share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))), 'terms', 4)`
- amounts:upto(4, 1)
- `arg(1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))), of(-1, struct('$amount:share', 'Cleo', 'east')))`

### share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Cleo, west))) | \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\] | terms | 4 | 2 | -1 | amount:share(Cleo, north) |

- share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))), 'terms', 4)`
- amounts:upto(4, 2)
- `arg(2, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))), of(-1, struct('$amount:share', 'Cleo', 'north')))`

### share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Cleo, west))) | \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\] | terms | 4 | 3 | -1 | amount:share(Cleo, south) |

- share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))), 'terms', 4)`
- amounts:upto(4, 3)
- `arg(3, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))), of(-1, struct('$amount:share', 'Cleo', 'south')))`

### share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Cleo, west))) | \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\] | terms | 4 | 4 | -1 | amount:share(Cleo, west) |

- share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))), 'terms', 4)`
- amounts:upto(4, 4)
- `arg(4, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))), of(-1, struct('$amount:share', 'Cleo', 'west')))`

### share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Dirk, west))) | \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\] | terms | 4 | 1 | -1 | amount:share(Dirk, east) |

- share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))), 'terms', 4)`
- amounts:upto(4, 1)
- `arg(1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))), of(-1, struct('$amount:share', 'Dirk', 'east')))`

### share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Dirk, west))) | \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\] | terms | 4 | 2 | -1 | amount:share(Dirk, north) |

- share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))), 'terms', 4)`
- amounts:upto(4, 2)
- `arg(2, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))), of(-1, struct('$amount:share', 'Dirk', 'north')))`

### share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Dirk, west))) | \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\] | terms | 4 | 3 | -1 | amount:share(Dirk, south) |

- share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))), 'terms', 4)`
- amounts:upto(4, 3)
- `arg(3, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))), of(-1, struct('$amount:share', 'Dirk', 'south')))`

### share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Dirk, west))) | \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\] | terms | 4 | 4 | -1 | amount:share(Dirk, west) |

- share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))), 'terms', 4)`
- amounts:upto(4, 4)
- `arg(4, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))), of(-1, struct('$amount:share', 'Dirk', 'west')))`

### share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Eva, east)), sum:of(-1, amount:share(Eva, north)), sum:of(-1, amount:share(Eva, south)), sum:of(-1, amount:share(Eva, west))) | \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\] | terms | 4 | 1 | -1 | amount:share(Eva, east) |

- share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))), 'terms', 4)`
- amounts:upto(4, 1)
- `arg(1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))), of(-1, struct('$amount:share', 'Eva', 'east')))`

### share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Eva, east)), sum:of(-1, amount:share(Eva, north)), sum:of(-1, amount:share(Eva, south)), sum:of(-1, amount:share(Eva, west))) | \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\] | terms | 4 | 2 | -1 | amount:share(Eva, north) |

- share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))), 'terms', 4)`
- amounts:upto(4, 2)
- `arg(2, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))), of(-1, struct('$amount:share', 'Eva', 'north')))`

### share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Eva, east)), sum:of(-1, amount:share(Eva, north)), sum:of(-1, amount:share(Eva, south)), sum:of(-1, amount:share(Eva, west))) | \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\] | terms | 4 | 3 | -1 | amount:share(Eva, south) |

- share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))), 'terms', 4)`
- amounts:upto(4, 3)
- `arg(3, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))), of(-1, struct('$amount:share', 'Eva', 'south')))`

### share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1

Clause 201:

| `K` | `T` | `C` | `_#0` | `Arity11` | `I` | `_#1` | `Q` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Eva, east)), sum:of(-1, amount:share(Eva, north)), sum:of(-1, amount:share(Eva, south)), sum:of(-1, amount:share(Eva, west))) | \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\] | terms | 4 | 4 | -1 | amount:share(Eva, west) |

- share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))), 'terms', 4)`
- amounts:upto(4, 4)
- `arg(4, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))), of(-1, struct('$amount:share', 'Eva', 'west')))`

## Derived facts

### question 1(?M1)

| ?M1 |
| --- |
| loft |

### cases:possible(?M1)

| ?M1 |
| --- |
| crowded(loft) |
| share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1 |
| share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1 |
| share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1 |
| share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1 |
| share(Ada, north) \>= 0 |
| share(Ada, east) \>= 0 |
| share(Ada, south) \>= 0 |
| share(Ada, west) \>= 0 |
| share(Bas, north) \>= 0 |
| share(Bas, east) \>= 0 |
| share(Bas, south) \>= 0 |
| share(Bas, west) \>= 0 |
| share(Cleo, north) \>= 0 |
| share(Cleo, east) \>= 0 |
| share(Cleo, south) \>= 0 |
| share(Cleo, west) \>= 0 |
| share(Dirk, north) \>= 0 |
| share(Dirk, east) \>= 0 |
| share(Dirk, south) \>= 0 |
| share(Dirk, west) \>= 0 |
| share(Eva, north) \>= 0 |
| share(Eva, east) \>= 0 |
| share(Eva, south) \>= 0 |
| share(Eva, west) \>= 0 |
| share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1 |
| share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1 |
| share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1 |
| share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1 |
| share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1 |
| share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1 |
| share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1 |
| share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1 |
| share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1 |
| share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1 |

### cases:clause(?M1, ?N1)

| ?M1 | ?N1 |
| --- | --- |
| crowded(loft) | \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\] |
| share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1 | \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\] |
| crowded(loft) | \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\] |
| share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1 | \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\] |
| crowded(loft) | \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\] |
| share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1 | \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\] |
| crowded(loft) | \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\] |
| share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1 | \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\] |
| share(Ada, north) \>= 0 | \[share(Ada, north) \>= 0\] |
| share(Ada, east) \>= 0 | \[share(Ada, east) \>= 0\] |
| share(Ada, south) \>= 0 | \[share(Ada, south) \>= 0\] |
| share(Ada, west) \>= 0 | \[share(Ada, west) \>= 0\] |
| share(Bas, north) \>= 0 | \[share(Bas, north) \>= 0\] |
| share(Bas, east) \>= 0 | \[share(Bas, east) \>= 0\] |
| share(Bas, south) \>= 0 | \[share(Bas, south) \>= 0\] |
| share(Bas, west) \>= 0 | \[share(Bas, west) \>= 0\] |
| share(Cleo, north) \>= 0 | \[share(Cleo, north) \>= 0\] |
| share(Cleo, east) \>= 0 | \[share(Cleo, east) \>= 0\] |
| share(Cleo, south) \>= 0 | \[share(Cleo, south) \>= 0\] |
| share(Cleo, west) \>= 0 | \[share(Cleo, west) \>= 0\] |
| share(Dirk, north) \>= 0 | \[share(Dirk, north) \>= 0\] |
| share(Dirk, east) \>= 0 | \[share(Dirk, east) \>= 0\] |
| share(Dirk, south) \>= 0 | \[share(Dirk, south) \>= 0\] |
| share(Dirk, west) \>= 0 | \[share(Dirk, west) \>= 0\] |
| share(Eva, north) \>= 0 | \[share(Eva, north) \>= 0\] |
| share(Eva, east) \>= 0 | \[share(Eva, east) \>= 0\] |
| share(Eva, south) \>= 0 | \[share(Eva, south) \>= 0\] |
| share(Eva, west) \>= 0 | \[share(Eva, west) \>= 0\] |
| share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1 | \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\] |
| share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1 | \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\] |
| share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1 | \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\] |
| share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1 | \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\] |
| share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1 | \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\] |
| share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1 | \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\] |
| share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1 | \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\] |
| share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1 | \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\] |
| share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1 | \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\] |
| share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1 | \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\] |
| amount:share(Ada, north) | \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\] |
| amount:share(Bas, north) | \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\] |
| amount:share(Cleo, north) | \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\] |
| amount:share(Dirk, north) | \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\] |
| amount:share(Eva, north) | \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\] |
| amount:share(Ada, east) | \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\] |
| amount:share(Bas, east) | \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\] |
| amount:share(Cleo, east) | \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\] |
| amount:share(Dirk, east) | \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\] |
| amount:share(Eva, east) | \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\] |
| amount:share(Ada, south) | \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\] |
| amount:share(Bas, south) | \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\] |
| amount:share(Cleo, south) | \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\] |
| amount:share(Dirk, south) | \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\] |
| amount:share(Eva, south) | \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\] |
| amount:share(Ada, west) | \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\] |
| amount:share(Bas, west) | \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\] |
| amount:share(Cleo, west) | \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\] |
| amount:share(Dirk, west) | \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\] |
| amount:share(Eva, west) | \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\] |
| amount:share(Ada, north) | \[share(Ada, north) \>= 0\] |
| amount:share(Ada, east) | \[share(Ada, east) \>= 0\] |
| amount:share(Ada, south) | \[share(Ada, south) \>= 0\] |
| amount:share(Ada, west) | \[share(Ada, west) \>= 0\] |
| amount:share(Bas, north) | \[share(Bas, north) \>= 0\] |
| amount:share(Bas, east) | \[share(Bas, east) \>= 0\] |
| amount:share(Bas, south) | \[share(Bas, south) \>= 0\] |
| amount:share(Bas, west) | \[share(Bas, west) \>= 0\] |
| amount:share(Cleo, north) | \[share(Cleo, north) \>= 0\] |
| amount:share(Cleo, east) | \[share(Cleo, east) \>= 0\] |
| amount:share(Cleo, south) | \[share(Cleo, south) \>= 0\] |
| amount:share(Cleo, west) | \[share(Cleo, west) \>= 0\] |
| amount:share(Dirk, north) | \[share(Dirk, north) \>= 0\] |
| amount:share(Dirk, east) | \[share(Dirk, east) \>= 0\] |
| amount:share(Dirk, south) | \[share(Dirk, south) \>= 0\] |
| amount:share(Dirk, west) | \[share(Dirk, west) \>= 0\] |
| amount:share(Eva, north) | \[share(Eva, north) \>= 0\] |
| amount:share(Eva, east) | \[share(Eva, east) \>= 0\] |
| amount:share(Eva, south) | \[share(Eva, south) \>= 0\] |
| amount:share(Eva, west) | \[share(Eva, west) \>= 0\] |
| amount:share(Ada, east) | \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\] |
| amount:share(Ada, north) | \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\] |
| amount:share(Ada, south) | \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\] |
| amount:share(Ada, west) | \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\] |
| amount:share(Bas, east) | \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\] |
| amount:share(Bas, north) | \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\] |
| amount:share(Bas, south) | \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\] |
| amount:share(Bas, west) | \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\] |
| amount:share(Cleo, east) | \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\] |
| amount:share(Cleo, north) | \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\] |
| amount:share(Cleo, south) | \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\] |
| amount:share(Cleo, west) | \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\] |
| amount:share(Dirk, east) | \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\] |
| amount:share(Dirk, north) | \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\] |
| amount:share(Dirk, south) | \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\] |
| amount:share(Dirk, west) | \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\] |
| amount:share(Eva, east) | \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\] |
| amount:share(Eva, north) | \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\] |
| amount:share(Eva, south) | \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\] |
| amount:share(Eva, west) | \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\] |
| amount:share(Ada, east) | \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\] |
| amount:share(Ada, north) | \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\] |
| amount:share(Ada, south) | \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\] |
| amount:share(Ada, west) | \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\] |
| amount:share(Bas, east) | \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\] |
| amount:share(Bas, north) | \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\] |
| amount:share(Bas, south) | \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\] |
| amount:share(Bas, west) | \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\] |
| amount:share(Cleo, east) | \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\] |
| amount:share(Cleo, north) | \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\] |
| amount:share(Cleo, south) | \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\] |
| amount:share(Cleo, west) | \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\] |
| amount:share(Dirk, east) | \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\] |
| amount:share(Dirk, north) | \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\] |
| amount:share(Dirk, south) | \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\] |
| amount:share(Dirk, west) | \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\] |
| amount:share(Eva, east) | \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\] |
| amount:share(Eva, north) | \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\] |
| amount:share(Eva, south) | \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\] |
| amount:share(Eva, west) | \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\] |

### `struct('$sum', M1, N1)`

| ?M1 | ?N1 |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Ada, north))) |
| 0 | sum:terms(sum:of(1, amount:share(Ada, east))) |
| 0 | sum:terms(sum:of(1, amount:share(Ada, south))) |
| 0 | sum:terms(sum:of(1, amount:share(Ada, west))) |
| 0 | sum:terms(sum:of(1, amount:share(Bas, north))) |
| 0 | sum:terms(sum:of(1, amount:share(Bas, east))) |
| 0 | sum:terms(sum:of(1, amount:share(Bas, south))) |
| 0 | sum:terms(sum:of(1, amount:share(Bas, west))) |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, north))) |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, east))) |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, south))) |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, west))) |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, north))) |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, east))) |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, south))) |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, west))) |
| 0 | sum:terms(sum:of(1, amount:share(Eva, north))) |
| 0 | sum:terms(sum:of(1, amount:share(Eva, east))) |
| 0 | sum:terms(sum:of(1, amount:share(Eva, south))) |
| 0 | sum:terms(sum:of(1, amount:share(Eva, west))) |
| -1 | sum:terms(sum:of(1, amount:share(Ada, east)), sum:of(1, amount:share(Ada, north)), sum:of(1, amount:share(Ada, south)), sum:of(1, amount:share(Ada, west))) |
| -1 | sum:terms(sum:of(1, amount:share(Bas, east)), sum:of(1, amount:share(Bas, north)), sum:of(1, amount:share(Bas, south)), sum:of(1, amount:share(Bas, west))) |
| -1 | sum:terms(sum:of(1, amount:share(Cleo, east)), sum:of(1, amount:share(Cleo, north)), sum:of(1, amount:share(Cleo, south)), sum:of(1, amount:share(Cleo, west))) |
| -1 | sum:terms(sum:of(1, amount:share(Dirk, east)), sum:of(1, amount:share(Dirk, north)), sum:of(1, amount:share(Dirk, south)), sum:of(1, amount:share(Dirk, west))) |
| -1 | sum:terms(sum:of(1, amount:share(Eva, east)), sum:of(1, amount:share(Eva, north)), sum:of(1, amount:share(Eva, south)), sum:of(1, amount:share(Eva, west))) |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Ada, west))) |
| 1 | sum:terms(sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Bas, west))) |
| 1 | sum:terms(sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Cleo, west))) |
| 1 | sum:terms(sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Dirk, west))) |
| 1 | sum:terms(sum:of(-1, amount:share(Eva, east)), sum:of(-1, amount:share(Eva, north)), sum:of(-1, amount:share(Eva, south)), sum:of(-1, amount:share(Eva, west))) |

## Calls

### question 1(?A)

| ?A |
| --- |
| loft |

### certain crowded(?B)

| ?B |
| --- |
| loft |

### cases:possible(crowded(?C))

| ?C |
| --- |
| loft |

### cases:connected(crowded(loft), ?D)

| ?D |
| --- |
| \[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Ada, east) \>= 0\], \[share(Ada, north) \>= 0\], \[share(Ada, south) \>= 0\], \[share(Ada, west) \>= 0\], \[share(Bas, east) \>= 0\], \[share(Bas, north) \>= 0\], \[share(Bas, south) \>= 0\], \[share(Bas, west) \>= 0\], \[share(Cleo, east) \>= 0\], \[share(Cleo, north) \>= 0\], \[share(Cleo, south) \>= 0\], \[share(Cleo, west) \>= 0\], \[share(Dirk, east) \>= 0\], \[share(Dirk, north) \>= 0\], \[share(Dirk, south) \>= 0\], \[share(Dirk, west) \>= 0\], \[share(Eva, east) \>= 0\], \[share(Eva, north) \>= 0\], \[share(Eva, south) \>= 0\], \[share(Eva, west) \>= 0\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\]\] |

### cases:clause(crowded(loft), ?E)

| ?E |
| --- |
| \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\] |
| \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\] |
| \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\] |
| \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\] |

### cases:clause(never crowded(loft), ?E)

No answers.

### amounts:upto(4, ?F)

| ?F |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |

### amounts:upto(3, ?G)

| ?G |
| --- |
| 1 |
| 2 |
| 3 |

### amounts:upto(2, ?H)

| ?H |
| --- |
| 1 |
| 2 |

### amounts:upto(1, ?I)

| ?I |
| --- |
| 1 |

### cases:grow(\[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\]\], ?J)

| ?J |
| --- |
| \[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Ada, east) \>= 0\], \[share(Ada, north) \>= 0\], \[share(Ada, south) \>= 0\], \[share(Ada, west) \>= 0\], \[share(Bas, east) \>= 0\], \[share(Bas, north) \>= 0\], \[share(Bas, south) \>= 0\], \[share(Bas, west) \>= 0\], \[share(Cleo, east) \>= 0\], \[share(Cleo, north) \>= 0\], \[share(Cleo, south) \>= 0\], \[share(Cleo, west) \>= 0\], \[share(Dirk, east) \>= 0\], \[share(Dirk, north) \>= 0\], \[share(Dirk, south) \>= 0\], \[share(Dirk, west) \>= 0\], \[share(Eva, east) \>= 0\], \[share(Eva, north) \>= 0\], \[share(Eva, south) \>= 0\], \[share(Eva, west) \>= 0\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\]\] |

### amounts:upto(5, ?K)

| ?K |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |

### amounts:upto(28, ?L)

| ?L |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |

### amounts:upto(27, ?M)

| ?M |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |

### amounts:upto(26, ?N)

| ?N |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |

### amounts:upto(25, ?O)

| ?O |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |

### amounts:upto(24, ?P)

| ?P |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |

### amounts:upto(23, ?Q)

| ?Q |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |

### amounts:upto(22, ?R)

| ?R |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |

### amounts:upto(21, ?S)

| ?S |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |

### amounts:upto(20, ?T)

| ?T |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |

### amounts:upto(19, ?U)

| ?U |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |

### amounts:upto(18, ?V)

| ?V |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |

### amounts:upto(17, ?W)

| ?W |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |

### amounts:upto(16, ?X)

| ?X |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |

### amounts:upto(15, ?Y)

| ?Y |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |

### amounts:upto(14, ?Z)

| ?Z |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |

### amounts:upto(13, ?A1)

| ?A1 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |

### amounts:upto(12, ?B1)

| ?B1 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |

### amounts:upto(11, ?C1)

| ?C1 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |

### amounts:upto(10, ?D1)

| ?D1 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |

### amounts:upto(9, ?E1)

| ?E1 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |

### amounts:upto(8, ?F1)

| ?F1 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |

### amounts:upto(7, ?G1)

| ?G1 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |

### amounts:upto(6, ?H1)

| ?H1 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |

### cases:clause(amount:share(Ada, east), ?I1)

| ?I1 |
| --- |
| \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\] |
| \[share(Ada, east) \>= 0\] |
| \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\] |
| \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\] |

### cases:clause(never amount:share(Ada, east), ?I1)

No answers.

### cases:clause(amount:share(Ada, north), ?I1)

| ?I1 |
| --- |
| \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\] |
| \[share(Ada, north) \>= 0\] |
| \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\] |
| \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\] |

### cases:clause(never amount:share(Ada, north), ?I1)

No answers.

### cases:clause(amount:share(Ada, south), ?I1)

| ?I1 |
| --- |
| \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\] |
| \[share(Ada, south) \>= 0\] |
| \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\] |
| \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\] |

### cases:clause(never amount:share(Ada, south), ?I1)

No answers.

### cases:clause(amount:share(Ada, west), ?I1)

| ?I1 |
| --- |
| \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\] |
| \[share(Ada, west) \>= 0\] |
| \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\] |
| \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\] |

### cases:clause(never amount:share(Ada, west), ?I1)

No answers.

### cases:clause(amount:share(Bas, east), ?I1)

| ?I1 |
| --- |
| \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\] |
| \[share(Bas, east) \>= 0\] |
| \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\] |
| \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\] |

### cases:clause(never amount:share(Bas, east), ?I1)

No answers.

### cases:clause(amount:share(Bas, north), ?I1)

| ?I1 |
| --- |
| \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\] |
| \[share(Bas, north) \>= 0\] |
| \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\] |
| \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\] |

### cases:clause(never amount:share(Bas, north), ?I1)

No answers.

### cases:clause(amount:share(Bas, south), ?I1)

| ?I1 |
| --- |
| \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\] |
| \[share(Bas, south) \>= 0\] |
| \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\] |
| \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\] |

### cases:clause(never amount:share(Bas, south), ?I1)

No answers.

### cases:clause(amount:share(Bas, west), ?I1)

| ?I1 |
| --- |
| \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\] |
| \[share(Bas, west) \>= 0\] |
| \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\] |
| \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\] |

### cases:clause(never amount:share(Bas, west), ?I1)

No answers.

### cases:clause(amount:share(Cleo, east), ?I1)

| ?I1 |
| --- |
| \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\] |
| \[share(Cleo, east) \>= 0\] |
| \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\] |
| \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\] |

### cases:clause(never amount:share(Cleo, east), ?I1)

No answers.

### cases:clause(amount:share(Cleo, north), ?I1)

| ?I1 |
| --- |
| \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\] |
| \[share(Cleo, north) \>= 0\] |
| \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\] |
| \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\] |

### cases:clause(never amount:share(Cleo, north), ?I1)

No answers.

### cases:clause(amount:share(Cleo, south), ?I1)

| ?I1 |
| --- |
| \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\] |
| \[share(Cleo, south) \>= 0\] |
| \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\] |
| \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\] |

### cases:clause(never amount:share(Cleo, south), ?I1)

No answers.

### cases:clause(amount:share(Cleo, west), ?I1)

| ?I1 |
| --- |
| \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\] |
| \[share(Cleo, west) \>= 0\] |
| \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\] |
| \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\] |

### cases:clause(never amount:share(Cleo, west), ?I1)

No answers.

### cases:clause(amount:share(Dirk, east), ?I1)

| ?I1 |
| --- |
| \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\] |
| \[share(Dirk, east) \>= 0\] |
| \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\] |
| \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\] |

### cases:clause(never amount:share(Dirk, east), ?I1)

No answers.

### cases:clause(amount:share(Dirk, north), ?I1)

| ?I1 |
| --- |
| \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\] |
| \[share(Dirk, north) \>= 0\] |
| \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\] |
| \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\] |

### cases:clause(never amount:share(Dirk, north), ?I1)

No answers.

### cases:clause(amount:share(Dirk, south), ?I1)

| ?I1 |
| --- |
| \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\] |
| \[share(Dirk, south) \>= 0\] |
| \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\] |
| \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\] |

### cases:clause(never amount:share(Dirk, south), ?I1)

No answers.

### cases:clause(amount:share(Dirk, west), ?I1)

| ?I1 |
| --- |
| \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\] |
| \[share(Dirk, west) \>= 0\] |
| \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\] |
| \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\] |

### cases:clause(never amount:share(Dirk, west), ?I1)

No answers.

### cases:clause(amount:share(Eva, east), ?I1)

| ?I1 |
| --- |
| \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\] |
| \[share(Eva, east) \>= 0\] |
| \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\] |
| \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\] |

### cases:clause(never amount:share(Eva, east), ?I1)

No answers.

### cases:clause(amount:share(Eva, north), ?I1)

| ?I1 |
| --- |
| \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\] |
| \[share(Eva, north) \>= 0\] |
| \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\] |
| \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\] |

### cases:clause(never amount:share(Eva, north), ?I1)

No answers.

### cases:clause(amount:share(Eva, south), ?I1)

| ?I1 |
| --- |
| \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\] |
| \[share(Eva, south) \>= 0\] |
| \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\] |
| \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\] |

### cases:clause(never amount:share(Eva, south), ?I1)

No answers.

### cases:clause(amount:share(Eva, west), ?I1)

| ?I1 |
| --- |
| \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\] |
| \[share(Eva, west) \>= 0\] |
| \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\] |
| \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\] |

### cases:clause(never amount:share(Eva, west), ?I1)

No answers.

### cases:clause(share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, ?I1)

| ?I1 |
| --- |
| \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\] |

### cases:clause(share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \> 1, ?I1)

No answers.

### cases:clause(share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, ?I1)

| ?I1 |
| --- |
| \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\] |

### cases:clause(share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \> 1, ?I1)

No answers.

### cases:clause(share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, ?I1)

| ?I1 |
| --- |
| \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\] |

### cases:clause(share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \> 1, ?I1)

No answers.

### cases:clause(share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1, ?I1)

| ?I1 |
| --- |
| \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\] |

### cases:clause(share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \> 1, ?I1)

No answers.

### amounts:upto(88, ?J1)

| ?J1 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |
| 86 |
| 87 |
| 88 |

### amounts:upto(87, ?K1)

| ?K1 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |
| 86 |
| 87 |

### amounts:upto(86, ?L1)

| ?L1 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |
| 86 |

### amounts:upto(85, ?M1)

| ?M1 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |

### amounts:upto(84, ?N1)

| ?N1 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |

### amounts:upto(83, ?O1)

| ?O1 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |

### amounts:upto(82, ?P1)

| ?P1 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |

### amounts:upto(81, ?Q1)

| ?Q1 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |

### amounts:upto(80, ?R1)

| ?R1 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |

### amounts:upto(79, ?S1)

| ?S1 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |

### amounts:upto(78, ?T1)

| ?T1 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |

### amounts:upto(77, ?U1)

| ?U1 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |

### amounts:upto(76, ?V1)

| ?V1 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |

### amounts:upto(75, ?W1)

| ?W1 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |

### amounts:upto(74, ?X1)

| ?X1 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |

### amounts:upto(73, ?Y1)

| ?Y1 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |

### amounts:upto(72, ?Z1)

| ?Z1 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |

### amounts:upto(71, ?A2)

| ?A2 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |

### amounts:upto(70, ?B2)

| ?B2 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |

### amounts:upto(69, ?C2)

| ?C2 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |

### amounts:upto(68, ?D2)

| ?D2 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |

### amounts:upto(67, ?E2)

| ?E2 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |

### amounts:upto(66, ?F2)

| ?F2 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |

### amounts:upto(65, ?G2)

| ?G2 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |

### amounts:upto(64, ?H2)

| ?H2 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |

### amounts:upto(63, ?I2)

| ?I2 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |

### amounts:upto(62, ?J2)

| ?J2 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |

### amounts:upto(61, ?K2)

| ?K2 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |

### amounts:upto(60, ?L2)

| ?L2 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |

### amounts:upto(59, ?M2)

| ?M2 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |

### amounts:upto(58, ?N2)

| ?N2 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |

### amounts:upto(57, ?O2)

| ?O2 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |

### amounts:upto(56, ?P2)

| ?P2 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |

### amounts:upto(55, ?Q2)

| ?Q2 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |

### amounts:upto(54, ?R2)

| ?R2 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |

### amounts:upto(53, ?S2)

| ?S2 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |

### amounts:upto(52, ?T2)

| ?T2 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |

### amounts:upto(51, ?U2)

| ?U2 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |

### amounts:upto(50, ?V2)

| ?V2 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |

### amounts:upto(49, ?W2)

| ?W2 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |

### amounts:upto(48, ?X2)

| ?X2 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |

### amounts:upto(47, ?Y2)

| ?Y2 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |

### amounts:upto(46, ?Z2)

| ?Z2 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |

### amounts:upto(45, ?A3)

| ?A3 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |

### amounts:upto(44, ?B3)

| ?B3 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |

### amounts:upto(43, ?C3)

| ?C3 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |

### amounts:upto(42, ?D3)

| ?D3 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |

### amounts:upto(41, ?E3)

| ?E3 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |

### amounts:upto(40, ?F3)

| ?F3 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |

### amounts:upto(39, ?G3)

| ?G3 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |

### amounts:upto(38, ?H3)

| ?H3 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |

### amounts:upto(37, ?I3)

| ?I3 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |

### amounts:upto(36, ?J3)

| ?J3 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |

### amounts:upto(35, ?K3)

| ?K3 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |

### amounts:upto(34, ?L3)

| ?L3 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |

### amounts:upto(33, ?M3)

| ?M3 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |

### amounts:upto(32, ?N3)

| ?N3 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |

### amounts:upto(31, ?O3)

| ?O3 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |

### amounts:upto(30, ?P3)

| ?P3 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |

### amounts:upto(29, ?Q3)

| ?Q3 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |

### cases:grow(\[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Ada, east) \>= 0\], \[share(Ada, north) \>= 0\], \[share(Ada, south) \>= 0\], \[share(Ada, west) \>= 0\], \[share(Bas, east) \>= 0\], \[share(Bas, north) \>= 0\], \[share(Bas, south) \>= 0\], \[share(Bas, west) \>= 0\], \[share(Cleo, east) \>= 0\], \[share(Cleo, north) \>= 0\], \[share(Cleo, south) \>= 0\], \[share(Cleo, west) \>= 0\], \[share(Dirk, east) \>= 0\], \[share(Dirk, north) \>= 0\], \[share(Dirk, south) \>= 0\], \[share(Dirk, west) \>= 0\], \[share(Eva, east) \>= 0\], \[share(Eva, north) \>= 0\], \[share(Eva, south) \>= 0\], \[share(Eva, west) \>= 0\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\]\], ?R3)

| ?R3 |
| --- |
| \[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Ada, east) \>= 0\], \[share(Ada, north) \>= 0\], \[share(Ada, south) \>= 0\], \[share(Ada, west) \>= 0\], \[share(Bas, east) \>= 0\], \[share(Bas, north) \>= 0\], \[share(Bas, south) \>= 0\], \[share(Bas, west) \>= 0\], \[share(Cleo, east) \>= 0\], \[share(Cleo, north) \>= 0\], \[share(Cleo, south) \>= 0\], \[share(Cleo, west) \>= 0\], \[share(Dirk, east) \>= 0\], \[share(Dirk, north) \>= 0\], \[share(Dirk, south) \>= 0\], \[share(Dirk, west) \>= 0\], \[share(Eva, east) \>= 0\], \[share(Eva, north) \>= 0\], \[share(Eva, south) \>= 0\], \[share(Eva, west) \>= 0\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\]\] |

### amounts:upto(118, ?S3)

| ?S3 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |
| 86 |
| 87 |
| 88 |
| 89 |
| 90 |
| 91 |
| 92 |
| 93 |
| 94 |
| 95 |
| 96 |
| 97 |
| 98 |
| 99 |
| 100 |
| 101 |
| 102 |
| 103 |
| 104 |
| 105 |
| 106 |
| 107 |
| 108 |
| 109 |
| 110 |
| 111 |
| 112 |
| 113 |
| 114 |
| 115 |
| 116 |
| 117 |
| 118 |

### amounts:upto(117, ?T3)

| ?T3 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |
| 86 |
| 87 |
| 88 |
| 89 |
| 90 |
| 91 |
| 92 |
| 93 |
| 94 |
| 95 |
| 96 |
| 97 |
| 98 |
| 99 |
| 100 |
| 101 |
| 102 |
| 103 |
| 104 |
| 105 |
| 106 |
| 107 |
| 108 |
| 109 |
| 110 |
| 111 |
| 112 |
| 113 |
| 114 |
| 115 |
| 116 |
| 117 |

### amounts:upto(116, ?U3)

| ?U3 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |
| 86 |
| 87 |
| 88 |
| 89 |
| 90 |
| 91 |
| 92 |
| 93 |
| 94 |
| 95 |
| 96 |
| 97 |
| 98 |
| 99 |
| 100 |
| 101 |
| 102 |
| 103 |
| 104 |
| 105 |
| 106 |
| 107 |
| 108 |
| 109 |
| 110 |
| 111 |
| 112 |
| 113 |
| 114 |
| 115 |
| 116 |

### amounts:upto(115, ?V3)

| ?V3 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |
| 86 |
| 87 |
| 88 |
| 89 |
| 90 |
| 91 |
| 92 |
| 93 |
| 94 |
| 95 |
| 96 |
| 97 |
| 98 |
| 99 |
| 100 |
| 101 |
| 102 |
| 103 |
| 104 |
| 105 |
| 106 |
| 107 |
| 108 |
| 109 |
| 110 |
| 111 |
| 112 |
| 113 |
| 114 |
| 115 |

### amounts:upto(114, ?W3)

| ?W3 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |
| 86 |
| 87 |
| 88 |
| 89 |
| 90 |
| 91 |
| 92 |
| 93 |
| 94 |
| 95 |
| 96 |
| 97 |
| 98 |
| 99 |
| 100 |
| 101 |
| 102 |
| 103 |
| 104 |
| 105 |
| 106 |
| 107 |
| 108 |
| 109 |
| 110 |
| 111 |
| 112 |
| 113 |
| 114 |

### amounts:upto(113, ?X3)

| ?X3 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |
| 86 |
| 87 |
| 88 |
| 89 |
| 90 |
| 91 |
| 92 |
| 93 |
| 94 |
| 95 |
| 96 |
| 97 |
| 98 |
| 99 |
| 100 |
| 101 |
| 102 |
| 103 |
| 104 |
| 105 |
| 106 |
| 107 |
| 108 |
| 109 |
| 110 |
| 111 |
| 112 |
| 113 |

### amounts:upto(112, ?Y3)

| ?Y3 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |
| 86 |
| 87 |
| 88 |
| 89 |
| 90 |
| 91 |
| 92 |
| 93 |
| 94 |
| 95 |
| 96 |
| 97 |
| 98 |
| 99 |
| 100 |
| 101 |
| 102 |
| 103 |
| 104 |
| 105 |
| 106 |
| 107 |
| 108 |
| 109 |
| 110 |
| 111 |
| 112 |

### amounts:upto(111, ?Z3)

| ?Z3 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |
| 86 |
| 87 |
| 88 |
| 89 |
| 90 |
| 91 |
| 92 |
| 93 |
| 94 |
| 95 |
| 96 |
| 97 |
| 98 |
| 99 |
| 100 |
| 101 |
| 102 |
| 103 |
| 104 |
| 105 |
| 106 |
| 107 |
| 108 |
| 109 |
| 110 |
| 111 |

### amounts:upto(110, ?A4)

| ?A4 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |
| 86 |
| 87 |
| 88 |
| 89 |
| 90 |
| 91 |
| 92 |
| 93 |
| 94 |
| 95 |
| 96 |
| 97 |
| 98 |
| 99 |
| 100 |
| 101 |
| 102 |
| 103 |
| 104 |
| 105 |
| 106 |
| 107 |
| 108 |
| 109 |
| 110 |

### amounts:upto(109, ?B4)

| ?B4 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |
| 86 |
| 87 |
| 88 |
| 89 |
| 90 |
| 91 |
| 92 |
| 93 |
| 94 |
| 95 |
| 96 |
| 97 |
| 98 |
| 99 |
| 100 |
| 101 |
| 102 |
| 103 |
| 104 |
| 105 |
| 106 |
| 107 |
| 108 |
| 109 |

### amounts:upto(108, ?C4)

| ?C4 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |
| 86 |
| 87 |
| 88 |
| 89 |
| 90 |
| 91 |
| 92 |
| 93 |
| 94 |
| 95 |
| 96 |
| 97 |
| 98 |
| 99 |
| 100 |
| 101 |
| 102 |
| 103 |
| 104 |
| 105 |
| 106 |
| 107 |
| 108 |

### amounts:upto(107, ?D4)

| ?D4 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |
| 86 |
| 87 |
| 88 |
| 89 |
| 90 |
| 91 |
| 92 |
| 93 |
| 94 |
| 95 |
| 96 |
| 97 |
| 98 |
| 99 |
| 100 |
| 101 |
| 102 |
| 103 |
| 104 |
| 105 |
| 106 |
| 107 |

### amounts:upto(106, ?E4)

| ?E4 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |
| 86 |
| 87 |
| 88 |
| 89 |
| 90 |
| 91 |
| 92 |
| 93 |
| 94 |
| 95 |
| 96 |
| 97 |
| 98 |
| 99 |
| 100 |
| 101 |
| 102 |
| 103 |
| 104 |
| 105 |
| 106 |

### amounts:upto(105, ?F4)

| ?F4 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |
| 86 |
| 87 |
| 88 |
| 89 |
| 90 |
| 91 |
| 92 |
| 93 |
| 94 |
| 95 |
| 96 |
| 97 |
| 98 |
| 99 |
| 100 |
| 101 |
| 102 |
| 103 |
| 104 |
| 105 |

### amounts:upto(104, ?G4)

| ?G4 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |
| 86 |
| 87 |
| 88 |
| 89 |
| 90 |
| 91 |
| 92 |
| 93 |
| 94 |
| 95 |
| 96 |
| 97 |
| 98 |
| 99 |
| 100 |
| 101 |
| 102 |
| 103 |
| 104 |

### amounts:upto(103, ?H4)

| ?H4 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |
| 86 |
| 87 |
| 88 |
| 89 |
| 90 |
| 91 |
| 92 |
| 93 |
| 94 |
| 95 |
| 96 |
| 97 |
| 98 |
| 99 |
| 100 |
| 101 |
| 102 |
| 103 |

### amounts:upto(102, ?I4)

| ?I4 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |
| 86 |
| 87 |
| 88 |
| 89 |
| 90 |
| 91 |
| 92 |
| 93 |
| 94 |
| 95 |
| 96 |
| 97 |
| 98 |
| 99 |
| 100 |
| 101 |
| 102 |

### amounts:upto(101, ?J4)

| ?J4 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |
| 86 |
| 87 |
| 88 |
| 89 |
| 90 |
| 91 |
| 92 |
| 93 |
| 94 |
| 95 |
| 96 |
| 97 |
| 98 |
| 99 |
| 100 |
| 101 |

### amounts:upto(100, ?K4)

| ?K4 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |
| 86 |
| 87 |
| 88 |
| 89 |
| 90 |
| 91 |
| 92 |
| 93 |
| 94 |
| 95 |
| 96 |
| 97 |
| 98 |
| 99 |
| 100 |

### amounts:upto(99, ?L4)

| ?L4 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |
| 86 |
| 87 |
| 88 |
| 89 |
| 90 |
| 91 |
| 92 |
| 93 |
| 94 |
| 95 |
| 96 |
| 97 |
| 98 |
| 99 |

### amounts:upto(98, ?M4)

| ?M4 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |
| 86 |
| 87 |
| 88 |
| 89 |
| 90 |
| 91 |
| 92 |
| 93 |
| 94 |
| 95 |
| 96 |
| 97 |
| 98 |

### amounts:upto(97, ?N4)

| ?N4 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |
| 86 |
| 87 |
| 88 |
| 89 |
| 90 |
| 91 |
| 92 |
| 93 |
| 94 |
| 95 |
| 96 |
| 97 |

### amounts:upto(96, ?O4)

| ?O4 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |
| 86 |
| 87 |
| 88 |
| 89 |
| 90 |
| 91 |
| 92 |
| 93 |
| 94 |
| 95 |
| 96 |

### amounts:upto(95, ?P4)

| ?P4 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |
| 86 |
| 87 |
| 88 |
| 89 |
| 90 |
| 91 |
| 92 |
| 93 |
| 94 |
| 95 |

### amounts:upto(94, ?Q4)

| ?Q4 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |
| 86 |
| 87 |
| 88 |
| 89 |
| 90 |
| 91 |
| 92 |
| 93 |
| 94 |

### amounts:upto(93, ?R4)

| ?R4 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |
| 86 |
| 87 |
| 88 |
| 89 |
| 90 |
| 91 |
| 92 |
| 93 |

### amounts:upto(92, ?S4)

| ?S4 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |
| 86 |
| 87 |
| 88 |
| 89 |
| 90 |
| 91 |
| 92 |

### amounts:upto(91, ?T4)

| ?T4 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |
| 86 |
| 87 |
| 88 |
| 89 |
| 90 |
| 91 |

### amounts:upto(90, ?U4)

| ?U4 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |
| 86 |
| 87 |
| 88 |
| 89 |
| 90 |

### amounts:upto(89, ?V4)

| ?V4 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |
| 65 |
| 66 |
| 67 |
| 68 |
| 69 |
| 70 |
| 71 |
| 72 |
| 73 |
| 74 |
| 75 |
| 76 |
| 77 |
| 78 |
| 79 |
| 80 |
| 81 |
| 82 |
| 83 |
| 84 |
| 85 |
| 86 |
| 87 |
| 88 |
| 89 |

### cases:clause(share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, ?W4)

| ?W4 |
| --- |
| \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\] |

### cases:clause(share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \< 1, ?W4)

No answers.

### cases:clause(share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, ?W4)

| ?W4 |
| --- |
| \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\] |

### cases:clause(share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \< 1, ?W4)

No answers.

### cases:clause(share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, ?W4)

| ?W4 |
| --- |
| \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\] |

### cases:clause(share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \< 1, ?W4)

No answers.

### cases:clause(share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, ?W4)

| ?W4 |
| --- |
| \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\] |

### cases:clause(share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \< 1, ?W4)

No answers.

### cases:clause(share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, ?W4)

| ?W4 |
| --- |
| \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\] |

### cases:clause(share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \< 1, ?W4)

No answers.

### cases:clause(share(Ada, east) \>= 0, ?W4)

| ?W4 |
| --- |
| \[share(Ada, east) \>= 0\] |

### cases:clause(share(Ada, east) \< 0, ?W4)

No answers.

### cases:clause(share(Ada, north) \>= 0, ?W4)

| ?W4 |
| --- |
| \[share(Ada, north) \>= 0\] |

### cases:clause(share(Ada, north) \< 0, ?W4)

No answers.

### cases:clause(share(Ada, south) \>= 0, ?W4)

| ?W4 |
| --- |
| \[share(Ada, south) \>= 0\] |

### cases:clause(share(Ada, south) \< 0, ?W4)

No answers.

### cases:clause(share(Ada, west) \>= 0, ?W4)

| ?W4 |
| --- |
| \[share(Ada, west) \>= 0\] |

### cases:clause(share(Ada, west) \< 0, ?W4)

No answers.

### cases:clause(share(Bas, east) \>= 0, ?W4)

| ?W4 |
| --- |
| \[share(Bas, east) \>= 0\] |

### cases:clause(share(Bas, east) \< 0, ?W4)

No answers.

### cases:clause(share(Bas, north) \>= 0, ?W4)

| ?W4 |
| --- |
| \[share(Bas, north) \>= 0\] |

### cases:clause(share(Bas, north) \< 0, ?W4)

No answers.

### cases:clause(share(Bas, south) \>= 0, ?W4)

| ?W4 |
| --- |
| \[share(Bas, south) \>= 0\] |

### cases:clause(share(Bas, south) \< 0, ?W4)

No answers.

### cases:clause(share(Bas, west) \>= 0, ?W4)

| ?W4 |
| --- |
| \[share(Bas, west) \>= 0\] |

### cases:clause(share(Bas, west) \< 0, ?W4)

No answers.

### cases:clause(share(Cleo, east) \>= 0, ?W4)

| ?W4 |
| --- |
| \[share(Cleo, east) \>= 0\] |

### cases:clause(share(Cleo, east) \< 0, ?W4)

No answers.

### cases:clause(share(Cleo, north) \>= 0, ?W4)

| ?W4 |
| --- |
| \[share(Cleo, north) \>= 0\] |

### cases:clause(share(Cleo, north) \< 0, ?W4)

No answers.

### cases:clause(share(Cleo, south) \>= 0, ?W4)

| ?W4 |
| --- |
| \[share(Cleo, south) \>= 0\] |

### cases:clause(share(Cleo, south) \< 0, ?W4)

No answers.

### cases:clause(share(Cleo, west) \>= 0, ?W4)

| ?W4 |
| --- |
| \[share(Cleo, west) \>= 0\] |

### cases:clause(share(Cleo, west) \< 0, ?W4)

No answers.

### cases:clause(share(Dirk, east) \>= 0, ?W4)

| ?W4 |
| --- |
| \[share(Dirk, east) \>= 0\] |

### cases:clause(share(Dirk, east) \< 0, ?W4)

No answers.

### cases:clause(share(Dirk, north) \>= 0, ?W4)

| ?W4 |
| --- |
| \[share(Dirk, north) \>= 0\] |

### cases:clause(share(Dirk, north) \< 0, ?W4)

No answers.

### cases:clause(share(Dirk, south) \>= 0, ?W4)

| ?W4 |
| --- |
| \[share(Dirk, south) \>= 0\] |

### cases:clause(share(Dirk, south) \< 0, ?W4)

No answers.

### cases:clause(share(Dirk, west) \>= 0, ?W4)

| ?W4 |
| --- |
| \[share(Dirk, west) \>= 0\] |

### cases:clause(share(Dirk, west) \< 0, ?W4)

No answers.

### cases:clause(share(Eva, east) \>= 0, ?W4)

| ?W4 |
| --- |
| \[share(Eva, east) \>= 0\] |

### cases:clause(share(Eva, east) \< 0, ?W4)

No answers.

### cases:clause(share(Eva, north) \>= 0, ?W4)

| ?W4 |
| --- |
| \[share(Eva, north) \>= 0\] |

### cases:clause(share(Eva, north) \< 0, ?W4)

No answers.

### cases:clause(share(Eva, south) \>= 0, ?W4)

| ?W4 |
| --- |
| \[share(Eva, south) \>= 0\] |

### cases:clause(share(Eva, south) \< 0, ?W4)

No answers.

### cases:clause(share(Eva, west) \>= 0, ?W4)

| ?W4 |
| --- |
| \[share(Eva, west) \>= 0\] |

### cases:clause(share(Eva, west) \< 0, ?W4)

No answers.

### cases:clause(share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, ?W4)

| ?W4 |
| --- |
| \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\] |

### cases:clause(share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \> 1, ?W4)

No answers.

### cases:clause(share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, ?W4)

| ?W4 |
| --- |
| \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\] |

### cases:clause(share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \> 1, ?W4)

No answers.

### cases:clause(share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, ?W4)

| ?W4 |
| --- |
| \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\] |

### cases:clause(share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \> 1, ?W4)

No answers.

### cases:clause(share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, ?W4)

| ?W4 |
| --- |
| \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\] |

### cases:clause(share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \> 1, ?W4)

No answers.

### cases:clause(share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1, ?W4)

| ?W4 |
| --- |
| \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\] |

### cases:clause(share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \> 1, ?W4)

No answers.

### cases:solve(\[\[never crowded(loft)\], \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Ada, east) \>= 0\], \[share(Ada, north) \>= 0\], \[share(Ada, south) \>= 0\], \[share(Ada, west) \>= 0\], \[share(Bas, east) \>= 0\], \[share(Bas, north) \>= 0\], \[share(Bas, south) \>= 0\], \[share(Bas, west) \>= 0\], \[share(Cleo, east) \>= 0\], \[share(Cleo, north) \>= 0\], \[share(Cleo, south) \>= 0\], \[share(Cleo, west) \>= 0\], \[share(Dirk, east) \>= 0\], \[share(Dirk, north) \>= 0\], \[share(Dirk, south) \>= 0\], \[share(Dirk, west) \>= 0\], \[share(Eva, east) \>= 0\], \[share(Eva, north) \>= 0\], \[share(Eva, south) \>= 0\], \[share(Eva, west) \>= 0\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\]\], none)

Yes.

### cases:search(`set(c(never(struct('$md:crowded', 'loft'))), c(struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))), c(struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))), c(struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))), c(struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))), c(struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))), c(struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))), c(struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))), c(struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))), c(struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'east'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'north'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'south'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'west'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'east'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'north'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'south'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'west'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'east'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'north'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'south'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'west'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'east'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'north'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'south'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'west'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'east'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'north'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'south'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'west'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))))`, "\[\]", none)

Yes.

### cases:step(\[never crowded(loft), share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, share(Ada, east) \>= 0, share(Ada, north) \>= 0, share(Ada, south) \>= 0, share(Ada, west) \>= 0, share(Bas, east) \>= 0, share(Bas, north) \>= 0, share(Bas, south) \>= 0, share(Bas, west) \>= 0, share(Cleo, east) \>= 0, share(Cleo, north) \>= 0, share(Cleo, south) \>= 0, share(Cleo, west) \>= 0, share(Dirk, east) \>= 0, share(Dirk, north) \>= 0, share(Dirk, south) \>= 0, share(Dirk, west) \>= 0, share(Eva, east) \>= 0, share(Eva, north) \>= 0, share(Eva, south) \>= 0, share(Eva, west) \>= 0, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], `set(c(never(struct('$md:crowded', 'loft'))), c(struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))), c(struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))), c(struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))), c(struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))), c(struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))), c(struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))), c(struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))), c(struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))), c(struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'east'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'north'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'south'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'west'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'east'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'north'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'south'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'west'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'east'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'north'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'south'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'west'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'east'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'north'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'south'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'west'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'east'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'north'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'south'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'west'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))))`, "\[\]", none)

Yes.

### cases:clash(\[never crowded(loft), share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, share(Ada, east) \>= 0, share(Ada, north) \>= 0, share(Ada, south) \>= 0, share(Ada, west) \>= 0, share(Bas, east) \>= 0, share(Bas, north) \>= 0, share(Bas, south) \>= 0, share(Bas, west) \>= 0, share(Cleo, east) \>= 0, share(Cleo, north) \>= 0, share(Cleo, south) \>= 0, share(Cleo, west) \>= 0, share(Dirk, east) \>= 0, share(Dirk, north) \>= 0, share(Dirk, south) \>= 0, share(Dirk, west) \>= 0, share(Eva, east) \>= 0, share(Eva, north) \>= 0, share(Eva, south) \>= 0, share(Eva, west) \>= 0, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\])

No.

### cases:branch(\[never crowded(loft), share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, share(Ada, east) \>= 0, share(Ada, north) \>= 0, share(Ada, south) \>= 0, share(Ada, west) \>= 0, share(Bas, east) \>= 0, share(Bas, north) \>= 0, share(Bas, south) \>= 0, share(Bas, west) \>= 0, share(Cleo, east) \>= 0, share(Cleo, north) \>= 0, share(Cleo, south) \>= 0, share(Cleo, west) \>= 0, share(Dirk, east) \>= 0, share(Dirk, north) \>= 0, share(Dirk, south) \>= 0, share(Dirk, west) \>= 0, share(Eva, east) \>= 0, share(Eva, north) \>= 0, share(Eva, south) \>= 0, share(Eva, west) \>= 0, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], `set(c(never(struct('$md:crowded', 'loft'))), c(struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))), c(struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))), c(struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))), c(struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))), c(struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))), c(struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))), c(struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))), c(struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))), c(struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'east'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'north'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'south'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'west'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'east'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'north'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'south'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'west'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'east'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'north'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'south'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'west'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'east'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'north'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'south'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'west'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'east'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'north'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'south'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'west'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))))`, "\[\]", none)

Yes.

### cases:settle(\[never crowded(loft), share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, share(Ada, east) \>= 0, share(Ada, north) \>= 0, share(Ada, south) \>= 0, share(Ada, west) \>= 0, share(Bas, east) \>= 0, share(Bas, north) \>= 0, share(Bas, south) \>= 0, share(Bas, west) \>= 0, share(Cleo, east) \>= 0, share(Cleo, north) \>= 0, share(Cleo, south) \>= 0, share(Cleo, west) \>= 0, share(Dirk, east) \>= 0, share(Dirk, north) \>= 0, share(Dirk, south) \>= 0, share(Dirk, west) \>= 0, share(Eva, east) \>= 0, share(Eva, north) \>= 0, share(Eva, south) \>= 0, share(Eva, west) \>= 0, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], `set(c(never(struct('$md:crowded', 'loft'))), c(struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))), c(struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))), c(struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))), c(struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))), c(struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))), c(struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))), c(struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))), c(struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))), c(struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'east'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'north'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'south'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'west'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'east'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'north'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'south'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'west'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'east'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'north'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'south'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'west'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'east'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'north'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'south'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'west'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'east'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'north'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'south'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'west'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))))`, ?X4)

| ?X4 |
| --- |
| `set(c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))))` |

### amounts:upto(0, ?Y4)

No answers.

### cases:search(`set(c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))))`, \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, share(Ada, east) \>= 0, share(Ada, north) \>= 0, share(Ada, south) \>= 0, share(Ada, west) \>= 0, share(Bas, east) \>= 0, share(Bas, north) \>= 0, share(Bas, south) \>= 0, share(Bas, west) \>= 0, share(Cleo, east) \>= 0, share(Cleo, north) \>= 0, share(Cleo, south) \>= 0, share(Cleo, west) \>= 0, share(Dirk, east) \>= 0, share(Dirk, north) \>= 0, share(Dirk, south) \>= 0, share(Dirk, west) \>= 0, share(Eva, east) \>= 0, share(Eva, north) \>= 0, share(Eva, south) \>= 0, share(Eva, west) \>= 0, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], ?Z4)

| ?Z4 |
| --- |
| none |

### cases:step(\[share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], `set(c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))))`, \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, share(Ada, east) \>= 0, share(Ada, north) \>= 0, share(Ada, south) \>= 0, share(Ada, west) \>= 0, share(Bas, east) \>= 0, share(Bas, north) \>= 0, share(Bas, south) \>= 0, share(Bas, west) \>= 0, share(Cleo, east) \>= 0, share(Cleo, north) \>= 0, share(Cleo, south) \>= 0, share(Cleo, west) \>= 0, share(Dirk, east) \>= 0, share(Dirk, north) \>= 0, share(Dirk, south) \>= 0, share(Dirk, west) \>= 0, share(Eva, east) \>= 0, share(Eva, north) \>= 0, share(Eva, south) \>= 0, share(Eva, west) \>= 0, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], ?A5)

| ?A5 |
| --- |
| none |

### cases:clash(\[share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\])

No.

### cases:branch(\[share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], `set(c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))))`, \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, share(Ada, east) \>= 0, share(Ada, north) \>= 0, share(Ada, south) \>= 0, share(Ada, west) \>= 0, share(Bas, east) \>= 0, share(Bas, north) \>= 0, share(Bas, south) \>= 0, share(Bas, west) \>= 0, share(Cleo, east) \>= 0, share(Cleo, north) \>= 0, share(Cleo, south) \>= 0, share(Cleo, west) \>= 0, share(Dirk, east) \>= 0, share(Dirk, north) \>= 0, share(Dirk, south) \>= 0, share(Dirk, west) \>= 0, share(Eva, east) \>= 0, share(Eva, north) \>= 0, share(Eva, south) \>= 0, share(Eva, west) \>= 0, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], ?B5)

| ?B5 |
| --- |
| none |

### cases:settle(\[share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], `set(c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))))`, ?C5)

| ?C5 |
| --- |
| set |

### cases:search(set, \[share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, share(Ada, east) \>= 0, share(Ada, north) \>= 0, share(Ada, south) \>= 0, share(Ada, west) \>= 0, share(Bas, east) \>= 0, share(Bas, north) \>= 0, share(Bas, south) \>= 0, share(Bas, west) \>= 0, share(Cleo, east) \>= 0, share(Cleo, north) \>= 0, share(Cleo, south) \>= 0, share(Cleo, west) \>= 0, share(Dirk, east) \>= 0, share(Dirk, north) \>= 0, share(Dirk, south) \>= 0, share(Dirk, west) \>= 0, share(Eva, east) \>= 0, share(Eva, north) \>= 0, share(Eva, south) \>= 0, share(Eva, west) \>= 0, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], ?D5)

| ?D5 |
| --- |
| none |

### cases:step("\[\]", set, \[share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, share(Ada, east) \>= 0, share(Ada, north) \>= 0, share(Ada, south) \>= 0, share(Ada, west) \>= 0, share(Bas, east) \>= 0, share(Bas, north) \>= 0, share(Bas, south) \>= 0, share(Bas, west) \>= 0, share(Cleo, east) \>= 0, share(Cleo, north) \>= 0, share(Cleo, south) \>= 0, share(Cleo, west) \>= 0, share(Dirk, east) \>= 0, share(Dirk, north) \>= 0, share(Dirk, south) \>= 0, share(Dirk, west) \>= 0, share(Eva, east) \>= 0, share(Eva, north) \>= 0, share(Eva, south) \>= 0, share(Eva, west) \>= 0, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], ?E5)

| ?E5 |
| --- |
| none |

### cases:amounts(\[share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, share(Ada, east) \>= 0, share(Ada, north) \>= 0, share(Ada, south) \>= 0, share(Ada, west) \>= 0, share(Bas, east) \>= 0, share(Bas, north) \>= 0, share(Bas, south) \>= 0, share(Bas, west) \>= 0, share(Cleo, east) \>= 0, share(Cleo, north) \>= 0, share(Cleo, south) \>= 0, share(Cleo, west) \>= 0, share(Dirk, east) \>= 0, share(Dirk, north) \>= 0, share(Dirk, south) \>= 0, share(Dirk, west) \>= 0, share(Eva, east) \>= 0, share(Eva, north) \>= 0, share(Eva, south) \>= 0, share(Eva, west) \>= 0, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], ?F5)

| ?F5 |
| --- |
| none |

### cases:rows(\[share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, share(Ada, east) \>= 0, share(Ada, north) \>= 0, share(Ada, south) \>= 0, share(Ada, west) \>= 0, share(Bas, east) \>= 0, share(Bas, north) \>= 0, share(Bas, south) \>= 0, share(Bas, west) \>= 0, share(Cleo, east) \>= 0, share(Cleo, north) \>= 0, share(Cleo, south) \>= 0, share(Cleo, west) \>= 0, share(Dirk, east) \>= 0, share(Dirk, north) \>= 0, share(Dirk, south) \>= 0, share(Dirk, west) \>= 0, share(Eva, east) \>= 0, share(Eva, north) \>= 0, share(Eva, south) \>= 0, share(Eva, west) \>= 0, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], ?G5, ?H5)

| ?G5 | ?H5 |
| --- | --- |
| `names(struct('$amount:share', 'Ada', 'east'), struct('$amount:share', 'Ada', 'north'), struct('$amount:share', 'Ada', 'south'), struct('$amount:share', 'Ada', 'west'), struct('$amount:share', 'Bas', 'east'), struct('$amount:share', 'Bas', 'north'), struct('$amount:share', 'Bas', 'south'), struct('$amount:share', 'Bas', 'west'), struct('$amount:share', 'Cleo', 'east'), struct('$amount:share', 'Cleo', 'north'), struct('$amount:share', 'Cleo', 'south'), struct('$amount:share', 'Cleo', 'west'), struct('$amount:share', 'Dirk', 'east'), struct('$amount:share', 'Dirk', 'north'), struct('$amount:share', 'Dirk', 'south'), struct('$amount:share', 'Dirk', 'west'), struct('$amount:share', 'Eva', 'east'), struct('$amount:share', 'Eva', 'north'), struct('$amount:share', 'Eva', 'south'), struct('$amount:share', 'Eva', 'west'))` | `rows(row(-1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1), row(-1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0), row(-1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0), row(-1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(-1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0), row(1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), row(1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), row(1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), row(1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0), row(1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1))` |

### cases:sign(share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Eva, east))) | 1 | 0 |

### cases:sign(share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north))) | 1 | 0 |

### cases:sign(share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Eva, south))) | 1 | 0 |

### cases:sign(share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, west)), sum:of(-1, amount:share(Bas, west)), sum:of(-1, amount:share(Cleo, west)), sum:of(-1, amount:share(Dirk, west)), sum:of(-1, amount:share(Eva, west))) | 1 | 0 |

### cases:sign(share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Ada, east)), sum:of(1, amount:share(Ada, north)), sum:of(1, amount:share(Ada, south)), sum:of(1, amount:share(Ada, west))) | 1 | 0 |

### cases:sign(share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Bas, east)), sum:of(1, amount:share(Bas, north)), sum:of(1, amount:share(Bas, south)), sum:of(1, amount:share(Bas, west))) | 1 | 0 |

### cases:sign(share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Cleo, east)), sum:of(1, amount:share(Cleo, north)), sum:of(1, amount:share(Cleo, south)), sum:of(1, amount:share(Cleo, west))) | 1 | 0 |

### cases:sign(share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Dirk, east)), sum:of(1, amount:share(Dirk, north)), sum:of(1, amount:share(Dirk, south)), sum:of(1, amount:share(Dirk, west))) | 1 | 0 |

### cases:sign(share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Eva, east)), sum:of(1, amount:share(Eva, north)), sum:of(1, amount:share(Eva, south)), sum:of(1, amount:share(Eva, west))) | 1 | 0 |

### cases:sign(share(Ada, east) \>= 0, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Ada, east))) | 1 | 0 |

### cases:sign(share(Ada, north) \>= 0, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Ada, north))) | 1 | 0 |

### cases:sign(share(Ada, south) \>= 0, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Ada, south))) | 1 | 0 |

### cases:sign(share(Ada, west) \>= 0, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Ada, west))) | 1 | 0 |

### cases:sign(share(Bas, east) \>= 0, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Bas, east))) | 1 | 0 |

### cases:sign(share(Bas, north) \>= 0, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Bas, north))) | 1 | 0 |

### cases:sign(share(Bas, south) \>= 0, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Bas, south))) | 1 | 0 |

### cases:sign(share(Bas, west) \>= 0, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Bas, west))) | 1 | 0 |

### cases:sign(share(Cleo, east) \>= 0, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, east))) | 1 | 0 |

### cases:sign(share(Cleo, north) \>= 0, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, north))) | 1 | 0 |

### cases:sign(share(Cleo, south) \>= 0, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, south))) | 1 | 0 |

### cases:sign(share(Cleo, west) \>= 0, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, west))) | 1 | 0 |

### cases:sign(share(Dirk, east) \>= 0, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, east))) | 1 | 0 |

### cases:sign(share(Dirk, north) \>= 0, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, north))) | 1 | 0 |

### cases:sign(share(Dirk, south) \>= 0, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, south))) | 1 | 0 |

### cases:sign(share(Dirk, west) \>= 0, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, west))) | 1 | 0 |

### cases:sign(share(Eva, east) \>= 0, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Eva, east))) | 1 | 0 |

### cases:sign(share(Eva, north) \>= 0, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Eva, north))) | 1 | 0 |

### cases:sign(share(Eva, south) \>= 0, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Eva, south))) | 1 | 0 |

### cases:sign(share(Eva, west) \>= 0, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Eva, west))) | 1 | 0 |

### cases:sign(share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Ada, west))) | 1 | 0 |

### cases:sign(share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Bas, west))) | 1 | 0 |

### cases:sign(share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Cleo, west))) | 1 | 0 |

### cases:sign(share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Dirk, west))) | 1 | 0 |

### cases:sign(share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1, ?_138, ?J5, ?_140, ?_141)

| ?_138 | ?J5 | ?_140 | ?_141 |
| --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Eva, east)), sum:of(-1, amount:share(Eva, north)), sum:of(-1, amount:share(Eva, south)), sum:of(-1, amount:share(Eva, west))) | 1 | 0 |

### cases:sign(share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Eva, east))) | 1 | 0 |

### cases:sign(share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north))) | 1 | 0 |

### cases:sign(share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Eva, south))) | 1 | 0 |

### cases:sign(share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, west)), sum:of(-1, amount:share(Bas, west)), sum:of(-1, amount:share(Cleo, west)), sum:of(-1, amount:share(Dirk, west)), sum:of(-1, amount:share(Eva, west))) | 1 | 0 |

### cases:sign(share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Ada, east)), sum:of(1, amount:share(Ada, north)), sum:of(1, amount:share(Ada, south)), sum:of(1, amount:share(Ada, west))) | 1 | 0 |

### cases:sign(share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Bas, east)), sum:of(1, amount:share(Bas, north)), sum:of(1, amount:share(Bas, south)), sum:of(1, amount:share(Bas, west))) | 1 | 0 |

### cases:sign(share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Cleo, east)), sum:of(1, amount:share(Cleo, north)), sum:of(1, amount:share(Cleo, south)), sum:of(1, amount:share(Cleo, west))) | 1 | 0 |

### cases:sign(share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Dirk, east)), sum:of(1, amount:share(Dirk, north)), sum:of(1, amount:share(Dirk, south)), sum:of(1, amount:share(Dirk, west))) | 1 | 0 |

### cases:sign(share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Eva, east)), sum:of(1, amount:share(Eva, north)), sum:of(1, amount:share(Eva, south)), sum:of(1, amount:share(Eva, west))) | 1 | 0 |

### cases:sign(share(Ada, east) \>= 0, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Ada, east))) | 1 | 0 |

### cases:sign(share(Ada, north) \>= 0, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Ada, north))) | 1 | 0 |

### cases:sign(share(Ada, south) \>= 0, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Ada, south))) | 1 | 0 |

### cases:sign(share(Ada, west) \>= 0, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Ada, west))) | 1 | 0 |

### cases:sign(share(Bas, east) \>= 0, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Bas, east))) | 1 | 0 |

### cases:sign(share(Bas, north) \>= 0, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Bas, north))) | 1 | 0 |

### cases:sign(share(Bas, south) \>= 0, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Bas, south))) | 1 | 0 |

### cases:sign(share(Bas, west) \>= 0, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Bas, west))) | 1 | 0 |

### cases:sign(share(Cleo, east) \>= 0, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, east))) | 1 | 0 |

### cases:sign(share(Cleo, north) \>= 0, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, north))) | 1 | 0 |

### cases:sign(share(Cleo, south) \>= 0, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, south))) | 1 | 0 |

### cases:sign(share(Cleo, west) \>= 0, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, west))) | 1 | 0 |

### cases:sign(share(Dirk, east) \>= 0, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, east))) | 1 | 0 |

### cases:sign(share(Dirk, north) \>= 0, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, north))) | 1 | 0 |

### cases:sign(share(Dirk, south) \>= 0, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, south))) | 1 | 0 |

### cases:sign(share(Dirk, west) \>= 0, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, west))) | 1 | 0 |

### cases:sign(share(Eva, east) \>= 0, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Eva, east))) | 1 | 0 |

### cases:sign(share(Eva, north) \>= 0, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Eva, north))) | 1 | 0 |

### cases:sign(share(Eva, south) \>= 0, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Eva, south))) | 1 | 0 |

### cases:sign(share(Eva, west) \>= 0, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Eva, west))) | 1 | 0 |

### cases:sign(share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Ada, west))) | 1 | 0 |

### cases:sign(share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Bas, west))) | 1 | 0 |

### cases:sign(share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Cleo, west))) | 1 | 0 |

### cases:sign(share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Dirk, west))) | 1 | 0 |

### cases:sign(share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1, ?M5, ?J5, ?N5, ?O5)

| ?M5 | ?J5 | ?N5 | ?O5 |
| --- | --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Eva, east)), sum:of(-1, amount:share(Eva, north)), sum:of(-1, amount:share(Eva, south)), sum:of(-1, amount:share(Eva, west))) | 1 | 0 |

### cases:exist(`rows(row(-1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1), row(-1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0), row(-1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0), row(-1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(-1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0), row(1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), row(1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), row(1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), row(1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0), row(1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1))`, ?P5)

| ?P5 |
| --- |
| no |

### cases:table(`rows(row(-1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1), row(-1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0), row(-1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0), row(-1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(-1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0), row(1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), row(1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), row(1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), row(1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0), row(1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1))`, ?Q5)

| ?Q5 |
| --- |
| none |

### cases:run(1, `cols(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20)`, `rows(r(21, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1), r(22, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0), r(23, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(24, -1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, 1, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0), r(54, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1))`, ?R5)

| ?R5 |
| --- |
| none |

### cases:pivot(1, 17, 1, `cols(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20)`, `rows(r(21, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1), r(22, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0), r(23, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(24, -1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, 1, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0), r(54, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1))`, ?S5, ?T5, ?U5)

| ?S5 | ?T5 | ?U5 |
| --- | --- | --- |
| 1 | `cols(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 21, 18, 19, 20)` | `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(22, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0), r(23, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(24, -1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))` |

### cases:run(1, `cols(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(22, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0), r(23, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(24, -1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?V5)

| ?V5 |
| --- |
| none |

### cases:pivot(2, 13, 1, `cols(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(22, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0), r(23, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(24, -1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?W5, ?X5, ?Y5)

| ?W5 | ?X5 | ?Y5 |
| --- | --- | --- |
| 1 | `cols(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)` | `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(23, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(24, -1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, -1, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))` |

### cases:run(1, `cols(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(23, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(24, -1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, -1, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?Z5)

| ?Z5 |
| --- |
| none |

### cases:pivot(3, 9, 1, `cols(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(23, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(24, -1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, -1, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?A6, ?B6, ?C6)

| ?A6 | ?B6 | ?C6 |
| --- | --- | --- |
| 1 | `cols(1, 2, 3, 4, 5, 6, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)` | `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(24, -1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, -2, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))` |

### cases:run(1, `cols(1, 2, 3, 4, 5, 6, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(24, -1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, -2, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?D6)

| ?D6 |
| --- |
| none |

### cases:pivot(4, 5, 1, `cols(1, 2, 3, 4, 5, 6, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(24, -1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, -2, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?E6, ?F6, ?G6)

| ?E6 | ?F6 | ?G6 |
| --- | --- | --- |
| 1 | `cols(1, 2, 3, 4, 24, 6, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)` | `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(5, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, -3, 0, -1, 0, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))` |

### cases:run(1, `cols(1, 2, 3, 4, 24, 6, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(5, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, -3, 0, -1, 0, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?H6)

| ?H6 |
| --- |
| none |

### cases:pivot(5, 1, 1, `cols(1, 2, 3, 4, 24, 6, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(5, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, -3, 0, -1, 0, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?I6, ?J6, ?K6)

| ?I6 | ?J6 | ?K6 |
| --- | --- | --- |
| 1 | `cols(25, 2, 3, 4, 24, 6, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)` | `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(5, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 1, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 1, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, -4, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))` |

### cases:run(1, `cols(25, 2, 3, 4, 24, 6, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(5, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 1, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 1, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, -4, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?L6)

| ?L6 |
| --- |
| none |

### cases:pivot(27, 2, 1, `cols(25, 2, 3, 4, 24, 6, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(5, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 1, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 1, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, -4, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?M6, ?N6, ?O6)

| ?M6 | ?N6 | ?O6 |
| --- | --- | --- |
| 1 | `cols(25, 47, 3, 4, 24, 6, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)` | `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(5, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, -3, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 4, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(45, -3, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 4, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(48, -3, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))` |

### cases:run(1, `cols(25, 47, 3, 4, 24, 6, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(5, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, -3, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 4, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(45, -3, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 4, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(48, -3, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?P6)

| ?P6 |
| --- |
| none |

### cases:pivot(25, 6, 1, `cols(25, 47, 3, 4, 24, 6, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(5, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, -3, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 4, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(45, -3, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 4, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(48, -3, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?Q6, ?R6, ?S6)

| ?Q6 | ?R6 | ?S6 |
| --- | --- | --- |
| 1 | `cols(25, 47, 3, 4, 24, 45, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)` | `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(5, -2, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 3, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(41, -2, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 3, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(48, -3, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))` |

### cases:run(1, `cols(25, 47, 3, 4, 24, 45, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(5, -2, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 3, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(41, -2, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 3, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(48, -3, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?T6)

| ?T6 |
| --- |
| none |

### cases:pivot(21, 10, 1, `cols(25, 47, 3, 4, 24, 45, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(5, -2, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 3, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(41, -2, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 3, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(48, -3, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?U6, ?V6, ?W6)

| ?U6 | ?V6 | ?W6 |
| --- | --- | --- |
| 1 | `cols(25, 47, 3, 4, 24, 45, 7, 8, 23, 41, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)` | `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, -1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 2, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(37, -1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(10, 2, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(48, -3, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))` |

### cases:run(1, `cols(25, 47, 3, 4, 24, 45, 7, 8, 23, 41, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, -1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 2, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(37, -1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(10, 2, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(48, -3, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?X6)

| ?X6 |
| --- |
| none |

### cases:pivot(17, 14, 1, `cols(25, 47, 3, 4, 24, 45, 7, 8, 23, 41, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, -1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 2, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(37, -1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(10, 2, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(48, -3, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?Y6, ?Z6, ?A7)

| ?Y6 | ?Z6 | ?A7 |
| --- | --- | --- |
| 1 | `cols(25, 47, 3, 4, 24, 45, 7, 8, 23, 41, 11, 12, 22, 37, 15, 16, 21, 18, 19, 20)` | `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(10, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(48, -3, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))` |

### cases:run(1, `cols(25, 47, 3, 4, 24, 45, 7, 8, 23, 41, 11, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(10, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(48, -3, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?B7)

| ?B7 |
| --- |
| none |

### cases:pivot(28, 3, 1, `cols(25, 47, 3, 4, 24, 45, 7, 8, 23, 41, 11, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(10, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(48, -3, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?C7, ?D7, ?E7)

| ?C7 | ?D7 | ?E7 |
| --- | --- | --- |
| 1 | `cols(25, 47, 48, 4, 24, 45, 7, 8, 23, 41, 11, 12, 22, 37, 15, 16, 21, 18, 19, 20)` | `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(10, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 3, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(44, -2, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(6, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, -2, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(3, 3, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(49, -2, 0, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))` |

### cases:run(1, `cols(25, 47, 48, 4, 24, 45, 7, 8, 23, 41, 11, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(10, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 3, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(44, -2, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(6, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, -2, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(3, 3, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(49, -2, 0, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?F7)

| ?F7 |
| --- |
| none |

### cases:pivot(24, 7, 1, `cols(25, 47, 48, 4, 24, 45, 7, 8, 23, 41, 11, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(10, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 3, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(44, -2, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(6, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, -2, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(3, 3, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(49, -2, 0, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?G7, ?H7, ?I7)

| ?G7 | ?H7 | ?I7 |
| --- | --- | --- |
| 1 | `cols(25, 47, 48, 4, 24, 45, 44, 8, 23, 41, 11, 12, 22, 37, 15, 16, 21, 18, 19, 20)` | `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 2, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(40, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(10, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 1, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(7, 2, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(6, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(3, 1, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(49, -2, 0, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))` |

### cases:run(1, `cols(25, 47, 48, 4, 24, 45, 44, 8, 23, 41, 11, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 2, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(40, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(10, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 1, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(7, 2, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(6, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(3, 1, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(49, -2, 0, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?J7)

| ?J7 |
| --- |
| none |

### cases:pivot(20, 11, 1, `cols(25, 47, 48, 4, 24, 45, 44, 8, 23, 41, 11, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 2, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(40, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(10, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 1, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(7, 2, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(6, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(3, 1, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(49, -2, 0, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?K7, ?L7, ?M7)

| ?K7 | ?L7 | ?M7 |
| --- | --- | --- |
| 1 | `cols(25, 47, 48, 4, 24, 45, 44, 8, 23, 41, 40, 12, 22, 37, 15, 16, 21, 18, 19, 20)` | `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(36, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(11, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(10, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 1, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(7, 1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(3, 1, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(49, -2, 0, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))` |

### cases:run(1, `cols(25, 47, 48, 4, 24, 45, 44, 8, 23, 41, 40, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(36, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(11, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(10, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 1, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(7, 1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(3, 1, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(49, -2, 0, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?N7)

| ?N7 |
| --- |
| none |

### cases:pivot(29, 4, 1, `cols(25, 47, 48, 4, 24, 45, 44, 8, 23, 41, 40, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(36, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(11, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(10, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 1, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(7, 1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(3, 1, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(49, -2, 0, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?O7, ?P7, ?Q7)

| ?O7 | ?P7 | ?Q7 |
| --- | --- | --- |
| 1 | `cols(25, 47, 48, 49, 24, 45, 44, 8, 23, 41, 40, 12, 22, 37, 15, 16, 21, 18, 19, 20)` | `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(36, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(11, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(10, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(42, 2, 0, 1, 1, 1, 1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1), r(43, -1, 0, 0, -1, -1, -1, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(7, 1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(3, -1, 0, 0, -1, -1, -1, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(4, 2, 0, 1, 1, 1, 1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1), r(50, -1, 0, -1, -1, -1, -1, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))` |

### cases:run(1, `cols(25, 47, 48, 49, 24, 45, 44, 8, 23, 41, 40, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(36, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(11, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(10, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(42, 2, 0, 1, 1, 1, 1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1), r(43, -1, 0, 0, -1, -1, -1, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(7, 1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(3, -1, 0, 0, -1, -1, -1, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(4, 2, 0, 1, 1, 1, 1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1), r(50, -1, 0, -1, -1, -1, -1, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?R7)

| ?R7 |
| --- |
| none |

### cases:pivot(23, 8, 1, `cols(25, 47, 48, 49, 24, 45, 44, 8, 23, 41, 40, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(36, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(11, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(10, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(42, 2, 0, 1, 1, 1, 1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1), r(43, -1, 0, 0, -1, -1, -1, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(7, 1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(3, -1, 0, 0, -1, -1, -1, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(4, 2, 0, 1, 1, 1, 1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1), r(50, -1, 0, -1, -1, -1, -1, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?S7, ?T7, ?U7)

| ?S7 | ?T7 | ?U7 |
| --- | --- | --- |
| 1 | `cols(25, 47, 48, 49, 24, 45, 44, 43, 23, 41, 40, 12, 22, 37, 15, 16, 21, 18, 19, 20)` | `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(36, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1), r(39, 0, 0, 0, -1, -1, -1, 0, -1, -1, -1, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(11, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(10, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(42, 1, 0, 1, 0, 0, 0, 0, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(8, 1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1), r(7, 0, 0, 0, -1, -1, -1, 0, -1, -1, -1, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(4, 1, 0, 1, 0, 0, 0, 0, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(50, -1, 0, -1, -1, -1, -1, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))` |

### cases:run(1, `cols(25, 47, 48, 49, 24, 45, 44, 43, 23, 41, 40, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(36, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1), r(39, 0, 0, 0, -1, -1, -1, 0, -1, -1, -1, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(11, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(10, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(42, 1, 0, 1, 0, 0, 0, 0, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(8, 1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1), r(7, 0, 0, 0, -1, -1, -1, 0, -1, -1, -1, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(4, 1, 0, 1, 0, 0, 0, 0, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(50, -1, 0, -1, -1, -1, -1, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?V7)

| ?V7 |
| --- |
| none |

### cases:found(no, `names(struct('$amount:share', 'Ada', 'east'), struct('$amount:share', 'Ada', 'north'), struct('$amount:share', 'Ada', 'south'), struct('$amount:share', 'Ada', 'west'), struct('$amount:share', 'Bas', 'east'), struct('$amount:share', 'Bas', 'north'), struct('$amount:share', 'Bas', 'south'), struct('$amount:share', 'Bas', 'west'), struct('$amount:share', 'Cleo', 'east'), struct('$amount:share', 'Cleo', 'north'), struct('$amount:share', 'Cleo', 'south'), struct('$amount:share', 'Cleo', 'west'), struct('$amount:share', 'Dirk', 'east'), struct('$amount:share', 'Dirk', 'north'), struct('$amount:share', 'Dirk', 'south'), struct('$amount:share', 'Dirk', 'west'), struct('$amount:share', 'Eva', 'east'), struct('$amount:share', 'Eva', 'north'), struct('$amount:share', 'Eva', 'south'), struct('$amount:share', 'Eva', 'west'))`, `rows(row(-1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1), row(-1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0), row(-1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0), row(-1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(-1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0), row(1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), row(1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), row(1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), row(1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0), row(1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1))`, ?W7)

| ?W7 |
| --- |
| none |

### amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north)), sum:of(0, "1")), `struct('$sum', X7, Y7)`)

| ?X7 | ?Y7 |
| --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north))) |

### amounts:scaled(1, ?_207, ?A8)

| ?_207 | ?A8 |
| --- | --- |
| 1 | 0 |

### amounts:scaled(-1, ?_207, ?A8)

| ?_207 | ?A8 |
| --- | --- |
| -1 | 0 |

### amounts:scaled(0, ?_207, ?A8)

| ?_207 | ?A8 |
| --- | --- |
| 0 | 0 |

### amounts:scaled(1, ?B8, ?A8)

| ?B8 | ?A8 |
| --- | --- |
| 1 | 0 |

### amounts:scaled(0, ?B8, ?A8)

| ?B8 | ?A8 |
| --- | --- |
| 0 | 0 |

### amounts:total(\[1, 0\], ?C8)

| ?C8 |
| --- |
| 1 |

### amounts:total(\[1\], ?D8)

| ?D8 |
| --- |
| 1 |

### amounts:scaled(-1, ?B8, ?A8)

| ?B8 | ?A8 |
| --- | --- |
| -1 | 0 |

### amounts:total(\[-1\], ?C8)

| ?C8 |
| --- |
| -1 |

### amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Eva, east)), sum:of(0, "1")), `struct('$sum', X7, Y7)`)

| ?X7 | ?Y7 |
| --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Eva, east))) |

### amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Eva, south)), sum:of(0, "1")), `struct('$sum', X7, Y7)`)

| ?X7 | ?Y7 |
| --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Eva, south))) |

### amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, west)), sum:of(-1, amount:share(Bas, west)), sum:of(-1, amount:share(Cleo, west)), sum:of(-1, amount:share(Dirk, west)), sum:of(-1, amount:share(Eva, west)), sum:of(0, "1")), `struct('$sum', X7, Y7)`)

| ?X7 | ?Y7 |
| --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, west)), sum:of(-1, amount:share(Bas, west)), sum:of(-1, amount:share(Cleo, west)), sum:of(-1, amount:share(Dirk, west)), sum:of(-1, amount:share(Eva, west))) |

### `struct('$sum', E8, F8)`

| ?E8 | ?F8 |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Ada, north))) |
| 0 | sum:terms(sum:of(1, amount:share(Ada, east))) |
| 0 | sum:terms(sum:of(1, amount:share(Ada, south))) |
| 0 | sum:terms(sum:of(1, amount:share(Ada, west))) |
| 0 | sum:terms(sum:of(1, amount:share(Bas, north))) |
| 0 | sum:terms(sum:of(1, amount:share(Bas, east))) |
| 0 | sum:terms(sum:of(1, amount:share(Bas, south))) |
| 0 | sum:terms(sum:of(1, amount:share(Bas, west))) |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, north))) |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, east))) |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, south))) |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, west))) |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, north))) |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, east))) |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, south))) |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, west))) |
| 0 | sum:terms(sum:of(1, amount:share(Eva, north))) |
| 0 | sum:terms(sum:of(1, amount:share(Eva, east))) |
| 0 | sum:terms(sum:of(1, amount:share(Eva, south))) |
| 0 | sum:terms(sum:of(1, amount:share(Eva, west))) |
| -1 | sum:terms(sum:of(1, amount:share(Ada, east)), sum:of(1, amount:share(Ada, north)), sum:of(1, amount:share(Ada, south)), sum:of(1, amount:share(Ada, west))) |
| -1 | sum:terms(sum:of(1, amount:share(Bas, east)), sum:of(1, amount:share(Bas, north)), sum:of(1, amount:share(Bas, south)), sum:of(1, amount:share(Bas, west))) |
| -1 | sum:terms(sum:of(1, amount:share(Cleo, east)), sum:of(1, amount:share(Cleo, north)), sum:of(1, amount:share(Cleo, south)), sum:of(1, amount:share(Cleo, west))) |
| -1 | sum:terms(sum:of(1, amount:share(Dirk, east)), sum:of(1, amount:share(Dirk, north)), sum:of(1, amount:share(Dirk, south)), sum:of(1, amount:share(Dirk, west))) |
| -1 | sum:terms(sum:of(1, amount:share(Eva, east)), sum:of(1, amount:share(Eva, north)), sum:of(1, amount:share(Eva, south)), sum:of(1, amount:share(Eva, west))) |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Ada, west))) |
| 1 | sum:terms(sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Bas, west))) |
| 1 | sum:terms(sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Cleo, west))) |
| 1 | sum:terms(sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Dirk, west))) |
| 1 | sum:terms(sum:of(-1, amount:share(Eva, east)), sum:of(-1, amount:share(Eva, north)), sum:of(-1, amount:share(Eva, south)), sum:of(-1, amount:share(Eva, west))) |

### amounts:atom(sum:products(sum:of(1, amount:share(Ada, north)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

| ?G8 | ?H8 |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Ada, north))) |

### amounts:total(\[0, 0\], ?I8)

| ?I8 |
| --- |
| 0 |

### amounts:total(\[0\], ?J8)

| ?J8 |
| --- |
| 0 |

### amounts:atom(sum:products(sum:of(1, amount:share(Ada, east)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

| ?G8 | ?H8 |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Ada, east))) |

### amounts:atom(sum:products(sum:of(1, amount:share(Ada, south)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

| ?G8 | ?H8 |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Ada, south))) |

### amounts:atom(sum:products(sum:of(1, amount:share(Ada, west)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

| ?G8 | ?H8 |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Ada, west))) |

### amounts:atom(sum:products(sum:of(1, amount:share(Bas, north)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

| ?G8 | ?H8 |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Bas, north))) |

### amounts:atom(sum:products(sum:of(1, amount:share(Bas, east)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

| ?G8 | ?H8 |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Bas, east))) |

### amounts:atom(sum:products(sum:of(1, amount:share(Bas, south)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

| ?G8 | ?H8 |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Bas, south))) |

### amounts:atom(sum:products(sum:of(1, amount:share(Bas, west)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

| ?G8 | ?H8 |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Bas, west))) |

### amounts:atom(sum:products(sum:of(1, amount:share(Cleo, north)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

| ?G8 | ?H8 |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, north))) |

### amounts:atom(sum:products(sum:of(1, amount:share(Cleo, east)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

| ?G8 | ?H8 |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, east))) |

### amounts:atom(sum:products(sum:of(1, amount:share(Cleo, south)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

| ?G8 | ?H8 |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, south))) |

### amounts:atom(sum:products(sum:of(1, amount:share(Cleo, west)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

| ?G8 | ?H8 |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, west))) |

### amounts:atom(sum:products(sum:of(1, amount:share(Dirk, north)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

| ?G8 | ?H8 |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, north))) |

### amounts:atom(sum:products(sum:of(1, amount:share(Dirk, east)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

| ?G8 | ?H8 |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, east))) |

### amounts:atom(sum:products(sum:of(1, amount:share(Dirk, south)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

| ?G8 | ?H8 |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, south))) |

### amounts:atom(sum:products(sum:of(1, amount:share(Dirk, west)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

| ?G8 | ?H8 |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, west))) |

### amounts:atom(sum:products(sum:of(1, amount:share(Eva, north)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

| ?G8 | ?H8 |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Eva, north))) |

### amounts:atom(sum:products(sum:of(1, amount:share(Eva, east)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

| ?G8 | ?H8 |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Eva, east))) |

### amounts:atom(sum:products(sum:of(1, amount:share(Eva, south)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

| ?G8 | ?H8 |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Eva, south))) |

### amounts:atom(sum:products(sum:of(1, amount:share(Eva, west)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

| ?G8 | ?H8 |
| --- | --- |
| 0 | sum:terms(sum:of(1, amount:share(Eva, west))) |

### amounts:atom(sum:products(sum:of(1, amount:share(Ada, north)), sum:of(1, amount:share(Ada, east)), sum:of(1, amount:share(Ada, south)), sum:of(1, amount:share(Ada, west)), sum:of(-1, "1"), sum:of(0, "1")), `struct('$sum', K8, L8)`)

| ?K8 | ?L8 |
| --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Ada, east)), sum:of(1, amount:share(Ada, north)), sum:of(1, amount:share(Ada, south)), sum:of(1, amount:share(Ada, west))) |

### amounts:total(\[-1, 0\], ?M8)

| ?M8 |
| --- |
| -1 |

### amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Ada, west)), sum:of(0, "1")), `struct('$sum', N8, O8)`)

| ?N8 | ?O8 |
| --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Ada, west))) |

### amounts:atom(sum:products(sum:of(1, amount:share(Bas, north)), sum:of(1, amount:share(Bas, east)), sum:of(1, amount:share(Bas, south)), sum:of(1, amount:share(Bas, west)), sum:of(-1, "1"), sum:of(0, "1")), `struct('$sum', K8, L8)`)

| ?K8 | ?L8 |
| --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Bas, east)), sum:of(1, amount:share(Bas, north)), sum:of(1, amount:share(Bas, south)), sum:of(1, amount:share(Bas, west))) |

### amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Bas, west)), sum:of(0, "1")), `struct('$sum', N8, O8)`)

| ?N8 | ?O8 |
| --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Bas, west))) |

### amounts:atom(sum:products(sum:of(1, amount:share(Cleo, north)), sum:of(1, amount:share(Cleo, east)), sum:of(1, amount:share(Cleo, south)), sum:of(1, amount:share(Cleo, west)), sum:of(-1, "1"), sum:of(0, "1")), `struct('$sum', K8, L8)`)

| ?K8 | ?L8 |
| --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Cleo, east)), sum:of(1, amount:share(Cleo, north)), sum:of(1, amount:share(Cleo, south)), sum:of(1, amount:share(Cleo, west))) |

### amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Cleo, west)), sum:of(0, "1")), `struct('$sum', N8, O8)`)

| ?N8 | ?O8 |
| --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Cleo, west))) |

### amounts:atom(sum:products(sum:of(1, amount:share(Dirk, north)), sum:of(1, amount:share(Dirk, east)), sum:of(1, amount:share(Dirk, south)), sum:of(1, amount:share(Dirk, west)), sum:of(-1, "1"), sum:of(0, "1")), `struct('$sum', K8, L8)`)

| ?K8 | ?L8 |
| --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Dirk, east)), sum:of(1, amount:share(Dirk, north)), sum:of(1, amount:share(Dirk, south)), sum:of(1, amount:share(Dirk, west))) |

### amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Dirk, west)), sum:of(0, "1")), `struct('$sum', N8, O8)`)

| ?N8 | ?O8 |
| --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Dirk, west))) |

### amounts:atom(sum:products(sum:of(1, amount:share(Eva, north)), sum:of(1, amount:share(Eva, east)), sum:of(1, amount:share(Eva, south)), sum:of(1, amount:share(Eva, west)), sum:of(-1, "1"), sum:of(0, "1")), `struct('$sum', K8, L8)`)

| ?K8 | ?L8 |
| --- | --- |
| -1 | sum:terms(sum:of(1, amount:share(Eva, east)), sum:of(1, amount:share(Eva, north)), sum:of(1, amount:share(Eva, south)), sum:of(1, amount:share(Eva, west))) |

### amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Eva, north)), sum:of(-1, amount:share(Eva, east)), sum:of(-1, amount:share(Eva, south)), sum:of(-1, amount:share(Eva, west)), sum:of(0, "1")), `struct('$sum', N8, O8)`)

| ?N8 | ?O8 |
| --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Eva, east)), sum:of(-1, amount:share(Eva, north)), sum:of(-1, amount:share(Eva, south)), sum:of(-1, amount:share(Eva, west))) |

### cases:clause(`struct('$sum', P8, Q8)`, ?R8)

| ?P8 | ?Q8 | ?R8 |
| --- | --- | --- |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north))) | \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\] |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Eva, east))) | \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\] |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Eva, south))) | \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\] |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, west)), sum:of(-1, amount:share(Bas, west)), sum:of(-1, amount:share(Cleo, west)), sum:of(-1, amount:share(Dirk, west)), sum:of(-1, amount:share(Eva, west))) | \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\] |
| 0 | sum:terms(sum:of(1, amount:share(Ada, north))) | \[share(Ada, north) \>= 0\] |
| 0 | sum:terms(sum:of(1, amount:share(Ada, east))) | \[share(Ada, east) \>= 0\] |
| 0 | sum:terms(sum:of(1, amount:share(Ada, south))) | \[share(Ada, south) \>= 0\] |
| 0 | sum:terms(sum:of(1, amount:share(Ada, west))) | \[share(Ada, west) \>= 0\] |
| 0 | sum:terms(sum:of(1, amount:share(Bas, north))) | \[share(Bas, north) \>= 0\] |
| 0 | sum:terms(sum:of(1, amount:share(Bas, east))) | \[share(Bas, east) \>= 0\] |
| 0 | sum:terms(sum:of(1, amount:share(Bas, south))) | \[share(Bas, south) \>= 0\] |
| 0 | sum:terms(sum:of(1, amount:share(Bas, west))) | \[share(Bas, west) \>= 0\] |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, north))) | \[share(Cleo, north) \>= 0\] |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, east))) | \[share(Cleo, east) \>= 0\] |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, south))) | \[share(Cleo, south) \>= 0\] |
| 0 | sum:terms(sum:of(1, amount:share(Cleo, west))) | \[share(Cleo, west) \>= 0\] |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, north))) | \[share(Dirk, north) \>= 0\] |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, east))) | \[share(Dirk, east) \>= 0\] |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, south))) | \[share(Dirk, south) \>= 0\] |
| 0 | sum:terms(sum:of(1, amount:share(Dirk, west))) | \[share(Dirk, west) \>= 0\] |
| 0 | sum:terms(sum:of(1, amount:share(Eva, north))) | \[share(Eva, north) \>= 0\] |
| 0 | sum:terms(sum:of(1, amount:share(Eva, east))) | \[share(Eva, east) \>= 0\] |
| 0 | sum:terms(sum:of(1, amount:share(Eva, south))) | \[share(Eva, south) \>= 0\] |
| 0 | sum:terms(sum:of(1, amount:share(Eva, west))) | \[share(Eva, west) \>= 0\] |
| -1 | sum:terms(sum:of(1, amount:share(Ada, east)), sum:of(1, amount:share(Ada, north)), sum:of(1, amount:share(Ada, south)), sum:of(1, amount:share(Ada, west))) | \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\] |
| -1 | sum:terms(sum:of(1, amount:share(Bas, east)), sum:of(1, amount:share(Bas, north)), sum:of(1, amount:share(Bas, south)), sum:of(1, amount:share(Bas, west))) | \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\] |
| -1 | sum:terms(sum:of(1, amount:share(Cleo, east)), sum:of(1, amount:share(Cleo, north)), sum:of(1, amount:share(Cleo, south)), sum:of(1, amount:share(Cleo, west))) | \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\] |
| -1 | sum:terms(sum:of(1, amount:share(Dirk, east)), sum:of(1, amount:share(Dirk, north)), sum:of(1, amount:share(Dirk, south)), sum:of(1, amount:share(Dirk, west))) | \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\] |
| -1 | sum:terms(sum:of(1, amount:share(Eva, east)), sum:of(1, amount:share(Eva, north)), sum:of(1, amount:share(Eva, south)), sum:of(1, amount:share(Eva, west))) | \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\] |
| 1 | sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Ada, west))) | \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\] |
| 1 | sum:terms(sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Bas, west))) | \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\] |
| 1 | sum:terms(sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Cleo, west))) | \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\] |
| 1 | sum:terms(sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Dirk, west))) | \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\] |
| 1 | sum:terms(sum:of(-1, amount:share(Eva, east)), sum:of(-1, amount:share(Eva, north)), sum:of(-1, amount:share(Eva, south)), sum:of(-1, amount:share(Eva, west))) | \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\] |

### cases:clause(`never(struct('$sum', S8, T8))`, ?U8)

No answers.

### certain crowded(loft)

Yes.

### cases:possible(crowded(loft))

Yes.
