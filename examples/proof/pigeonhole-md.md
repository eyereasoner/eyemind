# Proof in Logic Markdown

## Answers

### certain crowded(?place)

- certain crowded(loft)

## Check results

### certain crowded(?place)

- [x] certain crowded(loft)

## Steps

### question 1(loft)

Clause 14, line 45:

?place = loft

- certain crowded(loft)

### certain crowded(loft)

Clause 210:

`A` = crowded(loft), `Cs` = \[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Ada, east) \>= 0\], \[share(Ada, north) \>= 0\], \[share(Ada, south) \>= 0\], \[share(Ada, west) \>= 0\], \[share(Bas, east) \>= 0\], \[share(Bas, north) \>= 0\], \[share(Bas, south) \>= 0\], \[share(Bas, west) \>= 0\], \[share(Cleo, east) \>= 0\], \[share(Cleo, north) \>= 0\], \[share(Cleo, south) \>= 0\], \[share(Cleo, west) \>= 0\], \[share(Dirk, east) \>= 0\], \[share(Dirk, north) \>= 0\], \[share(Dirk, south) \>= 0\], \[share(Dirk, west) \>= 0\], \[share(Eva, east) \>= 0\], \[share(Eva, north) \>= 0\], \[share(Eva, south) \>= 0\], \[share(Eva, west) \>= 0\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\]\]

- cases:possible(crowded(loft))
- cases:connected(crowded(loft), \[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Ada, east) \>= 0\], \[share(Ada, north) \>= 0\], \[share(Ada, south) \>= 0\], \[share(Ada, west) \>= 0\], \[share(Bas, east) \>= 0\], \[share(Bas, north) \>= 0\], \[share(Bas, south) \>= 0\], \[share(Bas, west) \>= 0\], \[share(Cleo, east) \>= 0\], \[share(Cleo, north) \>= 0\], \[share(Cleo, south) \>= 0\], \[share(Cleo, west) \>= 0\], \[share(Dirk, east) \>= 0\], \[share(Dirk, north) \>= 0\], \[share(Dirk, south) \>= 0\], \[share(Dirk, west) \>= 0\], \[share(Eva, east) \>= 0\], \[share(Eva, north) \>= 0\], \[share(Eva, south) \>= 0\], \[share(Eva, west) \>= 0\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\]\])
- cases:solve(\[\[never crowded(loft)\], \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Ada, east) \>= 0\], \[share(Ada, north) \>= 0\], \[share(Ada, south) \>= 0\], \[share(Ada, west) \>= 0\], \[share(Bas, east) \>= 0\], \[share(Bas, north) \>= 0\], \[share(Bas, south) \>= 0\], \[share(Bas, west) \>= 0\], \[share(Cleo, east) \>= 0\], \[share(Cleo, north) \>= 0\], \[share(Cleo, south) \>= 0\], \[share(Cleo, west) \>= 0\], \[share(Dirk, east) \>= 0\], \[share(Dirk, north) \>= 0\], \[share(Dirk, south) \>= 0\], \[share(Dirk, west) \>= 0\], \[share(Eva, east) \>= 0\], \[share(Eva, north) \>= 0\], \[share(Eva, south) \>= 0\], \[share(Eva, west) \>= 0\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\]\], none)

### cases:possible(crowded(loft))

Clause 13, line 39:

?hole = north, `K0` = 1, `T0` = sum:terms(sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north)))

- hole(north)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north)), sum:of(0, "1")), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1)

### cases:connected(crowded(loft), \[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Ada, east) \>= 0\], \[share(Ada, north) \>= 0\], \[share(Ada, south) \>= 0\], \[share(Ada, west) \>= 0\], \[share(Bas, east) \>= 0\], \[share(Bas, north) \>= 0\], \[share(Bas, south) \>= 0\], \[share(Bas, west) \>= 0\], \[share(Cleo, east) \>= 0\], \[share(Cleo, north) \>= 0\], \[share(Cleo, south) \>= 0\], \[share(Cleo, west) \>= 0\], \[share(Dirk, east) \>= 0\], \[share(Dirk, north) \>= 0\], \[share(Dirk, south) \>= 0\], \[share(Dirk, west) \>= 0\], \[share(Eva, east) \>= 0\], \[share(Eva, north) \>= 0\], \[share(Eva, south) \>= 0\], \[share(Eva, west) \>= 0\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\]\])

Clause 215:

`A` = crowded(loft), `Cs` = \[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Ada, east) \>= 0\], \[share(Ada, north) \>= 0\], \[share(Ada, south) \>= 0\], \[share(Ada, west) \>= 0\], \[share(Bas, east) \>= 0\], \[share(Bas, north) \>= 0\], \[share(Bas, south) \>= 0\], \[share(Bas, west) \>= 0\], \[share(Cleo, east) \>= 0\], \[share(Cleo, north) \>= 0\], \[share(Cleo, south) \>= 0\], \[share(Cleo, west) \>= 0\], \[share(Dirk, east) \>= 0\], \[share(Dirk, north) \>= 0\], \[share(Dirk, south) \>= 0\], \[share(Dirk, west) \>= 0\], \[share(Eva, east) \>= 0\], \[share(Eva, north) \>= 0\], \[share(Eva, south) \>= 0\], \[share(Eva, west) \>= 0\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\]\], `C` = ?A, `Cs0` = \[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\]\], `All17` = `all([struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))])`, `Item20` = ?B, `_#0` = ?C, `Arity22` = ?D, `I18` = ?E, `H19` = ?F, `Before21` = ?G, `Start` = \[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\]\]

- `findall_sorted(A, or(struct('cases:clause', struct('$md:crowded', 'loft'), A), struct('cases:clause', never(struct('$md:crowded', 'loft')), A)), [[struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))]])`
- `univ(all([struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))]), ['all', [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))]])`
- `findall(B, and(functor(all([struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))]), C, D), struct('amounts:upto', D, E), arg(E, all([struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))]), B), once(or(eq(E, 1), and(is(F, sub(E, 1)), arg(F, all([struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))]), G), not_identical(B, G))))), [[struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))]])`
- cases:grow(\[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\]\], \[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Ada, east) \>= 0\], \[share(Ada, north) \>= 0\], \[share(Ada, south) \>= 0\], \[share(Ada, west) \>= 0\], \[share(Bas, east) \>= 0\], \[share(Bas, north) \>= 0\], \[share(Bas, south) \>= 0\], \[share(Bas, west) \>= 0\], \[share(Cleo, east) \>= 0\], \[share(Cleo, north) \>= 0\], \[share(Cleo, south) \>= 0\], \[share(Cleo, west) \>= 0\], \[share(Dirk, east) \>= 0\], \[share(Dirk, north) \>= 0\], \[share(Dirk, south) \>= 0\], \[share(Dirk, west) \>= 0\], \[share(Eva, east) \>= 0\], \[share(Eva, north) \>= 0\], \[share(Eva, south) \>= 0\], \[share(Eva, west) \>= 0\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\]\])

### cases:grow(\[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\]\], \[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Ada, east) \>= 0\], \[share(Ada, north) \>= 0\], \[share(Ada, south) \>= 0\], \[share(Ada, west) \>= 0\], \[share(Bas, east) \>= 0\], \[share(Bas, north) \>= 0\], \[share(Bas, south) \>= 0\], \[share(Bas, west) \>= 0\], \[share(Cleo, east) \>= 0\], \[share(Cleo, north) \>= 0\], \[share(Cleo, south) \>= 0\], \[share(Cleo, west) \>= 0\], \[share(Dirk, east) \>= 0\], \[share(Dirk, north) \>= 0\], \[share(Dirk, south) \>= 0\], \[share(Dirk, west) \>= 0\], \[share(Eva, east) \>= 0\], \[share(Eva, north) \>= 0\], \[share(Eva, south) \>= 0\], \[share(Eva, west) \>= 0\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\]\])

Clause 216:

`Cs` = \[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\]\], `Ds` = \[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Ada, east) \>= 0\], \[share(Ada, north) \>= 0\], \[share(Ada, south) \>= 0\], \[share(Ada, west) \>= 0\], \[share(Bas, east) \>= 0\], \[share(Bas, north) \>= 0\], \[share(Bas, south) \>= 0\], \[share(Bas, west) \>= 0\], \[share(Cleo, east) \>= 0\], \[share(Cleo, north) \>= 0\], \[share(Cleo, south) \>= 0\], \[share(Cleo, west) \>= 0\], \[share(Dirk, east) \>= 0\], \[share(Dirk, north) \>= 0\], \[share(Dirk, south) \>= 0\], \[share(Dirk, west) \>= 0\], \[share(Eva, east) \>= 0\], \[share(Eva, north) \>= 0\], \[share(Eva, south) \>= 0\], \[share(Eva, west) \>= 0\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\]\], `All` = `all([struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))])`, `A` = ?H, `_#0` = ?I, `Arity23` = ?J, `I` = ?K, `C` = ?L, `Parts` = ?M, `_#1` = ?N, `Arity24` = ?O, `J` = ?P, `L` = ?Q, `B` = ?R, `_#2` = ?S, `T` = ?T, `_#3` = ?U, `Arity25` = ?V, `H` = ?W, `_#4` = ?X, `As0` = \[crowded(loft), crowded(loft), crowded(loft), crowded(loft), amount:share(Ada, east), amount:share(Ada, north), amount:share(Ada, south), amount:share(Ada, west), amount:share(Bas, east), amount:share(Bas, north), amount:share(Bas, south), amount:share(Bas, west), amount:share(Cleo, east), amount:share(Cleo, north), amount:share(Cleo, south), amount:share(Cleo, west), amount:share(Dirk, east), amount:share(Dirk, north), amount:share(Dirk, south), amount:share(Dirk, west), amount:share(Eva, east), amount:share(Eva, north), amount:share(Eva, south), amount:share(Eva, west), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], `All26` = `all(struct('$md:crowded', 'loft'), struct('$md:crowded', 'loft'), struct('$md:crowded', 'loft'), struct('$md:crowded', 'loft'), struct('$amount:share', 'Ada', 'east'), struct('$amount:share', 'Ada', 'north'), struct('$amount:share', 'Ada', 'south'), struct('$amount:share', 'Ada', 'west'), struct('$amount:share', 'Bas', 'east'), struct('$amount:share', 'Bas', 'north'), struct('$amount:share', 'Bas', 'south'), struct('$amount:share', 'Bas', 'west'), struct('$amount:share', 'Cleo', 'east'), struct('$amount:share', 'Cleo', 'north'), struct('$amount:share', 'Cleo', 'south'), struct('$amount:share', 'Cleo', 'west'), struct('$amount:share', 'Dirk', 'east'), struct('$amount:share', 'Dirk', 'north'), struct('$amount:share', 'Dirk', 'south'), struct('$amount:share', 'Dirk', 'west'), struct('$amount:share', 'Eva', 'east'), struct('$amount:share', 'Eva', 'north'), struct('$amount:share', 'Eva', 'south'), struct('$amount:share', 'Eva', 'west'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west')))))`, `Item29` = ?Y, `_#5` = ?Z, `Arity31` = ?A1, `I27` = ?B1, `H28` = ?C1, `Before30` = ?D1, `As` = \[crowded(loft), amount:share(Ada, east), amount:share(Ada, north), amount:share(Ada, south), amount:share(Ada, west), amount:share(Bas, east), amount:share(Bas, north), amount:share(Bas, south), amount:share(Bas, west), amount:share(Cleo, east), amount:share(Cleo, north), amount:share(Cleo, south), amount:share(Cleo, west), amount:share(Dirk, east), amount:share(Dirk, north), amount:share(Dirk, south), amount:share(Dirk, west), amount:share(Eva, east), amount:share(Eva, north), amount:share(Eva, south), amount:share(Eva, west), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], `Atoms` = `atoms(struct('$md:crowded', 'loft'), struct('$amount:share', 'Ada', 'east'), struct('$amount:share', 'Ada', 'north'), struct('$amount:share', 'Ada', 'south'), struct('$amount:share', 'Ada', 'west'), struct('$amount:share', 'Bas', 'east'), struct('$amount:share', 'Bas', 'north'), struct('$amount:share', 'Bas', 'south'), struct('$amount:share', 'Bas', 'west'), struct('$amount:share', 'Cleo', 'east'), struct('$amount:share', 'Cleo', 'north'), struct('$amount:share', 'Cleo', 'south'), struct('$amount:share', 'Cleo', 'west'), struct('$amount:share', 'Dirk', 'east'), struct('$amount:share', 'Dirk', 'north'), struct('$amount:share', 'Dirk', 'south'), struct('$amount:share', 'Dirk', 'west'), struct('$amount:share', 'Eva', 'east'), struct('$amount:share', 'Eva', 'north'), struct('$amount:share', 'Eva', 'south'), struct('$amount:share', 'Eva', 'west'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south')))), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west')))))`, `_#6` = ?E1, `Arity32` = ?F1, `Next0` = \[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Ada, east) \>= 0\], \[share(Ada, north) \>= 0\], \[share(Ada, south) \>= 0\], \[share(Ada, west) \>= 0\], \[share(Bas, east) \>= 0\], \[share(Bas, north) \>= 0\], \[share(Bas, south) \>= 0\], \[share(Bas, west) \>= 0\], \[share(Cleo, east) \>= 0\], \[share(Cleo, north) \>= 0\], \[share(Cleo, south) \>= 0\], \[share(Cleo, west) \>= 0\], \[share(Dirk, east) \>= 0\], \[share(Dirk, north) \>= 0\], \[share(Dirk, south) \>= 0\], \[share(Dirk, west) \>= 0\], \[share(Eva, east) \>= 0\], \[share(Eva, north) \>= 0\], \[share(Eva, south) \>= 0\], \[share(Eva, west) \>= 0\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\]\], `All33` = `all([struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'east'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'north'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'south'))))], [struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))], [struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))])`, `Item36` = ?G1, `_#7` = ?H1, `Arity38` = ?I1, `I34` = ?J1, `H35` = ?K1, `Before37` = ?L1, `Next` = \[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Ada, east) \>= 0\], \[share(Ada, north) \>= 0\], \[share(Ada, south) \>= 0\], \[share(Ada, west) \>= 0\], \[share(Bas, east) \>= 0\], \[share(Bas, north) \>= 0\], \[share(Bas, south) \>= 0\], \[share(Bas, west) \>= 0\], \[share(Cleo, east) \>= 0\], \[share(Cleo, north) \>= 0\], \[share(Cleo, south) \>= 0\], \[share(Cleo, west) \>= 0\], \[share(Dirk, east) \>= 0\], \[share(Dirk, north) \>= 0\], \[share(Dirk, south) \>= 0\], \[share(Dirk, west) \>= 0\], \[share(Eva, east) \>= 0\], \[share(Eva, north) \>= 0\], \[share(Eva, south) \>= 0\], \[share(Eva, west) \>= 0\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\]\]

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

Clause 13, line 39:

?hole = north, `K0` = 1, `T0` = sum:terms(sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north)))

- hole(north)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north)), sum:of(0, "1")), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1)

### cases:possible(share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1)

Clause 13, line 39:

?hole = east, `K0` = 1, `T0` = sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Eva, east)))

- hole(east)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Eva, east)), sum:of(0, "1")), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1)

### cases:possible(share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1)

Clause 13, line 39:

?hole = south, `K0` = 1, `T0` = sum:terms(sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Eva, south)))

- hole(south)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Eva, south)), sum:of(0, "1")), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1)

### cases:possible(share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1)

Clause 13, line 39:

?hole = west, `K0` = 1, `T0` = sum:terms(sum:of(-1, amount:share(Ada, west)), sum:of(-1, amount:share(Bas, west)), sum:of(-1, amount:share(Cleo, west)), sum:of(-1, amount:share(Dirk, west)), sum:of(-1, amount:share(Eva, west)))

- hole(west)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, west)), sum:of(-1, amount:share(Bas, west)), sum:of(-1, amount:share(Cleo, west)), sum:of(-1, amount:share(Dirk, west)), sum:of(-1, amount:share(Eva, west)), sum:of(0, "1")), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1)

### cases:possible(share(Ada, north) \>= 0)

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Ada, north)))

- share(Ada, north) \>= 0

### share(Ada, north) \>= 0

Clause 10, line 26:

?pigeon = Ada, ?hole = north, `K0` = 0, `T0` = sum:terms(sum:of(1, amount:share(Ada, north)))

- pigeon(Ada)
- hole(north)
- amounts:atom(sum:products(sum:of(1, amount:share(Ada, north)), sum:of(0, "1"), sum:of(0, "1")), share(Ada, north) \>= 0)

### cases:possible(share(Ada, east) \>= 0)

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Ada, east)))

- share(Ada, east) \>= 0

### share(Ada, east) \>= 0

Clause 10, line 26:

?pigeon = Ada, ?hole = east, `K0` = 0, `T0` = sum:terms(sum:of(1, amount:share(Ada, east)))

- pigeon(Ada)
- hole(east)
- amounts:atom(sum:products(sum:of(1, amount:share(Ada, east)), sum:of(0, "1"), sum:of(0, "1")), share(Ada, east) \>= 0)

### cases:possible(share(Ada, south) \>= 0)

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Ada, south)))

- share(Ada, south) \>= 0

### share(Ada, south) \>= 0

Clause 10, line 26:

?pigeon = Ada, ?hole = south, `K0` = 0, `T0` = sum:terms(sum:of(1, amount:share(Ada, south)))

- pigeon(Ada)
- hole(south)
- amounts:atom(sum:products(sum:of(1, amount:share(Ada, south)), sum:of(0, "1"), sum:of(0, "1")), share(Ada, south) \>= 0)

### cases:possible(share(Ada, west) \>= 0)

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Ada, west)))

- share(Ada, west) \>= 0

### share(Ada, west) \>= 0

Clause 10, line 26:

?pigeon = Ada, ?hole = west, `K0` = 0, `T0` = sum:terms(sum:of(1, amount:share(Ada, west)))

- pigeon(Ada)
- hole(west)
- amounts:atom(sum:products(sum:of(1, amount:share(Ada, west)), sum:of(0, "1"), sum:of(0, "1")), share(Ada, west) \>= 0)

### cases:possible(share(Bas, north) \>= 0)

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Bas, north)))

- share(Bas, north) \>= 0

### share(Bas, north) \>= 0

Clause 10, line 26:

?pigeon = Bas, ?hole = north, `K0` = 0, `T0` = sum:terms(sum:of(1, amount:share(Bas, north)))

- pigeon(Bas)
- hole(north)
- amounts:atom(sum:products(sum:of(1, amount:share(Bas, north)), sum:of(0, "1"), sum:of(0, "1")), share(Bas, north) \>= 0)

### cases:possible(share(Bas, east) \>= 0)

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Bas, east)))

- share(Bas, east) \>= 0

### share(Bas, east) \>= 0

Clause 10, line 26:

?pigeon = Bas, ?hole = east, `K0` = 0, `T0` = sum:terms(sum:of(1, amount:share(Bas, east)))

- pigeon(Bas)
- hole(east)
- amounts:atom(sum:products(sum:of(1, amount:share(Bas, east)), sum:of(0, "1"), sum:of(0, "1")), share(Bas, east) \>= 0)

### cases:possible(share(Bas, south) \>= 0)

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Bas, south)))

- share(Bas, south) \>= 0

### share(Bas, south) \>= 0

Clause 10, line 26:

?pigeon = Bas, ?hole = south, `K0` = 0, `T0` = sum:terms(sum:of(1, amount:share(Bas, south)))

- pigeon(Bas)
- hole(south)
- amounts:atom(sum:products(sum:of(1, amount:share(Bas, south)), sum:of(0, "1"), sum:of(0, "1")), share(Bas, south) \>= 0)

### cases:possible(share(Bas, west) \>= 0)

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Bas, west)))

- share(Bas, west) \>= 0

### share(Bas, west) \>= 0

Clause 10, line 26:

?pigeon = Bas, ?hole = west, `K0` = 0, `T0` = sum:terms(sum:of(1, amount:share(Bas, west)))

- pigeon(Bas)
- hole(west)
- amounts:atom(sum:products(sum:of(1, amount:share(Bas, west)), sum:of(0, "1"), sum:of(0, "1")), share(Bas, west) \>= 0)

### cases:possible(share(Cleo, north) \>= 0)

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Cleo, north)))

- share(Cleo, north) \>= 0

### share(Cleo, north) \>= 0

Clause 10, line 26:

?pigeon = Cleo, ?hole = north, `K0` = 0, `T0` = sum:terms(sum:of(1, amount:share(Cleo, north)))

- pigeon(Cleo)
- hole(north)
- amounts:atom(sum:products(sum:of(1, amount:share(Cleo, north)), sum:of(0, "1"), sum:of(0, "1")), share(Cleo, north) \>= 0)

### cases:possible(share(Cleo, east) \>= 0)

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Cleo, east)))

- share(Cleo, east) \>= 0

### share(Cleo, east) \>= 0

Clause 10, line 26:

?pigeon = Cleo, ?hole = east, `K0` = 0, `T0` = sum:terms(sum:of(1, amount:share(Cleo, east)))

- pigeon(Cleo)
- hole(east)
- amounts:atom(sum:products(sum:of(1, amount:share(Cleo, east)), sum:of(0, "1"), sum:of(0, "1")), share(Cleo, east) \>= 0)

### cases:possible(share(Cleo, south) \>= 0)

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Cleo, south)))

- share(Cleo, south) \>= 0

### share(Cleo, south) \>= 0

Clause 10, line 26:

?pigeon = Cleo, ?hole = south, `K0` = 0, `T0` = sum:terms(sum:of(1, amount:share(Cleo, south)))

- pigeon(Cleo)
- hole(south)
- amounts:atom(sum:products(sum:of(1, amount:share(Cleo, south)), sum:of(0, "1"), sum:of(0, "1")), share(Cleo, south) \>= 0)

### cases:possible(share(Cleo, west) \>= 0)

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Cleo, west)))

- share(Cleo, west) \>= 0

### share(Cleo, west) \>= 0

Clause 10, line 26:

?pigeon = Cleo, ?hole = west, `K0` = 0, `T0` = sum:terms(sum:of(1, amount:share(Cleo, west)))

- pigeon(Cleo)
- hole(west)
- amounts:atom(sum:products(sum:of(1, amount:share(Cleo, west)), sum:of(0, "1"), sum:of(0, "1")), share(Cleo, west) \>= 0)

### cases:possible(share(Dirk, north) \>= 0)

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Dirk, north)))

- share(Dirk, north) \>= 0

### share(Dirk, north) \>= 0

Clause 10, line 26:

?pigeon = Dirk, ?hole = north, `K0` = 0, `T0` = sum:terms(sum:of(1, amount:share(Dirk, north)))

- pigeon(Dirk)
- hole(north)
- amounts:atom(sum:products(sum:of(1, amount:share(Dirk, north)), sum:of(0, "1"), sum:of(0, "1")), share(Dirk, north) \>= 0)

### cases:possible(share(Dirk, east) \>= 0)

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Dirk, east)))

- share(Dirk, east) \>= 0

### share(Dirk, east) \>= 0

Clause 10, line 26:

?pigeon = Dirk, ?hole = east, `K0` = 0, `T0` = sum:terms(sum:of(1, amount:share(Dirk, east)))

- pigeon(Dirk)
- hole(east)
- amounts:atom(sum:products(sum:of(1, amount:share(Dirk, east)), sum:of(0, "1"), sum:of(0, "1")), share(Dirk, east) \>= 0)

### cases:possible(share(Dirk, south) \>= 0)

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Dirk, south)))

- share(Dirk, south) \>= 0

### share(Dirk, south) \>= 0

Clause 10, line 26:

?pigeon = Dirk, ?hole = south, `K0` = 0, `T0` = sum:terms(sum:of(1, amount:share(Dirk, south)))

- pigeon(Dirk)
- hole(south)
- amounts:atom(sum:products(sum:of(1, amount:share(Dirk, south)), sum:of(0, "1"), sum:of(0, "1")), share(Dirk, south) \>= 0)

### cases:possible(share(Dirk, west) \>= 0)

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Dirk, west)))

- share(Dirk, west) \>= 0

### share(Dirk, west) \>= 0

Clause 10, line 26:

?pigeon = Dirk, ?hole = west, `K0` = 0, `T0` = sum:terms(sum:of(1, amount:share(Dirk, west)))

- pigeon(Dirk)
- hole(west)
- amounts:atom(sum:products(sum:of(1, amount:share(Dirk, west)), sum:of(0, "1"), sum:of(0, "1")), share(Dirk, west) \>= 0)

### cases:possible(share(Eva, north) \>= 0)

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Eva, north)))

- share(Eva, north) \>= 0

### share(Eva, north) \>= 0

Clause 10, line 26:

?pigeon = Eva, ?hole = north, `K0` = 0, `T0` = sum:terms(sum:of(1, amount:share(Eva, north)))

- pigeon(Eva)
- hole(north)
- amounts:atom(sum:products(sum:of(1, amount:share(Eva, north)), sum:of(0, "1"), sum:of(0, "1")), share(Eva, north) \>= 0)

### cases:possible(share(Eva, east) \>= 0)

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Eva, east)))

- share(Eva, east) \>= 0

### share(Eva, east) \>= 0

Clause 10, line 26:

?pigeon = Eva, ?hole = east, `K0` = 0, `T0` = sum:terms(sum:of(1, amount:share(Eva, east)))

- pigeon(Eva)
- hole(east)
- amounts:atom(sum:products(sum:of(1, amount:share(Eva, east)), sum:of(0, "1"), sum:of(0, "1")), share(Eva, east) \>= 0)

### cases:possible(share(Eva, south) \>= 0)

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Eva, south)))

- share(Eva, south) \>= 0

### share(Eva, south) \>= 0

Clause 10, line 26:

?pigeon = Eva, ?hole = south, `K0` = 0, `T0` = sum:terms(sum:of(1, amount:share(Eva, south)))

- pigeon(Eva)
- hole(south)
- amounts:atom(sum:products(sum:of(1, amount:share(Eva, south)), sum:of(0, "1"), sum:of(0, "1")), share(Eva, south) \>= 0)

### cases:possible(share(Eva, west) \>= 0)

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Eva, west)))

- share(Eva, west) \>= 0

### share(Eva, west) \>= 0

Clause 10, line 26:

?pigeon = Eva, ?hole = west, `K0` = 0, `T0` = sum:terms(sum:of(1, amount:share(Eva, west)))

- pigeon(Eva)
- hole(west)
- amounts:atom(sum:products(sum:of(1, amount:share(Eva, west)), sum:of(0, "1"), sum:of(0, "1")), share(Eva, west) \>= 0)

### cases:possible(share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1)

Clause 203:

`A1` = -1, `A2` = sum:terms(sum:of(1, amount:share(Ada, east)), sum:of(1, amount:share(Ada, north)), sum:of(1, amount:share(Ada, south)), sum:of(1, amount:share(Ada, west)))

- share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1

### share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1

Clause 11, line 33:

?pigeon = Ada, `K0` = -1, `T0` = sum:terms(sum:of(1, amount:share(Ada, east)), sum:of(1, amount:share(Ada, north)), sum:of(1, amount:share(Ada, south)), sum:of(1, amount:share(Ada, west))), `K1` = 1, `T1` = sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Ada, west)))

- pigeon(Ada)
- amounts:atom(sum:products(sum:of(1, amount:share(Ada, north)), sum:of(1, amount:share(Ada, east)), sum:of(1, amount:share(Ada, south)), sum:of(1, amount:share(Ada, west)), sum:of(-1, "1"), sum:of(0, "1")), share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Ada, west)), sum:of(0, "1")), share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1)

### cases:possible(share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1)

Clause 203:

`A1` = -1, `A2` = sum:terms(sum:of(1, amount:share(Bas, east)), sum:of(1, amount:share(Bas, north)), sum:of(1, amount:share(Bas, south)), sum:of(1, amount:share(Bas, west)))

- share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1

### share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1

Clause 11, line 33:

?pigeon = Bas, `K0` = -1, `T0` = sum:terms(sum:of(1, amount:share(Bas, east)), sum:of(1, amount:share(Bas, north)), sum:of(1, amount:share(Bas, south)), sum:of(1, amount:share(Bas, west))), `K1` = 1, `T1` = sum:terms(sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Bas, west)))

- pigeon(Bas)
- amounts:atom(sum:products(sum:of(1, amount:share(Bas, north)), sum:of(1, amount:share(Bas, east)), sum:of(1, amount:share(Bas, south)), sum:of(1, amount:share(Bas, west)), sum:of(-1, "1"), sum:of(0, "1")), share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Bas, west)), sum:of(0, "1")), share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1)

### cases:possible(share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1)

Clause 203:

`A1` = -1, `A2` = sum:terms(sum:of(1, amount:share(Cleo, east)), sum:of(1, amount:share(Cleo, north)), sum:of(1, amount:share(Cleo, south)), sum:of(1, amount:share(Cleo, west)))

- share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1

### share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1

Clause 11, line 33:

?pigeon = Cleo, `K0` = -1, `T0` = sum:terms(sum:of(1, amount:share(Cleo, east)), sum:of(1, amount:share(Cleo, north)), sum:of(1, amount:share(Cleo, south)), sum:of(1, amount:share(Cleo, west))), `K1` = 1, `T1` = sum:terms(sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Cleo, west)))

- pigeon(Cleo)
- amounts:atom(sum:products(sum:of(1, amount:share(Cleo, north)), sum:of(1, amount:share(Cleo, east)), sum:of(1, amount:share(Cleo, south)), sum:of(1, amount:share(Cleo, west)), sum:of(-1, "1"), sum:of(0, "1")), share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Cleo, west)), sum:of(0, "1")), share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1)

### cases:possible(share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1)

Clause 203:

`A1` = -1, `A2` = sum:terms(sum:of(1, amount:share(Dirk, east)), sum:of(1, amount:share(Dirk, north)), sum:of(1, amount:share(Dirk, south)), sum:of(1, amount:share(Dirk, west)))

- share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1

### share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1

Clause 11, line 33:

?pigeon = Dirk, `K0` = -1, `T0` = sum:terms(sum:of(1, amount:share(Dirk, east)), sum:of(1, amount:share(Dirk, north)), sum:of(1, amount:share(Dirk, south)), sum:of(1, amount:share(Dirk, west))), `K1` = 1, `T1` = sum:terms(sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Dirk, west)))

- pigeon(Dirk)
- amounts:atom(sum:products(sum:of(1, amount:share(Dirk, north)), sum:of(1, amount:share(Dirk, east)), sum:of(1, amount:share(Dirk, south)), sum:of(1, amount:share(Dirk, west)), sum:of(-1, "1"), sum:of(0, "1")), share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Dirk, west)), sum:of(0, "1")), share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1)

### cases:possible(share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1)

Clause 203:

`A1` = -1, `A2` = sum:terms(sum:of(1, amount:share(Eva, east)), sum:of(1, amount:share(Eva, north)), sum:of(1, amount:share(Eva, south)), sum:of(1, amount:share(Eva, west)))

- share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1

### share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1

Clause 11, line 33:

?pigeon = Eva, `K0` = -1, `T0` = sum:terms(sum:of(1, amount:share(Eva, east)), sum:of(1, amount:share(Eva, north)), sum:of(1, amount:share(Eva, south)), sum:of(1, amount:share(Eva, west))), `K1` = 1, `T1` = sum:terms(sum:of(-1, amount:share(Eva, east)), sum:of(-1, amount:share(Eva, north)), sum:of(-1, amount:share(Eva, south)), sum:of(-1, amount:share(Eva, west)))

- pigeon(Eva)
- amounts:atom(sum:products(sum:of(1, amount:share(Eva, north)), sum:of(1, amount:share(Eva, east)), sum:of(1, amount:share(Eva, south)), sum:of(1, amount:share(Eva, west)), sum:of(-1, "1"), sum:of(0, "1")), share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Eva, north)), sum:of(-1, amount:share(Eva, east)), sum:of(-1, amount:share(Eva, south)), sum:of(-1, amount:share(Eva, west)), sum:of(0, "1")), share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1)

### cases:possible(share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1)

Clause 203:

`A1` = 1, `A2` = sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Ada, west)))

- share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1

### share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1

Clause 12, line 33:

?pigeon = Ada, `K0` = -1, `T0` = sum:terms(sum:of(1, amount:share(Ada, east)), sum:of(1, amount:share(Ada, north)), sum:of(1, amount:share(Ada, south)), sum:of(1, amount:share(Ada, west))), `K1` = 1, `T1` = sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Ada, west)))

- pigeon(Ada)
- amounts:atom(sum:products(sum:of(1, amount:share(Ada, north)), sum:of(1, amount:share(Ada, east)), sum:of(1, amount:share(Ada, south)), sum:of(1, amount:share(Ada, west)), sum:of(-1, "1"), sum:of(0, "1")), share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Ada, west)), sum:of(0, "1")), share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1)

### cases:possible(share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1)

Clause 203:

`A1` = 1, `A2` = sum:terms(sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Bas, west)))

- share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1

### share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1

Clause 12, line 33:

?pigeon = Bas, `K0` = -1, `T0` = sum:terms(sum:of(1, amount:share(Bas, east)), sum:of(1, amount:share(Bas, north)), sum:of(1, amount:share(Bas, south)), sum:of(1, amount:share(Bas, west))), `K1` = 1, `T1` = sum:terms(sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Bas, west)))

- pigeon(Bas)
- amounts:atom(sum:products(sum:of(1, amount:share(Bas, north)), sum:of(1, amount:share(Bas, east)), sum:of(1, amount:share(Bas, south)), sum:of(1, amount:share(Bas, west)), sum:of(-1, "1"), sum:of(0, "1")), share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Bas, west)), sum:of(0, "1")), share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1)

### cases:possible(share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1)

Clause 203:

`A1` = 1, `A2` = sum:terms(sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Cleo, west)))

- share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1

### share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1

Clause 12, line 33:

?pigeon = Cleo, `K0` = -1, `T0` = sum:terms(sum:of(1, amount:share(Cleo, east)), sum:of(1, amount:share(Cleo, north)), sum:of(1, amount:share(Cleo, south)), sum:of(1, amount:share(Cleo, west))), `K1` = 1, `T1` = sum:terms(sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Cleo, west)))

- pigeon(Cleo)
- amounts:atom(sum:products(sum:of(1, amount:share(Cleo, north)), sum:of(1, amount:share(Cleo, east)), sum:of(1, amount:share(Cleo, south)), sum:of(1, amount:share(Cleo, west)), sum:of(-1, "1"), sum:of(0, "1")), share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Cleo, west)), sum:of(0, "1")), share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1)

### cases:possible(share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1)

Clause 203:

`A1` = 1, `A2` = sum:terms(sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Dirk, west)))

- share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1

### share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1

Clause 12, line 33:

?pigeon = Dirk, `K0` = -1, `T0` = sum:terms(sum:of(1, amount:share(Dirk, east)), sum:of(1, amount:share(Dirk, north)), sum:of(1, amount:share(Dirk, south)), sum:of(1, amount:share(Dirk, west))), `K1` = 1, `T1` = sum:terms(sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Dirk, west)))

- pigeon(Dirk)
- amounts:atom(sum:products(sum:of(1, amount:share(Dirk, north)), sum:of(1, amount:share(Dirk, east)), sum:of(1, amount:share(Dirk, south)), sum:of(1, amount:share(Dirk, west)), sum:of(-1, "1"), sum:of(0, "1")), share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Dirk, west)), sum:of(0, "1")), share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1)

### cases:possible(share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1)

Clause 203:

`A1` = 1, `A2` = sum:terms(sum:of(-1, amount:share(Eva, east)), sum:of(-1, amount:share(Eva, north)), sum:of(-1, amount:share(Eva, south)), sum:of(-1, amount:share(Eva, west)))

- share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1

### share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1

Clause 12, line 33:

?pigeon = Eva, `K0` = -1, `T0` = sum:terms(sum:of(1, amount:share(Eva, east)), sum:of(1, amount:share(Eva, north)), sum:of(1, amount:share(Eva, south)), sum:of(1, amount:share(Eva, west))), `K1` = 1, `T1` = sum:terms(sum:of(-1, amount:share(Eva, east)), sum:of(-1, amount:share(Eva, north)), sum:of(-1, amount:share(Eva, south)), sum:of(-1, amount:share(Eva, west)))

- pigeon(Eva)
- amounts:atom(sum:products(sum:of(1, amount:share(Eva, north)), sum:of(1, amount:share(Eva, east)), sum:of(1, amount:share(Eva, south)), sum:of(1, amount:share(Eva, west)), sum:of(-1, "1"), sum:of(0, "1")), share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Eva, north)), sum:of(-1, amount:share(Eva, east)), sum:of(-1, amount:share(Eva, south)), sum:of(-1, amount:share(Eva, west)), sum:of(0, "1")), share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1)

### cases:clause(crowded(loft), \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\])

Clause 13, line 39:

?hole = north, `K0` = 1, `T0` = sum:terms(sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north)))

- hole(north)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north)), sum:of(0, "1")), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1)

### cases:clause(share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\])

Clause 13, line 39:

?hole = north, `K0` = 1, `T0` = sum:terms(sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north)))

- hole(north)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north)), sum:of(0, "1")), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1)

### cases:clause(crowded(loft), \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\])

Clause 13, line 39:

?hole = east, `K0` = 1, `T0` = sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Eva, east)))

- hole(east)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Eva, east)), sum:of(0, "1")), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1)

### cases:clause(share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\])

Clause 13, line 39:

?hole = east, `K0` = 1, `T0` = sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Eva, east)))

- hole(east)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Eva, east)), sum:of(0, "1")), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1)

### cases:clause(crowded(loft), \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\])

Clause 13, line 39:

?hole = south, `K0` = 1, `T0` = sum:terms(sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Eva, south)))

- hole(south)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Eva, south)), sum:of(0, "1")), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1)

### cases:clause(share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\])

Clause 13, line 39:

?hole = south, `K0` = 1, `T0` = sum:terms(sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Eva, south)))

- hole(south)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Eva, south)), sum:of(0, "1")), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1)

### cases:clause(crowded(loft), \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\])

Clause 13, line 39:

?hole = west, `K0` = 1, `T0` = sum:terms(sum:of(-1, amount:share(Ada, west)), sum:of(-1, amount:share(Bas, west)), sum:of(-1, amount:share(Cleo, west)), sum:of(-1, amount:share(Dirk, west)), sum:of(-1, amount:share(Eva, west)))

- hole(west)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, west)), sum:of(-1, amount:share(Bas, west)), sum:of(-1, amount:share(Cleo, west)), sum:of(-1, amount:share(Dirk, west)), sum:of(-1, amount:share(Eva, west)), sum:of(0, "1")), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1)

### cases:clause(share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1, \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\])

Clause 13, line 39:

?hole = west, `K0` = 1, `T0` = sum:terms(sum:of(-1, amount:share(Ada, west)), sum:of(-1, amount:share(Bas, west)), sum:of(-1, amount:share(Cleo, west)), sum:of(-1, amount:share(Dirk, west)), sum:of(-1, amount:share(Eva, west)))

- hole(west)
- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, west)), sum:of(-1, amount:share(Bas, west)), sum:of(-1, amount:share(Cleo, west)), sum:of(-1, amount:share(Dirk, west)), sum:of(-1, amount:share(Eva, west)), sum:of(0, "1")), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1)

### share(Ada, north) \>= 0

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Ada, north)))

- share(Ada, north) \>= 0

### share(Ada, east) \>= 0

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Ada, east)))

- share(Ada, east) \>= 0

### share(Ada, south) \>= 0

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Ada, south)))

- share(Ada, south) \>= 0

### share(Ada, west) \>= 0

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Ada, west)))

- share(Ada, west) \>= 0

### share(Bas, north) \>= 0

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Bas, north)))

- share(Bas, north) \>= 0

### share(Bas, east) \>= 0

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Bas, east)))

- share(Bas, east) \>= 0

### share(Bas, south) \>= 0

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Bas, south)))

- share(Bas, south) \>= 0

### share(Bas, west) \>= 0

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Bas, west)))

- share(Bas, west) \>= 0

### share(Cleo, north) \>= 0

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Cleo, north)))

- share(Cleo, north) \>= 0

### share(Cleo, east) \>= 0

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Cleo, east)))

- share(Cleo, east) \>= 0

### share(Cleo, south) \>= 0

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Cleo, south)))

- share(Cleo, south) \>= 0

### share(Cleo, west) \>= 0

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Cleo, west)))

- share(Cleo, west) \>= 0

### share(Dirk, north) \>= 0

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Dirk, north)))

- share(Dirk, north) \>= 0

### share(Dirk, east) \>= 0

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Dirk, east)))

- share(Dirk, east) \>= 0

### share(Dirk, south) \>= 0

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Dirk, south)))

- share(Dirk, south) \>= 0

### share(Dirk, west) \>= 0

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Dirk, west)))

- share(Dirk, west) \>= 0

### share(Eva, north) \>= 0

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Eva, north)))

- share(Eva, north) \>= 0

### share(Eva, east) \>= 0

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Eva, east)))

- share(Eva, east) \>= 0

### share(Eva, south) \>= 0

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Eva, south)))

- share(Eva, south) \>= 0

### share(Eva, west) \>= 0

Clause 203:

`A1` = 0, `A2` = sum:terms(sum:of(1, amount:share(Eva, west)))

- share(Eva, west) \>= 0

### share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1

Clause 203:

`A1` = -1, `A2` = sum:terms(sum:of(1, amount:share(Ada, east)), sum:of(1, amount:share(Ada, north)), sum:of(1, amount:share(Ada, south)), sum:of(1, amount:share(Ada, west)))

- share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1

### share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1

Clause 203:

`A1` = -1, `A2` = sum:terms(sum:of(1, amount:share(Bas, east)), sum:of(1, amount:share(Bas, north)), sum:of(1, amount:share(Bas, south)), sum:of(1, amount:share(Bas, west)))

- share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1

### share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1

Clause 203:

`A1` = -1, `A2` = sum:terms(sum:of(1, amount:share(Cleo, east)), sum:of(1, amount:share(Cleo, north)), sum:of(1, amount:share(Cleo, south)), sum:of(1, amount:share(Cleo, west)))

- share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1

### share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1

Clause 203:

`A1` = -1, `A2` = sum:terms(sum:of(1, amount:share(Dirk, east)), sum:of(1, amount:share(Dirk, north)), sum:of(1, amount:share(Dirk, south)), sum:of(1, amount:share(Dirk, west)))

- share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1

### share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1

Clause 203:

`A1` = -1, `A2` = sum:terms(sum:of(1, amount:share(Eva, east)), sum:of(1, amount:share(Eva, north)), sum:of(1, amount:share(Eva, south)), sum:of(1, amount:share(Eva, west)))

- share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1

### share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1

Clause 203:

`A1` = 1, `A2` = sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Ada, west)))

- share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1

### share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1

Clause 203:

`A1` = 1, `A2` = sum:terms(sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Bas, west)))

- share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1

### share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1

Clause 203:

`A1` = 1, `A2` = sum:terms(sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Cleo, west)))

- share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1

### share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1

Clause 203:

`A1` = 1, `A2` = sum:terms(sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Dirk, west)))

- share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1

### share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1

Clause 203:

`A1` = 1, `A2` = sum:terms(sum:of(-1, amount:share(Eva, east)), sum:of(-1, amount:share(Eva, north)), sum:of(-1, amount:share(Eva, south)), sum:of(-1, amount:share(Eva, west)))

- share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1

### crowded(loft) or share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north))), `C` = \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], `_#0` = terms, `Arity11` = 5, `I` = 1, `_#1` = -1, `Q` = amount:share(Ada, north)

- crowded(loft) or share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))), 'terms', 5)`
- amounts:upto(5, 1)
- `arg(1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))), of(-1, struct('$amount:share', 'Ada', 'north')))`

### crowded(loft) or share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north))), `C` = \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], `_#0` = terms, `Arity11` = 5, `I` = 2, `_#1` = -1, `Q` = amount:share(Bas, north)

- crowded(loft) or share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))), 'terms', 5)`
- amounts:upto(5, 2)
- `arg(2, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))), of(-1, struct('$amount:share', 'Bas', 'north')))`

### crowded(loft) or share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north))), `C` = \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], `_#0` = terms, `Arity11` = 5, `I` = 3, `_#1` = -1, `Q` = amount:share(Cleo, north)

- crowded(loft) or share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))), 'terms', 5)`
- amounts:upto(5, 3)
- `arg(3, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))), of(-1, struct('$amount:share', 'Cleo', 'north')))`

### crowded(loft) or share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north))), `C` = \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], `_#0` = terms, `Arity11` = 5, `I` = 4, `_#1` = -1, `Q` = amount:share(Dirk, north)

- crowded(loft) or share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))), 'terms', 5)`
- amounts:upto(5, 4)
- `arg(4, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))), of(-1, struct('$amount:share', 'Dirk', 'north')))`

### crowded(loft) or share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north))), `C` = \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], `_#0` = terms, `Arity11` = 5, `I` = 5, `_#1` = -1, `Q` = amount:share(Eva, north)

- crowded(loft) or share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))), 'terms', 5)`
- amounts:upto(5, 5)
- `arg(5, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))), of(-1, struct('$amount:share', 'Eva', 'north')))`

### crowded(loft) or share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Eva, east))), `C` = \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], `_#0` = terms, `Arity11` = 5, `I` = 1, `_#1` = -1, `Q` = amount:share(Ada, east)

- crowded(loft) or share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))), 'terms', 5)`
- amounts:upto(5, 1)
- `arg(1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))), of(-1, struct('$amount:share', 'Ada', 'east')))`

### crowded(loft) or share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Eva, east))), `C` = \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], `_#0` = terms, `Arity11` = 5, `I` = 2, `_#1` = -1, `Q` = amount:share(Bas, east)

- crowded(loft) or share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))), 'terms', 5)`
- amounts:upto(5, 2)
- `arg(2, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))), of(-1, struct('$amount:share', 'Bas', 'east')))`

### crowded(loft) or share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Eva, east))), `C` = \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], `_#0` = terms, `Arity11` = 5, `I` = 3, `_#1` = -1, `Q` = amount:share(Cleo, east)

- crowded(loft) or share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))), 'terms', 5)`
- amounts:upto(5, 3)
- `arg(3, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))), of(-1, struct('$amount:share', 'Cleo', 'east')))`

### crowded(loft) or share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Eva, east))), `C` = \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], `_#0` = terms, `Arity11` = 5, `I` = 4, `_#1` = -1, `Q` = amount:share(Dirk, east)

- crowded(loft) or share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))), 'terms', 5)`
- amounts:upto(5, 4)
- `arg(4, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))), of(-1, struct('$amount:share', 'Dirk', 'east')))`

### crowded(loft) or share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Eva, east))), `C` = \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], `_#0` = terms, `Arity11` = 5, `I` = 5, `_#1` = -1, `Q` = amount:share(Eva, east)

- crowded(loft) or share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))), 'terms', 5)`
- amounts:upto(5, 5)
- `arg(5, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))), of(-1, struct('$amount:share', 'Eva', 'east')))`

### crowded(loft) or share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Eva, south))), `C` = \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], `_#0` = terms, `Arity11` = 5, `I` = 1, `_#1` = -1, `Q` = amount:share(Ada, south)

- crowded(loft) or share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))), 'terms', 5)`
- amounts:upto(5, 1)
- `arg(1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))), of(-1, struct('$amount:share', 'Ada', 'south')))`

### crowded(loft) or share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Eva, south))), `C` = \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], `_#0` = terms, `Arity11` = 5, `I` = 2, `_#1` = -1, `Q` = amount:share(Bas, south)

- crowded(loft) or share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))), 'terms', 5)`
- amounts:upto(5, 2)
- `arg(2, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))), of(-1, struct('$amount:share', 'Bas', 'south')))`

### crowded(loft) or share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Eva, south))), `C` = \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], `_#0` = terms, `Arity11` = 5, `I` = 3, `_#1` = -1, `Q` = amount:share(Cleo, south)

- crowded(loft) or share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))), 'terms', 5)`
- amounts:upto(5, 3)
- `arg(3, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))), of(-1, struct('$amount:share', 'Cleo', 'south')))`

### crowded(loft) or share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Eva, south))), `C` = \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], `_#0` = terms, `Arity11` = 5, `I` = 4, `_#1` = -1, `Q` = amount:share(Dirk, south)

- crowded(loft) or share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))), 'terms', 5)`
- amounts:upto(5, 4)
- `arg(4, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))), of(-1, struct('$amount:share', 'Dirk', 'south')))`

### crowded(loft) or share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Eva, south))), `C` = \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], `_#0` = terms, `Arity11` = 5, `I` = 5, `_#1` = -1, `Q` = amount:share(Eva, south)

- crowded(loft) or share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))), 'terms', 5)`
- amounts:upto(5, 5)
- `arg(5, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))), of(-1, struct('$amount:share', 'Eva', 'south')))`

### crowded(loft) or share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Ada, west)), sum:of(-1, amount:share(Bas, west)), sum:of(-1, amount:share(Cleo, west)), sum:of(-1, amount:share(Dirk, west)), sum:of(-1, amount:share(Eva, west))), `C` = \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], `_#0` = terms, `Arity11` = 5, `I` = 1, `_#1` = -1, `Q` = amount:share(Ada, west)

- crowded(loft) or share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))), 'terms', 5)`
- amounts:upto(5, 1)
- `arg(1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))), of(-1, struct('$amount:share', 'Ada', 'west')))`

### crowded(loft) or share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Ada, west)), sum:of(-1, amount:share(Bas, west)), sum:of(-1, amount:share(Cleo, west)), sum:of(-1, amount:share(Dirk, west)), sum:of(-1, amount:share(Eva, west))), `C` = \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], `_#0` = terms, `Arity11` = 5, `I` = 2, `_#1` = -1, `Q` = amount:share(Bas, west)

- crowded(loft) or share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))), 'terms', 5)`
- amounts:upto(5, 2)
- `arg(2, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))), of(-1, struct('$amount:share', 'Bas', 'west')))`

### crowded(loft) or share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Ada, west)), sum:of(-1, amount:share(Bas, west)), sum:of(-1, amount:share(Cleo, west)), sum:of(-1, amount:share(Dirk, west)), sum:of(-1, amount:share(Eva, west))), `C` = \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], `_#0` = terms, `Arity11` = 5, `I` = 3, `_#1` = -1, `Q` = amount:share(Cleo, west)

- crowded(loft) or share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))), 'terms', 5)`
- amounts:upto(5, 3)
- `arg(3, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))), of(-1, struct('$amount:share', 'Cleo', 'west')))`

### crowded(loft) or share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Ada, west)), sum:of(-1, amount:share(Bas, west)), sum:of(-1, amount:share(Cleo, west)), sum:of(-1, amount:share(Dirk, west)), sum:of(-1, amount:share(Eva, west))), `C` = \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], `_#0` = terms, `Arity11` = 5, `I` = 4, `_#1` = -1, `Q` = amount:share(Dirk, west)

- crowded(loft) or share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))), 'terms', 5)`
- amounts:upto(5, 4)
- `arg(4, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))), of(-1, struct('$amount:share', 'Dirk', 'west')))`

### crowded(loft) or share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Ada, west)), sum:of(-1, amount:share(Bas, west)), sum:of(-1, amount:share(Cleo, west)), sum:of(-1, amount:share(Dirk, west)), sum:of(-1, amount:share(Eva, west))), `C` = \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], `_#0` = terms, `Arity11` = 5, `I` = 5, `_#1` = -1, `Q` = amount:share(Eva, west)

- crowded(loft) or share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))), 'terms', 5)`
- amounts:upto(5, 5)
- `arg(5, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))), of(-1, struct('$amount:share', 'Eva', 'west')))`

### share(Ada, north) \>= 0

Clause 206:

`K` = 0, `T` = sum:terms(sum:of(1, amount:share(Ada, north))), `C` = \[share(Ada, north) \>= 0\], `_#0` = terms, `Arity11` = 1, `I` = 1, `_#1` = 1, `Q` = amount:share(Ada, north)

- share(Ada, north) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Ada', 'north'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Ada', 'north'))), of(1, struct('$amount:share', 'Ada', 'north')))`

### share(Ada, east) \>= 0

Clause 206:

`K` = 0, `T` = sum:terms(sum:of(1, amount:share(Ada, east))), `C` = \[share(Ada, east) \>= 0\], `_#0` = terms, `Arity11` = 1, `I` = 1, `_#1` = 1, `Q` = amount:share(Ada, east)

- share(Ada, east) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Ada', 'east'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Ada', 'east'))), of(1, struct('$amount:share', 'Ada', 'east')))`

### share(Ada, south) \>= 0

Clause 206:

`K` = 0, `T` = sum:terms(sum:of(1, amount:share(Ada, south))), `C` = \[share(Ada, south) \>= 0\], `_#0` = terms, `Arity11` = 1, `I` = 1, `_#1` = 1, `Q` = amount:share(Ada, south)

- share(Ada, south) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Ada', 'south'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Ada', 'south'))), of(1, struct('$amount:share', 'Ada', 'south')))`

### share(Ada, west) \>= 0

Clause 206:

`K` = 0, `T` = sum:terms(sum:of(1, amount:share(Ada, west))), `C` = \[share(Ada, west) \>= 0\], `_#0` = terms, `Arity11` = 1, `I` = 1, `_#1` = 1, `Q` = amount:share(Ada, west)

- share(Ada, west) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Ada', 'west'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Ada', 'west'))), of(1, struct('$amount:share', 'Ada', 'west')))`

### share(Bas, north) \>= 0

Clause 206:

`K` = 0, `T` = sum:terms(sum:of(1, amount:share(Bas, north))), `C` = \[share(Bas, north) \>= 0\], `_#0` = terms, `Arity11` = 1, `I` = 1, `_#1` = 1, `Q` = amount:share(Bas, north)

- share(Bas, north) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Bas', 'north'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Bas', 'north'))), of(1, struct('$amount:share', 'Bas', 'north')))`

### share(Bas, east) \>= 0

Clause 206:

`K` = 0, `T` = sum:terms(sum:of(1, amount:share(Bas, east))), `C` = \[share(Bas, east) \>= 0\], `_#0` = terms, `Arity11` = 1, `I` = 1, `_#1` = 1, `Q` = amount:share(Bas, east)

- share(Bas, east) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Bas', 'east'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Bas', 'east'))), of(1, struct('$amount:share', 'Bas', 'east')))`

### share(Bas, south) \>= 0

Clause 206:

`K` = 0, `T` = sum:terms(sum:of(1, amount:share(Bas, south))), `C` = \[share(Bas, south) \>= 0\], `_#0` = terms, `Arity11` = 1, `I` = 1, `_#1` = 1, `Q` = amount:share(Bas, south)

- share(Bas, south) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Bas', 'south'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Bas', 'south'))), of(1, struct('$amount:share', 'Bas', 'south')))`

### share(Bas, west) \>= 0

Clause 206:

`K` = 0, `T` = sum:terms(sum:of(1, amount:share(Bas, west))), `C` = \[share(Bas, west) \>= 0\], `_#0` = terms, `Arity11` = 1, `I` = 1, `_#1` = 1, `Q` = amount:share(Bas, west)

- share(Bas, west) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Bas', 'west'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Bas', 'west'))), of(1, struct('$amount:share', 'Bas', 'west')))`

### share(Cleo, north) \>= 0

Clause 206:

`K` = 0, `T` = sum:terms(sum:of(1, amount:share(Cleo, north))), `C` = \[share(Cleo, north) \>= 0\], `_#0` = terms, `Arity11` = 1, `I` = 1, `_#1` = 1, `Q` = amount:share(Cleo, north)

- share(Cleo, north) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Cleo', 'north'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Cleo', 'north'))), of(1, struct('$amount:share', 'Cleo', 'north')))`

### share(Cleo, east) \>= 0

Clause 206:

`K` = 0, `T` = sum:terms(sum:of(1, amount:share(Cleo, east))), `C` = \[share(Cleo, east) \>= 0\], `_#0` = terms, `Arity11` = 1, `I` = 1, `_#1` = 1, `Q` = amount:share(Cleo, east)

- share(Cleo, east) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Cleo', 'east'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Cleo', 'east'))), of(1, struct('$amount:share', 'Cleo', 'east')))`

### share(Cleo, south) \>= 0

Clause 206:

`K` = 0, `T` = sum:terms(sum:of(1, amount:share(Cleo, south))), `C` = \[share(Cleo, south) \>= 0\], `_#0` = terms, `Arity11` = 1, `I` = 1, `_#1` = 1, `Q` = amount:share(Cleo, south)

- share(Cleo, south) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Cleo', 'south'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Cleo', 'south'))), of(1, struct('$amount:share', 'Cleo', 'south')))`

### share(Cleo, west) \>= 0

Clause 206:

`K` = 0, `T` = sum:terms(sum:of(1, amount:share(Cleo, west))), `C` = \[share(Cleo, west) \>= 0\], `_#0` = terms, `Arity11` = 1, `I` = 1, `_#1` = 1, `Q` = amount:share(Cleo, west)

- share(Cleo, west) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Cleo', 'west'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Cleo', 'west'))), of(1, struct('$amount:share', 'Cleo', 'west')))`

### share(Dirk, north) \>= 0

Clause 206:

`K` = 0, `T` = sum:terms(sum:of(1, amount:share(Dirk, north))), `C` = \[share(Dirk, north) \>= 0\], `_#0` = terms, `Arity11` = 1, `I` = 1, `_#1` = 1, `Q` = amount:share(Dirk, north)

- share(Dirk, north) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Dirk', 'north'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Dirk', 'north'))), of(1, struct('$amount:share', 'Dirk', 'north')))`

### share(Dirk, east) \>= 0

Clause 206:

`K` = 0, `T` = sum:terms(sum:of(1, amount:share(Dirk, east))), `C` = \[share(Dirk, east) \>= 0\], `_#0` = terms, `Arity11` = 1, `I` = 1, `_#1` = 1, `Q` = amount:share(Dirk, east)

- share(Dirk, east) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Dirk', 'east'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Dirk', 'east'))), of(1, struct('$amount:share', 'Dirk', 'east')))`

### share(Dirk, south) \>= 0

Clause 206:

`K` = 0, `T` = sum:terms(sum:of(1, amount:share(Dirk, south))), `C` = \[share(Dirk, south) \>= 0\], `_#0` = terms, `Arity11` = 1, `I` = 1, `_#1` = 1, `Q` = amount:share(Dirk, south)

- share(Dirk, south) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Dirk', 'south'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Dirk', 'south'))), of(1, struct('$amount:share', 'Dirk', 'south')))`

### share(Dirk, west) \>= 0

Clause 206:

`K` = 0, `T` = sum:terms(sum:of(1, amount:share(Dirk, west))), `C` = \[share(Dirk, west) \>= 0\], `_#0` = terms, `Arity11` = 1, `I` = 1, `_#1` = 1, `Q` = amount:share(Dirk, west)

- share(Dirk, west) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Dirk', 'west'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Dirk', 'west'))), of(1, struct('$amount:share', 'Dirk', 'west')))`

### share(Eva, north) \>= 0

Clause 206:

`K` = 0, `T` = sum:terms(sum:of(1, amount:share(Eva, north))), `C` = \[share(Eva, north) \>= 0\], `_#0` = terms, `Arity11` = 1, `I` = 1, `_#1` = 1, `Q` = amount:share(Eva, north)

- share(Eva, north) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Eva', 'north'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Eva', 'north'))), of(1, struct('$amount:share', 'Eva', 'north')))`

### share(Eva, east) \>= 0

Clause 206:

`K` = 0, `T` = sum:terms(sum:of(1, amount:share(Eva, east))), `C` = \[share(Eva, east) \>= 0\], `_#0` = terms, `Arity11` = 1, `I` = 1, `_#1` = 1, `Q` = amount:share(Eva, east)

- share(Eva, east) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Eva', 'east'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Eva', 'east'))), of(1, struct('$amount:share', 'Eva', 'east')))`

### share(Eva, south) \>= 0

Clause 206:

`K` = 0, `T` = sum:terms(sum:of(1, amount:share(Eva, south))), `C` = \[share(Eva, south) \>= 0\], `_#0` = terms, `Arity11` = 1, `I` = 1, `_#1` = 1, `Q` = amount:share(Eva, south)

- share(Eva, south) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Eva', 'south'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Eva', 'south'))), of(1, struct('$amount:share', 'Eva', 'south')))`

### share(Eva, west) \>= 0

Clause 206:

`K` = 0, `T` = sum:terms(sum:of(1, amount:share(Eva, west))), `C` = \[share(Eva, west) \>= 0\], `_#0` = terms, `Arity11` = 1, `I` = 1, `_#1` = 1, `Q` = amount:share(Eva, west)

- share(Eva, west) \>= 0
- `functor(terms(of(1, struct('$amount:share', 'Eva', 'west'))), 'terms', 1)`
- amounts:upto(1, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Eva', 'west'))), of(1, struct('$amount:share', 'Eva', 'west')))`

### share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1

Clause 206:

`K` = -1, `T` = sum:terms(sum:of(1, amount:share(Ada, east)), sum:of(1, amount:share(Ada, north)), sum:of(1, amount:share(Ada, south)), sum:of(1, amount:share(Ada, west))), `C` = \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], `_#0` = terms, `Arity11` = 4, `I` = 1, `_#1` = 1, `Q` = amount:share(Ada, east)

- share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))), 'terms', 4)`
- amounts:upto(4, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))), of(1, struct('$amount:share', 'Ada', 'east')))`

### share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1

Clause 206:

`K` = -1, `T` = sum:terms(sum:of(1, amount:share(Ada, east)), sum:of(1, amount:share(Ada, north)), sum:of(1, amount:share(Ada, south)), sum:of(1, amount:share(Ada, west))), `C` = \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], `_#0` = terms, `Arity11` = 4, `I` = 2, `_#1` = 1, `Q` = amount:share(Ada, north)

- share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))), 'terms', 4)`
- amounts:upto(4, 2)
- `arg(2, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))), of(1, struct('$amount:share', 'Ada', 'north')))`

### share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1

Clause 206:

`K` = -1, `T` = sum:terms(sum:of(1, amount:share(Ada, east)), sum:of(1, amount:share(Ada, north)), sum:of(1, amount:share(Ada, south)), sum:of(1, amount:share(Ada, west))), `C` = \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], `_#0` = terms, `Arity11` = 4, `I` = 3, `_#1` = 1, `Q` = amount:share(Ada, south)

- share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))), 'terms', 4)`
- amounts:upto(4, 3)
- `arg(3, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))), of(1, struct('$amount:share', 'Ada', 'south')))`

### share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1

Clause 206:

`K` = -1, `T` = sum:terms(sum:of(1, amount:share(Ada, east)), sum:of(1, amount:share(Ada, north)), sum:of(1, amount:share(Ada, south)), sum:of(1, amount:share(Ada, west))), `C` = \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], `_#0` = terms, `Arity11` = 4, `I` = 4, `_#1` = 1, `Q` = amount:share(Ada, west)

- share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))), 'terms', 4)`
- amounts:upto(4, 4)
- `arg(4, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))), of(1, struct('$amount:share', 'Ada', 'west')))`

### share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1

Clause 206:

`K` = -1, `T` = sum:terms(sum:of(1, amount:share(Bas, east)), sum:of(1, amount:share(Bas, north)), sum:of(1, amount:share(Bas, south)), sum:of(1, amount:share(Bas, west))), `C` = \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], `_#0` = terms, `Arity11` = 4, `I` = 1, `_#1` = 1, `Q` = amount:share(Bas, east)

- share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))), 'terms', 4)`
- amounts:upto(4, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))), of(1, struct('$amount:share', 'Bas', 'east')))`

### share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1

Clause 206:

`K` = -1, `T` = sum:terms(sum:of(1, amount:share(Bas, east)), sum:of(1, amount:share(Bas, north)), sum:of(1, amount:share(Bas, south)), sum:of(1, amount:share(Bas, west))), `C` = \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], `_#0` = terms, `Arity11` = 4, `I` = 2, `_#1` = 1, `Q` = amount:share(Bas, north)

- share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))), 'terms', 4)`
- amounts:upto(4, 2)
- `arg(2, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))), of(1, struct('$amount:share', 'Bas', 'north')))`

### share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1

Clause 206:

`K` = -1, `T` = sum:terms(sum:of(1, amount:share(Bas, east)), sum:of(1, amount:share(Bas, north)), sum:of(1, amount:share(Bas, south)), sum:of(1, amount:share(Bas, west))), `C` = \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], `_#0` = terms, `Arity11` = 4, `I` = 3, `_#1` = 1, `Q` = amount:share(Bas, south)

- share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))), 'terms', 4)`
- amounts:upto(4, 3)
- `arg(3, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))), of(1, struct('$amount:share', 'Bas', 'south')))`

### share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1

Clause 206:

`K` = -1, `T` = sum:terms(sum:of(1, amount:share(Bas, east)), sum:of(1, amount:share(Bas, north)), sum:of(1, amount:share(Bas, south)), sum:of(1, amount:share(Bas, west))), `C` = \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], `_#0` = terms, `Arity11` = 4, `I` = 4, `_#1` = 1, `Q` = amount:share(Bas, west)

- share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))), 'terms', 4)`
- amounts:upto(4, 4)
- `arg(4, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))), of(1, struct('$amount:share', 'Bas', 'west')))`

### share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1

Clause 206:

`K` = -1, `T` = sum:terms(sum:of(1, amount:share(Cleo, east)), sum:of(1, amount:share(Cleo, north)), sum:of(1, amount:share(Cleo, south)), sum:of(1, amount:share(Cleo, west))), `C` = \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], `_#0` = terms, `Arity11` = 4, `I` = 1, `_#1` = 1, `Q` = amount:share(Cleo, east)

- share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))), 'terms', 4)`
- amounts:upto(4, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))), of(1, struct('$amount:share', 'Cleo', 'east')))`

### share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1

Clause 206:

`K` = -1, `T` = sum:terms(sum:of(1, amount:share(Cleo, east)), sum:of(1, amount:share(Cleo, north)), sum:of(1, amount:share(Cleo, south)), sum:of(1, amount:share(Cleo, west))), `C` = \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], `_#0` = terms, `Arity11` = 4, `I` = 2, `_#1` = 1, `Q` = amount:share(Cleo, north)

- share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))), 'terms', 4)`
- amounts:upto(4, 2)
- `arg(2, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))), of(1, struct('$amount:share', 'Cleo', 'north')))`

### share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1

Clause 206:

`K` = -1, `T` = sum:terms(sum:of(1, amount:share(Cleo, east)), sum:of(1, amount:share(Cleo, north)), sum:of(1, amount:share(Cleo, south)), sum:of(1, amount:share(Cleo, west))), `C` = \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], `_#0` = terms, `Arity11` = 4, `I` = 3, `_#1` = 1, `Q` = amount:share(Cleo, south)

- share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))), 'terms', 4)`
- amounts:upto(4, 3)
- `arg(3, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))), of(1, struct('$amount:share', 'Cleo', 'south')))`

### share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1

Clause 206:

`K` = -1, `T` = sum:terms(sum:of(1, amount:share(Cleo, east)), sum:of(1, amount:share(Cleo, north)), sum:of(1, amount:share(Cleo, south)), sum:of(1, amount:share(Cleo, west))), `C` = \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], `_#0` = terms, `Arity11` = 4, `I` = 4, `_#1` = 1, `Q` = amount:share(Cleo, west)

- share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))), 'terms', 4)`
- amounts:upto(4, 4)
- `arg(4, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))), of(1, struct('$amount:share', 'Cleo', 'west')))`

### share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1

Clause 206:

`K` = -1, `T` = sum:terms(sum:of(1, amount:share(Dirk, east)), sum:of(1, amount:share(Dirk, north)), sum:of(1, amount:share(Dirk, south)), sum:of(1, amount:share(Dirk, west))), `C` = \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], `_#0` = terms, `Arity11` = 4, `I` = 1, `_#1` = 1, `Q` = amount:share(Dirk, east)

- share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))), 'terms', 4)`
- amounts:upto(4, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))), of(1, struct('$amount:share', 'Dirk', 'east')))`

### share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1

Clause 206:

`K` = -1, `T` = sum:terms(sum:of(1, amount:share(Dirk, east)), sum:of(1, amount:share(Dirk, north)), sum:of(1, amount:share(Dirk, south)), sum:of(1, amount:share(Dirk, west))), `C` = \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], `_#0` = terms, `Arity11` = 4, `I` = 2, `_#1` = 1, `Q` = amount:share(Dirk, north)

- share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))), 'terms', 4)`
- amounts:upto(4, 2)
- `arg(2, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))), of(1, struct('$amount:share', 'Dirk', 'north')))`

### share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1

Clause 206:

`K` = -1, `T` = sum:terms(sum:of(1, amount:share(Dirk, east)), sum:of(1, amount:share(Dirk, north)), sum:of(1, amount:share(Dirk, south)), sum:of(1, amount:share(Dirk, west))), `C` = \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], `_#0` = terms, `Arity11` = 4, `I` = 3, `_#1` = 1, `Q` = amount:share(Dirk, south)

- share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))), 'terms', 4)`
- amounts:upto(4, 3)
- `arg(3, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))), of(1, struct('$amount:share', 'Dirk', 'south')))`

### share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1

Clause 206:

`K` = -1, `T` = sum:terms(sum:of(1, amount:share(Dirk, east)), sum:of(1, amount:share(Dirk, north)), sum:of(1, amount:share(Dirk, south)), sum:of(1, amount:share(Dirk, west))), `C` = \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], `_#0` = terms, `Arity11` = 4, `I` = 4, `_#1` = 1, `Q` = amount:share(Dirk, west)

- share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))), 'terms', 4)`
- amounts:upto(4, 4)
- `arg(4, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))), of(1, struct('$amount:share', 'Dirk', 'west')))`

### share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1

Clause 206:

`K` = -1, `T` = sum:terms(sum:of(1, amount:share(Eva, east)), sum:of(1, amount:share(Eva, north)), sum:of(1, amount:share(Eva, south)), sum:of(1, amount:share(Eva, west))), `C` = \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], `_#0` = terms, `Arity11` = 4, `I` = 1, `_#1` = 1, `Q` = amount:share(Eva, east)

- share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))), 'terms', 4)`
- amounts:upto(4, 1)
- `arg(1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))), of(1, struct('$amount:share', 'Eva', 'east')))`

### share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1

Clause 206:

`K` = -1, `T` = sum:terms(sum:of(1, amount:share(Eva, east)), sum:of(1, amount:share(Eva, north)), sum:of(1, amount:share(Eva, south)), sum:of(1, amount:share(Eva, west))), `C` = \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], `_#0` = terms, `Arity11` = 4, `I` = 2, `_#1` = 1, `Q` = amount:share(Eva, north)

- share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))), 'terms', 4)`
- amounts:upto(4, 2)
- `arg(2, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))), of(1, struct('$amount:share', 'Eva', 'north')))`

### share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1

Clause 206:

`K` = -1, `T` = sum:terms(sum:of(1, amount:share(Eva, east)), sum:of(1, amount:share(Eva, north)), sum:of(1, amount:share(Eva, south)), sum:of(1, amount:share(Eva, west))), `C` = \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], `_#0` = terms, `Arity11` = 4, `I` = 3, `_#1` = 1, `Q` = amount:share(Eva, south)

- share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))), 'terms', 4)`
- amounts:upto(4, 3)
- `arg(3, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))), of(1, struct('$amount:share', 'Eva', 'south')))`

### share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1

Clause 206:

`K` = -1, `T` = sum:terms(sum:of(1, amount:share(Eva, east)), sum:of(1, amount:share(Eva, north)), sum:of(1, amount:share(Eva, south)), sum:of(1, amount:share(Eva, west))), `C` = \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], `_#0` = terms, `Arity11` = 4, `I` = 4, `_#1` = 1, `Q` = amount:share(Eva, west)

- share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1
- `functor(terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))), 'terms', 4)`
- amounts:upto(4, 4)
- `arg(4, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))), of(1, struct('$amount:share', 'Eva', 'west')))`

### share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Ada, west))), `C` = \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], `_#0` = terms, `Arity11` = 4, `I` = 1, `_#1` = -1, `Q` = amount:share(Ada, east)

- share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))), 'terms', 4)`
- amounts:upto(4, 1)
- `arg(1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))), of(-1, struct('$amount:share', 'Ada', 'east')))`

### share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Ada, west))), `C` = \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], `_#0` = terms, `Arity11` = 4, `I` = 2, `_#1` = -1, `Q` = amount:share(Ada, north)

- share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))), 'terms', 4)`
- amounts:upto(4, 2)
- `arg(2, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))), of(-1, struct('$amount:share', 'Ada', 'north')))`

### share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Ada, west))), `C` = \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], `_#0` = terms, `Arity11` = 4, `I` = 3, `_#1` = -1, `Q` = amount:share(Ada, south)

- share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))), 'terms', 4)`
- amounts:upto(4, 3)
- `arg(3, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))), of(-1, struct('$amount:share', 'Ada', 'south')))`

### share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Ada, west))), `C` = \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], `_#0` = terms, `Arity11` = 4, `I` = 4, `_#1` = -1, `Q` = amount:share(Ada, west)

- share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))), 'terms', 4)`
- amounts:upto(4, 4)
- `arg(4, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))), of(-1, struct('$amount:share', 'Ada', 'west')))`

### share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Bas, west))), `C` = \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], `_#0` = terms, `Arity11` = 4, `I` = 1, `_#1` = -1, `Q` = amount:share(Bas, east)

- share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))), 'terms', 4)`
- amounts:upto(4, 1)
- `arg(1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))), of(-1, struct('$amount:share', 'Bas', 'east')))`

### share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Bas, west))), `C` = \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], `_#0` = terms, `Arity11` = 4, `I` = 2, `_#1` = -1, `Q` = amount:share(Bas, north)

- share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))), 'terms', 4)`
- amounts:upto(4, 2)
- `arg(2, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))), of(-1, struct('$amount:share', 'Bas', 'north')))`

### share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Bas, west))), `C` = \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], `_#0` = terms, `Arity11` = 4, `I` = 3, `_#1` = -1, `Q` = amount:share(Bas, south)

- share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))), 'terms', 4)`
- amounts:upto(4, 3)
- `arg(3, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))), of(-1, struct('$amount:share', 'Bas', 'south')))`

### share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Bas, west))), `C` = \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], `_#0` = terms, `Arity11` = 4, `I` = 4, `_#1` = -1, `Q` = amount:share(Bas, west)

- share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))), 'terms', 4)`
- amounts:upto(4, 4)
- `arg(4, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))), of(-1, struct('$amount:share', 'Bas', 'west')))`

### share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Cleo, west))), `C` = \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], `_#0` = terms, `Arity11` = 4, `I` = 1, `_#1` = -1, `Q` = amount:share(Cleo, east)

- share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))), 'terms', 4)`
- amounts:upto(4, 1)
- `arg(1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))), of(-1, struct('$amount:share', 'Cleo', 'east')))`

### share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Cleo, west))), `C` = \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], `_#0` = terms, `Arity11` = 4, `I` = 2, `_#1` = -1, `Q` = amount:share(Cleo, north)

- share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))), 'terms', 4)`
- amounts:upto(4, 2)
- `arg(2, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))), of(-1, struct('$amount:share', 'Cleo', 'north')))`

### share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Cleo, west))), `C` = \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], `_#0` = terms, `Arity11` = 4, `I` = 3, `_#1` = -1, `Q` = amount:share(Cleo, south)

- share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))), 'terms', 4)`
- amounts:upto(4, 3)
- `arg(3, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))), of(-1, struct('$amount:share', 'Cleo', 'south')))`

### share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Cleo, west))), `C` = \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], `_#0` = terms, `Arity11` = 4, `I` = 4, `_#1` = -1, `Q` = amount:share(Cleo, west)

- share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))), 'terms', 4)`
- amounts:upto(4, 4)
- `arg(4, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))), of(-1, struct('$amount:share', 'Cleo', 'west')))`

### share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Dirk, west))), `C` = \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], `_#0` = terms, `Arity11` = 4, `I` = 1, `_#1` = -1, `Q` = amount:share(Dirk, east)

- share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))), 'terms', 4)`
- amounts:upto(4, 1)
- `arg(1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))), of(-1, struct('$amount:share', 'Dirk', 'east')))`

### share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Dirk, west))), `C` = \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], `_#0` = terms, `Arity11` = 4, `I` = 2, `_#1` = -1, `Q` = amount:share(Dirk, north)

- share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))), 'terms', 4)`
- amounts:upto(4, 2)
- `arg(2, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))), of(-1, struct('$amount:share', 'Dirk', 'north')))`

### share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Dirk, west))), `C` = \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], `_#0` = terms, `Arity11` = 4, `I` = 3, `_#1` = -1, `Q` = amount:share(Dirk, south)

- share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))), 'terms', 4)`
- amounts:upto(4, 3)
- `arg(3, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))), of(-1, struct('$amount:share', 'Dirk', 'south')))`

### share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Dirk, west))), `C` = \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], `_#0` = terms, `Arity11` = 4, `I` = 4, `_#1` = -1, `Q` = amount:share(Dirk, west)

- share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))), 'terms', 4)`
- amounts:upto(4, 4)
- `arg(4, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))), of(-1, struct('$amount:share', 'Dirk', 'west')))`

### share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Eva, east)), sum:of(-1, amount:share(Eva, north)), sum:of(-1, amount:share(Eva, south)), sum:of(-1, amount:share(Eva, west))), `C` = \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], `_#0` = terms, `Arity11` = 4, `I` = 1, `_#1` = -1, `Q` = amount:share(Eva, east)

- share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))), 'terms', 4)`
- amounts:upto(4, 1)
- `arg(1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))), of(-1, struct('$amount:share', 'Eva', 'east')))`

### share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Eva, east)), sum:of(-1, amount:share(Eva, north)), sum:of(-1, amount:share(Eva, south)), sum:of(-1, amount:share(Eva, west))), `C` = \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], `_#0` = terms, `Arity11` = 4, `I` = 2, `_#1` = -1, `Q` = amount:share(Eva, north)

- share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))), 'terms', 4)`
- amounts:upto(4, 2)
- `arg(2, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))), of(-1, struct('$amount:share', 'Eva', 'north')))`

### share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Eva, east)), sum:of(-1, amount:share(Eva, north)), sum:of(-1, amount:share(Eva, south)), sum:of(-1, amount:share(Eva, west))), `C` = \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], `_#0` = terms, `Arity11` = 4, `I` = 3, `_#1` = -1, `Q` = amount:share(Eva, south)

- share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))), 'terms', 4)`
- amounts:upto(4, 3)
- `arg(3, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))), of(-1, struct('$amount:share', 'Eva', 'south')))`

### share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1

Clause 206:

`K` = 1, `T` = sum:terms(sum:of(-1, amount:share(Eva, east)), sum:of(-1, amount:share(Eva, north)), sum:of(-1, amount:share(Eva, south)), sum:of(-1, amount:share(Eva, west))), `C` = \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], `_#0` = terms, `Arity11` = 4, `I` = 4, `_#1` = -1, `Q` = amount:share(Eva, west)

- share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1
- `functor(terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))), 'terms', 4)`
- amounts:upto(4, 4)
- `arg(4, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))), of(-1, struct('$amount:share', 'Eva', 'west')))`

### check 1 holds(loft)

Clause 16, line 51:

?place = loft, ?pigeon = ?M1, `List0` = \[Ada, Bas, Cleo, Dirk, Eva\], `Total0` = 5, ?hole = ?N1, `List1` = \[east, north, south, west\], `Total1` = 4

- certain crowded(loft)
- every ?M1 for pigeon(?M1): \[Ada, Bas, Cleo, Dirk, Eva\]
- 5 = count(\[Ada, Bas, Cleo, Dirk, Eva\])
- every ?N1 for hole(?N1): \[east, north, south, west\]
- 4 = count(\[east, north, south, west\])
- 5 \> 4

## Derived facts

### question 1(?O1)

- question 1(loft)

### cases:possible(?O1)

- cases:possible(crowded(loft))
- cases:possible(share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1)
- cases:possible(share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1)
- cases:possible(share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1)
- cases:possible(share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1)
- cases:possible(share(Ada, north) \>= 0)
- cases:possible(share(Ada, east) \>= 0)
- cases:possible(share(Ada, south) \>= 0)
- cases:possible(share(Ada, west) \>= 0)
- cases:possible(share(Bas, north) \>= 0)
- cases:possible(share(Bas, east) \>= 0)
- cases:possible(share(Bas, south) \>= 0)
- cases:possible(share(Bas, west) \>= 0)
- cases:possible(share(Cleo, north) \>= 0)
- cases:possible(share(Cleo, east) \>= 0)
- cases:possible(share(Cleo, south) \>= 0)
- cases:possible(share(Cleo, west) \>= 0)
- cases:possible(share(Dirk, north) \>= 0)
- cases:possible(share(Dirk, east) \>= 0)
- cases:possible(share(Dirk, south) \>= 0)
- cases:possible(share(Dirk, west) \>= 0)
- cases:possible(share(Eva, north) \>= 0)
- cases:possible(share(Eva, east) \>= 0)
- cases:possible(share(Eva, south) \>= 0)
- cases:possible(share(Eva, west) \>= 0)
- cases:possible(share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1)
- cases:possible(share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1)
- cases:possible(share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1)
- cases:possible(share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1)
- cases:possible(share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1)
- cases:possible(share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1)
- cases:possible(share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1)
- cases:possible(share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1)
- cases:possible(share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1)
- cases:possible(share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1)

### cases:clause(?O1, ?P1)

- cases:clause(crowded(loft), \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\])
- cases:clause(share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\])
- cases:clause(crowded(loft), \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\])
- cases:clause(share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\])
- cases:clause(crowded(loft), \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\])
- cases:clause(share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\])
- cases:clause(crowded(loft), \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\])
- cases:clause(share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1, \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\])
- cases:clause(share(Ada, north) \>= 0, \[share(Ada, north) \>= 0\])
- cases:clause(share(Ada, east) \>= 0, \[share(Ada, east) \>= 0\])
- cases:clause(share(Ada, south) \>= 0, \[share(Ada, south) \>= 0\])
- cases:clause(share(Ada, west) \>= 0, \[share(Ada, west) \>= 0\])
- cases:clause(share(Bas, north) \>= 0, \[share(Bas, north) \>= 0\])
- cases:clause(share(Bas, east) \>= 0, \[share(Bas, east) \>= 0\])
- cases:clause(share(Bas, south) \>= 0, \[share(Bas, south) \>= 0\])
- cases:clause(share(Bas, west) \>= 0, \[share(Bas, west) \>= 0\])
- cases:clause(share(Cleo, north) \>= 0, \[share(Cleo, north) \>= 0\])
- cases:clause(share(Cleo, east) \>= 0, \[share(Cleo, east) \>= 0\])
- cases:clause(share(Cleo, south) \>= 0, \[share(Cleo, south) \>= 0\])
- cases:clause(share(Cleo, west) \>= 0, \[share(Cleo, west) \>= 0\])
- cases:clause(share(Dirk, north) \>= 0, \[share(Dirk, north) \>= 0\])
- cases:clause(share(Dirk, east) \>= 0, \[share(Dirk, east) \>= 0\])
- cases:clause(share(Dirk, south) \>= 0, \[share(Dirk, south) \>= 0\])
- cases:clause(share(Dirk, west) \>= 0, \[share(Dirk, west) \>= 0\])
- cases:clause(share(Eva, north) \>= 0, \[share(Eva, north) \>= 0\])
- cases:clause(share(Eva, east) \>= 0, \[share(Eva, east) \>= 0\])
- cases:clause(share(Eva, south) \>= 0, \[share(Eva, south) \>= 0\])
- cases:clause(share(Eva, west) \>= 0, \[share(Eva, west) \>= 0\])
- cases:clause(share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\])
- cases:clause(share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\])
- cases:clause(share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\])
- cases:clause(share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\])
- cases:clause(share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\])
- cases:clause(share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\])
- cases:clause(share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\])
- cases:clause(share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\])
- cases:clause(share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\])
- cases:clause(share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1, \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\])
- cases:clause(amount:share(Ada, north), \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\])
- cases:clause(amount:share(Bas, north), \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\])
- cases:clause(amount:share(Cleo, north), \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\])
- cases:clause(amount:share(Dirk, north), \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\])
- cases:clause(amount:share(Eva, north), \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\])
- cases:clause(amount:share(Ada, east), \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\])
- cases:clause(amount:share(Bas, east), \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\])
- cases:clause(amount:share(Cleo, east), \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\])
- cases:clause(amount:share(Dirk, east), \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\])
- cases:clause(amount:share(Eva, east), \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\])
- cases:clause(amount:share(Ada, south), \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\])
- cases:clause(amount:share(Bas, south), \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\])
- cases:clause(amount:share(Cleo, south), \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\])
- cases:clause(amount:share(Dirk, south), \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\])
- cases:clause(amount:share(Eva, south), \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\])
- cases:clause(amount:share(Ada, west), \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\])
- cases:clause(amount:share(Bas, west), \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\])
- cases:clause(amount:share(Cleo, west), \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\])
- cases:clause(amount:share(Dirk, west), \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\])
- cases:clause(amount:share(Eva, west), \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\])
- cases:clause(amount:share(Ada, north), \[share(Ada, north) \>= 0\])
- cases:clause(amount:share(Ada, east), \[share(Ada, east) \>= 0\])
- cases:clause(amount:share(Ada, south), \[share(Ada, south) \>= 0\])
- cases:clause(amount:share(Ada, west), \[share(Ada, west) \>= 0\])
- cases:clause(amount:share(Bas, north), \[share(Bas, north) \>= 0\])
- cases:clause(amount:share(Bas, east), \[share(Bas, east) \>= 0\])
- cases:clause(amount:share(Bas, south), \[share(Bas, south) \>= 0\])
- cases:clause(amount:share(Bas, west), \[share(Bas, west) \>= 0\])
- cases:clause(amount:share(Cleo, north), \[share(Cleo, north) \>= 0\])
- cases:clause(amount:share(Cleo, east), \[share(Cleo, east) \>= 0\])
- cases:clause(amount:share(Cleo, south), \[share(Cleo, south) \>= 0\])
- cases:clause(amount:share(Cleo, west), \[share(Cleo, west) \>= 0\])
- cases:clause(amount:share(Dirk, north), \[share(Dirk, north) \>= 0\])
- cases:clause(amount:share(Dirk, east), \[share(Dirk, east) \>= 0\])
- cases:clause(amount:share(Dirk, south), \[share(Dirk, south) \>= 0\])
- cases:clause(amount:share(Dirk, west), \[share(Dirk, west) \>= 0\])
- cases:clause(amount:share(Eva, north), \[share(Eva, north) \>= 0\])
- cases:clause(amount:share(Eva, east), \[share(Eva, east) \>= 0\])
- cases:clause(amount:share(Eva, south), \[share(Eva, south) \>= 0\])
- cases:clause(amount:share(Eva, west), \[share(Eva, west) \>= 0\])
- cases:clause(amount:share(Ada, east), \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\])
- cases:clause(amount:share(Ada, north), \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\])
- cases:clause(amount:share(Ada, south), \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\])
- cases:clause(amount:share(Ada, west), \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\])
- cases:clause(amount:share(Bas, east), \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\])
- cases:clause(amount:share(Bas, north), \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\])
- cases:clause(amount:share(Bas, south), \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\])
- cases:clause(amount:share(Bas, west), \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\])
- cases:clause(amount:share(Cleo, east), \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\])
- cases:clause(amount:share(Cleo, north), \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\])
- cases:clause(amount:share(Cleo, south), \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\])
- cases:clause(amount:share(Cleo, west), \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\])
- cases:clause(amount:share(Dirk, east), \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\])
- cases:clause(amount:share(Dirk, north), \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\])
- cases:clause(amount:share(Dirk, south), \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\])
- cases:clause(amount:share(Dirk, west), \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\])
- cases:clause(amount:share(Eva, east), \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\])
- cases:clause(amount:share(Eva, north), \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\])
- cases:clause(amount:share(Eva, south), \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\])
- cases:clause(amount:share(Eva, west), \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\])
- cases:clause(amount:share(Ada, east), \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\])
- cases:clause(amount:share(Ada, north), \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\])
- cases:clause(amount:share(Ada, south), \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\])
- cases:clause(amount:share(Ada, west), \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\])
- cases:clause(amount:share(Bas, east), \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\])
- cases:clause(amount:share(Bas, north), \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\])
- cases:clause(amount:share(Bas, south), \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\])
- cases:clause(amount:share(Bas, west), \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\])
- cases:clause(amount:share(Cleo, east), \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\])
- cases:clause(amount:share(Cleo, north), \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\])
- cases:clause(amount:share(Cleo, south), \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\])
- cases:clause(amount:share(Cleo, west), \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\])
- cases:clause(amount:share(Dirk, east), \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\])
- cases:clause(amount:share(Dirk, north), \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\])
- cases:clause(amount:share(Dirk, south), \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\])
- cases:clause(amount:share(Dirk, west), \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\])
- cases:clause(amount:share(Eva, east), \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\])
- cases:clause(amount:share(Eva, north), \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\])
- cases:clause(amount:share(Eva, south), \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\])
- cases:clause(amount:share(Eva, west), \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\])

### `struct('$sum', O1, P1)`

- share(Ada, north) \>= 0
- share(Ada, east) \>= 0
- share(Ada, south) \>= 0
- share(Ada, west) \>= 0
- share(Bas, north) \>= 0
- share(Bas, east) \>= 0
- share(Bas, south) \>= 0
- share(Bas, west) \>= 0
- share(Cleo, north) \>= 0
- share(Cleo, east) \>= 0
- share(Cleo, south) \>= 0
- share(Cleo, west) \>= 0
- share(Dirk, north) \>= 0
- share(Dirk, east) \>= 0
- share(Dirk, south) \>= 0
- share(Dirk, west) \>= 0
- share(Eva, north) \>= 0
- share(Eva, east) \>= 0
- share(Eva, south) \>= 0
- share(Eva, west) \>= 0
- share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1
- share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1
- share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1
- share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1
- share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1
- share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1
- share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1
- share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1
- share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1
- share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1

### check 1 holds(?O1)

- check 1 holds(loft)

### check 1 fails(?O1)

No answers.

## Calls

### question 1(?A)

- question 1(loft)

### certain crowded(?B)

- certain crowded(loft)

### cases:possible(crowded(?C))

- cases:possible(crowded(loft))

### cases:connected(crowded(loft), ?D)

- cases:connected(crowded(loft), \[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Ada, east) \>= 0\], \[share(Ada, north) \>= 0\], \[share(Ada, south) \>= 0\], \[share(Ada, west) \>= 0\], \[share(Bas, east) \>= 0\], \[share(Bas, north) \>= 0\], \[share(Bas, south) \>= 0\], \[share(Bas, west) \>= 0\], \[share(Cleo, east) \>= 0\], \[share(Cleo, north) \>= 0\], \[share(Cleo, south) \>= 0\], \[share(Cleo, west) \>= 0\], \[share(Dirk, east) \>= 0\], \[share(Dirk, north) \>= 0\], \[share(Dirk, south) \>= 0\], \[share(Dirk, west) \>= 0\], \[share(Eva, east) \>= 0\], \[share(Eva, north) \>= 0\], \[share(Eva, south) \>= 0\], \[share(Eva, west) \>= 0\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\]\])

### cases:clause(crowded(loft), ?E)

- cases:clause(crowded(loft), \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\])
- cases:clause(crowded(loft), \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\])
- cases:clause(crowded(loft), \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\])
- cases:clause(crowded(loft), \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\])

### cases:clause(never crowded(loft), ?E)

No answers.

### amounts:upto(4, ?F)

- amounts:upto(4, 1)
- amounts:upto(4, 2)
- amounts:upto(4, 3)
- amounts:upto(4, 4)

### amounts:upto(3, ?G)

- amounts:upto(3, 1)
- amounts:upto(3, 2)
- amounts:upto(3, 3)

### amounts:upto(2, ?H)

- amounts:upto(2, 1)
- amounts:upto(2, 2)

### amounts:upto(1, ?I)

- amounts:upto(1, 1)

### cases:grow(\[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\]\], ?J)

- cases:grow(\[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\]\], \[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Ada, east) \>= 0\], \[share(Ada, north) \>= 0\], \[share(Ada, south) \>= 0\], \[share(Ada, west) \>= 0\], \[share(Bas, east) \>= 0\], \[share(Bas, north) \>= 0\], \[share(Bas, south) \>= 0\], \[share(Bas, west) \>= 0\], \[share(Cleo, east) \>= 0\], \[share(Cleo, north) \>= 0\], \[share(Cleo, south) \>= 0\], \[share(Cleo, west) \>= 0\], \[share(Dirk, east) \>= 0\], \[share(Dirk, north) \>= 0\], \[share(Dirk, south) \>= 0\], \[share(Dirk, west) \>= 0\], \[share(Eva, east) \>= 0\], \[share(Eva, north) \>= 0\], \[share(Eva, south) \>= 0\], \[share(Eva, west) \>= 0\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\]\])

### amounts:upto(5, ?K)

- amounts:upto(5, 1)
- amounts:upto(5, 2)
- amounts:upto(5, 3)
- amounts:upto(5, 4)
- amounts:upto(5, 5)

### amounts:upto(28, ?L)

- amounts:upto(28, 1)
- amounts:upto(28, 2)
- amounts:upto(28, 3)
- amounts:upto(28, 4)
- amounts:upto(28, 5)
- amounts:upto(28, 6)
- amounts:upto(28, 7)
- amounts:upto(28, 8)
- amounts:upto(28, 9)
- amounts:upto(28, 10)
- amounts:upto(28, 11)
- amounts:upto(28, 12)
- amounts:upto(28, 13)
- amounts:upto(28, 14)
- amounts:upto(28, 15)
- amounts:upto(28, 16)
- amounts:upto(28, 17)
- amounts:upto(28, 18)
- amounts:upto(28, 19)
- amounts:upto(28, 20)
- amounts:upto(28, 21)
- amounts:upto(28, 22)
- amounts:upto(28, 23)
- amounts:upto(28, 24)
- amounts:upto(28, 25)
- amounts:upto(28, 26)
- amounts:upto(28, 27)
- amounts:upto(28, 28)

### amounts:upto(27, ?M)

- amounts:upto(27, 1)
- amounts:upto(27, 2)
- amounts:upto(27, 3)
- amounts:upto(27, 4)
- amounts:upto(27, 5)
- amounts:upto(27, 6)
- amounts:upto(27, 7)
- amounts:upto(27, 8)
- amounts:upto(27, 9)
- amounts:upto(27, 10)
- amounts:upto(27, 11)
- amounts:upto(27, 12)
- amounts:upto(27, 13)
- amounts:upto(27, 14)
- amounts:upto(27, 15)
- amounts:upto(27, 16)
- amounts:upto(27, 17)
- amounts:upto(27, 18)
- amounts:upto(27, 19)
- amounts:upto(27, 20)
- amounts:upto(27, 21)
- amounts:upto(27, 22)
- amounts:upto(27, 23)
- amounts:upto(27, 24)
- amounts:upto(27, 25)
- amounts:upto(27, 26)
- amounts:upto(27, 27)

### amounts:upto(26, ?N)

- amounts:upto(26, 1)
- amounts:upto(26, 2)
- amounts:upto(26, 3)
- amounts:upto(26, 4)
- amounts:upto(26, 5)
- amounts:upto(26, 6)
- amounts:upto(26, 7)
- amounts:upto(26, 8)
- amounts:upto(26, 9)
- amounts:upto(26, 10)
- amounts:upto(26, 11)
- amounts:upto(26, 12)
- amounts:upto(26, 13)
- amounts:upto(26, 14)
- amounts:upto(26, 15)
- amounts:upto(26, 16)
- amounts:upto(26, 17)
- amounts:upto(26, 18)
- amounts:upto(26, 19)
- amounts:upto(26, 20)
- amounts:upto(26, 21)
- amounts:upto(26, 22)
- amounts:upto(26, 23)
- amounts:upto(26, 24)
- amounts:upto(26, 25)
- amounts:upto(26, 26)

### amounts:upto(25, ?O)

- amounts:upto(25, 1)
- amounts:upto(25, 2)
- amounts:upto(25, 3)
- amounts:upto(25, 4)
- amounts:upto(25, 5)
- amounts:upto(25, 6)
- amounts:upto(25, 7)
- amounts:upto(25, 8)
- amounts:upto(25, 9)
- amounts:upto(25, 10)
- amounts:upto(25, 11)
- amounts:upto(25, 12)
- amounts:upto(25, 13)
- amounts:upto(25, 14)
- amounts:upto(25, 15)
- amounts:upto(25, 16)
- amounts:upto(25, 17)
- amounts:upto(25, 18)
- amounts:upto(25, 19)
- amounts:upto(25, 20)
- amounts:upto(25, 21)
- amounts:upto(25, 22)
- amounts:upto(25, 23)
- amounts:upto(25, 24)
- amounts:upto(25, 25)

### amounts:upto(24, ?P)

- amounts:upto(24, 1)
- amounts:upto(24, 2)
- amounts:upto(24, 3)
- amounts:upto(24, 4)
- amounts:upto(24, 5)
- amounts:upto(24, 6)
- amounts:upto(24, 7)
- amounts:upto(24, 8)
- amounts:upto(24, 9)
- amounts:upto(24, 10)
- amounts:upto(24, 11)
- amounts:upto(24, 12)
- amounts:upto(24, 13)
- amounts:upto(24, 14)
- amounts:upto(24, 15)
- amounts:upto(24, 16)
- amounts:upto(24, 17)
- amounts:upto(24, 18)
- amounts:upto(24, 19)
- amounts:upto(24, 20)
- amounts:upto(24, 21)
- amounts:upto(24, 22)
- amounts:upto(24, 23)
- amounts:upto(24, 24)

### amounts:upto(23, ?Q)

- amounts:upto(23, 1)
- amounts:upto(23, 2)
- amounts:upto(23, 3)
- amounts:upto(23, 4)
- amounts:upto(23, 5)
- amounts:upto(23, 6)
- amounts:upto(23, 7)
- amounts:upto(23, 8)
- amounts:upto(23, 9)
- amounts:upto(23, 10)
- amounts:upto(23, 11)
- amounts:upto(23, 12)
- amounts:upto(23, 13)
- amounts:upto(23, 14)
- amounts:upto(23, 15)
- amounts:upto(23, 16)
- amounts:upto(23, 17)
- amounts:upto(23, 18)
- amounts:upto(23, 19)
- amounts:upto(23, 20)
- amounts:upto(23, 21)
- amounts:upto(23, 22)
- amounts:upto(23, 23)

### amounts:upto(22, ?R)

- amounts:upto(22, 1)
- amounts:upto(22, 2)
- amounts:upto(22, 3)
- amounts:upto(22, 4)
- amounts:upto(22, 5)
- amounts:upto(22, 6)
- amounts:upto(22, 7)
- amounts:upto(22, 8)
- amounts:upto(22, 9)
- amounts:upto(22, 10)
- amounts:upto(22, 11)
- amounts:upto(22, 12)
- amounts:upto(22, 13)
- amounts:upto(22, 14)
- amounts:upto(22, 15)
- amounts:upto(22, 16)
- amounts:upto(22, 17)
- amounts:upto(22, 18)
- amounts:upto(22, 19)
- amounts:upto(22, 20)
- amounts:upto(22, 21)
- amounts:upto(22, 22)

### amounts:upto(21, ?S)

- amounts:upto(21, 1)
- amounts:upto(21, 2)
- amounts:upto(21, 3)
- amounts:upto(21, 4)
- amounts:upto(21, 5)
- amounts:upto(21, 6)
- amounts:upto(21, 7)
- amounts:upto(21, 8)
- amounts:upto(21, 9)
- amounts:upto(21, 10)
- amounts:upto(21, 11)
- amounts:upto(21, 12)
- amounts:upto(21, 13)
- amounts:upto(21, 14)
- amounts:upto(21, 15)
- amounts:upto(21, 16)
- amounts:upto(21, 17)
- amounts:upto(21, 18)
- amounts:upto(21, 19)
- amounts:upto(21, 20)
- amounts:upto(21, 21)

### amounts:upto(20, ?T)

- amounts:upto(20, 1)
- amounts:upto(20, 2)
- amounts:upto(20, 3)
- amounts:upto(20, 4)
- amounts:upto(20, 5)
- amounts:upto(20, 6)
- amounts:upto(20, 7)
- amounts:upto(20, 8)
- amounts:upto(20, 9)
- amounts:upto(20, 10)
- amounts:upto(20, 11)
- amounts:upto(20, 12)
- amounts:upto(20, 13)
- amounts:upto(20, 14)
- amounts:upto(20, 15)
- amounts:upto(20, 16)
- amounts:upto(20, 17)
- amounts:upto(20, 18)
- amounts:upto(20, 19)
- amounts:upto(20, 20)

### amounts:upto(19, ?U)

- amounts:upto(19, 1)
- amounts:upto(19, 2)
- amounts:upto(19, 3)
- amounts:upto(19, 4)
- amounts:upto(19, 5)
- amounts:upto(19, 6)
- amounts:upto(19, 7)
- amounts:upto(19, 8)
- amounts:upto(19, 9)
- amounts:upto(19, 10)
- amounts:upto(19, 11)
- amounts:upto(19, 12)
- amounts:upto(19, 13)
- amounts:upto(19, 14)
- amounts:upto(19, 15)
- amounts:upto(19, 16)
- amounts:upto(19, 17)
- amounts:upto(19, 18)
- amounts:upto(19, 19)

### amounts:upto(18, ?V)

- amounts:upto(18, 1)
- amounts:upto(18, 2)
- amounts:upto(18, 3)
- amounts:upto(18, 4)
- amounts:upto(18, 5)
- amounts:upto(18, 6)
- amounts:upto(18, 7)
- amounts:upto(18, 8)
- amounts:upto(18, 9)
- amounts:upto(18, 10)
- amounts:upto(18, 11)
- amounts:upto(18, 12)
- amounts:upto(18, 13)
- amounts:upto(18, 14)
- amounts:upto(18, 15)
- amounts:upto(18, 16)
- amounts:upto(18, 17)
- amounts:upto(18, 18)

### amounts:upto(17, ?W)

- amounts:upto(17, 1)
- amounts:upto(17, 2)
- amounts:upto(17, 3)
- amounts:upto(17, 4)
- amounts:upto(17, 5)
- amounts:upto(17, 6)
- amounts:upto(17, 7)
- amounts:upto(17, 8)
- amounts:upto(17, 9)
- amounts:upto(17, 10)
- amounts:upto(17, 11)
- amounts:upto(17, 12)
- amounts:upto(17, 13)
- amounts:upto(17, 14)
- amounts:upto(17, 15)
- amounts:upto(17, 16)
- amounts:upto(17, 17)

### amounts:upto(16, ?X)

- amounts:upto(16, 1)
- amounts:upto(16, 2)
- amounts:upto(16, 3)
- amounts:upto(16, 4)
- amounts:upto(16, 5)
- amounts:upto(16, 6)
- amounts:upto(16, 7)
- amounts:upto(16, 8)
- amounts:upto(16, 9)
- amounts:upto(16, 10)
- amounts:upto(16, 11)
- amounts:upto(16, 12)
- amounts:upto(16, 13)
- amounts:upto(16, 14)
- amounts:upto(16, 15)
- amounts:upto(16, 16)

### amounts:upto(15, ?Y)

- amounts:upto(15, 1)
- amounts:upto(15, 2)
- amounts:upto(15, 3)
- amounts:upto(15, 4)
- amounts:upto(15, 5)
- amounts:upto(15, 6)
- amounts:upto(15, 7)
- amounts:upto(15, 8)
- amounts:upto(15, 9)
- amounts:upto(15, 10)
- amounts:upto(15, 11)
- amounts:upto(15, 12)
- amounts:upto(15, 13)
- amounts:upto(15, 14)
- amounts:upto(15, 15)

### amounts:upto(14, ?Z)

- amounts:upto(14, 1)
- amounts:upto(14, 2)
- amounts:upto(14, 3)
- amounts:upto(14, 4)
- amounts:upto(14, 5)
- amounts:upto(14, 6)
- amounts:upto(14, 7)
- amounts:upto(14, 8)
- amounts:upto(14, 9)
- amounts:upto(14, 10)
- amounts:upto(14, 11)
- amounts:upto(14, 12)
- amounts:upto(14, 13)
- amounts:upto(14, 14)

### amounts:upto(13, ?A1)

- amounts:upto(13, 1)
- amounts:upto(13, 2)
- amounts:upto(13, 3)
- amounts:upto(13, 4)
- amounts:upto(13, 5)
- amounts:upto(13, 6)
- amounts:upto(13, 7)
- amounts:upto(13, 8)
- amounts:upto(13, 9)
- amounts:upto(13, 10)
- amounts:upto(13, 11)
- amounts:upto(13, 12)
- amounts:upto(13, 13)

### amounts:upto(12, ?B1)

- amounts:upto(12, 1)
- amounts:upto(12, 2)
- amounts:upto(12, 3)
- amounts:upto(12, 4)
- amounts:upto(12, 5)
- amounts:upto(12, 6)
- amounts:upto(12, 7)
- amounts:upto(12, 8)
- amounts:upto(12, 9)
- amounts:upto(12, 10)
- amounts:upto(12, 11)
- amounts:upto(12, 12)

### amounts:upto(11, ?C1)

- amounts:upto(11, 1)
- amounts:upto(11, 2)
- amounts:upto(11, 3)
- amounts:upto(11, 4)
- amounts:upto(11, 5)
- amounts:upto(11, 6)
- amounts:upto(11, 7)
- amounts:upto(11, 8)
- amounts:upto(11, 9)
- amounts:upto(11, 10)
- amounts:upto(11, 11)

### amounts:upto(10, ?D1)

- amounts:upto(10, 1)
- amounts:upto(10, 2)
- amounts:upto(10, 3)
- amounts:upto(10, 4)
- amounts:upto(10, 5)
- amounts:upto(10, 6)
- amounts:upto(10, 7)
- amounts:upto(10, 8)
- amounts:upto(10, 9)
- amounts:upto(10, 10)

### amounts:upto(9, ?E1)

- amounts:upto(9, 1)
- amounts:upto(9, 2)
- amounts:upto(9, 3)
- amounts:upto(9, 4)
- amounts:upto(9, 5)
- amounts:upto(9, 6)
- amounts:upto(9, 7)
- amounts:upto(9, 8)
- amounts:upto(9, 9)

### amounts:upto(8, ?F1)

- amounts:upto(8, 1)
- amounts:upto(8, 2)
- amounts:upto(8, 3)
- amounts:upto(8, 4)
- amounts:upto(8, 5)
- amounts:upto(8, 6)
- amounts:upto(8, 7)
- amounts:upto(8, 8)

### amounts:upto(7, ?G1)

- amounts:upto(7, 1)
- amounts:upto(7, 2)
- amounts:upto(7, 3)
- amounts:upto(7, 4)
- amounts:upto(7, 5)
- amounts:upto(7, 6)
- amounts:upto(7, 7)

### amounts:upto(6, ?H1)

- amounts:upto(6, 1)
- amounts:upto(6, 2)
- amounts:upto(6, 3)
- amounts:upto(6, 4)
- amounts:upto(6, 5)
- amounts:upto(6, 6)

### cases:clause(amount:share(Ada, east), ?I1)

- cases:clause(amount:share(Ada, east), \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\])
- cases:clause(amount:share(Ada, east), \[share(Ada, east) \>= 0\])
- cases:clause(amount:share(Ada, east), \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\])
- cases:clause(amount:share(Ada, east), \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\])

### cases:clause(never amount:share(Ada, east), ?I1)

No answers.

### cases:clause(amount:share(Ada, north), ?I1)

- cases:clause(amount:share(Ada, north), \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\])
- cases:clause(amount:share(Ada, north), \[share(Ada, north) \>= 0\])
- cases:clause(amount:share(Ada, north), \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\])
- cases:clause(amount:share(Ada, north), \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\])

### cases:clause(never amount:share(Ada, north), ?I1)

No answers.

### cases:clause(amount:share(Ada, south), ?I1)

- cases:clause(amount:share(Ada, south), \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\])
- cases:clause(amount:share(Ada, south), \[share(Ada, south) \>= 0\])
- cases:clause(amount:share(Ada, south), \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\])
- cases:clause(amount:share(Ada, south), \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\])

### cases:clause(never amount:share(Ada, south), ?I1)

No answers.

### cases:clause(amount:share(Ada, west), ?I1)

- cases:clause(amount:share(Ada, west), \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\])
- cases:clause(amount:share(Ada, west), \[share(Ada, west) \>= 0\])
- cases:clause(amount:share(Ada, west), \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\])
- cases:clause(amount:share(Ada, west), \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\])

### cases:clause(never amount:share(Ada, west), ?I1)

No answers.

### cases:clause(amount:share(Bas, east), ?I1)

- cases:clause(amount:share(Bas, east), \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\])
- cases:clause(amount:share(Bas, east), \[share(Bas, east) \>= 0\])
- cases:clause(amount:share(Bas, east), \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\])
- cases:clause(amount:share(Bas, east), \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\])

### cases:clause(never amount:share(Bas, east), ?I1)

No answers.

### cases:clause(amount:share(Bas, north), ?I1)

- cases:clause(amount:share(Bas, north), \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\])
- cases:clause(amount:share(Bas, north), \[share(Bas, north) \>= 0\])
- cases:clause(amount:share(Bas, north), \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\])
- cases:clause(amount:share(Bas, north), \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\])

### cases:clause(never amount:share(Bas, north), ?I1)

No answers.

### cases:clause(amount:share(Bas, south), ?I1)

- cases:clause(amount:share(Bas, south), \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\])
- cases:clause(amount:share(Bas, south), \[share(Bas, south) \>= 0\])
- cases:clause(amount:share(Bas, south), \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\])
- cases:clause(amount:share(Bas, south), \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\])

### cases:clause(never amount:share(Bas, south), ?I1)

No answers.

### cases:clause(amount:share(Bas, west), ?I1)

- cases:clause(amount:share(Bas, west), \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\])
- cases:clause(amount:share(Bas, west), \[share(Bas, west) \>= 0\])
- cases:clause(amount:share(Bas, west), \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\])
- cases:clause(amount:share(Bas, west), \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\])

### cases:clause(never amount:share(Bas, west), ?I1)

No answers.

### cases:clause(amount:share(Cleo, east), ?I1)

- cases:clause(amount:share(Cleo, east), \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\])
- cases:clause(amount:share(Cleo, east), \[share(Cleo, east) \>= 0\])
- cases:clause(amount:share(Cleo, east), \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\])
- cases:clause(amount:share(Cleo, east), \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\])

### cases:clause(never amount:share(Cleo, east), ?I1)

No answers.

### cases:clause(amount:share(Cleo, north), ?I1)

- cases:clause(amount:share(Cleo, north), \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\])
- cases:clause(amount:share(Cleo, north), \[share(Cleo, north) \>= 0\])
- cases:clause(amount:share(Cleo, north), \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\])
- cases:clause(amount:share(Cleo, north), \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\])

### cases:clause(never amount:share(Cleo, north), ?I1)

No answers.

### cases:clause(amount:share(Cleo, south), ?I1)

- cases:clause(amount:share(Cleo, south), \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\])
- cases:clause(amount:share(Cleo, south), \[share(Cleo, south) \>= 0\])
- cases:clause(amount:share(Cleo, south), \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\])
- cases:clause(amount:share(Cleo, south), \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\])

### cases:clause(never amount:share(Cleo, south), ?I1)

No answers.

### cases:clause(amount:share(Cleo, west), ?I1)

- cases:clause(amount:share(Cleo, west), \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\])
- cases:clause(amount:share(Cleo, west), \[share(Cleo, west) \>= 0\])
- cases:clause(amount:share(Cleo, west), \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\])
- cases:clause(amount:share(Cleo, west), \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\])

### cases:clause(never amount:share(Cleo, west), ?I1)

No answers.

### cases:clause(amount:share(Dirk, east), ?I1)

- cases:clause(amount:share(Dirk, east), \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\])
- cases:clause(amount:share(Dirk, east), \[share(Dirk, east) \>= 0\])
- cases:clause(amount:share(Dirk, east), \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\])
- cases:clause(amount:share(Dirk, east), \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\])

### cases:clause(never amount:share(Dirk, east), ?I1)

No answers.

### cases:clause(amount:share(Dirk, north), ?I1)

- cases:clause(amount:share(Dirk, north), \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\])
- cases:clause(amount:share(Dirk, north), \[share(Dirk, north) \>= 0\])
- cases:clause(amount:share(Dirk, north), \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\])
- cases:clause(amount:share(Dirk, north), \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\])

### cases:clause(never amount:share(Dirk, north), ?I1)

No answers.

### cases:clause(amount:share(Dirk, south), ?I1)

- cases:clause(amount:share(Dirk, south), \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\])
- cases:clause(amount:share(Dirk, south), \[share(Dirk, south) \>= 0\])
- cases:clause(amount:share(Dirk, south), \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\])
- cases:clause(amount:share(Dirk, south), \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\])

### cases:clause(never amount:share(Dirk, south), ?I1)

No answers.

### cases:clause(amount:share(Dirk, west), ?I1)

- cases:clause(amount:share(Dirk, west), \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\])
- cases:clause(amount:share(Dirk, west), \[share(Dirk, west) \>= 0\])
- cases:clause(amount:share(Dirk, west), \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\])
- cases:clause(amount:share(Dirk, west), \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\])

### cases:clause(never amount:share(Dirk, west), ?I1)

No answers.

### cases:clause(amount:share(Eva, east), ?I1)

- cases:clause(amount:share(Eva, east), \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\])
- cases:clause(amount:share(Eva, east), \[share(Eva, east) \>= 0\])
- cases:clause(amount:share(Eva, east), \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\])
- cases:clause(amount:share(Eva, east), \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\])

### cases:clause(never amount:share(Eva, east), ?I1)

No answers.

### cases:clause(amount:share(Eva, north), ?I1)

- cases:clause(amount:share(Eva, north), \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\])
- cases:clause(amount:share(Eva, north), \[share(Eva, north) \>= 0\])
- cases:clause(amount:share(Eva, north), \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\])
- cases:clause(amount:share(Eva, north), \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\])

### cases:clause(never amount:share(Eva, north), ?I1)

No answers.

### cases:clause(amount:share(Eva, south), ?I1)

- cases:clause(amount:share(Eva, south), \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\])
- cases:clause(amount:share(Eva, south), \[share(Eva, south) \>= 0\])
- cases:clause(amount:share(Eva, south), \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\])
- cases:clause(amount:share(Eva, south), \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\])

### cases:clause(never amount:share(Eva, south), ?I1)

No answers.

### cases:clause(amount:share(Eva, west), ?I1)

- cases:clause(amount:share(Eva, west), \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\])
- cases:clause(amount:share(Eva, west), \[share(Eva, west) \>= 0\])
- cases:clause(amount:share(Eva, west), \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\])
- cases:clause(amount:share(Eva, west), \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\])

### cases:clause(never amount:share(Eva, west), ?I1)

No answers.

### cases:clause(share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, ?I1)

- cases:clause(share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\])

### cases:clause(share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \> 1, ?I1)

No answers.

### cases:clause(share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, ?I1)

- cases:clause(share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\])

### cases:clause(share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \> 1, ?I1)

No answers.

### cases:clause(share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, ?I1)

- cases:clause(share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\])

### cases:clause(share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \> 1, ?I1)

No answers.

### cases:clause(share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1, ?I1)

- cases:clause(share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1, \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\])

### cases:clause(share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \> 1, ?I1)

No answers.

### amounts:upto(88, ?J1)

- amounts:upto(88, 1)
- amounts:upto(88, 2)
- amounts:upto(88, 3)
- amounts:upto(88, 4)
- amounts:upto(88, 5)
- amounts:upto(88, 6)
- amounts:upto(88, 7)
- amounts:upto(88, 8)
- amounts:upto(88, 9)
- amounts:upto(88, 10)
- amounts:upto(88, 11)
- amounts:upto(88, 12)
- amounts:upto(88, 13)
- amounts:upto(88, 14)
- amounts:upto(88, 15)
- amounts:upto(88, 16)
- amounts:upto(88, 17)
- amounts:upto(88, 18)
- amounts:upto(88, 19)
- amounts:upto(88, 20)
- amounts:upto(88, 21)
- amounts:upto(88, 22)
- amounts:upto(88, 23)
- amounts:upto(88, 24)
- amounts:upto(88, 25)
- amounts:upto(88, 26)
- amounts:upto(88, 27)
- amounts:upto(88, 28)
- amounts:upto(88, 29)
- amounts:upto(88, 30)
- amounts:upto(88, 31)
- amounts:upto(88, 32)
- amounts:upto(88, 33)
- amounts:upto(88, 34)
- amounts:upto(88, 35)
- amounts:upto(88, 36)
- amounts:upto(88, 37)
- amounts:upto(88, 38)
- amounts:upto(88, 39)
- amounts:upto(88, 40)
- amounts:upto(88, 41)
- amounts:upto(88, 42)
- amounts:upto(88, 43)
- amounts:upto(88, 44)
- amounts:upto(88, 45)
- amounts:upto(88, 46)
- amounts:upto(88, 47)
- amounts:upto(88, 48)
- amounts:upto(88, 49)
- amounts:upto(88, 50)
- amounts:upto(88, 51)
- amounts:upto(88, 52)
- amounts:upto(88, 53)
- amounts:upto(88, 54)
- amounts:upto(88, 55)
- amounts:upto(88, 56)
- amounts:upto(88, 57)
- amounts:upto(88, 58)
- amounts:upto(88, 59)
- amounts:upto(88, 60)
- amounts:upto(88, 61)
- amounts:upto(88, 62)
- amounts:upto(88, 63)
- amounts:upto(88, 64)
- amounts:upto(88, 65)
- amounts:upto(88, 66)
- amounts:upto(88, 67)
- amounts:upto(88, 68)
- amounts:upto(88, 69)
- amounts:upto(88, 70)
- amounts:upto(88, 71)
- amounts:upto(88, 72)
- amounts:upto(88, 73)
- amounts:upto(88, 74)
- amounts:upto(88, 75)
- amounts:upto(88, 76)
- amounts:upto(88, 77)
- amounts:upto(88, 78)
- amounts:upto(88, 79)
- amounts:upto(88, 80)
- amounts:upto(88, 81)
- amounts:upto(88, 82)
- amounts:upto(88, 83)
- amounts:upto(88, 84)
- amounts:upto(88, 85)
- amounts:upto(88, 86)
- amounts:upto(88, 87)
- amounts:upto(88, 88)

### amounts:upto(87, ?K1)

- amounts:upto(87, 1)
- amounts:upto(87, 2)
- amounts:upto(87, 3)
- amounts:upto(87, 4)
- amounts:upto(87, 5)
- amounts:upto(87, 6)
- amounts:upto(87, 7)
- amounts:upto(87, 8)
- amounts:upto(87, 9)
- amounts:upto(87, 10)
- amounts:upto(87, 11)
- amounts:upto(87, 12)
- amounts:upto(87, 13)
- amounts:upto(87, 14)
- amounts:upto(87, 15)
- amounts:upto(87, 16)
- amounts:upto(87, 17)
- amounts:upto(87, 18)
- amounts:upto(87, 19)
- amounts:upto(87, 20)
- amounts:upto(87, 21)
- amounts:upto(87, 22)
- amounts:upto(87, 23)
- amounts:upto(87, 24)
- amounts:upto(87, 25)
- amounts:upto(87, 26)
- amounts:upto(87, 27)
- amounts:upto(87, 28)
- amounts:upto(87, 29)
- amounts:upto(87, 30)
- amounts:upto(87, 31)
- amounts:upto(87, 32)
- amounts:upto(87, 33)
- amounts:upto(87, 34)
- amounts:upto(87, 35)
- amounts:upto(87, 36)
- amounts:upto(87, 37)
- amounts:upto(87, 38)
- amounts:upto(87, 39)
- amounts:upto(87, 40)
- amounts:upto(87, 41)
- amounts:upto(87, 42)
- amounts:upto(87, 43)
- amounts:upto(87, 44)
- amounts:upto(87, 45)
- amounts:upto(87, 46)
- amounts:upto(87, 47)
- amounts:upto(87, 48)
- amounts:upto(87, 49)
- amounts:upto(87, 50)
- amounts:upto(87, 51)
- amounts:upto(87, 52)
- amounts:upto(87, 53)
- amounts:upto(87, 54)
- amounts:upto(87, 55)
- amounts:upto(87, 56)
- amounts:upto(87, 57)
- amounts:upto(87, 58)
- amounts:upto(87, 59)
- amounts:upto(87, 60)
- amounts:upto(87, 61)
- amounts:upto(87, 62)
- amounts:upto(87, 63)
- amounts:upto(87, 64)
- amounts:upto(87, 65)
- amounts:upto(87, 66)
- amounts:upto(87, 67)
- amounts:upto(87, 68)
- amounts:upto(87, 69)
- amounts:upto(87, 70)
- amounts:upto(87, 71)
- amounts:upto(87, 72)
- amounts:upto(87, 73)
- amounts:upto(87, 74)
- amounts:upto(87, 75)
- amounts:upto(87, 76)
- amounts:upto(87, 77)
- amounts:upto(87, 78)
- amounts:upto(87, 79)
- amounts:upto(87, 80)
- amounts:upto(87, 81)
- amounts:upto(87, 82)
- amounts:upto(87, 83)
- amounts:upto(87, 84)
- amounts:upto(87, 85)
- amounts:upto(87, 86)
- amounts:upto(87, 87)

### amounts:upto(86, ?L1)

- amounts:upto(86, 1)
- amounts:upto(86, 2)
- amounts:upto(86, 3)
- amounts:upto(86, 4)
- amounts:upto(86, 5)
- amounts:upto(86, 6)
- amounts:upto(86, 7)
- amounts:upto(86, 8)
- amounts:upto(86, 9)
- amounts:upto(86, 10)
- amounts:upto(86, 11)
- amounts:upto(86, 12)
- amounts:upto(86, 13)
- amounts:upto(86, 14)
- amounts:upto(86, 15)
- amounts:upto(86, 16)
- amounts:upto(86, 17)
- amounts:upto(86, 18)
- amounts:upto(86, 19)
- amounts:upto(86, 20)
- amounts:upto(86, 21)
- amounts:upto(86, 22)
- amounts:upto(86, 23)
- amounts:upto(86, 24)
- amounts:upto(86, 25)
- amounts:upto(86, 26)
- amounts:upto(86, 27)
- amounts:upto(86, 28)
- amounts:upto(86, 29)
- amounts:upto(86, 30)
- amounts:upto(86, 31)
- amounts:upto(86, 32)
- amounts:upto(86, 33)
- amounts:upto(86, 34)
- amounts:upto(86, 35)
- amounts:upto(86, 36)
- amounts:upto(86, 37)
- amounts:upto(86, 38)
- amounts:upto(86, 39)
- amounts:upto(86, 40)
- amounts:upto(86, 41)
- amounts:upto(86, 42)
- amounts:upto(86, 43)
- amounts:upto(86, 44)
- amounts:upto(86, 45)
- amounts:upto(86, 46)
- amounts:upto(86, 47)
- amounts:upto(86, 48)
- amounts:upto(86, 49)
- amounts:upto(86, 50)
- amounts:upto(86, 51)
- amounts:upto(86, 52)
- amounts:upto(86, 53)
- amounts:upto(86, 54)
- amounts:upto(86, 55)
- amounts:upto(86, 56)
- amounts:upto(86, 57)
- amounts:upto(86, 58)
- amounts:upto(86, 59)
- amounts:upto(86, 60)
- amounts:upto(86, 61)
- amounts:upto(86, 62)
- amounts:upto(86, 63)
- amounts:upto(86, 64)
- amounts:upto(86, 65)
- amounts:upto(86, 66)
- amounts:upto(86, 67)
- amounts:upto(86, 68)
- amounts:upto(86, 69)
- amounts:upto(86, 70)
- amounts:upto(86, 71)
- amounts:upto(86, 72)
- amounts:upto(86, 73)
- amounts:upto(86, 74)
- amounts:upto(86, 75)
- amounts:upto(86, 76)
- amounts:upto(86, 77)
- amounts:upto(86, 78)
- amounts:upto(86, 79)
- amounts:upto(86, 80)
- amounts:upto(86, 81)
- amounts:upto(86, 82)
- amounts:upto(86, 83)
- amounts:upto(86, 84)
- amounts:upto(86, 85)
- amounts:upto(86, 86)

### amounts:upto(85, ?M1)

- amounts:upto(85, 1)
- amounts:upto(85, 2)
- amounts:upto(85, 3)
- amounts:upto(85, 4)
- amounts:upto(85, 5)
- amounts:upto(85, 6)
- amounts:upto(85, 7)
- amounts:upto(85, 8)
- amounts:upto(85, 9)
- amounts:upto(85, 10)
- amounts:upto(85, 11)
- amounts:upto(85, 12)
- amounts:upto(85, 13)
- amounts:upto(85, 14)
- amounts:upto(85, 15)
- amounts:upto(85, 16)
- amounts:upto(85, 17)
- amounts:upto(85, 18)
- amounts:upto(85, 19)
- amounts:upto(85, 20)
- amounts:upto(85, 21)
- amounts:upto(85, 22)
- amounts:upto(85, 23)
- amounts:upto(85, 24)
- amounts:upto(85, 25)
- amounts:upto(85, 26)
- amounts:upto(85, 27)
- amounts:upto(85, 28)
- amounts:upto(85, 29)
- amounts:upto(85, 30)
- amounts:upto(85, 31)
- amounts:upto(85, 32)
- amounts:upto(85, 33)
- amounts:upto(85, 34)
- amounts:upto(85, 35)
- amounts:upto(85, 36)
- amounts:upto(85, 37)
- amounts:upto(85, 38)
- amounts:upto(85, 39)
- amounts:upto(85, 40)
- amounts:upto(85, 41)
- amounts:upto(85, 42)
- amounts:upto(85, 43)
- amounts:upto(85, 44)
- amounts:upto(85, 45)
- amounts:upto(85, 46)
- amounts:upto(85, 47)
- amounts:upto(85, 48)
- amounts:upto(85, 49)
- amounts:upto(85, 50)
- amounts:upto(85, 51)
- amounts:upto(85, 52)
- amounts:upto(85, 53)
- amounts:upto(85, 54)
- amounts:upto(85, 55)
- amounts:upto(85, 56)
- amounts:upto(85, 57)
- amounts:upto(85, 58)
- amounts:upto(85, 59)
- amounts:upto(85, 60)
- amounts:upto(85, 61)
- amounts:upto(85, 62)
- amounts:upto(85, 63)
- amounts:upto(85, 64)
- amounts:upto(85, 65)
- amounts:upto(85, 66)
- amounts:upto(85, 67)
- amounts:upto(85, 68)
- amounts:upto(85, 69)
- amounts:upto(85, 70)
- amounts:upto(85, 71)
- amounts:upto(85, 72)
- amounts:upto(85, 73)
- amounts:upto(85, 74)
- amounts:upto(85, 75)
- amounts:upto(85, 76)
- amounts:upto(85, 77)
- amounts:upto(85, 78)
- amounts:upto(85, 79)
- amounts:upto(85, 80)
- amounts:upto(85, 81)
- amounts:upto(85, 82)
- amounts:upto(85, 83)
- amounts:upto(85, 84)
- amounts:upto(85, 85)

### amounts:upto(84, ?N1)

- amounts:upto(84, 1)
- amounts:upto(84, 2)
- amounts:upto(84, 3)
- amounts:upto(84, 4)
- amounts:upto(84, 5)
- amounts:upto(84, 6)
- amounts:upto(84, 7)
- amounts:upto(84, 8)
- amounts:upto(84, 9)
- amounts:upto(84, 10)
- amounts:upto(84, 11)
- amounts:upto(84, 12)
- amounts:upto(84, 13)
- amounts:upto(84, 14)
- amounts:upto(84, 15)
- amounts:upto(84, 16)
- amounts:upto(84, 17)
- amounts:upto(84, 18)
- amounts:upto(84, 19)
- amounts:upto(84, 20)
- amounts:upto(84, 21)
- amounts:upto(84, 22)
- amounts:upto(84, 23)
- amounts:upto(84, 24)
- amounts:upto(84, 25)
- amounts:upto(84, 26)
- amounts:upto(84, 27)
- amounts:upto(84, 28)
- amounts:upto(84, 29)
- amounts:upto(84, 30)
- amounts:upto(84, 31)
- amounts:upto(84, 32)
- amounts:upto(84, 33)
- amounts:upto(84, 34)
- amounts:upto(84, 35)
- amounts:upto(84, 36)
- amounts:upto(84, 37)
- amounts:upto(84, 38)
- amounts:upto(84, 39)
- amounts:upto(84, 40)
- amounts:upto(84, 41)
- amounts:upto(84, 42)
- amounts:upto(84, 43)
- amounts:upto(84, 44)
- amounts:upto(84, 45)
- amounts:upto(84, 46)
- amounts:upto(84, 47)
- amounts:upto(84, 48)
- amounts:upto(84, 49)
- amounts:upto(84, 50)
- amounts:upto(84, 51)
- amounts:upto(84, 52)
- amounts:upto(84, 53)
- amounts:upto(84, 54)
- amounts:upto(84, 55)
- amounts:upto(84, 56)
- amounts:upto(84, 57)
- amounts:upto(84, 58)
- amounts:upto(84, 59)
- amounts:upto(84, 60)
- amounts:upto(84, 61)
- amounts:upto(84, 62)
- amounts:upto(84, 63)
- amounts:upto(84, 64)
- amounts:upto(84, 65)
- amounts:upto(84, 66)
- amounts:upto(84, 67)
- amounts:upto(84, 68)
- amounts:upto(84, 69)
- amounts:upto(84, 70)
- amounts:upto(84, 71)
- amounts:upto(84, 72)
- amounts:upto(84, 73)
- amounts:upto(84, 74)
- amounts:upto(84, 75)
- amounts:upto(84, 76)
- amounts:upto(84, 77)
- amounts:upto(84, 78)
- amounts:upto(84, 79)
- amounts:upto(84, 80)
- amounts:upto(84, 81)
- amounts:upto(84, 82)
- amounts:upto(84, 83)
- amounts:upto(84, 84)

### amounts:upto(83, ?O1)

- amounts:upto(83, 1)
- amounts:upto(83, 2)
- amounts:upto(83, 3)
- amounts:upto(83, 4)
- amounts:upto(83, 5)
- amounts:upto(83, 6)
- amounts:upto(83, 7)
- amounts:upto(83, 8)
- amounts:upto(83, 9)
- amounts:upto(83, 10)
- amounts:upto(83, 11)
- amounts:upto(83, 12)
- amounts:upto(83, 13)
- amounts:upto(83, 14)
- amounts:upto(83, 15)
- amounts:upto(83, 16)
- amounts:upto(83, 17)
- amounts:upto(83, 18)
- amounts:upto(83, 19)
- amounts:upto(83, 20)
- amounts:upto(83, 21)
- amounts:upto(83, 22)
- amounts:upto(83, 23)
- amounts:upto(83, 24)
- amounts:upto(83, 25)
- amounts:upto(83, 26)
- amounts:upto(83, 27)
- amounts:upto(83, 28)
- amounts:upto(83, 29)
- amounts:upto(83, 30)
- amounts:upto(83, 31)
- amounts:upto(83, 32)
- amounts:upto(83, 33)
- amounts:upto(83, 34)
- amounts:upto(83, 35)
- amounts:upto(83, 36)
- amounts:upto(83, 37)
- amounts:upto(83, 38)
- amounts:upto(83, 39)
- amounts:upto(83, 40)
- amounts:upto(83, 41)
- amounts:upto(83, 42)
- amounts:upto(83, 43)
- amounts:upto(83, 44)
- amounts:upto(83, 45)
- amounts:upto(83, 46)
- amounts:upto(83, 47)
- amounts:upto(83, 48)
- amounts:upto(83, 49)
- amounts:upto(83, 50)
- amounts:upto(83, 51)
- amounts:upto(83, 52)
- amounts:upto(83, 53)
- amounts:upto(83, 54)
- amounts:upto(83, 55)
- amounts:upto(83, 56)
- amounts:upto(83, 57)
- amounts:upto(83, 58)
- amounts:upto(83, 59)
- amounts:upto(83, 60)
- amounts:upto(83, 61)
- amounts:upto(83, 62)
- amounts:upto(83, 63)
- amounts:upto(83, 64)
- amounts:upto(83, 65)
- amounts:upto(83, 66)
- amounts:upto(83, 67)
- amounts:upto(83, 68)
- amounts:upto(83, 69)
- amounts:upto(83, 70)
- amounts:upto(83, 71)
- amounts:upto(83, 72)
- amounts:upto(83, 73)
- amounts:upto(83, 74)
- amounts:upto(83, 75)
- amounts:upto(83, 76)
- amounts:upto(83, 77)
- amounts:upto(83, 78)
- amounts:upto(83, 79)
- amounts:upto(83, 80)
- amounts:upto(83, 81)
- amounts:upto(83, 82)
- amounts:upto(83, 83)

### amounts:upto(82, ?P1)

- amounts:upto(82, 1)
- amounts:upto(82, 2)
- amounts:upto(82, 3)
- amounts:upto(82, 4)
- amounts:upto(82, 5)
- amounts:upto(82, 6)
- amounts:upto(82, 7)
- amounts:upto(82, 8)
- amounts:upto(82, 9)
- amounts:upto(82, 10)
- amounts:upto(82, 11)
- amounts:upto(82, 12)
- amounts:upto(82, 13)
- amounts:upto(82, 14)
- amounts:upto(82, 15)
- amounts:upto(82, 16)
- amounts:upto(82, 17)
- amounts:upto(82, 18)
- amounts:upto(82, 19)
- amounts:upto(82, 20)
- amounts:upto(82, 21)
- amounts:upto(82, 22)
- amounts:upto(82, 23)
- amounts:upto(82, 24)
- amounts:upto(82, 25)
- amounts:upto(82, 26)
- amounts:upto(82, 27)
- amounts:upto(82, 28)
- amounts:upto(82, 29)
- amounts:upto(82, 30)
- amounts:upto(82, 31)
- amounts:upto(82, 32)
- amounts:upto(82, 33)
- amounts:upto(82, 34)
- amounts:upto(82, 35)
- amounts:upto(82, 36)
- amounts:upto(82, 37)
- amounts:upto(82, 38)
- amounts:upto(82, 39)
- amounts:upto(82, 40)
- amounts:upto(82, 41)
- amounts:upto(82, 42)
- amounts:upto(82, 43)
- amounts:upto(82, 44)
- amounts:upto(82, 45)
- amounts:upto(82, 46)
- amounts:upto(82, 47)
- amounts:upto(82, 48)
- amounts:upto(82, 49)
- amounts:upto(82, 50)
- amounts:upto(82, 51)
- amounts:upto(82, 52)
- amounts:upto(82, 53)
- amounts:upto(82, 54)
- amounts:upto(82, 55)
- amounts:upto(82, 56)
- amounts:upto(82, 57)
- amounts:upto(82, 58)
- amounts:upto(82, 59)
- amounts:upto(82, 60)
- amounts:upto(82, 61)
- amounts:upto(82, 62)
- amounts:upto(82, 63)
- amounts:upto(82, 64)
- amounts:upto(82, 65)
- amounts:upto(82, 66)
- amounts:upto(82, 67)
- amounts:upto(82, 68)
- amounts:upto(82, 69)
- amounts:upto(82, 70)
- amounts:upto(82, 71)
- amounts:upto(82, 72)
- amounts:upto(82, 73)
- amounts:upto(82, 74)
- amounts:upto(82, 75)
- amounts:upto(82, 76)
- amounts:upto(82, 77)
- amounts:upto(82, 78)
- amounts:upto(82, 79)
- amounts:upto(82, 80)
- amounts:upto(82, 81)
- amounts:upto(82, 82)

### amounts:upto(81, ?Q1)

- amounts:upto(81, 1)
- amounts:upto(81, 2)
- amounts:upto(81, 3)
- amounts:upto(81, 4)
- amounts:upto(81, 5)
- amounts:upto(81, 6)
- amounts:upto(81, 7)
- amounts:upto(81, 8)
- amounts:upto(81, 9)
- amounts:upto(81, 10)
- amounts:upto(81, 11)
- amounts:upto(81, 12)
- amounts:upto(81, 13)
- amounts:upto(81, 14)
- amounts:upto(81, 15)
- amounts:upto(81, 16)
- amounts:upto(81, 17)
- amounts:upto(81, 18)
- amounts:upto(81, 19)
- amounts:upto(81, 20)
- amounts:upto(81, 21)
- amounts:upto(81, 22)
- amounts:upto(81, 23)
- amounts:upto(81, 24)
- amounts:upto(81, 25)
- amounts:upto(81, 26)
- amounts:upto(81, 27)
- amounts:upto(81, 28)
- amounts:upto(81, 29)
- amounts:upto(81, 30)
- amounts:upto(81, 31)
- amounts:upto(81, 32)
- amounts:upto(81, 33)
- amounts:upto(81, 34)
- amounts:upto(81, 35)
- amounts:upto(81, 36)
- amounts:upto(81, 37)
- amounts:upto(81, 38)
- amounts:upto(81, 39)
- amounts:upto(81, 40)
- amounts:upto(81, 41)
- amounts:upto(81, 42)
- amounts:upto(81, 43)
- amounts:upto(81, 44)
- amounts:upto(81, 45)
- amounts:upto(81, 46)
- amounts:upto(81, 47)
- amounts:upto(81, 48)
- amounts:upto(81, 49)
- amounts:upto(81, 50)
- amounts:upto(81, 51)
- amounts:upto(81, 52)
- amounts:upto(81, 53)
- amounts:upto(81, 54)
- amounts:upto(81, 55)
- amounts:upto(81, 56)
- amounts:upto(81, 57)
- amounts:upto(81, 58)
- amounts:upto(81, 59)
- amounts:upto(81, 60)
- amounts:upto(81, 61)
- amounts:upto(81, 62)
- amounts:upto(81, 63)
- amounts:upto(81, 64)
- amounts:upto(81, 65)
- amounts:upto(81, 66)
- amounts:upto(81, 67)
- amounts:upto(81, 68)
- amounts:upto(81, 69)
- amounts:upto(81, 70)
- amounts:upto(81, 71)
- amounts:upto(81, 72)
- amounts:upto(81, 73)
- amounts:upto(81, 74)
- amounts:upto(81, 75)
- amounts:upto(81, 76)
- amounts:upto(81, 77)
- amounts:upto(81, 78)
- amounts:upto(81, 79)
- amounts:upto(81, 80)
- amounts:upto(81, 81)

### amounts:upto(80, ?R1)

- amounts:upto(80, 1)
- amounts:upto(80, 2)
- amounts:upto(80, 3)
- amounts:upto(80, 4)
- amounts:upto(80, 5)
- amounts:upto(80, 6)
- amounts:upto(80, 7)
- amounts:upto(80, 8)
- amounts:upto(80, 9)
- amounts:upto(80, 10)
- amounts:upto(80, 11)
- amounts:upto(80, 12)
- amounts:upto(80, 13)
- amounts:upto(80, 14)
- amounts:upto(80, 15)
- amounts:upto(80, 16)
- amounts:upto(80, 17)
- amounts:upto(80, 18)
- amounts:upto(80, 19)
- amounts:upto(80, 20)
- amounts:upto(80, 21)
- amounts:upto(80, 22)
- amounts:upto(80, 23)
- amounts:upto(80, 24)
- amounts:upto(80, 25)
- amounts:upto(80, 26)
- amounts:upto(80, 27)
- amounts:upto(80, 28)
- amounts:upto(80, 29)
- amounts:upto(80, 30)
- amounts:upto(80, 31)
- amounts:upto(80, 32)
- amounts:upto(80, 33)
- amounts:upto(80, 34)
- amounts:upto(80, 35)
- amounts:upto(80, 36)
- amounts:upto(80, 37)
- amounts:upto(80, 38)
- amounts:upto(80, 39)
- amounts:upto(80, 40)
- amounts:upto(80, 41)
- amounts:upto(80, 42)
- amounts:upto(80, 43)
- amounts:upto(80, 44)
- amounts:upto(80, 45)
- amounts:upto(80, 46)
- amounts:upto(80, 47)
- amounts:upto(80, 48)
- amounts:upto(80, 49)
- amounts:upto(80, 50)
- amounts:upto(80, 51)
- amounts:upto(80, 52)
- amounts:upto(80, 53)
- amounts:upto(80, 54)
- amounts:upto(80, 55)
- amounts:upto(80, 56)
- amounts:upto(80, 57)
- amounts:upto(80, 58)
- amounts:upto(80, 59)
- amounts:upto(80, 60)
- amounts:upto(80, 61)
- amounts:upto(80, 62)
- amounts:upto(80, 63)
- amounts:upto(80, 64)
- amounts:upto(80, 65)
- amounts:upto(80, 66)
- amounts:upto(80, 67)
- amounts:upto(80, 68)
- amounts:upto(80, 69)
- amounts:upto(80, 70)
- amounts:upto(80, 71)
- amounts:upto(80, 72)
- amounts:upto(80, 73)
- amounts:upto(80, 74)
- amounts:upto(80, 75)
- amounts:upto(80, 76)
- amounts:upto(80, 77)
- amounts:upto(80, 78)
- amounts:upto(80, 79)
- amounts:upto(80, 80)

### amounts:upto(79, ?S1)

- amounts:upto(79, 1)
- amounts:upto(79, 2)
- amounts:upto(79, 3)
- amounts:upto(79, 4)
- amounts:upto(79, 5)
- amounts:upto(79, 6)
- amounts:upto(79, 7)
- amounts:upto(79, 8)
- amounts:upto(79, 9)
- amounts:upto(79, 10)
- amounts:upto(79, 11)
- amounts:upto(79, 12)
- amounts:upto(79, 13)
- amounts:upto(79, 14)
- amounts:upto(79, 15)
- amounts:upto(79, 16)
- amounts:upto(79, 17)
- amounts:upto(79, 18)
- amounts:upto(79, 19)
- amounts:upto(79, 20)
- amounts:upto(79, 21)
- amounts:upto(79, 22)
- amounts:upto(79, 23)
- amounts:upto(79, 24)
- amounts:upto(79, 25)
- amounts:upto(79, 26)
- amounts:upto(79, 27)
- amounts:upto(79, 28)
- amounts:upto(79, 29)
- amounts:upto(79, 30)
- amounts:upto(79, 31)
- amounts:upto(79, 32)
- amounts:upto(79, 33)
- amounts:upto(79, 34)
- amounts:upto(79, 35)
- amounts:upto(79, 36)
- amounts:upto(79, 37)
- amounts:upto(79, 38)
- amounts:upto(79, 39)
- amounts:upto(79, 40)
- amounts:upto(79, 41)
- amounts:upto(79, 42)
- amounts:upto(79, 43)
- amounts:upto(79, 44)
- amounts:upto(79, 45)
- amounts:upto(79, 46)
- amounts:upto(79, 47)
- amounts:upto(79, 48)
- amounts:upto(79, 49)
- amounts:upto(79, 50)
- amounts:upto(79, 51)
- amounts:upto(79, 52)
- amounts:upto(79, 53)
- amounts:upto(79, 54)
- amounts:upto(79, 55)
- amounts:upto(79, 56)
- amounts:upto(79, 57)
- amounts:upto(79, 58)
- amounts:upto(79, 59)
- amounts:upto(79, 60)
- amounts:upto(79, 61)
- amounts:upto(79, 62)
- amounts:upto(79, 63)
- amounts:upto(79, 64)
- amounts:upto(79, 65)
- amounts:upto(79, 66)
- amounts:upto(79, 67)
- amounts:upto(79, 68)
- amounts:upto(79, 69)
- amounts:upto(79, 70)
- amounts:upto(79, 71)
- amounts:upto(79, 72)
- amounts:upto(79, 73)
- amounts:upto(79, 74)
- amounts:upto(79, 75)
- amounts:upto(79, 76)
- amounts:upto(79, 77)
- amounts:upto(79, 78)
- amounts:upto(79, 79)

### amounts:upto(78, ?T1)

- amounts:upto(78, 1)
- amounts:upto(78, 2)
- amounts:upto(78, 3)
- amounts:upto(78, 4)
- amounts:upto(78, 5)
- amounts:upto(78, 6)
- amounts:upto(78, 7)
- amounts:upto(78, 8)
- amounts:upto(78, 9)
- amounts:upto(78, 10)
- amounts:upto(78, 11)
- amounts:upto(78, 12)
- amounts:upto(78, 13)
- amounts:upto(78, 14)
- amounts:upto(78, 15)
- amounts:upto(78, 16)
- amounts:upto(78, 17)
- amounts:upto(78, 18)
- amounts:upto(78, 19)
- amounts:upto(78, 20)
- amounts:upto(78, 21)
- amounts:upto(78, 22)
- amounts:upto(78, 23)
- amounts:upto(78, 24)
- amounts:upto(78, 25)
- amounts:upto(78, 26)
- amounts:upto(78, 27)
- amounts:upto(78, 28)
- amounts:upto(78, 29)
- amounts:upto(78, 30)
- amounts:upto(78, 31)
- amounts:upto(78, 32)
- amounts:upto(78, 33)
- amounts:upto(78, 34)
- amounts:upto(78, 35)
- amounts:upto(78, 36)
- amounts:upto(78, 37)
- amounts:upto(78, 38)
- amounts:upto(78, 39)
- amounts:upto(78, 40)
- amounts:upto(78, 41)
- amounts:upto(78, 42)
- amounts:upto(78, 43)
- amounts:upto(78, 44)
- amounts:upto(78, 45)
- amounts:upto(78, 46)
- amounts:upto(78, 47)
- amounts:upto(78, 48)
- amounts:upto(78, 49)
- amounts:upto(78, 50)
- amounts:upto(78, 51)
- amounts:upto(78, 52)
- amounts:upto(78, 53)
- amounts:upto(78, 54)
- amounts:upto(78, 55)
- amounts:upto(78, 56)
- amounts:upto(78, 57)
- amounts:upto(78, 58)
- amounts:upto(78, 59)
- amounts:upto(78, 60)
- amounts:upto(78, 61)
- amounts:upto(78, 62)
- amounts:upto(78, 63)
- amounts:upto(78, 64)
- amounts:upto(78, 65)
- amounts:upto(78, 66)
- amounts:upto(78, 67)
- amounts:upto(78, 68)
- amounts:upto(78, 69)
- amounts:upto(78, 70)
- amounts:upto(78, 71)
- amounts:upto(78, 72)
- amounts:upto(78, 73)
- amounts:upto(78, 74)
- amounts:upto(78, 75)
- amounts:upto(78, 76)
- amounts:upto(78, 77)
- amounts:upto(78, 78)

### amounts:upto(77, ?U1)

- amounts:upto(77, 1)
- amounts:upto(77, 2)
- amounts:upto(77, 3)
- amounts:upto(77, 4)
- amounts:upto(77, 5)
- amounts:upto(77, 6)
- amounts:upto(77, 7)
- amounts:upto(77, 8)
- amounts:upto(77, 9)
- amounts:upto(77, 10)
- amounts:upto(77, 11)
- amounts:upto(77, 12)
- amounts:upto(77, 13)
- amounts:upto(77, 14)
- amounts:upto(77, 15)
- amounts:upto(77, 16)
- amounts:upto(77, 17)
- amounts:upto(77, 18)
- amounts:upto(77, 19)
- amounts:upto(77, 20)
- amounts:upto(77, 21)
- amounts:upto(77, 22)
- amounts:upto(77, 23)
- amounts:upto(77, 24)
- amounts:upto(77, 25)
- amounts:upto(77, 26)
- amounts:upto(77, 27)
- amounts:upto(77, 28)
- amounts:upto(77, 29)
- amounts:upto(77, 30)
- amounts:upto(77, 31)
- amounts:upto(77, 32)
- amounts:upto(77, 33)
- amounts:upto(77, 34)
- amounts:upto(77, 35)
- amounts:upto(77, 36)
- amounts:upto(77, 37)
- amounts:upto(77, 38)
- amounts:upto(77, 39)
- amounts:upto(77, 40)
- amounts:upto(77, 41)
- amounts:upto(77, 42)
- amounts:upto(77, 43)
- amounts:upto(77, 44)
- amounts:upto(77, 45)
- amounts:upto(77, 46)
- amounts:upto(77, 47)
- amounts:upto(77, 48)
- amounts:upto(77, 49)
- amounts:upto(77, 50)
- amounts:upto(77, 51)
- amounts:upto(77, 52)
- amounts:upto(77, 53)
- amounts:upto(77, 54)
- amounts:upto(77, 55)
- amounts:upto(77, 56)
- amounts:upto(77, 57)
- amounts:upto(77, 58)
- amounts:upto(77, 59)
- amounts:upto(77, 60)
- amounts:upto(77, 61)
- amounts:upto(77, 62)
- amounts:upto(77, 63)
- amounts:upto(77, 64)
- amounts:upto(77, 65)
- amounts:upto(77, 66)
- amounts:upto(77, 67)
- amounts:upto(77, 68)
- amounts:upto(77, 69)
- amounts:upto(77, 70)
- amounts:upto(77, 71)
- amounts:upto(77, 72)
- amounts:upto(77, 73)
- amounts:upto(77, 74)
- amounts:upto(77, 75)
- amounts:upto(77, 76)
- amounts:upto(77, 77)

### amounts:upto(76, ?V1)

- amounts:upto(76, 1)
- amounts:upto(76, 2)
- amounts:upto(76, 3)
- amounts:upto(76, 4)
- amounts:upto(76, 5)
- amounts:upto(76, 6)
- amounts:upto(76, 7)
- amounts:upto(76, 8)
- amounts:upto(76, 9)
- amounts:upto(76, 10)
- amounts:upto(76, 11)
- amounts:upto(76, 12)
- amounts:upto(76, 13)
- amounts:upto(76, 14)
- amounts:upto(76, 15)
- amounts:upto(76, 16)
- amounts:upto(76, 17)
- amounts:upto(76, 18)
- amounts:upto(76, 19)
- amounts:upto(76, 20)
- amounts:upto(76, 21)
- amounts:upto(76, 22)
- amounts:upto(76, 23)
- amounts:upto(76, 24)
- amounts:upto(76, 25)
- amounts:upto(76, 26)
- amounts:upto(76, 27)
- amounts:upto(76, 28)
- amounts:upto(76, 29)
- amounts:upto(76, 30)
- amounts:upto(76, 31)
- amounts:upto(76, 32)
- amounts:upto(76, 33)
- amounts:upto(76, 34)
- amounts:upto(76, 35)
- amounts:upto(76, 36)
- amounts:upto(76, 37)
- amounts:upto(76, 38)
- amounts:upto(76, 39)
- amounts:upto(76, 40)
- amounts:upto(76, 41)
- amounts:upto(76, 42)
- amounts:upto(76, 43)
- amounts:upto(76, 44)
- amounts:upto(76, 45)
- amounts:upto(76, 46)
- amounts:upto(76, 47)
- amounts:upto(76, 48)
- amounts:upto(76, 49)
- amounts:upto(76, 50)
- amounts:upto(76, 51)
- amounts:upto(76, 52)
- amounts:upto(76, 53)
- amounts:upto(76, 54)
- amounts:upto(76, 55)
- amounts:upto(76, 56)
- amounts:upto(76, 57)
- amounts:upto(76, 58)
- amounts:upto(76, 59)
- amounts:upto(76, 60)
- amounts:upto(76, 61)
- amounts:upto(76, 62)
- amounts:upto(76, 63)
- amounts:upto(76, 64)
- amounts:upto(76, 65)
- amounts:upto(76, 66)
- amounts:upto(76, 67)
- amounts:upto(76, 68)
- amounts:upto(76, 69)
- amounts:upto(76, 70)
- amounts:upto(76, 71)
- amounts:upto(76, 72)
- amounts:upto(76, 73)
- amounts:upto(76, 74)
- amounts:upto(76, 75)
- amounts:upto(76, 76)

### amounts:upto(75, ?W1)

- amounts:upto(75, 1)
- amounts:upto(75, 2)
- amounts:upto(75, 3)
- amounts:upto(75, 4)
- amounts:upto(75, 5)
- amounts:upto(75, 6)
- amounts:upto(75, 7)
- amounts:upto(75, 8)
- amounts:upto(75, 9)
- amounts:upto(75, 10)
- amounts:upto(75, 11)
- amounts:upto(75, 12)
- amounts:upto(75, 13)
- amounts:upto(75, 14)
- amounts:upto(75, 15)
- amounts:upto(75, 16)
- amounts:upto(75, 17)
- amounts:upto(75, 18)
- amounts:upto(75, 19)
- amounts:upto(75, 20)
- amounts:upto(75, 21)
- amounts:upto(75, 22)
- amounts:upto(75, 23)
- amounts:upto(75, 24)
- amounts:upto(75, 25)
- amounts:upto(75, 26)
- amounts:upto(75, 27)
- amounts:upto(75, 28)
- amounts:upto(75, 29)
- amounts:upto(75, 30)
- amounts:upto(75, 31)
- amounts:upto(75, 32)
- amounts:upto(75, 33)
- amounts:upto(75, 34)
- amounts:upto(75, 35)
- amounts:upto(75, 36)
- amounts:upto(75, 37)
- amounts:upto(75, 38)
- amounts:upto(75, 39)
- amounts:upto(75, 40)
- amounts:upto(75, 41)
- amounts:upto(75, 42)
- amounts:upto(75, 43)
- amounts:upto(75, 44)
- amounts:upto(75, 45)
- amounts:upto(75, 46)
- amounts:upto(75, 47)
- amounts:upto(75, 48)
- amounts:upto(75, 49)
- amounts:upto(75, 50)
- amounts:upto(75, 51)
- amounts:upto(75, 52)
- amounts:upto(75, 53)
- amounts:upto(75, 54)
- amounts:upto(75, 55)
- amounts:upto(75, 56)
- amounts:upto(75, 57)
- amounts:upto(75, 58)
- amounts:upto(75, 59)
- amounts:upto(75, 60)
- amounts:upto(75, 61)
- amounts:upto(75, 62)
- amounts:upto(75, 63)
- amounts:upto(75, 64)
- amounts:upto(75, 65)
- amounts:upto(75, 66)
- amounts:upto(75, 67)
- amounts:upto(75, 68)
- amounts:upto(75, 69)
- amounts:upto(75, 70)
- amounts:upto(75, 71)
- amounts:upto(75, 72)
- amounts:upto(75, 73)
- amounts:upto(75, 74)
- amounts:upto(75, 75)

### amounts:upto(74, ?X1)

- amounts:upto(74, 1)
- amounts:upto(74, 2)
- amounts:upto(74, 3)
- amounts:upto(74, 4)
- amounts:upto(74, 5)
- amounts:upto(74, 6)
- amounts:upto(74, 7)
- amounts:upto(74, 8)
- amounts:upto(74, 9)
- amounts:upto(74, 10)
- amounts:upto(74, 11)
- amounts:upto(74, 12)
- amounts:upto(74, 13)
- amounts:upto(74, 14)
- amounts:upto(74, 15)
- amounts:upto(74, 16)
- amounts:upto(74, 17)
- amounts:upto(74, 18)
- amounts:upto(74, 19)
- amounts:upto(74, 20)
- amounts:upto(74, 21)
- amounts:upto(74, 22)
- amounts:upto(74, 23)
- amounts:upto(74, 24)
- amounts:upto(74, 25)
- amounts:upto(74, 26)
- amounts:upto(74, 27)
- amounts:upto(74, 28)
- amounts:upto(74, 29)
- amounts:upto(74, 30)
- amounts:upto(74, 31)
- amounts:upto(74, 32)
- amounts:upto(74, 33)
- amounts:upto(74, 34)
- amounts:upto(74, 35)
- amounts:upto(74, 36)
- amounts:upto(74, 37)
- amounts:upto(74, 38)
- amounts:upto(74, 39)
- amounts:upto(74, 40)
- amounts:upto(74, 41)
- amounts:upto(74, 42)
- amounts:upto(74, 43)
- amounts:upto(74, 44)
- amounts:upto(74, 45)
- amounts:upto(74, 46)
- amounts:upto(74, 47)
- amounts:upto(74, 48)
- amounts:upto(74, 49)
- amounts:upto(74, 50)
- amounts:upto(74, 51)
- amounts:upto(74, 52)
- amounts:upto(74, 53)
- amounts:upto(74, 54)
- amounts:upto(74, 55)
- amounts:upto(74, 56)
- amounts:upto(74, 57)
- amounts:upto(74, 58)
- amounts:upto(74, 59)
- amounts:upto(74, 60)
- amounts:upto(74, 61)
- amounts:upto(74, 62)
- amounts:upto(74, 63)
- amounts:upto(74, 64)
- amounts:upto(74, 65)
- amounts:upto(74, 66)
- amounts:upto(74, 67)
- amounts:upto(74, 68)
- amounts:upto(74, 69)
- amounts:upto(74, 70)
- amounts:upto(74, 71)
- amounts:upto(74, 72)
- amounts:upto(74, 73)
- amounts:upto(74, 74)

### amounts:upto(73, ?Y1)

- amounts:upto(73, 1)
- amounts:upto(73, 2)
- amounts:upto(73, 3)
- amounts:upto(73, 4)
- amounts:upto(73, 5)
- amounts:upto(73, 6)
- amounts:upto(73, 7)
- amounts:upto(73, 8)
- amounts:upto(73, 9)
- amounts:upto(73, 10)
- amounts:upto(73, 11)
- amounts:upto(73, 12)
- amounts:upto(73, 13)
- amounts:upto(73, 14)
- amounts:upto(73, 15)
- amounts:upto(73, 16)
- amounts:upto(73, 17)
- amounts:upto(73, 18)
- amounts:upto(73, 19)
- amounts:upto(73, 20)
- amounts:upto(73, 21)
- amounts:upto(73, 22)
- amounts:upto(73, 23)
- amounts:upto(73, 24)
- amounts:upto(73, 25)
- amounts:upto(73, 26)
- amounts:upto(73, 27)
- amounts:upto(73, 28)
- amounts:upto(73, 29)
- amounts:upto(73, 30)
- amounts:upto(73, 31)
- amounts:upto(73, 32)
- amounts:upto(73, 33)
- amounts:upto(73, 34)
- amounts:upto(73, 35)
- amounts:upto(73, 36)
- amounts:upto(73, 37)
- amounts:upto(73, 38)
- amounts:upto(73, 39)
- amounts:upto(73, 40)
- amounts:upto(73, 41)
- amounts:upto(73, 42)
- amounts:upto(73, 43)
- amounts:upto(73, 44)
- amounts:upto(73, 45)
- amounts:upto(73, 46)
- amounts:upto(73, 47)
- amounts:upto(73, 48)
- amounts:upto(73, 49)
- amounts:upto(73, 50)
- amounts:upto(73, 51)
- amounts:upto(73, 52)
- amounts:upto(73, 53)
- amounts:upto(73, 54)
- amounts:upto(73, 55)
- amounts:upto(73, 56)
- amounts:upto(73, 57)
- amounts:upto(73, 58)
- amounts:upto(73, 59)
- amounts:upto(73, 60)
- amounts:upto(73, 61)
- amounts:upto(73, 62)
- amounts:upto(73, 63)
- amounts:upto(73, 64)
- amounts:upto(73, 65)
- amounts:upto(73, 66)
- amounts:upto(73, 67)
- amounts:upto(73, 68)
- amounts:upto(73, 69)
- amounts:upto(73, 70)
- amounts:upto(73, 71)
- amounts:upto(73, 72)
- amounts:upto(73, 73)

### amounts:upto(72, ?Z1)

- amounts:upto(72, 1)
- amounts:upto(72, 2)
- amounts:upto(72, 3)
- amounts:upto(72, 4)
- amounts:upto(72, 5)
- amounts:upto(72, 6)
- amounts:upto(72, 7)
- amounts:upto(72, 8)
- amounts:upto(72, 9)
- amounts:upto(72, 10)
- amounts:upto(72, 11)
- amounts:upto(72, 12)
- amounts:upto(72, 13)
- amounts:upto(72, 14)
- amounts:upto(72, 15)
- amounts:upto(72, 16)
- amounts:upto(72, 17)
- amounts:upto(72, 18)
- amounts:upto(72, 19)
- amounts:upto(72, 20)
- amounts:upto(72, 21)
- amounts:upto(72, 22)
- amounts:upto(72, 23)
- amounts:upto(72, 24)
- amounts:upto(72, 25)
- amounts:upto(72, 26)
- amounts:upto(72, 27)
- amounts:upto(72, 28)
- amounts:upto(72, 29)
- amounts:upto(72, 30)
- amounts:upto(72, 31)
- amounts:upto(72, 32)
- amounts:upto(72, 33)
- amounts:upto(72, 34)
- amounts:upto(72, 35)
- amounts:upto(72, 36)
- amounts:upto(72, 37)
- amounts:upto(72, 38)
- amounts:upto(72, 39)
- amounts:upto(72, 40)
- amounts:upto(72, 41)
- amounts:upto(72, 42)
- amounts:upto(72, 43)
- amounts:upto(72, 44)
- amounts:upto(72, 45)
- amounts:upto(72, 46)
- amounts:upto(72, 47)
- amounts:upto(72, 48)
- amounts:upto(72, 49)
- amounts:upto(72, 50)
- amounts:upto(72, 51)
- amounts:upto(72, 52)
- amounts:upto(72, 53)
- amounts:upto(72, 54)
- amounts:upto(72, 55)
- amounts:upto(72, 56)
- amounts:upto(72, 57)
- amounts:upto(72, 58)
- amounts:upto(72, 59)
- amounts:upto(72, 60)
- amounts:upto(72, 61)
- amounts:upto(72, 62)
- amounts:upto(72, 63)
- amounts:upto(72, 64)
- amounts:upto(72, 65)
- amounts:upto(72, 66)
- amounts:upto(72, 67)
- amounts:upto(72, 68)
- amounts:upto(72, 69)
- amounts:upto(72, 70)
- amounts:upto(72, 71)
- amounts:upto(72, 72)

### amounts:upto(71, ?A2)

- amounts:upto(71, 1)
- amounts:upto(71, 2)
- amounts:upto(71, 3)
- amounts:upto(71, 4)
- amounts:upto(71, 5)
- amounts:upto(71, 6)
- amounts:upto(71, 7)
- amounts:upto(71, 8)
- amounts:upto(71, 9)
- amounts:upto(71, 10)
- amounts:upto(71, 11)
- amounts:upto(71, 12)
- amounts:upto(71, 13)
- amounts:upto(71, 14)
- amounts:upto(71, 15)
- amounts:upto(71, 16)
- amounts:upto(71, 17)
- amounts:upto(71, 18)
- amounts:upto(71, 19)
- amounts:upto(71, 20)
- amounts:upto(71, 21)
- amounts:upto(71, 22)
- amounts:upto(71, 23)
- amounts:upto(71, 24)
- amounts:upto(71, 25)
- amounts:upto(71, 26)
- amounts:upto(71, 27)
- amounts:upto(71, 28)
- amounts:upto(71, 29)
- amounts:upto(71, 30)
- amounts:upto(71, 31)
- amounts:upto(71, 32)
- amounts:upto(71, 33)
- amounts:upto(71, 34)
- amounts:upto(71, 35)
- amounts:upto(71, 36)
- amounts:upto(71, 37)
- amounts:upto(71, 38)
- amounts:upto(71, 39)
- amounts:upto(71, 40)
- amounts:upto(71, 41)
- amounts:upto(71, 42)
- amounts:upto(71, 43)
- amounts:upto(71, 44)
- amounts:upto(71, 45)
- amounts:upto(71, 46)
- amounts:upto(71, 47)
- amounts:upto(71, 48)
- amounts:upto(71, 49)
- amounts:upto(71, 50)
- amounts:upto(71, 51)
- amounts:upto(71, 52)
- amounts:upto(71, 53)
- amounts:upto(71, 54)
- amounts:upto(71, 55)
- amounts:upto(71, 56)
- amounts:upto(71, 57)
- amounts:upto(71, 58)
- amounts:upto(71, 59)
- amounts:upto(71, 60)
- amounts:upto(71, 61)
- amounts:upto(71, 62)
- amounts:upto(71, 63)
- amounts:upto(71, 64)
- amounts:upto(71, 65)
- amounts:upto(71, 66)
- amounts:upto(71, 67)
- amounts:upto(71, 68)
- amounts:upto(71, 69)
- amounts:upto(71, 70)
- amounts:upto(71, 71)

### amounts:upto(70, ?B2)

- amounts:upto(70, 1)
- amounts:upto(70, 2)
- amounts:upto(70, 3)
- amounts:upto(70, 4)
- amounts:upto(70, 5)
- amounts:upto(70, 6)
- amounts:upto(70, 7)
- amounts:upto(70, 8)
- amounts:upto(70, 9)
- amounts:upto(70, 10)
- amounts:upto(70, 11)
- amounts:upto(70, 12)
- amounts:upto(70, 13)
- amounts:upto(70, 14)
- amounts:upto(70, 15)
- amounts:upto(70, 16)
- amounts:upto(70, 17)
- amounts:upto(70, 18)
- amounts:upto(70, 19)
- amounts:upto(70, 20)
- amounts:upto(70, 21)
- amounts:upto(70, 22)
- amounts:upto(70, 23)
- amounts:upto(70, 24)
- amounts:upto(70, 25)
- amounts:upto(70, 26)
- amounts:upto(70, 27)
- amounts:upto(70, 28)
- amounts:upto(70, 29)
- amounts:upto(70, 30)
- amounts:upto(70, 31)
- amounts:upto(70, 32)
- amounts:upto(70, 33)
- amounts:upto(70, 34)
- amounts:upto(70, 35)
- amounts:upto(70, 36)
- amounts:upto(70, 37)
- amounts:upto(70, 38)
- amounts:upto(70, 39)
- amounts:upto(70, 40)
- amounts:upto(70, 41)
- amounts:upto(70, 42)
- amounts:upto(70, 43)
- amounts:upto(70, 44)
- amounts:upto(70, 45)
- amounts:upto(70, 46)
- amounts:upto(70, 47)
- amounts:upto(70, 48)
- amounts:upto(70, 49)
- amounts:upto(70, 50)
- amounts:upto(70, 51)
- amounts:upto(70, 52)
- amounts:upto(70, 53)
- amounts:upto(70, 54)
- amounts:upto(70, 55)
- amounts:upto(70, 56)
- amounts:upto(70, 57)
- amounts:upto(70, 58)
- amounts:upto(70, 59)
- amounts:upto(70, 60)
- amounts:upto(70, 61)
- amounts:upto(70, 62)
- amounts:upto(70, 63)
- amounts:upto(70, 64)
- amounts:upto(70, 65)
- amounts:upto(70, 66)
- amounts:upto(70, 67)
- amounts:upto(70, 68)
- amounts:upto(70, 69)
- amounts:upto(70, 70)

### amounts:upto(69, ?C2)

- amounts:upto(69, 1)
- amounts:upto(69, 2)
- amounts:upto(69, 3)
- amounts:upto(69, 4)
- amounts:upto(69, 5)
- amounts:upto(69, 6)
- amounts:upto(69, 7)
- amounts:upto(69, 8)
- amounts:upto(69, 9)
- amounts:upto(69, 10)
- amounts:upto(69, 11)
- amounts:upto(69, 12)
- amounts:upto(69, 13)
- amounts:upto(69, 14)
- amounts:upto(69, 15)
- amounts:upto(69, 16)
- amounts:upto(69, 17)
- amounts:upto(69, 18)
- amounts:upto(69, 19)
- amounts:upto(69, 20)
- amounts:upto(69, 21)
- amounts:upto(69, 22)
- amounts:upto(69, 23)
- amounts:upto(69, 24)
- amounts:upto(69, 25)
- amounts:upto(69, 26)
- amounts:upto(69, 27)
- amounts:upto(69, 28)
- amounts:upto(69, 29)
- amounts:upto(69, 30)
- amounts:upto(69, 31)
- amounts:upto(69, 32)
- amounts:upto(69, 33)
- amounts:upto(69, 34)
- amounts:upto(69, 35)
- amounts:upto(69, 36)
- amounts:upto(69, 37)
- amounts:upto(69, 38)
- amounts:upto(69, 39)
- amounts:upto(69, 40)
- amounts:upto(69, 41)
- amounts:upto(69, 42)
- amounts:upto(69, 43)
- amounts:upto(69, 44)
- amounts:upto(69, 45)
- amounts:upto(69, 46)
- amounts:upto(69, 47)
- amounts:upto(69, 48)
- amounts:upto(69, 49)
- amounts:upto(69, 50)
- amounts:upto(69, 51)
- amounts:upto(69, 52)
- amounts:upto(69, 53)
- amounts:upto(69, 54)
- amounts:upto(69, 55)
- amounts:upto(69, 56)
- amounts:upto(69, 57)
- amounts:upto(69, 58)
- amounts:upto(69, 59)
- amounts:upto(69, 60)
- amounts:upto(69, 61)
- amounts:upto(69, 62)
- amounts:upto(69, 63)
- amounts:upto(69, 64)
- amounts:upto(69, 65)
- amounts:upto(69, 66)
- amounts:upto(69, 67)
- amounts:upto(69, 68)
- amounts:upto(69, 69)

### amounts:upto(68, ?D2)

- amounts:upto(68, 1)
- amounts:upto(68, 2)
- amounts:upto(68, 3)
- amounts:upto(68, 4)
- amounts:upto(68, 5)
- amounts:upto(68, 6)
- amounts:upto(68, 7)
- amounts:upto(68, 8)
- amounts:upto(68, 9)
- amounts:upto(68, 10)
- amounts:upto(68, 11)
- amounts:upto(68, 12)
- amounts:upto(68, 13)
- amounts:upto(68, 14)
- amounts:upto(68, 15)
- amounts:upto(68, 16)
- amounts:upto(68, 17)
- amounts:upto(68, 18)
- amounts:upto(68, 19)
- amounts:upto(68, 20)
- amounts:upto(68, 21)
- amounts:upto(68, 22)
- amounts:upto(68, 23)
- amounts:upto(68, 24)
- amounts:upto(68, 25)
- amounts:upto(68, 26)
- amounts:upto(68, 27)
- amounts:upto(68, 28)
- amounts:upto(68, 29)
- amounts:upto(68, 30)
- amounts:upto(68, 31)
- amounts:upto(68, 32)
- amounts:upto(68, 33)
- amounts:upto(68, 34)
- amounts:upto(68, 35)
- amounts:upto(68, 36)
- amounts:upto(68, 37)
- amounts:upto(68, 38)
- amounts:upto(68, 39)
- amounts:upto(68, 40)
- amounts:upto(68, 41)
- amounts:upto(68, 42)
- amounts:upto(68, 43)
- amounts:upto(68, 44)
- amounts:upto(68, 45)
- amounts:upto(68, 46)
- amounts:upto(68, 47)
- amounts:upto(68, 48)
- amounts:upto(68, 49)
- amounts:upto(68, 50)
- amounts:upto(68, 51)
- amounts:upto(68, 52)
- amounts:upto(68, 53)
- amounts:upto(68, 54)
- amounts:upto(68, 55)
- amounts:upto(68, 56)
- amounts:upto(68, 57)
- amounts:upto(68, 58)
- amounts:upto(68, 59)
- amounts:upto(68, 60)
- amounts:upto(68, 61)
- amounts:upto(68, 62)
- amounts:upto(68, 63)
- amounts:upto(68, 64)
- amounts:upto(68, 65)
- amounts:upto(68, 66)
- amounts:upto(68, 67)
- amounts:upto(68, 68)

### amounts:upto(67, ?E2)

- amounts:upto(67, 1)
- amounts:upto(67, 2)
- amounts:upto(67, 3)
- amounts:upto(67, 4)
- amounts:upto(67, 5)
- amounts:upto(67, 6)
- amounts:upto(67, 7)
- amounts:upto(67, 8)
- amounts:upto(67, 9)
- amounts:upto(67, 10)
- amounts:upto(67, 11)
- amounts:upto(67, 12)
- amounts:upto(67, 13)
- amounts:upto(67, 14)
- amounts:upto(67, 15)
- amounts:upto(67, 16)
- amounts:upto(67, 17)
- amounts:upto(67, 18)
- amounts:upto(67, 19)
- amounts:upto(67, 20)
- amounts:upto(67, 21)
- amounts:upto(67, 22)
- amounts:upto(67, 23)
- amounts:upto(67, 24)
- amounts:upto(67, 25)
- amounts:upto(67, 26)
- amounts:upto(67, 27)
- amounts:upto(67, 28)
- amounts:upto(67, 29)
- amounts:upto(67, 30)
- amounts:upto(67, 31)
- amounts:upto(67, 32)
- amounts:upto(67, 33)
- amounts:upto(67, 34)
- amounts:upto(67, 35)
- amounts:upto(67, 36)
- amounts:upto(67, 37)
- amounts:upto(67, 38)
- amounts:upto(67, 39)
- amounts:upto(67, 40)
- amounts:upto(67, 41)
- amounts:upto(67, 42)
- amounts:upto(67, 43)
- amounts:upto(67, 44)
- amounts:upto(67, 45)
- amounts:upto(67, 46)
- amounts:upto(67, 47)
- amounts:upto(67, 48)
- amounts:upto(67, 49)
- amounts:upto(67, 50)
- amounts:upto(67, 51)
- amounts:upto(67, 52)
- amounts:upto(67, 53)
- amounts:upto(67, 54)
- amounts:upto(67, 55)
- amounts:upto(67, 56)
- amounts:upto(67, 57)
- amounts:upto(67, 58)
- amounts:upto(67, 59)
- amounts:upto(67, 60)
- amounts:upto(67, 61)
- amounts:upto(67, 62)
- amounts:upto(67, 63)
- amounts:upto(67, 64)
- amounts:upto(67, 65)
- amounts:upto(67, 66)
- amounts:upto(67, 67)

### amounts:upto(66, ?F2)

- amounts:upto(66, 1)
- amounts:upto(66, 2)
- amounts:upto(66, 3)
- amounts:upto(66, 4)
- amounts:upto(66, 5)
- amounts:upto(66, 6)
- amounts:upto(66, 7)
- amounts:upto(66, 8)
- amounts:upto(66, 9)
- amounts:upto(66, 10)
- amounts:upto(66, 11)
- amounts:upto(66, 12)
- amounts:upto(66, 13)
- amounts:upto(66, 14)
- amounts:upto(66, 15)
- amounts:upto(66, 16)
- amounts:upto(66, 17)
- amounts:upto(66, 18)
- amounts:upto(66, 19)
- amounts:upto(66, 20)
- amounts:upto(66, 21)
- amounts:upto(66, 22)
- amounts:upto(66, 23)
- amounts:upto(66, 24)
- amounts:upto(66, 25)
- amounts:upto(66, 26)
- amounts:upto(66, 27)
- amounts:upto(66, 28)
- amounts:upto(66, 29)
- amounts:upto(66, 30)
- amounts:upto(66, 31)
- amounts:upto(66, 32)
- amounts:upto(66, 33)
- amounts:upto(66, 34)
- amounts:upto(66, 35)
- amounts:upto(66, 36)
- amounts:upto(66, 37)
- amounts:upto(66, 38)
- amounts:upto(66, 39)
- amounts:upto(66, 40)
- amounts:upto(66, 41)
- amounts:upto(66, 42)
- amounts:upto(66, 43)
- amounts:upto(66, 44)
- amounts:upto(66, 45)
- amounts:upto(66, 46)
- amounts:upto(66, 47)
- amounts:upto(66, 48)
- amounts:upto(66, 49)
- amounts:upto(66, 50)
- amounts:upto(66, 51)
- amounts:upto(66, 52)
- amounts:upto(66, 53)
- amounts:upto(66, 54)
- amounts:upto(66, 55)
- amounts:upto(66, 56)
- amounts:upto(66, 57)
- amounts:upto(66, 58)
- amounts:upto(66, 59)
- amounts:upto(66, 60)
- amounts:upto(66, 61)
- amounts:upto(66, 62)
- amounts:upto(66, 63)
- amounts:upto(66, 64)
- amounts:upto(66, 65)
- amounts:upto(66, 66)

### amounts:upto(65, ?G2)

- amounts:upto(65, 1)
- amounts:upto(65, 2)
- amounts:upto(65, 3)
- amounts:upto(65, 4)
- amounts:upto(65, 5)
- amounts:upto(65, 6)
- amounts:upto(65, 7)
- amounts:upto(65, 8)
- amounts:upto(65, 9)
- amounts:upto(65, 10)
- amounts:upto(65, 11)
- amounts:upto(65, 12)
- amounts:upto(65, 13)
- amounts:upto(65, 14)
- amounts:upto(65, 15)
- amounts:upto(65, 16)
- amounts:upto(65, 17)
- amounts:upto(65, 18)
- amounts:upto(65, 19)
- amounts:upto(65, 20)
- amounts:upto(65, 21)
- amounts:upto(65, 22)
- amounts:upto(65, 23)
- amounts:upto(65, 24)
- amounts:upto(65, 25)
- amounts:upto(65, 26)
- amounts:upto(65, 27)
- amounts:upto(65, 28)
- amounts:upto(65, 29)
- amounts:upto(65, 30)
- amounts:upto(65, 31)
- amounts:upto(65, 32)
- amounts:upto(65, 33)
- amounts:upto(65, 34)
- amounts:upto(65, 35)
- amounts:upto(65, 36)
- amounts:upto(65, 37)
- amounts:upto(65, 38)
- amounts:upto(65, 39)
- amounts:upto(65, 40)
- amounts:upto(65, 41)
- amounts:upto(65, 42)
- amounts:upto(65, 43)
- amounts:upto(65, 44)
- amounts:upto(65, 45)
- amounts:upto(65, 46)
- amounts:upto(65, 47)
- amounts:upto(65, 48)
- amounts:upto(65, 49)
- amounts:upto(65, 50)
- amounts:upto(65, 51)
- amounts:upto(65, 52)
- amounts:upto(65, 53)
- amounts:upto(65, 54)
- amounts:upto(65, 55)
- amounts:upto(65, 56)
- amounts:upto(65, 57)
- amounts:upto(65, 58)
- amounts:upto(65, 59)
- amounts:upto(65, 60)
- amounts:upto(65, 61)
- amounts:upto(65, 62)
- amounts:upto(65, 63)
- amounts:upto(65, 64)
- amounts:upto(65, 65)

### amounts:upto(64, ?H2)

- amounts:upto(64, 1)
- amounts:upto(64, 2)
- amounts:upto(64, 3)
- amounts:upto(64, 4)
- amounts:upto(64, 5)
- amounts:upto(64, 6)
- amounts:upto(64, 7)
- amounts:upto(64, 8)
- amounts:upto(64, 9)
- amounts:upto(64, 10)
- amounts:upto(64, 11)
- amounts:upto(64, 12)
- amounts:upto(64, 13)
- amounts:upto(64, 14)
- amounts:upto(64, 15)
- amounts:upto(64, 16)
- amounts:upto(64, 17)
- amounts:upto(64, 18)
- amounts:upto(64, 19)
- amounts:upto(64, 20)
- amounts:upto(64, 21)
- amounts:upto(64, 22)
- amounts:upto(64, 23)
- amounts:upto(64, 24)
- amounts:upto(64, 25)
- amounts:upto(64, 26)
- amounts:upto(64, 27)
- amounts:upto(64, 28)
- amounts:upto(64, 29)
- amounts:upto(64, 30)
- amounts:upto(64, 31)
- amounts:upto(64, 32)
- amounts:upto(64, 33)
- amounts:upto(64, 34)
- amounts:upto(64, 35)
- amounts:upto(64, 36)
- amounts:upto(64, 37)
- amounts:upto(64, 38)
- amounts:upto(64, 39)
- amounts:upto(64, 40)
- amounts:upto(64, 41)
- amounts:upto(64, 42)
- amounts:upto(64, 43)
- amounts:upto(64, 44)
- amounts:upto(64, 45)
- amounts:upto(64, 46)
- amounts:upto(64, 47)
- amounts:upto(64, 48)
- amounts:upto(64, 49)
- amounts:upto(64, 50)
- amounts:upto(64, 51)
- amounts:upto(64, 52)
- amounts:upto(64, 53)
- amounts:upto(64, 54)
- amounts:upto(64, 55)
- amounts:upto(64, 56)
- amounts:upto(64, 57)
- amounts:upto(64, 58)
- amounts:upto(64, 59)
- amounts:upto(64, 60)
- amounts:upto(64, 61)
- amounts:upto(64, 62)
- amounts:upto(64, 63)
- amounts:upto(64, 64)

### amounts:upto(63, ?I2)

- amounts:upto(63, 1)
- amounts:upto(63, 2)
- amounts:upto(63, 3)
- amounts:upto(63, 4)
- amounts:upto(63, 5)
- amounts:upto(63, 6)
- amounts:upto(63, 7)
- amounts:upto(63, 8)
- amounts:upto(63, 9)
- amounts:upto(63, 10)
- amounts:upto(63, 11)
- amounts:upto(63, 12)
- amounts:upto(63, 13)
- amounts:upto(63, 14)
- amounts:upto(63, 15)
- amounts:upto(63, 16)
- amounts:upto(63, 17)
- amounts:upto(63, 18)
- amounts:upto(63, 19)
- amounts:upto(63, 20)
- amounts:upto(63, 21)
- amounts:upto(63, 22)
- amounts:upto(63, 23)
- amounts:upto(63, 24)
- amounts:upto(63, 25)
- amounts:upto(63, 26)
- amounts:upto(63, 27)
- amounts:upto(63, 28)
- amounts:upto(63, 29)
- amounts:upto(63, 30)
- amounts:upto(63, 31)
- amounts:upto(63, 32)
- amounts:upto(63, 33)
- amounts:upto(63, 34)
- amounts:upto(63, 35)
- amounts:upto(63, 36)
- amounts:upto(63, 37)
- amounts:upto(63, 38)
- amounts:upto(63, 39)
- amounts:upto(63, 40)
- amounts:upto(63, 41)
- amounts:upto(63, 42)
- amounts:upto(63, 43)
- amounts:upto(63, 44)
- amounts:upto(63, 45)
- amounts:upto(63, 46)
- amounts:upto(63, 47)
- amounts:upto(63, 48)
- amounts:upto(63, 49)
- amounts:upto(63, 50)
- amounts:upto(63, 51)
- amounts:upto(63, 52)
- amounts:upto(63, 53)
- amounts:upto(63, 54)
- amounts:upto(63, 55)
- amounts:upto(63, 56)
- amounts:upto(63, 57)
- amounts:upto(63, 58)
- amounts:upto(63, 59)
- amounts:upto(63, 60)
- amounts:upto(63, 61)
- amounts:upto(63, 62)
- amounts:upto(63, 63)

### amounts:upto(62, ?J2)

- amounts:upto(62, 1)
- amounts:upto(62, 2)
- amounts:upto(62, 3)
- amounts:upto(62, 4)
- amounts:upto(62, 5)
- amounts:upto(62, 6)
- amounts:upto(62, 7)
- amounts:upto(62, 8)
- amounts:upto(62, 9)
- amounts:upto(62, 10)
- amounts:upto(62, 11)
- amounts:upto(62, 12)
- amounts:upto(62, 13)
- amounts:upto(62, 14)
- amounts:upto(62, 15)
- amounts:upto(62, 16)
- amounts:upto(62, 17)
- amounts:upto(62, 18)
- amounts:upto(62, 19)
- amounts:upto(62, 20)
- amounts:upto(62, 21)
- amounts:upto(62, 22)
- amounts:upto(62, 23)
- amounts:upto(62, 24)
- amounts:upto(62, 25)
- amounts:upto(62, 26)
- amounts:upto(62, 27)
- amounts:upto(62, 28)
- amounts:upto(62, 29)
- amounts:upto(62, 30)
- amounts:upto(62, 31)
- amounts:upto(62, 32)
- amounts:upto(62, 33)
- amounts:upto(62, 34)
- amounts:upto(62, 35)
- amounts:upto(62, 36)
- amounts:upto(62, 37)
- amounts:upto(62, 38)
- amounts:upto(62, 39)
- amounts:upto(62, 40)
- amounts:upto(62, 41)
- amounts:upto(62, 42)
- amounts:upto(62, 43)
- amounts:upto(62, 44)
- amounts:upto(62, 45)
- amounts:upto(62, 46)
- amounts:upto(62, 47)
- amounts:upto(62, 48)
- amounts:upto(62, 49)
- amounts:upto(62, 50)
- amounts:upto(62, 51)
- amounts:upto(62, 52)
- amounts:upto(62, 53)
- amounts:upto(62, 54)
- amounts:upto(62, 55)
- amounts:upto(62, 56)
- amounts:upto(62, 57)
- amounts:upto(62, 58)
- amounts:upto(62, 59)
- amounts:upto(62, 60)
- amounts:upto(62, 61)
- amounts:upto(62, 62)

### amounts:upto(61, ?K2)

- amounts:upto(61, 1)
- amounts:upto(61, 2)
- amounts:upto(61, 3)
- amounts:upto(61, 4)
- amounts:upto(61, 5)
- amounts:upto(61, 6)
- amounts:upto(61, 7)
- amounts:upto(61, 8)
- amounts:upto(61, 9)
- amounts:upto(61, 10)
- amounts:upto(61, 11)
- amounts:upto(61, 12)
- amounts:upto(61, 13)
- amounts:upto(61, 14)
- amounts:upto(61, 15)
- amounts:upto(61, 16)
- amounts:upto(61, 17)
- amounts:upto(61, 18)
- amounts:upto(61, 19)
- amounts:upto(61, 20)
- amounts:upto(61, 21)
- amounts:upto(61, 22)
- amounts:upto(61, 23)
- amounts:upto(61, 24)
- amounts:upto(61, 25)
- amounts:upto(61, 26)
- amounts:upto(61, 27)
- amounts:upto(61, 28)
- amounts:upto(61, 29)
- amounts:upto(61, 30)
- amounts:upto(61, 31)
- amounts:upto(61, 32)
- amounts:upto(61, 33)
- amounts:upto(61, 34)
- amounts:upto(61, 35)
- amounts:upto(61, 36)
- amounts:upto(61, 37)
- amounts:upto(61, 38)
- amounts:upto(61, 39)
- amounts:upto(61, 40)
- amounts:upto(61, 41)
- amounts:upto(61, 42)
- amounts:upto(61, 43)
- amounts:upto(61, 44)
- amounts:upto(61, 45)
- amounts:upto(61, 46)
- amounts:upto(61, 47)
- amounts:upto(61, 48)
- amounts:upto(61, 49)
- amounts:upto(61, 50)
- amounts:upto(61, 51)
- amounts:upto(61, 52)
- amounts:upto(61, 53)
- amounts:upto(61, 54)
- amounts:upto(61, 55)
- amounts:upto(61, 56)
- amounts:upto(61, 57)
- amounts:upto(61, 58)
- amounts:upto(61, 59)
- amounts:upto(61, 60)
- amounts:upto(61, 61)

### amounts:upto(60, ?L2)

- amounts:upto(60, 1)
- amounts:upto(60, 2)
- amounts:upto(60, 3)
- amounts:upto(60, 4)
- amounts:upto(60, 5)
- amounts:upto(60, 6)
- amounts:upto(60, 7)
- amounts:upto(60, 8)
- amounts:upto(60, 9)
- amounts:upto(60, 10)
- amounts:upto(60, 11)
- amounts:upto(60, 12)
- amounts:upto(60, 13)
- amounts:upto(60, 14)
- amounts:upto(60, 15)
- amounts:upto(60, 16)
- amounts:upto(60, 17)
- amounts:upto(60, 18)
- amounts:upto(60, 19)
- amounts:upto(60, 20)
- amounts:upto(60, 21)
- amounts:upto(60, 22)
- amounts:upto(60, 23)
- amounts:upto(60, 24)
- amounts:upto(60, 25)
- amounts:upto(60, 26)
- amounts:upto(60, 27)
- amounts:upto(60, 28)
- amounts:upto(60, 29)
- amounts:upto(60, 30)
- amounts:upto(60, 31)
- amounts:upto(60, 32)
- amounts:upto(60, 33)
- amounts:upto(60, 34)
- amounts:upto(60, 35)
- amounts:upto(60, 36)
- amounts:upto(60, 37)
- amounts:upto(60, 38)
- amounts:upto(60, 39)
- amounts:upto(60, 40)
- amounts:upto(60, 41)
- amounts:upto(60, 42)
- amounts:upto(60, 43)
- amounts:upto(60, 44)
- amounts:upto(60, 45)
- amounts:upto(60, 46)
- amounts:upto(60, 47)
- amounts:upto(60, 48)
- amounts:upto(60, 49)
- amounts:upto(60, 50)
- amounts:upto(60, 51)
- amounts:upto(60, 52)
- amounts:upto(60, 53)
- amounts:upto(60, 54)
- amounts:upto(60, 55)
- amounts:upto(60, 56)
- amounts:upto(60, 57)
- amounts:upto(60, 58)
- amounts:upto(60, 59)
- amounts:upto(60, 60)

### amounts:upto(59, ?M2)

- amounts:upto(59, 1)
- amounts:upto(59, 2)
- amounts:upto(59, 3)
- amounts:upto(59, 4)
- amounts:upto(59, 5)
- amounts:upto(59, 6)
- amounts:upto(59, 7)
- amounts:upto(59, 8)
- amounts:upto(59, 9)
- amounts:upto(59, 10)
- amounts:upto(59, 11)
- amounts:upto(59, 12)
- amounts:upto(59, 13)
- amounts:upto(59, 14)
- amounts:upto(59, 15)
- amounts:upto(59, 16)
- amounts:upto(59, 17)
- amounts:upto(59, 18)
- amounts:upto(59, 19)
- amounts:upto(59, 20)
- amounts:upto(59, 21)
- amounts:upto(59, 22)
- amounts:upto(59, 23)
- amounts:upto(59, 24)
- amounts:upto(59, 25)
- amounts:upto(59, 26)
- amounts:upto(59, 27)
- amounts:upto(59, 28)
- amounts:upto(59, 29)
- amounts:upto(59, 30)
- amounts:upto(59, 31)
- amounts:upto(59, 32)
- amounts:upto(59, 33)
- amounts:upto(59, 34)
- amounts:upto(59, 35)
- amounts:upto(59, 36)
- amounts:upto(59, 37)
- amounts:upto(59, 38)
- amounts:upto(59, 39)
- amounts:upto(59, 40)
- amounts:upto(59, 41)
- amounts:upto(59, 42)
- amounts:upto(59, 43)
- amounts:upto(59, 44)
- amounts:upto(59, 45)
- amounts:upto(59, 46)
- amounts:upto(59, 47)
- amounts:upto(59, 48)
- amounts:upto(59, 49)
- amounts:upto(59, 50)
- amounts:upto(59, 51)
- amounts:upto(59, 52)
- amounts:upto(59, 53)
- amounts:upto(59, 54)
- amounts:upto(59, 55)
- amounts:upto(59, 56)
- amounts:upto(59, 57)
- amounts:upto(59, 58)
- amounts:upto(59, 59)

### amounts:upto(58, ?N2)

- amounts:upto(58, 1)
- amounts:upto(58, 2)
- amounts:upto(58, 3)
- amounts:upto(58, 4)
- amounts:upto(58, 5)
- amounts:upto(58, 6)
- amounts:upto(58, 7)
- amounts:upto(58, 8)
- amounts:upto(58, 9)
- amounts:upto(58, 10)
- amounts:upto(58, 11)
- amounts:upto(58, 12)
- amounts:upto(58, 13)
- amounts:upto(58, 14)
- amounts:upto(58, 15)
- amounts:upto(58, 16)
- amounts:upto(58, 17)
- amounts:upto(58, 18)
- amounts:upto(58, 19)
- amounts:upto(58, 20)
- amounts:upto(58, 21)
- amounts:upto(58, 22)
- amounts:upto(58, 23)
- amounts:upto(58, 24)
- amounts:upto(58, 25)
- amounts:upto(58, 26)
- amounts:upto(58, 27)
- amounts:upto(58, 28)
- amounts:upto(58, 29)
- amounts:upto(58, 30)
- amounts:upto(58, 31)
- amounts:upto(58, 32)
- amounts:upto(58, 33)
- amounts:upto(58, 34)
- amounts:upto(58, 35)
- amounts:upto(58, 36)
- amounts:upto(58, 37)
- amounts:upto(58, 38)
- amounts:upto(58, 39)
- amounts:upto(58, 40)
- amounts:upto(58, 41)
- amounts:upto(58, 42)
- amounts:upto(58, 43)
- amounts:upto(58, 44)
- amounts:upto(58, 45)
- amounts:upto(58, 46)
- amounts:upto(58, 47)
- amounts:upto(58, 48)
- amounts:upto(58, 49)
- amounts:upto(58, 50)
- amounts:upto(58, 51)
- amounts:upto(58, 52)
- amounts:upto(58, 53)
- amounts:upto(58, 54)
- amounts:upto(58, 55)
- amounts:upto(58, 56)
- amounts:upto(58, 57)
- amounts:upto(58, 58)

### amounts:upto(57, ?O2)

- amounts:upto(57, 1)
- amounts:upto(57, 2)
- amounts:upto(57, 3)
- amounts:upto(57, 4)
- amounts:upto(57, 5)
- amounts:upto(57, 6)
- amounts:upto(57, 7)
- amounts:upto(57, 8)
- amounts:upto(57, 9)
- amounts:upto(57, 10)
- amounts:upto(57, 11)
- amounts:upto(57, 12)
- amounts:upto(57, 13)
- amounts:upto(57, 14)
- amounts:upto(57, 15)
- amounts:upto(57, 16)
- amounts:upto(57, 17)
- amounts:upto(57, 18)
- amounts:upto(57, 19)
- amounts:upto(57, 20)
- amounts:upto(57, 21)
- amounts:upto(57, 22)
- amounts:upto(57, 23)
- amounts:upto(57, 24)
- amounts:upto(57, 25)
- amounts:upto(57, 26)
- amounts:upto(57, 27)
- amounts:upto(57, 28)
- amounts:upto(57, 29)
- amounts:upto(57, 30)
- amounts:upto(57, 31)
- amounts:upto(57, 32)
- amounts:upto(57, 33)
- amounts:upto(57, 34)
- amounts:upto(57, 35)
- amounts:upto(57, 36)
- amounts:upto(57, 37)
- amounts:upto(57, 38)
- amounts:upto(57, 39)
- amounts:upto(57, 40)
- amounts:upto(57, 41)
- amounts:upto(57, 42)
- amounts:upto(57, 43)
- amounts:upto(57, 44)
- amounts:upto(57, 45)
- amounts:upto(57, 46)
- amounts:upto(57, 47)
- amounts:upto(57, 48)
- amounts:upto(57, 49)
- amounts:upto(57, 50)
- amounts:upto(57, 51)
- amounts:upto(57, 52)
- amounts:upto(57, 53)
- amounts:upto(57, 54)
- amounts:upto(57, 55)
- amounts:upto(57, 56)
- amounts:upto(57, 57)

### amounts:upto(56, ?P2)

- amounts:upto(56, 1)
- amounts:upto(56, 2)
- amounts:upto(56, 3)
- amounts:upto(56, 4)
- amounts:upto(56, 5)
- amounts:upto(56, 6)
- amounts:upto(56, 7)
- amounts:upto(56, 8)
- amounts:upto(56, 9)
- amounts:upto(56, 10)
- amounts:upto(56, 11)
- amounts:upto(56, 12)
- amounts:upto(56, 13)
- amounts:upto(56, 14)
- amounts:upto(56, 15)
- amounts:upto(56, 16)
- amounts:upto(56, 17)
- amounts:upto(56, 18)
- amounts:upto(56, 19)
- amounts:upto(56, 20)
- amounts:upto(56, 21)
- amounts:upto(56, 22)
- amounts:upto(56, 23)
- amounts:upto(56, 24)
- amounts:upto(56, 25)
- amounts:upto(56, 26)
- amounts:upto(56, 27)
- amounts:upto(56, 28)
- amounts:upto(56, 29)
- amounts:upto(56, 30)
- amounts:upto(56, 31)
- amounts:upto(56, 32)
- amounts:upto(56, 33)
- amounts:upto(56, 34)
- amounts:upto(56, 35)
- amounts:upto(56, 36)
- amounts:upto(56, 37)
- amounts:upto(56, 38)
- amounts:upto(56, 39)
- amounts:upto(56, 40)
- amounts:upto(56, 41)
- amounts:upto(56, 42)
- amounts:upto(56, 43)
- amounts:upto(56, 44)
- amounts:upto(56, 45)
- amounts:upto(56, 46)
- amounts:upto(56, 47)
- amounts:upto(56, 48)
- amounts:upto(56, 49)
- amounts:upto(56, 50)
- amounts:upto(56, 51)
- amounts:upto(56, 52)
- amounts:upto(56, 53)
- amounts:upto(56, 54)
- amounts:upto(56, 55)
- amounts:upto(56, 56)

### amounts:upto(55, ?Q2)

- amounts:upto(55, 1)
- amounts:upto(55, 2)
- amounts:upto(55, 3)
- amounts:upto(55, 4)
- amounts:upto(55, 5)
- amounts:upto(55, 6)
- amounts:upto(55, 7)
- amounts:upto(55, 8)
- amounts:upto(55, 9)
- amounts:upto(55, 10)
- amounts:upto(55, 11)
- amounts:upto(55, 12)
- amounts:upto(55, 13)
- amounts:upto(55, 14)
- amounts:upto(55, 15)
- amounts:upto(55, 16)
- amounts:upto(55, 17)
- amounts:upto(55, 18)
- amounts:upto(55, 19)
- amounts:upto(55, 20)
- amounts:upto(55, 21)
- amounts:upto(55, 22)
- amounts:upto(55, 23)
- amounts:upto(55, 24)
- amounts:upto(55, 25)
- amounts:upto(55, 26)
- amounts:upto(55, 27)
- amounts:upto(55, 28)
- amounts:upto(55, 29)
- amounts:upto(55, 30)
- amounts:upto(55, 31)
- amounts:upto(55, 32)
- amounts:upto(55, 33)
- amounts:upto(55, 34)
- amounts:upto(55, 35)
- amounts:upto(55, 36)
- amounts:upto(55, 37)
- amounts:upto(55, 38)
- amounts:upto(55, 39)
- amounts:upto(55, 40)
- amounts:upto(55, 41)
- amounts:upto(55, 42)
- amounts:upto(55, 43)
- amounts:upto(55, 44)
- amounts:upto(55, 45)
- amounts:upto(55, 46)
- amounts:upto(55, 47)
- amounts:upto(55, 48)
- amounts:upto(55, 49)
- amounts:upto(55, 50)
- amounts:upto(55, 51)
- amounts:upto(55, 52)
- amounts:upto(55, 53)
- amounts:upto(55, 54)
- amounts:upto(55, 55)

### amounts:upto(54, ?R2)

- amounts:upto(54, 1)
- amounts:upto(54, 2)
- amounts:upto(54, 3)
- amounts:upto(54, 4)
- amounts:upto(54, 5)
- amounts:upto(54, 6)
- amounts:upto(54, 7)
- amounts:upto(54, 8)
- amounts:upto(54, 9)
- amounts:upto(54, 10)
- amounts:upto(54, 11)
- amounts:upto(54, 12)
- amounts:upto(54, 13)
- amounts:upto(54, 14)
- amounts:upto(54, 15)
- amounts:upto(54, 16)
- amounts:upto(54, 17)
- amounts:upto(54, 18)
- amounts:upto(54, 19)
- amounts:upto(54, 20)
- amounts:upto(54, 21)
- amounts:upto(54, 22)
- amounts:upto(54, 23)
- amounts:upto(54, 24)
- amounts:upto(54, 25)
- amounts:upto(54, 26)
- amounts:upto(54, 27)
- amounts:upto(54, 28)
- amounts:upto(54, 29)
- amounts:upto(54, 30)
- amounts:upto(54, 31)
- amounts:upto(54, 32)
- amounts:upto(54, 33)
- amounts:upto(54, 34)
- amounts:upto(54, 35)
- amounts:upto(54, 36)
- amounts:upto(54, 37)
- amounts:upto(54, 38)
- amounts:upto(54, 39)
- amounts:upto(54, 40)
- amounts:upto(54, 41)
- amounts:upto(54, 42)
- amounts:upto(54, 43)
- amounts:upto(54, 44)
- amounts:upto(54, 45)
- amounts:upto(54, 46)
- amounts:upto(54, 47)
- amounts:upto(54, 48)
- amounts:upto(54, 49)
- amounts:upto(54, 50)
- amounts:upto(54, 51)
- amounts:upto(54, 52)
- amounts:upto(54, 53)
- amounts:upto(54, 54)

### amounts:upto(53, ?S2)

- amounts:upto(53, 1)
- amounts:upto(53, 2)
- amounts:upto(53, 3)
- amounts:upto(53, 4)
- amounts:upto(53, 5)
- amounts:upto(53, 6)
- amounts:upto(53, 7)
- amounts:upto(53, 8)
- amounts:upto(53, 9)
- amounts:upto(53, 10)
- amounts:upto(53, 11)
- amounts:upto(53, 12)
- amounts:upto(53, 13)
- amounts:upto(53, 14)
- amounts:upto(53, 15)
- amounts:upto(53, 16)
- amounts:upto(53, 17)
- amounts:upto(53, 18)
- amounts:upto(53, 19)
- amounts:upto(53, 20)
- amounts:upto(53, 21)
- amounts:upto(53, 22)
- amounts:upto(53, 23)
- amounts:upto(53, 24)
- amounts:upto(53, 25)
- amounts:upto(53, 26)
- amounts:upto(53, 27)
- amounts:upto(53, 28)
- amounts:upto(53, 29)
- amounts:upto(53, 30)
- amounts:upto(53, 31)
- amounts:upto(53, 32)
- amounts:upto(53, 33)
- amounts:upto(53, 34)
- amounts:upto(53, 35)
- amounts:upto(53, 36)
- amounts:upto(53, 37)
- amounts:upto(53, 38)
- amounts:upto(53, 39)
- amounts:upto(53, 40)
- amounts:upto(53, 41)
- amounts:upto(53, 42)
- amounts:upto(53, 43)
- amounts:upto(53, 44)
- amounts:upto(53, 45)
- amounts:upto(53, 46)
- amounts:upto(53, 47)
- amounts:upto(53, 48)
- amounts:upto(53, 49)
- amounts:upto(53, 50)
- amounts:upto(53, 51)
- amounts:upto(53, 52)
- amounts:upto(53, 53)

### amounts:upto(52, ?T2)

- amounts:upto(52, 1)
- amounts:upto(52, 2)
- amounts:upto(52, 3)
- amounts:upto(52, 4)
- amounts:upto(52, 5)
- amounts:upto(52, 6)
- amounts:upto(52, 7)
- amounts:upto(52, 8)
- amounts:upto(52, 9)
- amounts:upto(52, 10)
- amounts:upto(52, 11)
- amounts:upto(52, 12)
- amounts:upto(52, 13)
- amounts:upto(52, 14)
- amounts:upto(52, 15)
- amounts:upto(52, 16)
- amounts:upto(52, 17)
- amounts:upto(52, 18)
- amounts:upto(52, 19)
- amounts:upto(52, 20)
- amounts:upto(52, 21)
- amounts:upto(52, 22)
- amounts:upto(52, 23)
- amounts:upto(52, 24)
- amounts:upto(52, 25)
- amounts:upto(52, 26)
- amounts:upto(52, 27)
- amounts:upto(52, 28)
- amounts:upto(52, 29)
- amounts:upto(52, 30)
- amounts:upto(52, 31)
- amounts:upto(52, 32)
- amounts:upto(52, 33)
- amounts:upto(52, 34)
- amounts:upto(52, 35)
- amounts:upto(52, 36)
- amounts:upto(52, 37)
- amounts:upto(52, 38)
- amounts:upto(52, 39)
- amounts:upto(52, 40)
- amounts:upto(52, 41)
- amounts:upto(52, 42)
- amounts:upto(52, 43)
- amounts:upto(52, 44)
- amounts:upto(52, 45)
- amounts:upto(52, 46)
- amounts:upto(52, 47)
- amounts:upto(52, 48)
- amounts:upto(52, 49)
- amounts:upto(52, 50)
- amounts:upto(52, 51)
- amounts:upto(52, 52)

### amounts:upto(51, ?U2)

- amounts:upto(51, 1)
- amounts:upto(51, 2)
- amounts:upto(51, 3)
- amounts:upto(51, 4)
- amounts:upto(51, 5)
- amounts:upto(51, 6)
- amounts:upto(51, 7)
- amounts:upto(51, 8)
- amounts:upto(51, 9)
- amounts:upto(51, 10)
- amounts:upto(51, 11)
- amounts:upto(51, 12)
- amounts:upto(51, 13)
- amounts:upto(51, 14)
- amounts:upto(51, 15)
- amounts:upto(51, 16)
- amounts:upto(51, 17)
- amounts:upto(51, 18)
- amounts:upto(51, 19)
- amounts:upto(51, 20)
- amounts:upto(51, 21)
- amounts:upto(51, 22)
- amounts:upto(51, 23)
- amounts:upto(51, 24)
- amounts:upto(51, 25)
- amounts:upto(51, 26)
- amounts:upto(51, 27)
- amounts:upto(51, 28)
- amounts:upto(51, 29)
- amounts:upto(51, 30)
- amounts:upto(51, 31)
- amounts:upto(51, 32)
- amounts:upto(51, 33)
- amounts:upto(51, 34)
- amounts:upto(51, 35)
- amounts:upto(51, 36)
- amounts:upto(51, 37)
- amounts:upto(51, 38)
- amounts:upto(51, 39)
- amounts:upto(51, 40)
- amounts:upto(51, 41)
- amounts:upto(51, 42)
- amounts:upto(51, 43)
- amounts:upto(51, 44)
- amounts:upto(51, 45)
- amounts:upto(51, 46)
- amounts:upto(51, 47)
- amounts:upto(51, 48)
- amounts:upto(51, 49)
- amounts:upto(51, 50)
- amounts:upto(51, 51)

### amounts:upto(50, ?V2)

- amounts:upto(50, 1)
- amounts:upto(50, 2)
- amounts:upto(50, 3)
- amounts:upto(50, 4)
- amounts:upto(50, 5)
- amounts:upto(50, 6)
- amounts:upto(50, 7)
- amounts:upto(50, 8)
- amounts:upto(50, 9)
- amounts:upto(50, 10)
- amounts:upto(50, 11)
- amounts:upto(50, 12)
- amounts:upto(50, 13)
- amounts:upto(50, 14)
- amounts:upto(50, 15)
- amounts:upto(50, 16)
- amounts:upto(50, 17)
- amounts:upto(50, 18)
- amounts:upto(50, 19)
- amounts:upto(50, 20)
- amounts:upto(50, 21)
- amounts:upto(50, 22)
- amounts:upto(50, 23)
- amounts:upto(50, 24)
- amounts:upto(50, 25)
- amounts:upto(50, 26)
- amounts:upto(50, 27)
- amounts:upto(50, 28)
- amounts:upto(50, 29)
- amounts:upto(50, 30)
- amounts:upto(50, 31)
- amounts:upto(50, 32)
- amounts:upto(50, 33)
- amounts:upto(50, 34)
- amounts:upto(50, 35)
- amounts:upto(50, 36)
- amounts:upto(50, 37)
- amounts:upto(50, 38)
- amounts:upto(50, 39)
- amounts:upto(50, 40)
- amounts:upto(50, 41)
- amounts:upto(50, 42)
- amounts:upto(50, 43)
- amounts:upto(50, 44)
- amounts:upto(50, 45)
- amounts:upto(50, 46)
- amounts:upto(50, 47)
- amounts:upto(50, 48)
- amounts:upto(50, 49)
- amounts:upto(50, 50)

### amounts:upto(49, ?W2)

- amounts:upto(49, 1)
- amounts:upto(49, 2)
- amounts:upto(49, 3)
- amounts:upto(49, 4)
- amounts:upto(49, 5)
- amounts:upto(49, 6)
- amounts:upto(49, 7)
- amounts:upto(49, 8)
- amounts:upto(49, 9)
- amounts:upto(49, 10)
- amounts:upto(49, 11)
- amounts:upto(49, 12)
- amounts:upto(49, 13)
- amounts:upto(49, 14)
- amounts:upto(49, 15)
- amounts:upto(49, 16)
- amounts:upto(49, 17)
- amounts:upto(49, 18)
- amounts:upto(49, 19)
- amounts:upto(49, 20)
- amounts:upto(49, 21)
- amounts:upto(49, 22)
- amounts:upto(49, 23)
- amounts:upto(49, 24)
- amounts:upto(49, 25)
- amounts:upto(49, 26)
- amounts:upto(49, 27)
- amounts:upto(49, 28)
- amounts:upto(49, 29)
- amounts:upto(49, 30)
- amounts:upto(49, 31)
- amounts:upto(49, 32)
- amounts:upto(49, 33)
- amounts:upto(49, 34)
- amounts:upto(49, 35)
- amounts:upto(49, 36)
- amounts:upto(49, 37)
- amounts:upto(49, 38)
- amounts:upto(49, 39)
- amounts:upto(49, 40)
- amounts:upto(49, 41)
- amounts:upto(49, 42)
- amounts:upto(49, 43)
- amounts:upto(49, 44)
- amounts:upto(49, 45)
- amounts:upto(49, 46)
- amounts:upto(49, 47)
- amounts:upto(49, 48)
- amounts:upto(49, 49)

### amounts:upto(48, ?X2)

- amounts:upto(48, 1)
- amounts:upto(48, 2)
- amounts:upto(48, 3)
- amounts:upto(48, 4)
- amounts:upto(48, 5)
- amounts:upto(48, 6)
- amounts:upto(48, 7)
- amounts:upto(48, 8)
- amounts:upto(48, 9)
- amounts:upto(48, 10)
- amounts:upto(48, 11)
- amounts:upto(48, 12)
- amounts:upto(48, 13)
- amounts:upto(48, 14)
- amounts:upto(48, 15)
- amounts:upto(48, 16)
- amounts:upto(48, 17)
- amounts:upto(48, 18)
- amounts:upto(48, 19)
- amounts:upto(48, 20)
- amounts:upto(48, 21)
- amounts:upto(48, 22)
- amounts:upto(48, 23)
- amounts:upto(48, 24)
- amounts:upto(48, 25)
- amounts:upto(48, 26)
- amounts:upto(48, 27)
- amounts:upto(48, 28)
- amounts:upto(48, 29)
- amounts:upto(48, 30)
- amounts:upto(48, 31)
- amounts:upto(48, 32)
- amounts:upto(48, 33)
- amounts:upto(48, 34)
- amounts:upto(48, 35)
- amounts:upto(48, 36)
- amounts:upto(48, 37)
- amounts:upto(48, 38)
- amounts:upto(48, 39)
- amounts:upto(48, 40)
- amounts:upto(48, 41)
- amounts:upto(48, 42)
- amounts:upto(48, 43)
- amounts:upto(48, 44)
- amounts:upto(48, 45)
- amounts:upto(48, 46)
- amounts:upto(48, 47)
- amounts:upto(48, 48)

### amounts:upto(47, ?Y2)

- amounts:upto(47, 1)
- amounts:upto(47, 2)
- amounts:upto(47, 3)
- amounts:upto(47, 4)
- amounts:upto(47, 5)
- amounts:upto(47, 6)
- amounts:upto(47, 7)
- amounts:upto(47, 8)
- amounts:upto(47, 9)
- amounts:upto(47, 10)
- amounts:upto(47, 11)
- amounts:upto(47, 12)
- amounts:upto(47, 13)
- amounts:upto(47, 14)
- amounts:upto(47, 15)
- amounts:upto(47, 16)
- amounts:upto(47, 17)
- amounts:upto(47, 18)
- amounts:upto(47, 19)
- amounts:upto(47, 20)
- amounts:upto(47, 21)
- amounts:upto(47, 22)
- amounts:upto(47, 23)
- amounts:upto(47, 24)
- amounts:upto(47, 25)
- amounts:upto(47, 26)
- amounts:upto(47, 27)
- amounts:upto(47, 28)
- amounts:upto(47, 29)
- amounts:upto(47, 30)
- amounts:upto(47, 31)
- amounts:upto(47, 32)
- amounts:upto(47, 33)
- amounts:upto(47, 34)
- amounts:upto(47, 35)
- amounts:upto(47, 36)
- amounts:upto(47, 37)
- amounts:upto(47, 38)
- amounts:upto(47, 39)
- amounts:upto(47, 40)
- amounts:upto(47, 41)
- amounts:upto(47, 42)
- amounts:upto(47, 43)
- amounts:upto(47, 44)
- amounts:upto(47, 45)
- amounts:upto(47, 46)
- amounts:upto(47, 47)

### amounts:upto(46, ?Z2)

- amounts:upto(46, 1)
- amounts:upto(46, 2)
- amounts:upto(46, 3)
- amounts:upto(46, 4)
- amounts:upto(46, 5)
- amounts:upto(46, 6)
- amounts:upto(46, 7)
- amounts:upto(46, 8)
- amounts:upto(46, 9)
- amounts:upto(46, 10)
- amounts:upto(46, 11)
- amounts:upto(46, 12)
- amounts:upto(46, 13)
- amounts:upto(46, 14)
- amounts:upto(46, 15)
- amounts:upto(46, 16)
- amounts:upto(46, 17)
- amounts:upto(46, 18)
- amounts:upto(46, 19)
- amounts:upto(46, 20)
- amounts:upto(46, 21)
- amounts:upto(46, 22)
- amounts:upto(46, 23)
- amounts:upto(46, 24)
- amounts:upto(46, 25)
- amounts:upto(46, 26)
- amounts:upto(46, 27)
- amounts:upto(46, 28)
- amounts:upto(46, 29)
- amounts:upto(46, 30)
- amounts:upto(46, 31)
- amounts:upto(46, 32)
- amounts:upto(46, 33)
- amounts:upto(46, 34)
- amounts:upto(46, 35)
- amounts:upto(46, 36)
- amounts:upto(46, 37)
- amounts:upto(46, 38)
- amounts:upto(46, 39)
- amounts:upto(46, 40)
- amounts:upto(46, 41)
- amounts:upto(46, 42)
- amounts:upto(46, 43)
- amounts:upto(46, 44)
- amounts:upto(46, 45)
- amounts:upto(46, 46)

### amounts:upto(45, ?A3)

- amounts:upto(45, 1)
- amounts:upto(45, 2)
- amounts:upto(45, 3)
- amounts:upto(45, 4)
- amounts:upto(45, 5)
- amounts:upto(45, 6)
- amounts:upto(45, 7)
- amounts:upto(45, 8)
- amounts:upto(45, 9)
- amounts:upto(45, 10)
- amounts:upto(45, 11)
- amounts:upto(45, 12)
- amounts:upto(45, 13)
- amounts:upto(45, 14)
- amounts:upto(45, 15)
- amounts:upto(45, 16)
- amounts:upto(45, 17)
- amounts:upto(45, 18)
- amounts:upto(45, 19)
- amounts:upto(45, 20)
- amounts:upto(45, 21)
- amounts:upto(45, 22)
- amounts:upto(45, 23)
- amounts:upto(45, 24)
- amounts:upto(45, 25)
- amounts:upto(45, 26)
- amounts:upto(45, 27)
- amounts:upto(45, 28)
- amounts:upto(45, 29)
- amounts:upto(45, 30)
- amounts:upto(45, 31)
- amounts:upto(45, 32)
- amounts:upto(45, 33)
- amounts:upto(45, 34)
- amounts:upto(45, 35)
- amounts:upto(45, 36)
- amounts:upto(45, 37)
- amounts:upto(45, 38)
- amounts:upto(45, 39)
- amounts:upto(45, 40)
- amounts:upto(45, 41)
- amounts:upto(45, 42)
- amounts:upto(45, 43)
- amounts:upto(45, 44)
- amounts:upto(45, 45)

### amounts:upto(44, ?B3)

- amounts:upto(44, 1)
- amounts:upto(44, 2)
- amounts:upto(44, 3)
- amounts:upto(44, 4)
- amounts:upto(44, 5)
- amounts:upto(44, 6)
- amounts:upto(44, 7)
- amounts:upto(44, 8)
- amounts:upto(44, 9)
- amounts:upto(44, 10)
- amounts:upto(44, 11)
- amounts:upto(44, 12)
- amounts:upto(44, 13)
- amounts:upto(44, 14)
- amounts:upto(44, 15)
- amounts:upto(44, 16)
- amounts:upto(44, 17)
- amounts:upto(44, 18)
- amounts:upto(44, 19)
- amounts:upto(44, 20)
- amounts:upto(44, 21)
- amounts:upto(44, 22)
- amounts:upto(44, 23)
- amounts:upto(44, 24)
- amounts:upto(44, 25)
- amounts:upto(44, 26)
- amounts:upto(44, 27)
- amounts:upto(44, 28)
- amounts:upto(44, 29)
- amounts:upto(44, 30)
- amounts:upto(44, 31)
- amounts:upto(44, 32)
- amounts:upto(44, 33)
- amounts:upto(44, 34)
- amounts:upto(44, 35)
- amounts:upto(44, 36)
- amounts:upto(44, 37)
- amounts:upto(44, 38)
- amounts:upto(44, 39)
- amounts:upto(44, 40)
- amounts:upto(44, 41)
- amounts:upto(44, 42)
- amounts:upto(44, 43)
- amounts:upto(44, 44)

### amounts:upto(43, ?C3)

- amounts:upto(43, 1)
- amounts:upto(43, 2)
- amounts:upto(43, 3)
- amounts:upto(43, 4)
- amounts:upto(43, 5)
- amounts:upto(43, 6)
- amounts:upto(43, 7)
- amounts:upto(43, 8)
- amounts:upto(43, 9)
- amounts:upto(43, 10)
- amounts:upto(43, 11)
- amounts:upto(43, 12)
- amounts:upto(43, 13)
- amounts:upto(43, 14)
- amounts:upto(43, 15)
- amounts:upto(43, 16)
- amounts:upto(43, 17)
- amounts:upto(43, 18)
- amounts:upto(43, 19)
- amounts:upto(43, 20)
- amounts:upto(43, 21)
- amounts:upto(43, 22)
- amounts:upto(43, 23)
- amounts:upto(43, 24)
- amounts:upto(43, 25)
- amounts:upto(43, 26)
- amounts:upto(43, 27)
- amounts:upto(43, 28)
- amounts:upto(43, 29)
- amounts:upto(43, 30)
- amounts:upto(43, 31)
- amounts:upto(43, 32)
- amounts:upto(43, 33)
- amounts:upto(43, 34)
- amounts:upto(43, 35)
- amounts:upto(43, 36)
- amounts:upto(43, 37)
- amounts:upto(43, 38)
- amounts:upto(43, 39)
- amounts:upto(43, 40)
- amounts:upto(43, 41)
- amounts:upto(43, 42)
- amounts:upto(43, 43)

### amounts:upto(42, ?D3)

- amounts:upto(42, 1)
- amounts:upto(42, 2)
- amounts:upto(42, 3)
- amounts:upto(42, 4)
- amounts:upto(42, 5)
- amounts:upto(42, 6)
- amounts:upto(42, 7)
- amounts:upto(42, 8)
- amounts:upto(42, 9)
- amounts:upto(42, 10)
- amounts:upto(42, 11)
- amounts:upto(42, 12)
- amounts:upto(42, 13)
- amounts:upto(42, 14)
- amounts:upto(42, 15)
- amounts:upto(42, 16)
- amounts:upto(42, 17)
- amounts:upto(42, 18)
- amounts:upto(42, 19)
- amounts:upto(42, 20)
- amounts:upto(42, 21)
- amounts:upto(42, 22)
- amounts:upto(42, 23)
- amounts:upto(42, 24)
- amounts:upto(42, 25)
- amounts:upto(42, 26)
- amounts:upto(42, 27)
- amounts:upto(42, 28)
- amounts:upto(42, 29)
- amounts:upto(42, 30)
- amounts:upto(42, 31)
- amounts:upto(42, 32)
- amounts:upto(42, 33)
- amounts:upto(42, 34)
- amounts:upto(42, 35)
- amounts:upto(42, 36)
- amounts:upto(42, 37)
- amounts:upto(42, 38)
- amounts:upto(42, 39)
- amounts:upto(42, 40)
- amounts:upto(42, 41)
- amounts:upto(42, 42)

### amounts:upto(41, ?E3)

- amounts:upto(41, 1)
- amounts:upto(41, 2)
- amounts:upto(41, 3)
- amounts:upto(41, 4)
- amounts:upto(41, 5)
- amounts:upto(41, 6)
- amounts:upto(41, 7)
- amounts:upto(41, 8)
- amounts:upto(41, 9)
- amounts:upto(41, 10)
- amounts:upto(41, 11)
- amounts:upto(41, 12)
- amounts:upto(41, 13)
- amounts:upto(41, 14)
- amounts:upto(41, 15)
- amounts:upto(41, 16)
- amounts:upto(41, 17)
- amounts:upto(41, 18)
- amounts:upto(41, 19)
- amounts:upto(41, 20)
- amounts:upto(41, 21)
- amounts:upto(41, 22)
- amounts:upto(41, 23)
- amounts:upto(41, 24)
- amounts:upto(41, 25)
- amounts:upto(41, 26)
- amounts:upto(41, 27)
- amounts:upto(41, 28)
- amounts:upto(41, 29)
- amounts:upto(41, 30)
- amounts:upto(41, 31)
- amounts:upto(41, 32)
- amounts:upto(41, 33)
- amounts:upto(41, 34)
- amounts:upto(41, 35)
- amounts:upto(41, 36)
- amounts:upto(41, 37)
- amounts:upto(41, 38)
- amounts:upto(41, 39)
- amounts:upto(41, 40)
- amounts:upto(41, 41)

### amounts:upto(40, ?F3)

- amounts:upto(40, 1)
- amounts:upto(40, 2)
- amounts:upto(40, 3)
- amounts:upto(40, 4)
- amounts:upto(40, 5)
- amounts:upto(40, 6)
- amounts:upto(40, 7)
- amounts:upto(40, 8)
- amounts:upto(40, 9)
- amounts:upto(40, 10)
- amounts:upto(40, 11)
- amounts:upto(40, 12)
- amounts:upto(40, 13)
- amounts:upto(40, 14)
- amounts:upto(40, 15)
- amounts:upto(40, 16)
- amounts:upto(40, 17)
- amounts:upto(40, 18)
- amounts:upto(40, 19)
- amounts:upto(40, 20)
- amounts:upto(40, 21)
- amounts:upto(40, 22)
- amounts:upto(40, 23)
- amounts:upto(40, 24)
- amounts:upto(40, 25)
- amounts:upto(40, 26)
- amounts:upto(40, 27)
- amounts:upto(40, 28)
- amounts:upto(40, 29)
- amounts:upto(40, 30)
- amounts:upto(40, 31)
- amounts:upto(40, 32)
- amounts:upto(40, 33)
- amounts:upto(40, 34)
- amounts:upto(40, 35)
- amounts:upto(40, 36)
- amounts:upto(40, 37)
- amounts:upto(40, 38)
- amounts:upto(40, 39)
- amounts:upto(40, 40)

### amounts:upto(39, ?G3)

- amounts:upto(39, 1)
- amounts:upto(39, 2)
- amounts:upto(39, 3)
- amounts:upto(39, 4)
- amounts:upto(39, 5)
- amounts:upto(39, 6)
- amounts:upto(39, 7)
- amounts:upto(39, 8)
- amounts:upto(39, 9)
- amounts:upto(39, 10)
- amounts:upto(39, 11)
- amounts:upto(39, 12)
- amounts:upto(39, 13)
- amounts:upto(39, 14)
- amounts:upto(39, 15)
- amounts:upto(39, 16)
- amounts:upto(39, 17)
- amounts:upto(39, 18)
- amounts:upto(39, 19)
- amounts:upto(39, 20)
- amounts:upto(39, 21)
- amounts:upto(39, 22)
- amounts:upto(39, 23)
- amounts:upto(39, 24)
- amounts:upto(39, 25)
- amounts:upto(39, 26)
- amounts:upto(39, 27)
- amounts:upto(39, 28)
- amounts:upto(39, 29)
- amounts:upto(39, 30)
- amounts:upto(39, 31)
- amounts:upto(39, 32)
- amounts:upto(39, 33)
- amounts:upto(39, 34)
- amounts:upto(39, 35)
- amounts:upto(39, 36)
- amounts:upto(39, 37)
- amounts:upto(39, 38)
- amounts:upto(39, 39)

### amounts:upto(38, ?H3)

- amounts:upto(38, 1)
- amounts:upto(38, 2)
- amounts:upto(38, 3)
- amounts:upto(38, 4)
- amounts:upto(38, 5)
- amounts:upto(38, 6)
- amounts:upto(38, 7)
- amounts:upto(38, 8)
- amounts:upto(38, 9)
- amounts:upto(38, 10)
- amounts:upto(38, 11)
- amounts:upto(38, 12)
- amounts:upto(38, 13)
- amounts:upto(38, 14)
- amounts:upto(38, 15)
- amounts:upto(38, 16)
- amounts:upto(38, 17)
- amounts:upto(38, 18)
- amounts:upto(38, 19)
- amounts:upto(38, 20)
- amounts:upto(38, 21)
- amounts:upto(38, 22)
- amounts:upto(38, 23)
- amounts:upto(38, 24)
- amounts:upto(38, 25)
- amounts:upto(38, 26)
- amounts:upto(38, 27)
- amounts:upto(38, 28)
- amounts:upto(38, 29)
- amounts:upto(38, 30)
- amounts:upto(38, 31)
- amounts:upto(38, 32)
- amounts:upto(38, 33)
- amounts:upto(38, 34)
- amounts:upto(38, 35)
- amounts:upto(38, 36)
- amounts:upto(38, 37)
- amounts:upto(38, 38)

### amounts:upto(37, ?I3)

- amounts:upto(37, 1)
- amounts:upto(37, 2)
- amounts:upto(37, 3)
- amounts:upto(37, 4)
- amounts:upto(37, 5)
- amounts:upto(37, 6)
- amounts:upto(37, 7)
- amounts:upto(37, 8)
- amounts:upto(37, 9)
- amounts:upto(37, 10)
- amounts:upto(37, 11)
- amounts:upto(37, 12)
- amounts:upto(37, 13)
- amounts:upto(37, 14)
- amounts:upto(37, 15)
- amounts:upto(37, 16)
- amounts:upto(37, 17)
- amounts:upto(37, 18)
- amounts:upto(37, 19)
- amounts:upto(37, 20)
- amounts:upto(37, 21)
- amounts:upto(37, 22)
- amounts:upto(37, 23)
- amounts:upto(37, 24)
- amounts:upto(37, 25)
- amounts:upto(37, 26)
- amounts:upto(37, 27)
- amounts:upto(37, 28)
- amounts:upto(37, 29)
- amounts:upto(37, 30)
- amounts:upto(37, 31)
- amounts:upto(37, 32)
- amounts:upto(37, 33)
- amounts:upto(37, 34)
- amounts:upto(37, 35)
- amounts:upto(37, 36)
- amounts:upto(37, 37)

### amounts:upto(36, ?J3)

- amounts:upto(36, 1)
- amounts:upto(36, 2)
- amounts:upto(36, 3)
- amounts:upto(36, 4)
- amounts:upto(36, 5)
- amounts:upto(36, 6)
- amounts:upto(36, 7)
- amounts:upto(36, 8)
- amounts:upto(36, 9)
- amounts:upto(36, 10)
- amounts:upto(36, 11)
- amounts:upto(36, 12)
- amounts:upto(36, 13)
- amounts:upto(36, 14)
- amounts:upto(36, 15)
- amounts:upto(36, 16)
- amounts:upto(36, 17)
- amounts:upto(36, 18)
- amounts:upto(36, 19)
- amounts:upto(36, 20)
- amounts:upto(36, 21)
- amounts:upto(36, 22)
- amounts:upto(36, 23)
- amounts:upto(36, 24)
- amounts:upto(36, 25)
- amounts:upto(36, 26)
- amounts:upto(36, 27)
- amounts:upto(36, 28)
- amounts:upto(36, 29)
- amounts:upto(36, 30)
- amounts:upto(36, 31)
- amounts:upto(36, 32)
- amounts:upto(36, 33)
- amounts:upto(36, 34)
- amounts:upto(36, 35)
- amounts:upto(36, 36)

### amounts:upto(35, ?K3)

- amounts:upto(35, 1)
- amounts:upto(35, 2)
- amounts:upto(35, 3)
- amounts:upto(35, 4)
- amounts:upto(35, 5)
- amounts:upto(35, 6)
- amounts:upto(35, 7)
- amounts:upto(35, 8)
- amounts:upto(35, 9)
- amounts:upto(35, 10)
- amounts:upto(35, 11)
- amounts:upto(35, 12)
- amounts:upto(35, 13)
- amounts:upto(35, 14)
- amounts:upto(35, 15)
- amounts:upto(35, 16)
- amounts:upto(35, 17)
- amounts:upto(35, 18)
- amounts:upto(35, 19)
- amounts:upto(35, 20)
- amounts:upto(35, 21)
- amounts:upto(35, 22)
- amounts:upto(35, 23)
- amounts:upto(35, 24)
- amounts:upto(35, 25)
- amounts:upto(35, 26)
- amounts:upto(35, 27)
- amounts:upto(35, 28)
- amounts:upto(35, 29)
- amounts:upto(35, 30)
- amounts:upto(35, 31)
- amounts:upto(35, 32)
- amounts:upto(35, 33)
- amounts:upto(35, 34)
- amounts:upto(35, 35)

### amounts:upto(34, ?L3)

- amounts:upto(34, 1)
- amounts:upto(34, 2)
- amounts:upto(34, 3)
- amounts:upto(34, 4)
- amounts:upto(34, 5)
- amounts:upto(34, 6)
- amounts:upto(34, 7)
- amounts:upto(34, 8)
- amounts:upto(34, 9)
- amounts:upto(34, 10)
- amounts:upto(34, 11)
- amounts:upto(34, 12)
- amounts:upto(34, 13)
- amounts:upto(34, 14)
- amounts:upto(34, 15)
- amounts:upto(34, 16)
- amounts:upto(34, 17)
- amounts:upto(34, 18)
- amounts:upto(34, 19)
- amounts:upto(34, 20)
- amounts:upto(34, 21)
- amounts:upto(34, 22)
- amounts:upto(34, 23)
- amounts:upto(34, 24)
- amounts:upto(34, 25)
- amounts:upto(34, 26)
- amounts:upto(34, 27)
- amounts:upto(34, 28)
- amounts:upto(34, 29)
- amounts:upto(34, 30)
- amounts:upto(34, 31)
- amounts:upto(34, 32)
- amounts:upto(34, 33)
- amounts:upto(34, 34)

### amounts:upto(33, ?M3)

- amounts:upto(33, 1)
- amounts:upto(33, 2)
- amounts:upto(33, 3)
- amounts:upto(33, 4)
- amounts:upto(33, 5)
- amounts:upto(33, 6)
- amounts:upto(33, 7)
- amounts:upto(33, 8)
- amounts:upto(33, 9)
- amounts:upto(33, 10)
- amounts:upto(33, 11)
- amounts:upto(33, 12)
- amounts:upto(33, 13)
- amounts:upto(33, 14)
- amounts:upto(33, 15)
- amounts:upto(33, 16)
- amounts:upto(33, 17)
- amounts:upto(33, 18)
- amounts:upto(33, 19)
- amounts:upto(33, 20)
- amounts:upto(33, 21)
- amounts:upto(33, 22)
- amounts:upto(33, 23)
- amounts:upto(33, 24)
- amounts:upto(33, 25)
- amounts:upto(33, 26)
- amounts:upto(33, 27)
- amounts:upto(33, 28)
- amounts:upto(33, 29)
- amounts:upto(33, 30)
- amounts:upto(33, 31)
- amounts:upto(33, 32)
- amounts:upto(33, 33)

### amounts:upto(32, ?N3)

- amounts:upto(32, 1)
- amounts:upto(32, 2)
- amounts:upto(32, 3)
- amounts:upto(32, 4)
- amounts:upto(32, 5)
- amounts:upto(32, 6)
- amounts:upto(32, 7)
- amounts:upto(32, 8)
- amounts:upto(32, 9)
- amounts:upto(32, 10)
- amounts:upto(32, 11)
- amounts:upto(32, 12)
- amounts:upto(32, 13)
- amounts:upto(32, 14)
- amounts:upto(32, 15)
- amounts:upto(32, 16)
- amounts:upto(32, 17)
- amounts:upto(32, 18)
- amounts:upto(32, 19)
- amounts:upto(32, 20)
- amounts:upto(32, 21)
- amounts:upto(32, 22)
- amounts:upto(32, 23)
- amounts:upto(32, 24)
- amounts:upto(32, 25)
- amounts:upto(32, 26)
- amounts:upto(32, 27)
- amounts:upto(32, 28)
- amounts:upto(32, 29)
- amounts:upto(32, 30)
- amounts:upto(32, 31)
- amounts:upto(32, 32)

### amounts:upto(31, ?O3)

- amounts:upto(31, 1)
- amounts:upto(31, 2)
- amounts:upto(31, 3)
- amounts:upto(31, 4)
- amounts:upto(31, 5)
- amounts:upto(31, 6)
- amounts:upto(31, 7)
- amounts:upto(31, 8)
- amounts:upto(31, 9)
- amounts:upto(31, 10)
- amounts:upto(31, 11)
- amounts:upto(31, 12)
- amounts:upto(31, 13)
- amounts:upto(31, 14)
- amounts:upto(31, 15)
- amounts:upto(31, 16)
- amounts:upto(31, 17)
- amounts:upto(31, 18)
- amounts:upto(31, 19)
- amounts:upto(31, 20)
- amounts:upto(31, 21)
- amounts:upto(31, 22)
- amounts:upto(31, 23)
- amounts:upto(31, 24)
- amounts:upto(31, 25)
- amounts:upto(31, 26)
- amounts:upto(31, 27)
- amounts:upto(31, 28)
- amounts:upto(31, 29)
- amounts:upto(31, 30)
- amounts:upto(31, 31)

### amounts:upto(30, ?P3)

- amounts:upto(30, 1)
- amounts:upto(30, 2)
- amounts:upto(30, 3)
- amounts:upto(30, 4)
- amounts:upto(30, 5)
- amounts:upto(30, 6)
- amounts:upto(30, 7)
- amounts:upto(30, 8)
- amounts:upto(30, 9)
- amounts:upto(30, 10)
- amounts:upto(30, 11)
- amounts:upto(30, 12)
- amounts:upto(30, 13)
- amounts:upto(30, 14)
- amounts:upto(30, 15)
- amounts:upto(30, 16)
- amounts:upto(30, 17)
- amounts:upto(30, 18)
- amounts:upto(30, 19)
- amounts:upto(30, 20)
- amounts:upto(30, 21)
- amounts:upto(30, 22)
- amounts:upto(30, 23)
- amounts:upto(30, 24)
- amounts:upto(30, 25)
- amounts:upto(30, 26)
- amounts:upto(30, 27)
- amounts:upto(30, 28)
- amounts:upto(30, 29)
- amounts:upto(30, 30)

### amounts:upto(29, ?Q3)

- amounts:upto(29, 1)
- amounts:upto(29, 2)
- amounts:upto(29, 3)
- amounts:upto(29, 4)
- amounts:upto(29, 5)
- amounts:upto(29, 6)
- amounts:upto(29, 7)
- amounts:upto(29, 8)
- amounts:upto(29, 9)
- amounts:upto(29, 10)
- amounts:upto(29, 11)
- amounts:upto(29, 12)
- amounts:upto(29, 13)
- amounts:upto(29, 14)
- amounts:upto(29, 15)
- amounts:upto(29, 16)
- amounts:upto(29, 17)
- amounts:upto(29, 18)
- amounts:upto(29, 19)
- amounts:upto(29, 20)
- amounts:upto(29, 21)
- amounts:upto(29, 22)
- amounts:upto(29, 23)
- amounts:upto(29, 24)
- amounts:upto(29, 25)
- amounts:upto(29, 26)
- amounts:upto(29, 27)
- amounts:upto(29, 28)
- amounts:upto(29, 29)

### cases:grow(\[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Ada, east) \>= 0\], \[share(Ada, north) \>= 0\], \[share(Ada, south) \>= 0\], \[share(Ada, west) \>= 0\], \[share(Bas, east) \>= 0\], \[share(Bas, north) \>= 0\], \[share(Bas, south) \>= 0\], \[share(Bas, west) \>= 0\], \[share(Cleo, east) \>= 0\], \[share(Cleo, north) \>= 0\], \[share(Cleo, south) \>= 0\], \[share(Cleo, west) \>= 0\], \[share(Dirk, east) \>= 0\], \[share(Dirk, north) \>= 0\], \[share(Dirk, south) \>= 0\], \[share(Dirk, west) \>= 0\], \[share(Eva, east) \>= 0\], \[share(Eva, north) \>= 0\], \[share(Eva, south) \>= 0\], \[share(Eva, west) \>= 0\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\]\], ?R3)

- cases:grow(\[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Ada, east) \>= 0\], \[share(Ada, north) \>= 0\], \[share(Ada, south) \>= 0\], \[share(Ada, west) \>= 0\], \[share(Bas, east) \>= 0\], \[share(Bas, north) \>= 0\], \[share(Bas, south) \>= 0\], \[share(Bas, west) \>= 0\], \[share(Cleo, east) \>= 0\], \[share(Cleo, north) \>= 0\], \[share(Cleo, south) \>= 0\], \[share(Cleo, west) \>= 0\], \[share(Dirk, east) \>= 0\], \[share(Dirk, north) \>= 0\], \[share(Dirk, south) \>= 0\], \[share(Dirk, west) \>= 0\], \[share(Eva, east) \>= 0\], \[share(Eva, north) \>= 0\], \[share(Eva, south) \>= 0\], \[share(Eva, west) \>= 0\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\]\], \[\[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\], \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\], \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\], \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\], \[share(Ada, east) \>= 0\], \[share(Ada, north) \>= 0\], \[share(Ada, south) \>= 0\], \[share(Ada, west) \>= 0\], \[share(Bas, east) \>= 0\], \[share(Bas, north) \>= 0\], \[share(Bas, south) \>= 0\], \[share(Bas, west) \>= 0\], \[share(Cleo, east) \>= 0\], \[share(Cleo, north) \>= 0\], \[share(Cleo, south) \>= 0\], \[share(Cleo, west) \>= 0\], \[share(Dirk, east) \>= 0\], \[share(Dirk, north) \>= 0\], \[share(Dirk, south) \>= 0\], \[share(Dirk, west) \>= 0\], \[share(Eva, east) \>= 0\], \[share(Eva, north) \>= 0\], \[share(Eva, south) \>= 0\], \[share(Eva, west) \>= 0\], \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\], \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\], \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\], \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\], \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\]\])

### amounts:upto(118, ?S3)

- amounts:upto(118, 1)
- amounts:upto(118, 2)
- amounts:upto(118, 3)
- amounts:upto(118, 4)
- amounts:upto(118, 5)
- amounts:upto(118, 6)
- amounts:upto(118, 7)
- amounts:upto(118, 8)
- amounts:upto(118, 9)
- amounts:upto(118, 10)
- amounts:upto(118, 11)
- amounts:upto(118, 12)
- amounts:upto(118, 13)
- amounts:upto(118, 14)
- amounts:upto(118, 15)
- amounts:upto(118, 16)
- amounts:upto(118, 17)
- amounts:upto(118, 18)
- amounts:upto(118, 19)
- amounts:upto(118, 20)
- amounts:upto(118, 21)
- amounts:upto(118, 22)
- amounts:upto(118, 23)
- amounts:upto(118, 24)
- amounts:upto(118, 25)
- amounts:upto(118, 26)
- amounts:upto(118, 27)
- amounts:upto(118, 28)
- amounts:upto(118, 29)
- amounts:upto(118, 30)
- amounts:upto(118, 31)
- amounts:upto(118, 32)
- amounts:upto(118, 33)
- amounts:upto(118, 34)
- amounts:upto(118, 35)
- amounts:upto(118, 36)
- amounts:upto(118, 37)
- amounts:upto(118, 38)
- amounts:upto(118, 39)
- amounts:upto(118, 40)
- amounts:upto(118, 41)
- amounts:upto(118, 42)
- amounts:upto(118, 43)
- amounts:upto(118, 44)
- amounts:upto(118, 45)
- amounts:upto(118, 46)
- amounts:upto(118, 47)
- amounts:upto(118, 48)
- amounts:upto(118, 49)
- amounts:upto(118, 50)
- amounts:upto(118, 51)
- amounts:upto(118, 52)
- amounts:upto(118, 53)
- amounts:upto(118, 54)
- amounts:upto(118, 55)
- amounts:upto(118, 56)
- amounts:upto(118, 57)
- amounts:upto(118, 58)
- amounts:upto(118, 59)
- amounts:upto(118, 60)
- amounts:upto(118, 61)
- amounts:upto(118, 62)
- amounts:upto(118, 63)
- amounts:upto(118, 64)
- amounts:upto(118, 65)
- amounts:upto(118, 66)
- amounts:upto(118, 67)
- amounts:upto(118, 68)
- amounts:upto(118, 69)
- amounts:upto(118, 70)
- amounts:upto(118, 71)
- amounts:upto(118, 72)
- amounts:upto(118, 73)
- amounts:upto(118, 74)
- amounts:upto(118, 75)
- amounts:upto(118, 76)
- amounts:upto(118, 77)
- amounts:upto(118, 78)
- amounts:upto(118, 79)
- amounts:upto(118, 80)
- amounts:upto(118, 81)
- amounts:upto(118, 82)
- amounts:upto(118, 83)
- amounts:upto(118, 84)
- amounts:upto(118, 85)
- amounts:upto(118, 86)
- amounts:upto(118, 87)
- amounts:upto(118, 88)
- amounts:upto(118, 89)
- amounts:upto(118, 90)
- amounts:upto(118, 91)
- amounts:upto(118, 92)
- amounts:upto(118, 93)
- amounts:upto(118, 94)
- amounts:upto(118, 95)
- amounts:upto(118, 96)
- amounts:upto(118, 97)
- amounts:upto(118, 98)
- amounts:upto(118, 99)
- amounts:upto(118, 100)
- amounts:upto(118, 101)
- amounts:upto(118, 102)
- amounts:upto(118, 103)
- amounts:upto(118, 104)
- amounts:upto(118, 105)
- amounts:upto(118, 106)
- amounts:upto(118, 107)
- amounts:upto(118, 108)
- amounts:upto(118, 109)
- amounts:upto(118, 110)
- amounts:upto(118, 111)
- amounts:upto(118, 112)
- amounts:upto(118, 113)
- amounts:upto(118, 114)
- amounts:upto(118, 115)
- amounts:upto(118, 116)
- amounts:upto(118, 117)
- amounts:upto(118, 118)

### amounts:upto(117, ?T3)

- amounts:upto(117, 1)
- amounts:upto(117, 2)
- amounts:upto(117, 3)
- amounts:upto(117, 4)
- amounts:upto(117, 5)
- amounts:upto(117, 6)
- amounts:upto(117, 7)
- amounts:upto(117, 8)
- amounts:upto(117, 9)
- amounts:upto(117, 10)
- amounts:upto(117, 11)
- amounts:upto(117, 12)
- amounts:upto(117, 13)
- amounts:upto(117, 14)
- amounts:upto(117, 15)
- amounts:upto(117, 16)
- amounts:upto(117, 17)
- amounts:upto(117, 18)
- amounts:upto(117, 19)
- amounts:upto(117, 20)
- amounts:upto(117, 21)
- amounts:upto(117, 22)
- amounts:upto(117, 23)
- amounts:upto(117, 24)
- amounts:upto(117, 25)
- amounts:upto(117, 26)
- amounts:upto(117, 27)
- amounts:upto(117, 28)
- amounts:upto(117, 29)
- amounts:upto(117, 30)
- amounts:upto(117, 31)
- amounts:upto(117, 32)
- amounts:upto(117, 33)
- amounts:upto(117, 34)
- amounts:upto(117, 35)
- amounts:upto(117, 36)
- amounts:upto(117, 37)
- amounts:upto(117, 38)
- amounts:upto(117, 39)
- amounts:upto(117, 40)
- amounts:upto(117, 41)
- amounts:upto(117, 42)
- amounts:upto(117, 43)
- amounts:upto(117, 44)
- amounts:upto(117, 45)
- amounts:upto(117, 46)
- amounts:upto(117, 47)
- amounts:upto(117, 48)
- amounts:upto(117, 49)
- amounts:upto(117, 50)
- amounts:upto(117, 51)
- amounts:upto(117, 52)
- amounts:upto(117, 53)
- amounts:upto(117, 54)
- amounts:upto(117, 55)
- amounts:upto(117, 56)
- amounts:upto(117, 57)
- amounts:upto(117, 58)
- amounts:upto(117, 59)
- amounts:upto(117, 60)
- amounts:upto(117, 61)
- amounts:upto(117, 62)
- amounts:upto(117, 63)
- amounts:upto(117, 64)
- amounts:upto(117, 65)
- amounts:upto(117, 66)
- amounts:upto(117, 67)
- amounts:upto(117, 68)
- amounts:upto(117, 69)
- amounts:upto(117, 70)
- amounts:upto(117, 71)
- amounts:upto(117, 72)
- amounts:upto(117, 73)
- amounts:upto(117, 74)
- amounts:upto(117, 75)
- amounts:upto(117, 76)
- amounts:upto(117, 77)
- amounts:upto(117, 78)
- amounts:upto(117, 79)
- amounts:upto(117, 80)
- amounts:upto(117, 81)
- amounts:upto(117, 82)
- amounts:upto(117, 83)
- amounts:upto(117, 84)
- amounts:upto(117, 85)
- amounts:upto(117, 86)
- amounts:upto(117, 87)
- amounts:upto(117, 88)
- amounts:upto(117, 89)
- amounts:upto(117, 90)
- amounts:upto(117, 91)
- amounts:upto(117, 92)
- amounts:upto(117, 93)
- amounts:upto(117, 94)
- amounts:upto(117, 95)
- amounts:upto(117, 96)
- amounts:upto(117, 97)
- amounts:upto(117, 98)
- amounts:upto(117, 99)
- amounts:upto(117, 100)
- amounts:upto(117, 101)
- amounts:upto(117, 102)
- amounts:upto(117, 103)
- amounts:upto(117, 104)
- amounts:upto(117, 105)
- amounts:upto(117, 106)
- amounts:upto(117, 107)
- amounts:upto(117, 108)
- amounts:upto(117, 109)
- amounts:upto(117, 110)
- amounts:upto(117, 111)
- amounts:upto(117, 112)
- amounts:upto(117, 113)
- amounts:upto(117, 114)
- amounts:upto(117, 115)
- amounts:upto(117, 116)
- amounts:upto(117, 117)

### amounts:upto(116, ?U3)

- amounts:upto(116, 1)
- amounts:upto(116, 2)
- amounts:upto(116, 3)
- amounts:upto(116, 4)
- amounts:upto(116, 5)
- amounts:upto(116, 6)
- amounts:upto(116, 7)
- amounts:upto(116, 8)
- amounts:upto(116, 9)
- amounts:upto(116, 10)
- amounts:upto(116, 11)
- amounts:upto(116, 12)
- amounts:upto(116, 13)
- amounts:upto(116, 14)
- amounts:upto(116, 15)
- amounts:upto(116, 16)
- amounts:upto(116, 17)
- amounts:upto(116, 18)
- amounts:upto(116, 19)
- amounts:upto(116, 20)
- amounts:upto(116, 21)
- amounts:upto(116, 22)
- amounts:upto(116, 23)
- amounts:upto(116, 24)
- amounts:upto(116, 25)
- amounts:upto(116, 26)
- amounts:upto(116, 27)
- amounts:upto(116, 28)
- amounts:upto(116, 29)
- amounts:upto(116, 30)
- amounts:upto(116, 31)
- amounts:upto(116, 32)
- amounts:upto(116, 33)
- amounts:upto(116, 34)
- amounts:upto(116, 35)
- amounts:upto(116, 36)
- amounts:upto(116, 37)
- amounts:upto(116, 38)
- amounts:upto(116, 39)
- amounts:upto(116, 40)
- amounts:upto(116, 41)
- amounts:upto(116, 42)
- amounts:upto(116, 43)
- amounts:upto(116, 44)
- amounts:upto(116, 45)
- amounts:upto(116, 46)
- amounts:upto(116, 47)
- amounts:upto(116, 48)
- amounts:upto(116, 49)
- amounts:upto(116, 50)
- amounts:upto(116, 51)
- amounts:upto(116, 52)
- amounts:upto(116, 53)
- amounts:upto(116, 54)
- amounts:upto(116, 55)
- amounts:upto(116, 56)
- amounts:upto(116, 57)
- amounts:upto(116, 58)
- amounts:upto(116, 59)
- amounts:upto(116, 60)
- amounts:upto(116, 61)
- amounts:upto(116, 62)
- amounts:upto(116, 63)
- amounts:upto(116, 64)
- amounts:upto(116, 65)
- amounts:upto(116, 66)
- amounts:upto(116, 67)
- amounts:upto(116, 68)
- amounts:upto(116, 69)
- amounts:upto(116, 70)
- amounts:upto(116, 71)
- amounts:upto(116, 72)
- amounts:upto(116, 73)
- amounts:upto(116, 74)
- amounts:upto(116, 75)
- amounts:upto(116, 76)
- amounts:upto(116, 77)
- amounts:upto(116, 78)
- amounts:upto(116, 79)
- amounts:upto(116, 80)
- amounts:upto(116, 81)
- amounts:upto(116, 82)
- amounts:upto(116, 83)
- amounts:upto(116, 84)
- amounts:upto(116, 85)
- amounts:upto(116, 86)
- amounts:upto(116, 87)
- amounts:upto(116, 88)
- amounts:upto(116, 89)
- amounts:upto(116, 90)
- amounts:upto(116, 91)
- amounts:upto(116, 92)
- amounts:upto(116, 93)
- amounts:upto(116, 94)
- amounts:upto(116, 95)
- amounts:upto(116, 96)
- amounts:upto(116, 97)
- amounts:upto(116, 98)
- amounts:upto(116, 99)
- amounts:upto(116, 100)
- amounts:upto(116, 101)
- amounts:upto(116, 102)
- amounts:upto(116, 103)
- amounts:upto(116, 104)
- amounts:upto(116, 105)
- amounts:upto(116, 106)
- amounts:upto(116, 107)
- amounts:upto(116, 108)
- amounts:upto(116, 109)
- amounts:upto(116, 110)
- amounts:upto(116, 111)
- amounts:upto(116, 112)
- amounts:upto(116, 113)
- amounts:upto(116, 114)
- amounts:upto(116, 115)
- amounts:upto(116, 116)

### amounts:upto(115, ?V3)

- amounts:upto(115, 1)
- amounts:upto(115, 2)
- amounts:upto(115, 3)
- amounts:upto(115, 4)
- amounts:upto(115, 5)
- amounts:upto(115, 6)
- amounts:upto(115, 7)
- amounts:upto(115, 8)
- amounts:upto(115, 9)
- amounts:upto(115, 10)
- amounts:upto(115, 11)
- amounts:upto(115, 12)
- amounts:upto(115, 13)
- amounts:upto(115, 14)
- amounts:upto(115, 15)
- amounts:upto(115, 16)
- amounts:upto(115, 17)
- amounts:upto(115, 18)
- amounts:upto(115, 19)
- amounts:upto(115, 20)
- amounts:upto(115, 21)
- amounts:upto(115, 22)
- amounts:upto(115, 23)
- amounts:upto(115, 24)
- amounts:upto(115, 25)
- amounts:upto(115, 26)
- amounts:upto(115, 27)
- amounts:upto(115, 28)
- amounts:upto(115, 29)
- amounts:upto(115, 30)
- amounts:upto(115, 31)
- amounts:upto(115, 32)
- amounts:upto(115, 33)
- amounts:upto(115, 34)
- amounts:upto(115, 35)
- amounts:upto(115, 36)
- amounts:upto(115, 37)
- amounts:upto(115, 38)
- amounts:upto(115, 39)
- amounts:upto(115, 40)
- amounts:upto(115, 41)
- amounts:upto(115, 42)
- amounts:upto(115, 43)
- amounts:upto(115, 44)
- amounts:upto(115, 45)
- amounts:upto(115, 46)
- amounts:upto(115, 47)
- amounts:upto(115, 48)
- amounts:upto(115, 49)
- amounts:upto(115, 50)
- amounts:upto(115, 51)
- amounts:upto(115, 52)
- amounts:upto(115, 53)
- amounts:upto(115, 54)
- amounts:upto(115, 55)
- amounts:upto(115, 56)
- amounts:upto(115, 57)
- amounts:upto(115, 58)
- amounts:upto(115, 59)
- amounts:upto(115, 60)
- amounts:upto(115, 61)
- amounts:upto(115, 62)
- amounts:upto(115, 63)
- amounts:upto(115, 64)
- amounts:upto(115, 65)
- amounts:upto(115, 66)
- amounts:upto(115, 67)
- amounts:upto(115, 68)
- amounts:upto(115, 69)
- amounts:upto(115, 70)
- amounts:upto(115, 71)
- amounts:upto(115, 72)
- amounts:upto(115, 73)
- amounts:upto(115, 74)
- amounts:upto(115, 75)
- amounts:upto(115, 76)
- amounts:upto(115, 77)
- amounts:upto(115, 78)
- amounts:upto(115, 79)
- amounts:upto(115, 80)
- amounts:upto(115, 81)
- amounts:upto(115, 82)
- amounts:upto(115, 83)
- amounts:upto(115, 84)
- amounts:upto(115, 85)
- amounts:upto(115, 86)
- amounts:upto(115, 87)
- amounts:upto(115, 88)
- amounts:upto(115, 89)
- amounts:upto(115, 90)
- amounts:upto(115, 91)
- amounts:upto(115, 92)
- amounts:upto(115, 93)
- amounts:upto(115, 94)
- amounts:upto(115, 95)
- amounts:upto(115, 96)
- amounts:upto(115, 97)
- amounts:upto(115, 98)
- amounts:upto(115, 99)
- amounts:upto(115, 100)
- amounts:upto(115, 101)
- amounts:upto(115, 102)
- amounts:upto(115, 103)
- amounts:upto(115, 104)
- amounts:upto(115, 105)
- amounts:upto(115, 106)
- amounts:upto(115, 107)
- amounts:upto(115, 108)
- amounts:upto(115, 109)
- amounts:upto(115, 110)
- amounts:upto(115, 111)
- amounts:upto(115, 112)
- amounts:upto(115, 113)
- amounts:upto(115, 114)
- amounts:upto(115, 115)

### amounts:upto(114, ?W3)

- amounts:upto(114, 1)
- amounts:upto(114, 2)
- amounts:upto(114, 3)
- amounts:upto(114, 4)
- amounts:upto(114, 5)
- amounts:upto(114, 6)
- amounts:upto(114, 7)
- amounts:upto(114, 8)
- amounts:upto(114, 9)
- amounts:upto(114, 10)
- amounts:upto(114, 11)
- amounts:upto(114, 12)
- amounts:upto(114, 13)
- amounts:upto(114, 14)
- amounts:upto(114, 15)
- amounts:upto(114, 16)
- amounts:upto(114, 17)
- amounts:upto(114, 18)
- amounts:upto(114, 19)
- amounts:upto(114, 20)
- amounts:upto(114, 21)
- amounts:upto(114, 22)
- amounts:upto(114, 23)
- amounts:upto(114, 24)
- amounts:upto(114, 25)
- amounts:upto(114, 26)
- amounts:upto(114, 27)
- amounts:upto(114, 28)
- amounts:upto(114, 29)
- amounts:upto(114, 30)
- amounts:upto(114, 31)
- amounts:upto(114, 32)
- amounts:upto(114, 33)
- amounts:upto(114, 34)
- amounts:upto(114, 35)
- amounts:upto(114, 36)
- amounts:upto(114, 37)
- amounts:upto(114, 38)
- amounts:upto(114, 39)
- amounts:upto(114, 40)
- amounts:upto(114, 41)
- amounts:upto(114, 42)
- amounts:upto(114, 43)
- amounts:upto(114, 44)
- amounts:upto(114, 45)
- amounts:upto(114, 46)
- amounts:upto(114, 47)
- amounts:upto(114, 48)
- amounts:upto(114, 49)
- amounts:upto(114, 50)
- amounts:upto(114, 51)
- amounts:upto(114, 52)
- amounts:upto(114, 53)
- amounts:upto(114, 54)
- amounts:upto(114, 55)
- amounts:upto(114, 56)
- amounts:upto(114, 57)
- amounts:upto(114, 58)
- amounts:upto(114, 59)
- amounts:upto(114, 60)
- amounts:upto(114, 61)
- amounts:upto(114, 62)
- amounts:upto(114, 63)
- amounts:upto(114, 64)
- amounts:upto(114, 65)
- amounts:upto(114, 66)
- amounts:upto(114, 67)
- amounts:upto(114, 68)
- amounts:upto(114, 69)
- amounts:upto(114, 70)
- amounts:upto(114, 71)
- amounts:upto(114, 72)
- amounts:upto(114, 73)
- amounts:upto(114, 74)
- amounts:upto(114, 75)
- amounts:upto(114, 76)
- amounts:upto(114, 77)
- amounts:upto(114, 78)
- amounts:upto(114, 79)
- amounts:upto(114, 80)
- amounts:upto(114, 81)
- amounts:upto(114, 82)
- amounts:upto(114, 83)
- amounts:upto(114, 84)
- amounts:upto(114, 85)
- amounts:upto(114, 86)
- amounts:upto(114, 87)
- amounts:upto(114, 88)
- amounts:upto(114, 89)
- amounts:upto(114, 90)
- amounts:upto(114, 91)
- amounts:upto(114, 92)
- amounts:upto(114, 93)
- amounts:upto(114, 94)
- amounts:upto(114, 95)
- amounts:upto(114, 96)
- amounts:upto(114, 97)
- amounts:upto(114, 98)
- amounts:upto(114, 99)
- amounts:upto(114, 100)
- amounts:upto(114, 101)
- amounts:upto(114, 102)
- amounts:upto(114, 103)
- amounts:upto(114, 104)
- amounts:upto(114, 105)
- amounts:upto(114, 106)
- amounts:upto(114, 107)
- amounts:upto(114, 108)
- amounts:upto(114, 109)
- amounts:upto(114, 110)
- amounts:upto(114, 111)
- amounts:upto(114, 112)
- amounts:upto(114, 113)
- amounts:upto(114, 114)

### amounts:upto(113, ?X3)

- amounts:upto(113, 1)
- amounts:upto(113, 2)
- amounts:upto(113, 3)
- amounts:upto(113, 4)
- amounts:upto(113, 5)
- amounts:upto(113, 6)
- amounts:upto(113, 7)
- amounts:upto(113, 8)
- amounts:upto(113, 9)
- amounts:upto(113, 10)
- amounts:upto(113, 11)
- amounts:upto(113, 12)
- amounts:upto(113, 13)
- amounts:upto(113, 14)
- amounts:upto(113, 15)
- amounts:upto(113, 16)
- amounts:upto(113, 17)
- amounts:upto(113, 18)
- amounts:upto(113, 19)
- amounts:upto(113, 20)
- amounts:upto(113, 21)
- amounts:upto(113, 22)
- amounts:upto(113, 23)
- amounts:upto(113, 24)
- amounts:upto(113, 25)
- amounts:upto(113, 26)
- amounts:upto(113, 27)
- amounts:upto(113, 28)
- amounts:upto(113, 29)
- amounts:upto(113, 30)
- amounts:upto(113, 31)
- amounts:upto(113, 32)
- amounts:upto(113, 33)
- amounts:upto(113, 34)
- amounts:upto(113, 35)
- amounts:upto(113, 36)
- amounts:upto(113, 37)
- amounts:upto(113, 38)
- amounts:upto(113, 39)
- amounts:upto(113, 40)
- amounts:upto(113, 41)
- amounts:upto(113, 42)
- amounts:upto(113, 43)
- amounts:upto(113, 44)
- amounts:upto(113, 45)
- amounts:upto(113, 46)
- amounts:upto(113, 47)
- amounts:upto(113, 48)
- amounts:upto(113, 49)
- amounts:upto(113, 50)
- amounts:upto(113, 51)
- amounts:upto(113, 52)
- amounts:upto(113, 53)
- amounts:upto(113, 54)
- amounts:upto(113, 55)
- amounts:upto(113, 56)
- amounts:upto(113, 57)
- amounts:upto(113, 58)
- amounts:upto(113, 59)
- amounts:upto(113, 60)
- amounts:upto(113, 61)
- amounts:upto(113, 62)
- amounts:upto(113, 63)
- amounts:upto(113, 64)
- amounts:upto(113, 65)
- amounts:upto(113, 66)
- amounts:upto(113, 67)
- amounts:upto(113, 68)
- amounts:upto(113, 69)
- amounts:upto(113, 70)
- amounts:upto(113, 71)
- amounts:upto(113, 72)
- amounts:upto(113, 73)
- amounts:upto(113, 74)
- amounts:upto(113, 75)
- amounts:upto(113, 76)
- amounts:upto(113, 77)
- amounts:upto(113, 78)
- amounts:upto(113, 79)
- amounts:upto(113, 80)
- amounts:upto(113, 81)
- amounts:upto(113, 82)
- amounts:upto(113, 83)
- amounts:upto(113, 84)
- amounts:upto(113, 85)
- amounts:upto(113, 86)
- amounts:upto(113, 87)
- amounts:upto(113, 88)
- amounts:upto(113, 89)
- amounts:upto(113, 90)
- amounts:upto(113, 91)
- amounts:upto(113, 92)
- amounts:upto(113, 93)
- amounts:upto(113, 94)
- amounts:upto(113, 95)
- amounts:upto(113, 96)
- amounts:upto(113, 97)
- amounts:upto(113, 98)
- amounts:upto(113, 99)
- amounts:upto(113, 100)
- amounts:upto(113, 101)
- amounts:upto(113, 102)
- amounts:upto(113, 103)
- amounts:upto(113, 104)
- amounts:upto(113, 105)
- amounts:upto(113, 106)
- amounts:upto(113, 107)
- amounts:upto(113, 108)
- amounts:upto(113, 109)
- amounts:upto(113, 110)
- amounts:upto(113, 111)
- amounts:upto(113, 112)
- amounts:upto(113, 113)

### amounts:upto(112, ?Y3)

- amounts:upto(112, 1)
- amounts:upto(112, 2)
- amounts:upto(112, 3)
- amounts:upto(112, 4)
- amounts:upto(112, 5)
- amounts:upto(112, 6)
- amounts:upto(112, 7)
- amounts:upto(112, 8)
- amounts:upto(112, 9)
- amounts:upto(112, 10)
- amounts:upto(112, 11)
- amounts:upto(112, 12)
- amounts:upto(112, 13)
- amounts:upto(112, 14)
- amounts:upto(112, 15)
- amounts:upto(112, 16)
- amounts:upto(112, 17)
- amounts:upto(112, 18)
- amounts:upto(112, 19)
- amounts:upto(112, 20)
- amounts:upto(112, 21)
- amounts:upto(112, 22)
- amounts:upto(112, 23)
- amounts:upto(112, 24)
- amounts:upto(112, 25)
- amounts:upto(112, 26)
- amounts:upto(112, 27)
- amounts:upto(112, 28)
- amounts:upto(112, 29)
- amounts:upto(112, 30)
- amounts:upto(112, 31)
- amounts:upto(112, 32)
- amounts:upto(112, 33)
- amounts:upto(112, 34)
- amounts:upto(112, 35)
- amounts:upto(112, 36)
- amounts:upto(112, 37)
- amounts:upto(112, 38)
- amounts:upto(112, 39)
- amounts:upto(112, 40)
- amounts:upto(112, 41)
- amounts:upto(112, 42)
- amounts:upto(112, 43)
- amounts:upto(112, 44)
- amounts:upto(112, 45)
- amounts:upto(112, 46)
- amounts:upto(112, 47)
- amounts:upto(112, 48)
- amounts:upto(112, 49)
- amounts:upto(112, 50)
- amounts:upto(112, 51)
- amounts:upto(112, 52)
- amounts:upto(112, 53)
- amounts:upto(112, 54)
- amounts:upto(112, 55)
- amounts:upto(112, 56)
- amounts:upto(112, 57)
- amounts:upto(112, 58)
- amounts:upto(112, 59)
- amounts:upto(112, 60)
- amounts:upto(112, 61)
- amounts:upto(112, 62)
- amounts:upto(112, 63)
- amounts:upto(112, 64)
- amounts:upto(112, 65)
- amounts:upto(112, 66)
- amounts:upto(112, 67)
- amounts:upto(112, 68)
- amounts:upto(112, 69)
- amounts:upto(112, 70)
- amounts:upto(112, 71)
- amounts:upto(112, 72)
- amounts:upto(112, 73)
- amounts:upto(112, 74)
- amounts:upto(112, 75)
- amounts:upto(112, 76)
- amounts:upto(112, 77)
- amounts:upto(112, 78)
- amounts:upto(112, 79)
- amounts:upto(112, 80)
- amounts:upto(112, 81)
- amounts:upto(112, 82)
- amounts:upto(112, 83)
- amounts:upto(112, 84)
- amounts:upto(112, 85)
- amounts:upto(112, 86)
- amounts:upto(112, 87)
- amounts:upto(112, 88)
- amounts:upto(112, 89)
- amounts:upto(112, 90)
- amounts:upto(112, 91)
- amounts:upto(112, 92)
- amounts:upto(112, 93)
- amounts:upto(112, 94)
- amounts:upto(112, 95)
- amounts:upto(112, 96)
- amounts:upto(112, 97)
- amounts:upto(112, 98)
- amounts:upto(112, 99)
- amounts:upto(112, 100)
- amounts:upto(112, 101)
- amounts:upto(112, 102)
- amounts:upto(112, 103)
- amounts:upto(112, 104)
- amounts:upto(112, 105)
- amounts:upto(112, 106)
- amounts:upto(112, 107)
- amounts:upto(112, 108)
- amounts:upto(112, 109)
- amounts:upto(112, 110)
- amounts:upto(112, 111)
- amounts:upto(112, 112)

### amounts:upto(111, ?Z3)

- amounts:upto(111, 1)
- amounts:upto(111, 2)
- amounts:upto(111, 3)
- amounts:upto(111, 4)
- amounts:upto(111, 5)
- amounts:upto(111, 6)
- amounts:upto(111, 7)
- amounts:upto(111, 8)
- amounts:upto(111, 9)
- amounts:upto(111, 10)
- amounts:upto(111, 11)
- amounts:upto(111, 12)
- amounts:upto(111, 13)
- amounts:upto(111, 14)
- amounts:upto(111, 15)
- amounts:upto(111, 16)
- amounts:upto(111, 17)
- amounts:upto(111, 18)
- amounts:upto(111, 19)
- amounts:upto(111, 20)
- amounts:upto(111, 21)
- amounts:upto(111, 22)
- amounts:upto(111, 23)
- amounts:upto(111, 24)
- amounts:upto(111, 25)
- amounts:upto(111, 26)
- amounts:upto(111, 27)
- amounts:upto(111, 28)
- amounts:upto(111, 29)
- amounts:upto(111, 30)
- amounts:upto(111, 31)
- amounts:upto(111, 32)
- amounts:upto(111, 33)
- amounts:upto(111, 34)
- amounts:upto(111, 35)
- amounts:upto(111, 36)
- amounts:upto(111, 37)
- amounts:upto(111, 38)
- amounts:upto(111, 39)
- amounts:upto(111, 40)
- amounts:upto(111, 41)
- amounts:upto(111, 42)
- amounts:upto(111, 43)
- amounts:upto(111, 44)
- amounts:upto(111, 45)
- amounts:upto(111, 46)
- amounts:upto(111, 47)
- amounts:upto(111, 48)
- amounts:upto(111, 49)
- amounts:upto(111, 50)
- amounts:upto(111, 51)
- amounts:upto(111, 52)
- amounts:upto(111, 53)
- amounts:upto(111, 54)
- amounts:upto(111, 55)
- amounts:upto(111, 56)
- amounts:upto(111, 57)
- amounts:upto(111, 58)
- amounts:upto(111, 59)
- amounts:upto(111, 60)
- amounts:upto(111, 61)
- amounts:upto(111, 62)
- amounts:upto(111, 63)
- amounts:upto(111, 64)
- amounts:upto(111, 65)
- amounts:upto(111, 66)
- amounts:upto(111, 67)
- amounts:upto(111, 68)
- amounts:upto(111, 69)
- amounts:upto(111, 70)
- amounts:upto(111, 71)
- amounts:upto(111, 72)
- amounts:upto(111, 73)
- amounts:upto(111, 74)
- amounts:upto(111, 75)
- amounts:upto(111, 76)
- amounts:upto(111, 77)
- amounts:upto(111, 78)
- amounts:upto(111, 79)
- amounts:upto(111, 80)
- amounts:upto(111, 81)
- amounts:upto(111, 82)
- amounts:upto(111, 83)
- amounts:upto(111, 84)
- amounts:upto(111, 85)
- amounts:upto(111, 86)
- amounts:upto(111, 87)
- amounts:upto(111, 88)
- amounts:upto(111, 89)
- amounts:upto(111, 90)
- amounts:upto(111, 91)
- amounts:upto(111, 92)
- amounts:upto(111, 93)
- amounts:upto(111, 94)
- amounts:upto(111, 95)
- amounts:upto(111, 96)
- amounts:upto(111, 97)
- amounts:upto(111, 98)
- amounts:upto(111, 99)
- amounts:upto(111, 100)
- amounts:upto(111, 101)
- amounts:upto(111, 102)
- amounts:upto(111, 103)
- amounts:upto(111, 104)
- amounts:upto(111, 105)
- amounts:upto(111, 106)
- amounts:upto(111, 107)
- amounts:upto(111, 108)
- amounts:upto(111, 109)
- amounts:upto(111, 110)
- amounts:upto(111, 111)

### amounts:upto(110, ?A4)

- amounts:upto(110, 1)
- amounts:upto(110, 2)
- amounts:upto(110, 3)
- amounts:upto(110, 4)
- amounts:upto(110, 5)
- amounts:upto(110, 6)
- amounts:upto(110, 7)
- amounts:upto(110, 8)
- amounts:upto(110, 9)
- amounts:upto(110, 10)
- amounts:upto(110, 11)
- amounts:upto(110, 12)
- amounts:upto(110, 13)
- amounts:upto(110, 14)
- amounts:upto(110, 15)
- amounts:upto(110, 16)
- amounts:upto(110, 17)
- amounts:upto(110, 18)
- amounts:upto(110, 19)
- amounts:upto(110, 20)
- amounts:upto(110, 21)
- amounts:upto(110, 22)
- amounts:upto(110, 23)
- amounts:upto(110, 24)
- amounts:upto(110, 25)
- amounts:upto(110, 26)
- amounts:upto(110, 27)
- amounts:upto(110, 28)
- amounts:upto(110, 29)
- amounts:upto(110, 30)
- amounts:upto(110, 31)
- amounts:upto(110, 32)
- amounts:upto(110, 33)
- amounts:upto(110, 34)
- amounts:upto(110, 35)
- amounts:upto(110, 36)
- amounts:upto(110, 37)
- amounts:upto(110, 38)
- amounts:upto(110, 39)
- amounts:upto(110, 40)
- amounts:upto(110, 41)
- amounts:upto(110, 42)
- amounts:upto(110, 43)
- amounts:upto(110, 44)
- amounts:upto(110, 45)
- amounts:upto(110, 46)
- amounts:upto(110, 47)
- amounts:upto(110, 48)
- amounts:upto(110, 49)
- amounts:upto(110, 50)
- amounts:upto(110, 51)
- amounts:upto(110, 52)
- amounts:upto(110, 53)
- amounts:upto(110, 54)
- amounts:upto(110, 55)
- amounts:upto(110, 56)
- amounts:upto(110, 57)
- amounts:upto(110, 58)
- amounts:upto(110, 59)
- amounts:upto(110, 60)
- amounts:upto(110, 61)
- amounts:upto(110, 62)
- amounts:upto(110, 63)
- amounts:upto(110, 64)
- amounts:upto(110, 65)
- amounts:upto(110, 66)
- amounts:upto(110, 67)
- amounts:upto(110, 68)
- amounts:upto(110, 69)
- amounts:upto(110, 70)
- amounts:upto(110, 71)
- amounts:upto(110, 72)
- amounts:upto(110, 73)
- amounts:upto(110, 74)
- amounts:upto(110, 75)
- amounts:upto(110, 76)
- amounts:upto(110, 77)
- amounts:upto(110, 78)
- amounts:upto(110, 79)
- amounts:upto(110, 80)
- amounts:upto(110, 81)
- amounts:upto(110, 82)
- amounts:upto(110, 83)
- amounts:upto(110, 84)
- amounts:upto(110, 85)
- amounts:upto(110, 86)
- amounts:upto(110, 87)
- amounts:upto(110, 88)
- amounts:upto(110, 89)
- amounts:upto(110, 90)
- amounts:upto(110, 91)
- amounts:upto(110, 92)
- amounts:upto(110, 93)
- amounts:upto(110, 94)
- amounts:upto(110, 95)
- amounts:upto(110, 96)
- amounts:upto(110, 97)
- amounts:upto(110, 98)
- amounts:upto(110, 99)
- amounts:upto(110, 100)
- amounts:upto(110, 101)
- amounts:upto(110, 102)
- amounts:upto(110, 103)
- amounts:upto(110, 104)
- amounts:upto(110, 105)
- amounts:upto(110, 106)
- amounts:upto(110, 107)
- amounts:upto(110, 108)
- amounts:upto(110, 109)
- amounts:upto(110, 110)

### amounts:upto(109, ?B4)

- amounts:upto(109, 1)
- amounts:upto(109, 2)
- amounts:upto(109, 3)
- amounts:upto(109, 4)
- amounts:upto(109, 5)
- amounts:upto(109, 6)
- amounts:upto(109, 7)
- amounts:upto(109, 8)
- amounts:upto(109, 9)
- amounts:upto(109, 10)
- amounts:upto(109, 11)
- amounts:upto(109, 12)
- amounts:upto(109, 13)
- amounts:upto(109, 14)
- amounts:upto(109, 15)
- amounts:upto(109, 16)
- amounts:upto(109, 17)
- amounts:upto(109, 18)
- amounts:upto(109, 19)
- amounts:upto(109, 20)
- amounts:upto(109, 21)
- amounts:upto(109, 22)
- amounts:upto(109, 23)
- amounts:upto(109, 24)
- amounts:upto(109, 25)
- amounts:upto(109, 26)
- amounts:upto(109, 27)
- amounts:upto(109, 28)
- amounts:upto(109, 29)
- amounts:upto(109, 30)
- amounts:upto(109, 31)
- amounts:upto(109, 32)
- amounts:upto(109, 33)
- amounts:upto(109, 34)
- amounts:upto(109, 35)
- amounts:upto(109, 36)
- amounts:upto(109, 37)
- amounts:upto(109, 38)
- amounts:upto(109, 39)
- amounts:upto(109, 40)
- amounts:upto(109, 41)
- amounts:upto(109, 42)
- amounts:upto(109, 43)
- amounts:upto(109, 44)
- amounts:upto(109, 45)
- amounts:upto(109, 46)
- amounts:upto(109, 47)
- amounts:upto(109, 48)
- amounts:upto(109, 49)
- amounts:upto(109, 50)
- amounts:upto(109, 51)
- amounts:upto(109, 52)
- amounts:upto(109, 53)
- amounts:upto(109, 54)
- amounts:upto(109, 55)
- amounts:upto(109, 56)
- amounts:upto(109, 57)
- amounts:upto(109, 58)
- amounts:upto(109, 59)
- amounts:upto(109, 60)
- amounts:upto(109, 61)
- amounts:upto(109, 62)
- amounts:upto(109, 63)
- amounts:upto(109, 64)
- amounts:upto(109, 65)
- amounts:upto(109, 66)
- amounts:upto(109, 67)
- amounts:upto(109, 68)
- amounts:upto(109, 69)
- amounts:upto(109, 70)
- amounts:upto(109, 71)
- amounts:upto(109, 72)
- amounts:upto(109, 73)
- amounts:upto(109, 74)
- amounts:upto(109, 75)
- amounts:upto(109, 76)
- amounts:upto(109, 77)
- amounts:upto(109, 78)
- amounts:upto(109, 79)
- amounts:upto(109, 80)
- amounts:upto(109, 81)
- amounts:upto(109, 82)
- amounts:upto(109, 83)
- amounts:upto(109, 84)
- amounts:upto(109, 85)
- amounts:upto(109, 86)
- amounts:upto(109, 87)
- amounts:upto(109, 88)
- amounts:upto(109, 89)
- amounts:upto(109, 90)
- amounts:upto(109, 91)
- amounts:upto(109, 92)
- amounts:upto(109, 93)
- amounts:upto(109, 94)
- amounts:upto(109, 95)
- amounts:upto(109, 96)
- amounts:upto(109, 97)
- amounts:upto(109, 98)
- amounts:upto(109, 99)
- amounts:upto(109, 100)
- amounts:upto(109, 101)
- amounts:upto(109, 102)
- amounts:upto(109, 103)
- amounts:upto(109, 104)
- amounts:upto(109, 105)
- amounts:upto(109, 106)
- amounts:upto(109, 107)
- amounts:upto(109, 108)
- amounts:upto(109, 109)

### amounts:upto(108, ?C4)

- amounts:upto(108, 1)
- amounts:upto(108, 2)
- amounts:upto(108, 3)
- amounts:upto(108, 4)
- amounts:upto(108, 5)
- amounts:upto(108, 6)
- amounts:upto(108, 7)
- amounts:upto(108, 8)
- amounts:upto(108, 9)
- amounts:upto(108, 10)
- amounts:upto(108, 11)
- amounts:upto(108, 12)
- amounts:upto(108, 13)
- amounts:upto(108, 14)
- amounts:upto(108, 15)
- amounts:upto(108, 16)
- amounts:upto(108, 17)
- amounts:upto(108, 18)
- amounts:upto(108, 19)
- amounts:upto(108, 20)
- amounts:upto(108, 21)
- amounts:upto(108, 22)
- amounts:upto(108, 23)
- amounts:upto(108, 24)
- amounts:upto(108, 25)
- amounts:upto(108, 26)
- amounts:upto(108, 27)
- amounts:upto(108, 28)
- amounts:upto(108, 29)
- amounts:upto(108, 30)
- amounts:upto(108, 31)
- amounts:upto(108, 32)
- amounts:upto(108, 33)
- amounts:upto(108, 34)
- amounts:upto(108, 35)
- amounts:upto(108, 36)
- amounts:upto(108, 37)
- amounts:upto(108, 38)
- amounts:upto(108, 39)
- amounts:upto(108, 40)
- amounts:upto(108, 41)
- amounts:upto(108, 42)
- amounts:upto(108, 43)
- amounts:upto(108, 44)
- amounts:upto(108, 45)
- amounts:upto(108, 46)
- amounts:upto(108, 47)
- amounts:upto(108, 48)
- amounts:upto(108, 49)
- amounts:upto(108, 50)
- amounts:upto(108, 51)
- amounts:upto(108, 52)
- amounts:upto(108, 53)
- amounts:upto(108, 54)
- amounts:upto(108, 55)
- amounts:upto(108, 56)
- amounts:upto(108, 57)
- amounts:upto(108, 58)
- amounts:upto(108, 59)
- amounts:upto(108, 60)
- amounts:upto(108, 61)
- amounts:upto(108, 62)
- amounts:upto(108, 63)
- amounts:upto(108, 64)
- amounts:upto(108, 65)
- amounts:upto(108, 66)
- amounts:upto(108, 67)
- amounts:upto(108, 68)
- amounts:upto(108, 69)
- amounts:upto(108, 70)
- amounts:upto(108, 71)
- amounts:upto(108, 72)
- amounts:upto(108, 73)
- amounts:upto(108, 74)
- amounts:upto(108, 75)
- amounts:upto(108, 76)
- amounts:upto(108, 77)
- amounts:upto(108, 78)
- amounts:upto(108, 79)
- amounts:upto(108, 80)
- amounts:upto(108, 81)
- amounts:upto(108, 82)
- amounts:upto(108, 83)
- amounts:upto(108, 84)
- amounts:upto(108, 85)
- amounts:upto(108, 86)
- amounts:upto(108, 87)
- amounts:upto(108, 88)
- amounts:upto(108, 89)
- amounts:upto(108, 90)
- amounts:upto(108, 91)
- amounts:upto(108, 92)
- amounts:upto(108, 93)
- amounts:upto(108, 94)
- amounts:upto(108, 95)
- amounts:upto(108, 96)
- amounts:upto(108, 97)
- amounts:upto(108, 98)
- amounts:upto(108, 99)
- amounts:upto(108, 100)
- amounts:upto(108, 101)
- amounts:upto(108, 102)
- amounts:upto(108, 103)
- amounts:upto(108, 104)
- amounts:upto(108, 105)
- amounts:upto(108, 106)
- amounts:upto(108, 107)
- amounts:upto(108, 108)

### amounts:upto(107, ?D4)

- amounts:upto(107, 1)
- amounts:upto(107, 2)
- amounts:upto(107, 3)
- amounts:upto(107, 4)
- amounts:upto(107, 5)
- amounts:upto(107, 6)
- amounts:upto(107, 7)
- amounts:upto(107, 8)
- amounts:upto(107, 9)
- amounts:upto(107, 10)
- amounts:upto(107, 11)
- amounts:upto(107, 12)
- amounts:upto(107, 13)
- amounts:upto(107, 14)
- amounts:upto(107, 15)
- amounts:upto(107, 16)
- amounts:upto(107, 17)
- amounts:upto(107, 18)
- amounts:upto(107, 19)
- amounts:upto(107, 20)
- amounts:upto(107, 21)
- amounts:upto(107, 22)
- amounts:upto(107, 23)
- amounts:upto(107, 24)
- amounts:upto(107, 25)
- amounts:upto(107, 26)
- amounts:upto(107, 27)
- amounts:upto(107, 28)
- amounts:upto(107, 29)
- amounts:upto(107, 30)
- amounts:upto(107, 31)
- amounts:upto(107, 32)
- amounts:upto(107, 33)
- amounts:upto(107, 34)
- amounts:upto(107, 35)
- amounts:upto(107, 36)
- amounts:upto(107, 37)
- amounts:upto(107, 38)
- amounts:upto(107, 39)
- amounts:upto(107, 40)
- amounts:upto(107, 41)
- amounts:upto(107, 42)
- amounts:upto(107, 43)
- amounts:upto(107, 44)
- amounts:upto(107, 45)
- amounts:upto(107, 46)
- amounts:upto(107, 47)
- amounts:upto(107, 48)
- amounts:upto(107, 49)
- amounts:upto(107, 50)
- amounts:upto(107, 51)
- amounts:upto(107, 52)
- amounts:upto(107, 53)
- amounts:upto(107, 54)
- amounts:upto(107, 55)
- amounts:upto(107, 56)
- amounts:upto(107, 57)
- amounts:upto(107, 58)
- amounts:upto(107, 59)
- amounts:upto(107, 60)
- amounts:upto(107, 61)
- amounts:upto(107, 62)
- amounts:upto(107, 63)
- amounts:upto(107, 64)
- amounts:upto(107, 65)
- amounts:upto(107, 66)
- amounts:upto(107, 67)
- amounts:upto(107, 68)
- amounts:upto(107, 69)
- amounts:upto(107, 70)
- amounts:upto(107, 71)
- amounts:upto(107, 72)
- amounts:upto(107, 73)
- amounts:upto(107, 74)
- amounts:upto(107, 75)
- amounts:upto(107, 76)
- amounts:upto(107, 77)
- amounts:upto(107, 78)
- amounts:upto(107, 79)
- amounts:upto(107, 80)
- amounts:upto(107, 81)
- amounts:upto(107, 82)
- amounts:upto(107, 83)
- amounts:upto(107, 84)
- amounts:upto(107, 85)
- amounts:upto(107, 86)
- amounts:upto(107, 87)
- amounts:upto(107, 88)
- amounts:upto(107, 89)
- amounts:upto(107, 90)
- amounts:upto(107, 91)
- amounts:upto(107, 92)
- amounts:upto(107, 93)
- amounts:upto(107, 94)
- amounts:upto(107, 95)
- amounts:upto(107, 96)
- amounts:upto(107, 97)
- amounts:upto(107, 98)
- amounts:upto(107, 99)
- amounts:upto(107, 100)
- amounts:upto(107, 101)
- amounts:upto(107, 102)
- amounts:upto(107, 103)
- amounts:upto(107, 104)
- amounts:upto(107, 105)
- amounts:upto(107, 106)
- amounts:upto(107, 107)

### amounts:upto(106, ?E4)

- amounts:upto(106, 1)
- amounts:upto(106, 2)
- amounts:upto(106, 3)
- amounts:upto(106, 4)
- amounts:upto(106, 5)
- amounts:upto(106, 6)
- amounts:upto(106, 7)
- amounts:upto(106, 8)
- amounts:upto(106, 9)
- amounts:upto(106, 10)
- amounts:upto(106, 11)
- amounts:upto(106, 12)
- amounts:upto(106, 13)
- amounts:upto(106, 14)
- amounts:upto(106, 15)
- amounts:upto(106, 16)
- amounts:upto(106, 17)
- amounts:upto(106, 18)
- amounts:upto(106, 19)
- amounts:upto(106, 20)
- amounts:upto(106, 21)
- amounts:upto(106, 22)
- amounts:upto(106, 23)
- amounts:upto(106, 24)
- amounts:upto(106, 25)
- amounts:upto(106, 26)
- amounts:upto(106, 27)
- amounts:upto(106, 28)
- amounts:upto(106, 29)
- amounts:upto(106, 30)
- amounts:upto(106, 31)
- amounts:upto(106, 32)
- amounts:upto(106, 33)
- amounts:upto(106, 34)
- amounts:upto(106, 35)
- amounts:upto(106, 36)
- amounts:upto(106, 37)
- amounts:upto(106, 38)
- amounts:upto(106, 39)
- amounts:upto(106, 40)
- amounts:upto(106, 41)
- amounts:upto(106, 42)
- amounts:upto(106, 43)
- amounts:upto(106, 44)
- amounts:upto(106, 45)
- amounts:upto(106, 46)
- amounts:upto(106, 47)
- amounts:upto(106, 48)
- amounts:upto(106, 49)
- amounts:upto(106, 50)
- amounts:upto(106, 51)
- amounts:upto(106, 52)
- amounts:upto(106, 53)
- amounts:upto(106, 54)
- amounts:upto(106, 55)
- amounts:upto(106, 56)
- amounts:upto(106, 57)
- amounts:upto(106, 58)
- amounts:upto(106, 59)
- amounts:upto(106, 60)
- amounts:upto(106, 61)
- amounts:upto(106, 62)
- amounts:upto(106, 63)
- amounts:upto(106, 64)
- amounts:upto(106, 65)
- amounts:upto(106, 66)
- amounts:upto(106, 67)
- amounts:upto(106, 68)
- amounts:upto(106, 69)
- amounts:upto(106, 70)
- amounts:upto(106, 71)
- amounts:upto(106, 72)
- amounts:upto(106, 73)
- amounts:upto(106, 74)
- amounts:upto(106, 75)
- amounts:upto(106, 76)
- amounts:upto(106, 77)
- amounts:upto(106, 78)
- amounts:upto(106, 79)
- amounts:upto(106, 80)
- amounts:upto(106, 81)
- amounts:upto(106, 82)
- amounts:upto(106, 83)
- amounts:upto(106, 84)
- amounts:upto(106, 85)
- amounts:upto(106, 86)
- amounts:upto(106, 87)
- amounts:upto(106, 88)
- amounts:upto(106, 89)
- amounts:upto(106, 90)
- amounts:upto(106, 91)
- amounts:upto(106, 92)
- amounts:upto(106, 93)
- amounts:upto(106, 94)
- amounts:upto(106, 95)
- amounts:upto(106, 96)
- amounts:upto(106, 97)
- amounts:upto(106, 98)
- amounts:upto(106, 99)
- amounts:upto(106, 100)
- amounts:upto(106, 101)
- amounts:upto(106, 102)
- amounts:upto(106, 103)
- amounts:upto(106, 104)
- amounts:upto(106, 105)
- amounts:upto(106, 106)

### amounts:upto(105, ?F4)

- amounts:upto(105, 1)
- amounts:upto(105, 2)
- amounts:upto(105, 3)
- amounts:upto(105, 4)
- amounts:upto(105, 5)
- amounts:upto(105, 6)
- amounts:upto(105, 7)
- amounts:upto(105, 8)
- amounts:upto(105, 9)
- amounts:upto(105, 10)
- amounts:upto(105, 11)
- amounts:upto(105, 12)
- amounts:upto(105, 13)
- amounts:upto(105, 14)
- amounts:upto(105, 15)
- amounts:upto(105, 16)
- amounts:upto(105, 17)
- amounts:upto(105, 18)
- amounts:upto(105, 19)
- amounts:upto(105, 20)
- amounts:upto(105, 21)
- amounts:upto(105, 22)
- amounts:upto(105, 23)
- amounts:upto(105, 24)
- amounts:upto(105, 25)
- amounts:upto(105, 26)
- amounts:upto(105, 27)
- amounts:upto(105, 28)
- amounts:upto(105, 29)
- amounts:upto(105, 30)
- amounts:upto(105, 31)
- amounts:upto(105, 32)
- amounts:upto(105, 33)
- amounts:upto(105, 34)
- amounts:upto(105, 35)
- amounts:upto(105, 36)
- amounts:upto(105, 37)
- amounts:upto(105, 38)
- amounts:upto(105, 39)
- amounts:upto(105, 40)
- amounts:upto(105, 41)
- amounts:upto(105, 42)
- amounts:upto(105, 43)
- amounts:upto(105, 44)
- amounts:upto(105, 45)
- amounts:upto(105, 46)
- amounts:upto(105, 47)
- amounts:upto(105, 48)
- amounts:upto(105, 49)
- amounts:upto(105, 50)
- amounts:upto(105, 51)
- amounts:upto(105, 52)
- amounts:upto(105, 53)
- amounts:upto(105, 54)
- amounts:upto(105, 55)
- amounts:upto(105, 56)
- amounts:upto(105, 57)
- amounts:upto(105, 58)
- amounts:upto(105, 59)
- amounts:upto(105, 60)
- amounts:upto(105, 61)
- amounts:upto(105, 62)
- amounts:upto(105, 63)
- amounts:upto(105, 64)
- amounts:upto(105, 65)
- amounts:upto(105, 66)
- amounts:upto(105, 67)
- amounts:upto(105, 68)
- amounts:upto(105, 69)
- amounts:upto(105, 70)
- amounts:upto(105, 71)
- amounts:upto(105, 72)
- amounts:upto(105, 73)
- amounts:upto(105, 74)
- amounts:upto(105, 75)
- amounts:upto(105, 76)
- amounts:upto(105, 77)
- amounts:upto(105, 78)
- amounts:upto(105, 79)
- amounts:upto(105, 80)
- amounts:upto(105, 81)
- amounts:upto(105, 82)
- amounts:upto(105, 83)
- amounts:upto(105, 84)
- amounts:upto(105, 85)
- amounts:upto(105, 86)
- amounts:upto(105, 87)
- amounts:upto(105, 88)
- amounts:upto(105, 89)
- amounts:upto(105, 90)
- amounts:upto(105, 91)
- amounts:upto(105, 92)
- amounts:upto(105, 93)
- amounts:upto(105, 94)
- amounts:upto(105, 95)
- amounts:upto(105, 96)
- amounts:upto(105, 97)
- amounts:upto(105, 98)
- amounts:upto(105, 99)
- amounts:upto(105, 100)
- amounts:upto(105, 101)
- amounts:upto(105, 102)
- amounts:upto(105, 103)
- amounts:upto(105, 104)
- amounts:upto(105, 105)

### amounts:upto(104, ?G4)

- amounts:upto(104, 1)
- amounts:upto(104, 2)
- amounts:upto(104, 3)
- amounts:upto(104, 4)
- amounts:upto(104, 5)
- amounts:upto(104, 6)
- amounts:upto(104, 7)
- amounts:upto(104, 8)
- amounts:upto(104, 9)
- amounts:upto(104, 10)
- amounts:upto(104, 11)
- amounts:upto(104, 12)
- amounts:upto(104, 13)
- amounts:upto(104, 14)
- amounts:upto(104, 15)
- amounts:upto(104, 16)
- amounts:upto(104, 17)
- amounts:upto(104, 18)
- amounts:upto(104, 19)
- amounts:upto(104, 20)
- amounts:upto(104, 21)
- amounts:upto(104, 22)
- amounts:upto(104, 23)
- amounts:upto(104, 24)
- amounts:upto(104, 25)
- amounts:upto(104, 26)
- amounts:upto(104, 27)
- amounts:upto(104, 28)
- amounts:upto(104, 29)
- amounts:upto(104, 30)
- amounts:upto(104, 31)
- amounts:upto(104, 32)
- amounts:upto(104, 33)
- amounts:upto(104, 34)
- amounts:upto(104, 35)
- amounts:upto(104, 36)
- amounts:upto(104, 37)
- amounts:upto(104, 38)
- amounts:upto(104, 39)
- amounts:upto(104, 40)
- amounts:upto(104, 41)
- amounts:upto(104, 42)
- amounts:upto(104, 43)
- amounts:upto(104, 44)
- amounts:upto(104, 45)
- amounts:upto(104, 46)
- amounts:upto(104, 47)
- amounts:upto(104, 48)
- amounts:upto(104, 49)
- amounts:upto(104, 50)
- amounts:upto(104, 51)
- amounts:upto(104, 52)
- amounts:upto(104, 53)
- amounts:upto(104, 54)
- amounts:upto(104, 55)
- amounts:upto(104, 56)
- amounts:upto(104, 57)
- amounts:upto(104, 58)
- amounts:upto(104, 59)
- amounts:upto(104, 60)
- amounts:upto(104, 61)
- amounts:upto(104, 62)
- amounts:upto(104, 63)
- amounts:upto(104, 64)
- amounts:upto(104, 65)
- amounts:upto(104, 66)
- amounts:upto(104, 67)
- amounts:upto(104, 68)
- amounts:upto(104, 69)
- amounts:upto(104, 70)
- amounts:upto(104, 71)
- amounts:upto(104, 72)
- amounts:upto(104, 73)
- amounts:upto(104, 74)
- amounts:upto(104, 75)
- amounts:upto(104, 76)
- amounts:upto(104, 77)
- amounts:upto(104, 78)
- amounts:upto(104, 79)
- amounts:upto(104, 80)
- amounts:upto(104, 81)
- amounts:upto(104, 82)
- amounts:upto(104, 83)
- amounts:upto(104, 84)
- amounts:upto(104, 85)
- amounts:upto(104, 86)
- amounts:upto(104, 87)
- amounts:upto(104, 88)
- amounts:upto(104, 89)
- amounts:upto(104, 90)
- amounts:upto(104, 91)
- amounts:upto(104, 92)
- amounts:upto(104, 93)
- amounts:upto(104, 94)
- amounts:upto(104, 95)
- amounts:upto(104, 96)
- amounts:upto(104, 97)
- amounts:upto(104, 98)
- amounts:upto(104, 99)
- amounts:upto(104, 100)
- amounts:upto(104, 101)
- amounts:upto(104, 102)
- amounts:upto(104, 103)
- amounts:upto(104, 104)

### amounts:upto(103, ?H4)

- amounts:upto(103, 1)
- amounts:upto(103, 2)
- amounts:upto(103, 3)
- amounts:upto(103, 4)
- amounts:upto(103, 5)
- amounts:upto(103, 6)
- amounts:upto(103, 7)
- amounts:upto(103, 8)
- amounts:upto(103, 9)
- amounts:upto(103, 10)
- amounts:upto(103, 11)
- amounts:upto(103, 12)
- amounts:upto(103, 13)
- amounts:upto(103, 14)
- amounts:upto(103, 15)
- amounts:upto(103, 16)
- amounts:upto(103, 17)
- amounts:upto(103, 18)
- amounts:upto(103, 19)
- amounts:upto(103, 20)
- amounts:upto(103, 21)
- amounts:upto(103, 22)
- amounts:upto(103, 23)
- amounts:upto(103, 24)
- amounts:upto(103, 25)
- amounts:upto(103, 26)
- amounts:upto(103, 27)
- amounts:upto(103, 28)
- amounts:upto(103, 29)
- amounts:upto(103, 30)
- amounts:upto(103, 31)
- amounts:upto(103, 32)
- amounts:upto(103, 33)
- amounts:upto(103, 34)
- amounts:upto(103, 35)
- amounts:upto(103, 36)
- amounts:upto(103, 37)
- amounts:upto(103, 38)
- amounts:upto(103, 39)
- amounts:upto(103, 40)
- amounts:upto(103, 41)
- amounts:upto(103, 42)
- amounts:upto(103, 43)
- amounts:upto(103, 44)
- amounts:upto(103, 45)
- amounts:upto(103, 46)
- amounts:upto(103, 47)
- amounts:upto(103, 48)
- amounts:upto(103, 49)
- amounts:upto(103, 50)
- amounts:upto(103, 51)
- amounts:upto(103, 52)
- amounts:upto(103, 53)
- amounts:upto(103, 54)
- amounts:upto(103, 55)
- amounts:upto(103, 56)
- amounts:upto(103, 57)
- amounts:upto(103, 58)
- amounts:upto(103, 59)
- amounts:upto(103, 60)
- amounts:upto(103, 61)
- amounts:upto(103, 62)
- amounts:upto(103, 63)
- amounts:upto(103, 64)
- amounts:upto(103, 65)
- amounts:upto(103, 66)
- amounts:upto(103, 67)
- amounts:upto(103, 68)
- amounts:upto(103, 69)
- amounts:upto(103, 70)
- amounts:upto(103, 71)
- amounts:upto(103, 72)
- amounts:upto(103, 73)
- amounts:upto(103, 74)
- amounts:upto(103, 75)
- amounts:upto(103, 76)
- amounts:upto(103, 77)
- amounts:upto(103, 78)
- amounts:upto(103, 79)
- amounts:upto(103, 80)
- amounts:upto(103, 81)
- amounts:upto(103, 82)
- amounts:upto(103, 83)
- amounts:upto(103, 84)
- amounts:upto(103, 85)
- amounts:upto(103, 86)
- amounts:upto(103, 87)
- amounts:upto(103, 88)
- amounts:upto(103, 89)
- amounts:upto(103, 90)
- amounts:upto(103, 91)
- amounts:upto(103, 92)
- amounts:upto(103, 93)
- amounts:upto(103, 94)
- amounts:upto(103, 95)
- amounts:upto(103, 96)
- amounts:upto(103, 97)
- amounts:upto(103, 98)
- amounts:upto(103, 99)
- amounts:upto(103, 100)
- amounts:upto(103, 101)
- amounts:upto(103, 102)
- amounts:upto(103, 103)

### amounts:upto(102, ?I4)

- amounts:upto(102, 1)
- amounts:upto(102, 2)
- amounts:upto(102, 3)
- amounts:upto(102, 4)
- amounts:upto(102, 5)
- amounts:upto(102, 6)
- amounts:upto(102, 7)
- amounts:upto(102, 8)
- amounts:upto(102, 9)
- amounts:upto(102, 10)
- amounts:upto(102, 11)
- amounts:upto(102, 12)
- amounts:upto(102, 13)
- amounts:upto(102, 14)
- amounts:upto(102, 15)
- amounts:upto(102, 16)
- amounts:upto(102, 17)
- amounts:upto(102, 18)
- amounts:upto(102, 19)
- amounts:upto(102, 20)
- amounts:upto(102, 21)
- amounts:upto(102, 22)
- amounts:upto(102, 23)
- amounts:upto(102, 24)
- amounts:upto(102, 25)
- amounts:upto(102, 26)
- amounts:upto(102, 27)
- amounts:upto(102, 28)
- amounts:upto(102, 29)
- amounts:upto(102, 30)
- amounts:upto(102, 31)
- amounts:upto(102, 32)
- amounts:upto(102, 33)
- amounts:upto(102, 34)
- amounts:upto(102, 35)
- amounts:upto(102, 36)
- amounts:upto(102, 37)
- amounts:upto(102, 38)
- amounts:upto(102, 39)
- amounts:upto(102, 40)
- amounts:upto(102, 41)
- amounts:upto(102, 42)
- amounts:upto(102, 43)
- amounts:upto(102, 44)
- amounts:upto(102, 45)
- amounts:upto(102, 46)
- amounts:upto(102, 47)
- amounts:upto(102, 48)
- amounts:upto(102, 49)
- amounts:upto(102, 50)
- amounts:upto(102, 51)
- amounts:upto(102, 52)
- amounts:upto(102, 53)
- amounts:upto(102, 54)
- amounts:upto(102, 55)
- amounts:upto(102, 56)
- amounts:upto(102, 57)
- amounts:upto(102, 58)
- amounts:upto(102, 59)
- amounts:upto(102, 60)
- amounts:upto(102, 61)
- amounts:upto(102, 62)
- amounts:upto(102, 63)
- amounts:upto(102, 64)
- amounts:upto(102, 65)
- amounts:upto(102, 66)
- amounts:upto(102, 67)
- amounts:upto(102, 68)
- amounts:upto(102, 69)
- amounts:upto(102, 70)
- amounts:upto(102, 71)
- amounts:upto(102, 72)
- amounts:upto(102, 73)
- amounts:upto(102, 74)
- amounts:upto(102, 75)
- amounts:upto(102, 76)
- amounts:upto(102, 77)
- amounts:upto(102, 78)
- amounts:upto(102, 79)
- amounts:upto(102, 80)
- amounts:upto(102, 81)
- amounts:upto(102, 82)
- amounts:upto(102, 83)
- amounts:upto(102, 84)
- amounts:upto(102, 85)
- amounts:upto(102, 86)
- amounts:upto(102, 87)
- amounts:upto(102, 88)
- amounts:upto(102, 89)
- amounts:upto(102, 90)
- amounts:upto(102, 91)
- amounts:upto(102, 92)
- amounts:upto(102, 93)
- amounts:upto(102, 94)
- amounts:upto(102, 95)
- amounts:upto(102, 96)
- amounts:upto(102, 97)
- amounts:upto(102, 98)
- amounts:upto(102, 99)
- amounts:upto(102, 100)
- amounts:upto(102, 101)
- amounts:upto(102, 102)

### amounts:upto(101, ?J4)

- amounts:upto(101, 1)
- amounts:upto(101, 2)
- amounts:upto(101, 3)
- amounts:upto(101, 4)
- amounts:upto(101, 5)
- amounts:upto(101, 6)
- amounts:upto(101, 7)
- amounts:upto(101, 8)
- amounts:upto(101, 9)
- amounts:upto(101, 10)
- amounts:upto(101, 11)
- amounts:upto(101, 12)
- amounts:upto(101, 13)
- amounts:upto(101, 14)
- amounts:upto(101, 15)
- amounts:upto(101, 16)
- amounts:upto(101, 17)
- amounts:upto(101, 18)
- amounts:upto(101, 19)
- amounts:upto(101, 20)
- amounts:upto(101, 21)
- amounts:upto(101, 22)
- amounts:upto(101, 23)
- amounts:upto(101, 24)
- amounts:upto(101, 25)
- amounts:upto(101, 26)
- amounts:upto(101, 27)
- amounts:upto(101, 28)
- amounts:upto(101, 29)
- amounts:upto(101, 30)
- amounts:upto(101, 31)
- amounts:upto(101, 32)
- amounts:upto(101, 33)
- amounts:upto(101, 34)
- amounts:upto(101, 35)
- amounts:upto(101, 36)
- amounts:upto(101, 37)
- amounts:upto(101, 38)
- amounts:upto(101, 39)
- amounts:upto(101, 40)
- amounts:upto(101, 41)
- amounts:upto(101, 42)
- amounts:upto(101, 43)
- amounts:upto(101, 44)
- amounts:upto(101, 45)
- amounts:upto(101, 46)
- amounts:upto(101, 47)
- amounts:upto(101, 48)
- amounts:upto(101, 49)
- amounts:upto(101, 50)
- amounts:upto(101, 51)
- amounts:upto(101, 52)
- amounts:upto(101, 53)
- amounts:upto(101, 54)
- amounts:upto(101, 55)
- amounts:upto(101, 56)
- amounts:upto(101, 57)
- amounts:upto(101, 58)
- amounts:upto(101, 59)
- amounts:upto(101, 60)
- amounts:upto(101, 61)
- amounts:upto(101, 62)
- amounts:upto(101, 63)
- amounts:upto(101, 64)
- amounts:upto(101, 65)
- amounts:upto(101, 66)
- amounts:upto(101, 67)
- amounts:upto(101, 68)
- amounts:upto(101, 69)
- amounts:upto(101, 70)
- amounts:upto(101, 71)
- amounts:upto(101, 72)
- amounts:upto(101, 73)
- amounts:upto(101, 74)
- amounts:upto(101, 75)
- amounts:upto(101, 76)
- amounts:upto(101, 77)
- amounts:upto(101, 78)
- amounts:upto(101, 79)
- amounts:upto(101, 80)
- amounts:upto(101, 81)
- amounts:upto(101, 82)
- amounts:upto(101, 83)
- amounts:upto(101, 84)
- amounts:upto(101, 85)
- amounts:upto(101, 86)
- amounts:upto(101, 87)
- amounts:upto(101, 88)
- amounts:upto(101, 89)
- amounts:upto(101, 90)
- amounts:upto(101, 91)
- amounts:upto(101, 92)
- amounts:upto(101, 93)
- amounts:upto(101, 94)
- amounts:upto(101, 95)
- amounts:upto(101, 96)
- amounts:upto(101, 97)
- amounts:upto(101, 98)
- amounts:upto(101, 99)
- amounts:upto(101, 100)
- amounts:upto(101, 101)

### amounts:upto(100, ?K4)

- amounts:upto(100, 1)
- amounts:upto(100, 2)
- amounts:upto(100, 3)
- amounts:upto(100, 4)
- amounts:upto(100, 5)
- amounts:upto(100, 6)
- amounts:upto(100, 7)
- amounts:upto(100, 8)
- amounts:upto(100, 9)
- amounts:upto(100, 10)
- amounts:upto(100, 11)
- amounts:upto(100, 12)
- amounts:upto(100, 13)
- amounts:upto(100, 14)
- amounts:upto(100, 15)
- amounts:upto(100, 16)
- amounts:upto(100, 17)
- amounts:upto(100, 18)
- amounts:upto(100, 19)
- amounts:upto(100, 20)
- amounts:upto(100, 21)
- amounts:upto(100, 22)
- amounts:upto(100, 23)
- amounts:upto(100, 24)
- amounts:upto(100, 25)
- amounts:upto(100, 26)
- amounts:upto(100, 27)
- amounts:upto(100, 28)
- amounts:upto(100, 29)
- amounts:upto(100, 30)
- amounts:upto(100, 31)
- amounts:upto(100, 32)
- amounts:upto(100, 33)
- amounts:upto(100, 34)
- amounts:upto(100, 35)
- amounts:upto(100, 36)
- amounts:upto(100, 37)
- amounts:upto(100, 38)
- amounts:upto(100, 39)
- amounts:upto(100, 40)
- amounts:upto(100, 41)
- amounts:upto(100, 42)
- amounts:upto(100, 43)
- amounts:upto(100, 44)
- amounts:upto(100, 45)
- amounts:upto(100, 46)
- amounts:upto(100, 47)
- amounts:upto(100, 48)
- amounts:upto(100, 49)
- amounts:upto(100, 50)
- amounts:upto(100, 51)
- amounts:upto(100, 52)
- amounts:upto(100, 53)
- amounts:upto(100, 54)
- amounts:upto(100, 55)
- amounts:upto(100, 56)
- amounts:upto(100, 57)
- amounts:upto(100, 58)
- amounts:upto(100, 59)
- amounts:upto(100, 60)
- amounts:upto(100, 61)
- amounts:upto(100, 62)
- amounts:upto(100, 63)
- amounts:upto(100, 64)
- amounts:upto(100, 65)
- amounts:upto(100, 66)
- amounts:upto(100, 67)
- amounts:upto(100, 68)
- amounts:upto(100, 69)
- amounts:upto(100, 70)
- amounts:upto(100, 71)
- amounts:upto(100, 72)
- amounts:upto(100, 73)
- amounts:upto(100, 74)
- amounts:upto(100, 75)
- amounts:upto(100, 76)
- amounts:upto(100, 77)
- amounts:upto(100, 78)
- amounts:upto(100, 79)
- amounts:upto(100, 80)
- amounts:upto(100, 81)
- amounts:upto(100, 82)
- amounts:upto(100, 83)
- amounts:upto(100, 84)
- amounts:upto(100, 85)
- amounts:upto(100, 86)
- amounts:upto(100, 87)
- amounts:upto(100, 88)
- amounts:upto(100, 89)
- amounts:upto(100, 90)
- amounts:upto(100, 91)
- amounts:upto(100, 92)
- amounts:upto(100, 93)
- amounts:upto(100, 94)
- amounts:upto(100, 95)
- amounts:upto(100, 96)
- amounts:upto(100, 97)
- amounts:upto(100, 98)
- amounts:upto(100, 99)
- amounts:upto(100, 100)

### amounts:upto(99, ?L4)

- amounts:upto(99, 1)
- amounts:upto(99, 2)
- amounts:upto(99, 3)
- amounts:upto(99, 4)
- amounts:upto(99, 5)
- amounts:upto(99, 6)
- amounts:upto(99, 7)
- amounts:upto(99, 8)
- amounts:upto(99, 9)
- amounts:upto(99, 10)
- amounts:upto(99, 11)
- amounts:upto(99, 12)
- amounts:upto(99, 13)
- amounts:upto(99, 14)
- amounts:upto(99, 15)
- amounts:upto(99, 16)
- amounts:upto(99, 17)
- amounts:upto(99, 18)
- amounts:upto(99, 19)
- amounts:upto(99, 20)
- amounts:upto(99, 21)
- amounts:upto(99, 22)
- amounts:upto(99, 23)
- amounts:upto(99, 24)
- amounts:upto(99, 25)
- amounts:upto(99, 26)
- amounts:upto(99, 27)
- amounts:upto(99, 28)
- amounts:upto(99, 29)
- amounts:upto(99, 30)
- amounts:upto(99, 31)
- amounts:upto(99, 32)
- amounts:upto(99, 33)
- amounts:upto(99, 34)
- amounts:upto(99, 35)
- amounts:upto(99, 36)
- amounts:upto(99, 37)
- amounts:upto(99, 38)
- amounts:upto(99, 39)
- amounts:upto(99, 40)
- amounts:upto(99, 41)
- amounts:upto(99, 42)
- amounts:upto(99, 43)
- amounts:upto(99, 44)
- amounts:upto(99, 45)
- amounts:upto(99, 46)
- amounts:upto(99, 47)
- amounts:upto(99, 48)
- amounts:upto(99, 49)
- amounts:upto(99, 50)
- amounts:upto(99, 51)
- amounts:upto(99, 52)
- amounts:upto(99, 53)
- amounts:upto(99, 54)
- amounts:upto(99, 55)
- amounts:upto(99, 56)
- amounts:upto(99, 57)
- amounts:upto(99, 58)
- amounts:upto(99, 59)
- amounts:upto(99, 60)
- amounts:upto(99, 61)
- amounts:upto(99, 62)
- amounts:upto(99, 63)
- amounts:upto(99, 64)
- amounts:upto(99, 65)
- amounts:upto(99, 66)
- amounts:upto(99, 67)
- amounts:upto(99, 68)
- amounts:upto(99, 69)
- amounts:upto(99, 70)
- amounts:upto(99, 71)
- amounts:upto(99, 72)
- amounts:upto(99, 73)
- amounts:upto(99, 74)
- amounts:upto(99, 75)
- amounts:upto(99, 76)
- amounts:upto(99, 77)
- amounts:upto(99, 78)
- amounts:upto(99, 79)
- amounts:upto(99, 80)
- amounts:upto(99, 81)
- amounts:upto(99, 82)
- amounts:upto(99, 83)
- amounts:upto(99, 84)
- amounts:upto(99, 85)
- amounts:upto(99, 86)
- amounts:upto(99, 87)
- amounts:upto(99, 88)
- amounts:upto(99, 89)
- amounts:upto(99, 90)
- amounts:upto(99, 91)
- amounts:upto(99, 92)
- amounts:upto(99, 93)
- amounts:upto(99, 94)
- amounts:upto(99, 95)
- amounts:upto(99, 96)
- amounts:upto(99, 97)
- amounts:upto(99, 98)
- amounts:upto(99, 99)

### amounts:upto(98, ?M4)

- amounts:upto(98, 1)
- amounts:upto(98, 2)
- amounts:upto(98, 3)
- amounts:upto(98, 4)
- amounts:upto(98, 5)
- amounts:upto(98, 6)
- amounts:upto(98, 7)
- amounts:upto(98, 8)
- amounts:upto(98, 9)
- amounts:upto(98, 10)
- amounts:upto(98, 11)
- amounts:upto(98, 12)
- amounts:upto(98, 13)
- amounts:upto(98, 14)
- amounts:upto(98, 15)
- amounts:upto(98, 16)
- amounts:upto(98, 17)
- amounts:upto(98, 18)
- amounts:upto(98, 19)
- amounts:upto(98, 20)
- amounts:upto(98, 21)
- amounts:upto(98, 22)
- amounts:upto(98, 23)
- amounts:upto(98, 24)
- amounts:upto(98, 25)
- amounts:upto(98, 26)
- amounts:upto(98, 27)
- amounts:upto(98, 28)
- amounts:upto(98, 29)
- amounts:upto(98, 30)
- amounts:upto(98, 31)
- amounts:upto(98, 32)
- amounts:upto(98, 33)
- amounts:upto(98, 34)
- amounts:upto(98, 35)
- amounts:upto(98, 36)
- amounts:upto(98, 37)
- amounts:upto(98, 38)
- amounts:upto(98, 39)
- amounts:upto(98, 40)
- amounts:upto(98, 41)
- amounts:upto(98, 42)
- amounts:upto(98, 43)
- amounts:upto(98, 44)
- amounts:upto(98, 45)
- amounts:upto(98, 46)
- amounts:upto(98, 47)
- amounts:upto(98, 48)
- amounts:upto(98, 49)
- amounts:upto(98, 50)
- amounts:upto(98, 51)
- amounts:upto(98, 52)
- amounts:upto(98, 53)
- amounts:upto(98, 54)
- amounts:upto(98, 55)
- amounts:upto(98, 56)
- amounts:upto(98, 57)
- amounts:upto(98, 58)
- amounts:upto(98, 59)
- amounts:upto(98, 60)
- amounts:upto(98, 61)
- amounts:upto(98, 62)
- amounts:upto(98, 63)
- amounts:upto(98, 64)
- amounts:upto(98, 65)
- amounts:upto(98, 66)
- amounts:upto(98, 67)
- amounts:upto(98, 68)
- amounts:upto(98, 69)
- amounts:upto(98, 70)
- amounts:upto(98, 71)
- amounts:upto(98, 72)
- amounts:upto(98, 73)
- amounts:upto(98, 74)
- amounts:upto(98, 75)
- amounts:upto(98, 76)
- amounts:upto(98, 77)
- amounts:upto(98, 78)
- amounts:upto(98, 79)
- amounts:upto(98, 80)
- amounts:upto(98, 81)
- amounts:upto(98, 82)
- amounts:upto(98, 83)
- amounts:upto(98, 84)
- amounts:upto(98, 85)
- amounts:upto(98, 86)
- amounts:upto(98, 87)
- amounts:upto(98, 88)
- amounts:upto(98, 89)
- amounts:upto(98, 90)
- amounts:upto(98, 91)
- amounts:upto(98, 92)
- amounts:upto(98, 93)
- amounts:upto(98, 94)
- amounts:upto(98, 95)
- amounts:upto(98, 96)
- amounts:upto(98, 97)
- amounts:upto(98, 98)

### amounts:upto(97, ?N4)

- amounts:upto(97, 1)
- amounts:upto(97, 2)
- amounts:upto(97, 3)
- amounts:upto(97, 4)
- amounts:upto(97, 5)
- amounts:upto(97, 6)
- amounts:upto(97, 7)
- amounts:upto(97, 8)
- amounts:upto(97, 9)
- amounts:upto(97, 10)
- amounts:upto(97, 11)
- amounts:upto(97, 12)
- amounts:upto(97, 13)
- amounts:upto(97, 14)
- amounts:upto(97, 15)
- amounts:upto(97, 16)
- amounts:upto(97, 17)
- amounts:upto(97, 18)
- amounts:upto(97, 19)
- amounts:upto(97, 20)
- amounts:upto(97, 21)
- amounts:upto(97, 22)
- amounts:upto(97, 23)
- amounts:upto(97, 24)
- amounts:upto(97, 25)
- amounts:upto(97, 26)
- amounts:upto(97, 27)
- amounts:upto(97, 28)
- amounts:upto(97, 29)
- amounts:upto(97, 30)
- amounts:upto(97, 31)
- amounts:upto(97, 32)
- amounts:upto(97, 33)
- amounts:upto(97, 34)
- amounts:upto(97, 35)
- amounts:upto(97, 36)
- amounts:upto(97, 37)
- amounts:upto(97, 38)
- amounts:upto(97, 39)
- amounts:upto(97, 40)
- amounts:upto(97, 41)
- amounts:upto(97, 42)
- amounts:upto(97, 43)
- amounts:upto(97, 44)
- amounts:upto(97, 45)
- amounts:upto(97, 46)
- amounts:upto(97, 47)
- amounts:upto(97, 48)
- amounts:upto(97, 49)
- amounts:upto(97, 50)
- amounts:upto(97, 51)
- amounts:upto(97, 52)
- amounts:upto(97, 53)
- amounts:upto(97, 54)
- amounts:upto(97, 55)
- amounts:upto(97, 56)
- amounts:upto(97, 57)
- amounts:upto(97, 58)
- amounts:upto(97, 59)
- amounts:upto(97, 60)
- amounts:upto(97, 61)
- amounts:upto(97, 62)
- amounts:upto(97, 63)
- amounts:upto(97, 64)
- amounts:upto(97, 65)
- amounts:upto(97, 66)
- amounts:upto(97, 67)
- amounts:upto(97, 68)
- amounts:upto(97, 69)
- amounts:upto(97, 70)
- amounts:upto(97, 71)
- amounts:upto(97, 72)
- amounts:upto(97, 73)
- amounts:upto(97, 74)
- amounts:upto(97, 75)
- amounts:upto(97, 76)
- amounts:upto(97, 77)
- amounts:upto(97, 78)
- amounts:upto(97, 79)
- amounts:upto(97, 80)
- amounts:upto(97, 81)
- amounts:upto(97, 82)
- amounts:upto(97, 83)
- amounts:upto(97, 84)
- amounts:upto(97, 85)
- amounts:upto(97, 86)
- amounts:upto(97, 87)
- amounts:upto(97, 88)
- amounts:upto(97, 89)
- amounts:upto(97, 90)
- amounts:upto(97, 91)
- amounts:upto(97, 92)
- amounts:upto(97, 93)
- amounts:upto(97, 94)
- amounts:upto(97, 95)
- amounts:upto(97, 96)
- amounts:upto(97, 97)

### amounts:upto(96, ?O4)

- amounts:upto(96, 1)
- amounts:upto(96, 2)
- amounts:upto(96, 3)
- amounts:upto(96, 4)
- amounts:upto(96, 5)
- amounts:upto(96, 6)
- amounts:upto(96, 7)
- amounts:upto(96, 8)
- amounts:upto(96, 9)
- amounts:upto(96, 10)
- amounts:upto(96, 11)
- amounts:upto(96, 12)
- amounts:upto(96, 13)
- amounts:upto(96, 14)
- amounts:upto(96, 15)
- amounts:upto(96, 16)
- amounts:upto(96, 17)
- amounts:upto(96, 18)
- amounts:upto(96, 19)
- amounts:upto(96, 20)
- amounts:upto(96, 21)
- amounts:upto(96, 22)
- amounts:upto(96, 23)
- amounts:upto(96, 24)
- amounts:upto(96, 25)
- amounts:upto(96, 26)
- amounts:upto(96, 27)
- amounts:upto(96, 28)
- amounts:upto(96, 29)
- amounts:upto(96, 30)
- amounts:upto(96, 31)
- amounts:upto(96, 32)
- amounts:upto(96, 33)
- amounts:upto(96, 34)
- amounts:upto(96, 35)
- amounts:upto(96, 36)
- amounts:upto(96, 37)
- amounts:upto(96, 38)
- amounts:upto(96, 39)
- amounts:upto(96, 40)
- amounts:upto(96, 41)
- amounts:upto(96, 42)
- amounts:upto(96, 43)
- amounts:upto(96, 44)
- amounts:upto(96, 45)
- amounts:upto(96, 46)
- amounts:upto(96, 47)
- amounts:upto(96, 48)
- amounts:upto(96, 49)
- amounts:upto(96, 50)
- amounts:upto(96, 51)
- amounts:upto(96, 52)
- amounts:upto(96, 53)
- amounts:upto(96, 54)
- amounts:upto(96, 55)
- amounts:upto(96, 56)
- amounts:upto(96, 57)
- amounts:upto(96, 58)
- amounts:upto(96, 59)
- amounts:upto(96, 60)
- amounts:upto(96, 61)
- amounts:upto(96, 62)
- amounts:upto(96, 63)
- amounts:upto(96, 64)
- amounts:upto(96, 65)
- amounts:upto(96, 66)
- amounts:upto(96, 67)
- amounts:upto(96, 68)
- amounts:upto(96, 69)
- amounts:upto(96, 70)
- amounts:upto(96, 71)
- amounts:upto(96, 72)
- amounts:upto(96, 73)
- amounts:upto(96, 74)
- amounts:upto(96, 75)
- amounts:upto(96, 76)
- amounts:upto(96, 77)
- amounts:upto(96, 78)
- amounts:upto(96, 79)
- amounts:upto(96, 80)
- amounts:upto(96, 81)
- amounts:upto(96, 82)
- amounts:upto(96, 83)
- amounts:upto(96, 84)
- amounts:upto(96, 85)
- amounts:upto(96, 86)
- amounts:upto(96, 87)
- amounts:upto(96, 88)
- amounts:upto(96, 89)
- amounts:upto(96, 90)
- amounts:upto(96, 91)
- amounts:upto(96, 92)
- amounts:upto(96, 93)
- amounts:upto(96, 94)
- amounts:upto(96, 95)
- amounts:upto(96, 96)

### amounts:upto(95, ?P4)

- amounts:upto(95, 1)
- amounts:upto(95, 2)
- amounts:upto(95, 3)
- amounts:upto(95, 4)
- amounts:upto(95, 5)
- amounts:upto(95, 6)
- amounts:upto(95, 7)
- amounts:upto(95, 8)
- amounts:upto(95, 9)
- amounts:upto(95, 10)
- amounts:upto(95, 11)
- amounts:upto(95, 12)
- amounts:upto(95, 13)
- amounts:upto(95, 14)
- amounts:upto(95, 15)
- amounts:upto(95, 16)
- amounts:upto(95, 17)
- amounts:upto(95, 18)
- amounts:upto(95, 19)
- amounts:upto(95, 20)
- amounts:upto(95, 21)
- amounts:upto(95, 22)
- amounts:upto(95, 23)
- amounts:upto(95, 24)
- amounts:upto(95, 25)
- amounts:upto(95, 26)
- amounts:upto(95, 27)
- amounts:upto(95, 28)
- amounts:upto(95, 29)
- amounts:upto(95, 30)
- amounts:upto(95, 31)
- amounts:upto(95, 32)
- amounts:upto(95, 33)
- amounts:upto(95, 34)
- amounts:upto(95, 35)
- amounts:upto(95, 36)
- amounts:upto(95, 37)
- amounts:upto(95, 38)
- amounts:upto(95, 39)
- amounts:upto(95, 40)
- amounts:upto(95, 41)
- amounts:upto(95, 42)
- amounts:upto(95, 43)
- amounts:upto(95, 44)
- amounts:upto(95, 45)
- amounts:upto(95, 46)
- amounts:upto(95, 47)
- amounts:upto(95, 48)
- amounts:upto(95, 49)
- amounts:upto(95, 50)
- amounts:upto(95, 51)
- amounts:upto(95, 52)
- amounts:upto(95, 53)
- amounts:upto(95, 54)
- amounts:upto(95, 55)
- amounts:upto(95, 56)
- amounts:upto(95, 57)
- amounts:upto(95, 58)
- amounts:upto(95, 59)
- amounts:upto(95, 60)
- amounts:upto(95, 61)
- amounts:upto(95, 62)
- amounts:upto(95, 63)
- amounts:upto(95, 64)
- amounts:upto(95, 65)
- amounts:upto(95, 66)
- amounts:upto(95, 67)
- amounts:upto(95, 68)
- amounts:upto(95, 69)
- amounts:upto(95, 70)
- amounts:upto(95, 71)
- amounts:upto(95, 72)
- amounts:upto(95, 73)
- amounts:upto(95, 74)
- amounts:upto(95, 75)
- amounts:upto(95, 76)
- amounts:upto(95, 77)
- amounts:upto(95, 78)
- amounts:upto(95, 79)
- amounts:upto(95, 80)
- amounts:upto(95, 81)
- amounts:upto(95, 82)
- amounts:upto(95, 83)
- amounts:upto(95, 84)
- amounts:upto(95, 85)
- amounts:upto(95, 86)
- amounts:upto(95, 87)
- amounts:upto(95, 88)
- amounts:upto(95, 89)
- amounts:upto(95, 90)
- amounts:upto(95, 91)
- amounts:upto(95, 92)
- amounts:upto(95, 93)
- amounts:upto(95, 94)
- amounts:upto(95, 95)

### amounts:upto(94, ?Q4)

- amounts:upto(94, 1)
- amounts:upto(94, 2)
- amounts:upto(94, 3)
- amounts:upto(94, 4)
- amounts:upto(94, 5)
- amounts:upto(94, 6)
- amounts:upto(94, 7)
- amounts:upto(94, 8)
- amounts:upto(94, 9)
- amounts:upto(94, 10)
- amounts:upto(94, 11)
- amounts:upto(94, 12)
- amounts:upto(94, 13)
- amounts:upto(94, 14)
- amounts:upto(94, 15)
- amounts:upto(94, 16)
- amounts:upto(94, 17)
- amounts:upto(94, 18)
- amounts:upto(94, 19)
- amounts:upto(94, 20)
- amounts:upto(94, 21)
- amounts:upto(94, 22)
- amounts:upto(94, 23)
- amounts:upto(94, 24)
- amounts:upto(94, 25)
- amounts:upto(94, 26)
- amounts:upto(94, 27)
- amounts:upto(94, 28)
- amounts:upto(94, 29)
- amounts:upto(94, 30)
- amounts:upto(94, 31)
- amounts:upto(94, 32)
- amounts:upto(94, 33)
- amounts:upto(94, 34)
- amounts:upto(94, 35)
- amounts:upto(94, 36)
- amounts:upto(94, 37)
- amounts:upto(94, 38)
- amounts:upto(94, 39)
- amounts:upto(94, 40)
- amounts:upto(94, 41)
- amounts:upto(94, 42)
- amounts:upto(94, 43)
- amounts:upto(94, 44)
- amounts:upto(94, 45)
- amounts:upto(94, 46)
- amounts:upto(94, 47)
- amounts:upto(94, 48)
- amounts:upto(94, 49)
- amounts:upto(94, 50)
- amounts:upto(94, 51)
- amounts:upto(94, 52)
- amounts:upto(94, 53)
- amounts:upto(94, 54)
- amounts:upto(94, 55)
- amounts:upto(94, 56)
- amounts:upto(94, 57)
- amounts:upto(94, 58)
- amounts:upto(94, 59)
- amounts:upto(94, 60)
- amounts:upto(94, 61)
- amounts:upto(94, 62)
- amounts:upto(94, 63)
- amounts:upto(94, 64)
- amounts:upto(94, 65)
- amounts:upto(94, 66)
- amounts:upto(94, 67)
- amounts:upto(94, 68)
- amounts:upto(94, 69)
- amounts:upto(94, 70)
- amounts:upto(94, 71)
- amounts:upto(94, 72)
- amounts:upto(94, 73)
- amounts:upto(94, 74)
- amounts:upto(94, 75)
- amounts:upto(94, 76)
- amounts:upto(94, 77)
- amounts:upto(94, 78)
- amounts:upto(94, 79)
- amounts:upto(94, 80)
- amounts:upto(94, 81)
- amounts:upto(94, 82)
- amounts:upto(94, 83)
- amounts:upto(94, 84)
- amounts:upto(94, 85)
- amounts:upto(94, 86)
- amounts:upto(94, 87)
- amounts:upto(94, 88)
- amounts:upto(94, 89)
- amounts:upto(94, 90)
- amounts:upto(94, 91)
- amounts:upto(94, 92)
- amounts:upto(94, 93)
- amounts:upto(94, 94)

### amounts:upto(93, ?R4)

- amounts:upto(93, 1)
- amounts:upto(93, 2)
- amounts:upto(93, 3)
- amounts:upto(93, 4)
- amounts:upto(93, 5)
- amounts:upto(93, 6)
- amounts:upto(93, 7)
- amounts:upto(93, 8)
- amounts:upto(93, 9)
- amounts:upto(93, 10)
- amounts:upto(93, 11)
- amounts:upto(93, 12)
- amounts:upto(93, 13)
- amounts:upto(93, 14)
- amounts:upto(93, 15)
- amounts:upto(93, 16)
- amounts:upto(93, 17)
- amounts:upto(93, 18)
- amounts:upto(93, 19)
- amounts:upto(93, 20)
- amounts:upto(93, 21)
- amounts:upto(93, 22)
- amounts:upto(93, 23)
- amounts:upto(93, 24)
- amounts:upto(93, 25)
- amounts:upto(93, 26)
- amounts:upto(93, 27)
- amounts:upto(93, 28)
- amounts:upto(93, 29)
- amounts:upto(93, 30)
- amounts:upto(93, 31)
- amounts:upto(93, 32)
- amounts:upto(93, 33)
- amounts:upto(93, 34)
- amounts:upto(93, 35)
- amounts:upto(93, 36)
- amounts:upto(93, 37)
- amounts:upto(93, 38)
- amounts:upto(93, 39)
- amounts:upto(93, 40)
- amounts:upto(93, 41)
- amounts:upto(93, 42)
- amounts:upto(93, 43)
- amounts:upto(93, 44)
- amounts:upto(93, 45)
- amounts:upto(93, 46)
- amounts:upto(93, 47)
- amounts:upto(93, 48)
- amounts:upto(93, 49)
- amounts:upto(93, 50)
- amounts:upto(93, 51)
- amounts:upto(93, 52)
- amounts:upto(93, 53)
- amounts:upto(93, 54)
- amounts:upto(93, 55)
- amounts:upto(93, 56)
- amounts:upto(93, 57)
- amounts:upto(93, 58)
- amounts:upto(93, 59)
- amounts:upto(93, 60)
- amounts:upto(93, 61)
- amounts:upto(93, 62)
- amounts:upto(93, 63)
- amounts:upto(93, 64)
- amounts:upto(93, 65)
- amounts:upto(93, 66)
- amounts:upto(93, 67)
- amounts:upto(93, 68)
- amounts:upto(93, 69)
- amounts:upto(93, 70)
- amounts:upto(93, 71)
- amounts:upto(93, 72)
- amounts:upto(93, 73)
- amounts:upto(93, 74)
- amounts:upto(93, 75)
- amounts:upto(93, 76)
- amounts:upto(93, 77)
- amounts:upto(93, 78)
- amounts:upto(93, 79)
- amounts:upto(93, 80)
- amounts:upto(93, 81)
- amounts:upto(93, 82)
- amounts:upto(93, 83)
- amounts:upto(93, 84)
- amounts:upto(93, 85)
- amounts:upto(93, 86)
- amounts:upto(93, 87)
- amounts:upto(93, 88)
- amounts:upto(93, 89)
- amounts:upto(93, 90)
- amounts:upto(93, 91)
- amounts:upto(93, 92)
- amounts:upto(93, 93)

### amounts:upto(92, ?S4)

- amounts:upto(92, 1)
- amounts:upto(92, 2)
- amounts:upto(92, 3)
- amounts:upto(92, 4)
- amounts:upto(92, 5)
- amounts:upto(92, 6)
- amounts:upto(92, 7)
- amounts:upto(92, 8)
- amounts:upto(92, 9)
- amounts:upto(92, 10)
- amounts:upto(92, 11)
- amounts:upto(92, 12)
- amounts:upto(92, 13)
- amounts:upto(92, 14)
- amounts:upto(92, 15)
- amounts:upto(92, 16)
- amounts:upto(92, 17)
- amounts:upto(92, 18)
- amounts:upto(92, 19)
- amounts:upto(92, 20)
- amounts:upto(92, 21)
- amounts:upto(92, 22)
- amounts:upto(92, 23)
- amounts:upto(92, 24)
- amounts:upto(92, 25)
- amounts:upto(92, 26)
- amounts:upto(92, 27)
- amounts:upto(92, 28)
- amounts:upto(92, 29)
- amounts:upto(92, 30)
- amounts:upto(92, 31)
- amounts:upto(92, 32)
- amounts:upto(92, 33)
- amounts:upto(92, 34)
- amounts:upto(92, 35)
- amounts:upto(92, 36)
- amounts:upto(92, 37)
- amounts:upto(92, 38)
- amounts:upto(92, 39)
- amounts:upto(92, 40)
- amounts:upto(92, 41)
- amounts:upto(92, 42)
- amounts:upto(92, 43)
- amounts:upto(92, 44)
- amounts:upto(92, 45)
- amounts:upto(92, 46)
- amounts:upto(92, 47)
- amounts:upto(92, 48)
- amounts:upto(92, 49)
- amounts:upto(92, 50)
- amounts:upto(92, 51)
- amounts:upto(92, 52)
- amounts:upto(92, 53)
- amounts:upto(92, 54)
- amounts:upto(92, 55)
- amounts:upto(92, 56)
- amounts:upto(92, 57)
- amounts:upto(92, 58)
- amounts:upto(92, 59)
- amounts:upto(92, 60)
- amounts:upto(92, 61)
- amounts:upto(92, 62)
- amounts:upto(92, 63)
- amounts:upto(92, 64)
- amounts:upto(92, 65)
- amounts:upto(92, 66)
- amounts:upto(92, 67)
- amounts:upto(92, 68)
- amounts:upto(92, 69)
- amounts:upto(92, 70)
- amounts:upto(92, 71)
- amounts:upto(92, 72)
- amounts:upto(92, 73)
- amounts:upto(92, 74)
- amounts:upto(92, 75)
- amounts:upto(92, 76)
- amounts:upto(92, 77)
- amounts:upto(92, 78)
- amounts:upto(92, 79)
- amounts:upto(92, 80)
- amounts:upto(92, 81)
- amounts:upto(92, 82)
- amounts:upto(92, 83)
- amounts:upto(92, 84)
- amounts:upto(92, 85)
- amounts:upto(92, 86)
- amounts:upto(92, 87)
- amounts:upto(92, 88)
- amounts:upto(92, 89)
- amounts:upto(92, 90)
- amounts:upto(92, 91)
- amounts:upto(92, 92)

### amounts:upto(91, ?T4)

- amounts:upto(91, 1)
- amounts:upto(91, 2)
- amounts:upto(91, 3)
- amounts:upto(91, 4)
- amounts:upto(91, 5)
- amounts:upto(91, 6)
- amounts:upto(91, 7)
- amounts:upto(91, 8)
- amounts:upto(91, 9)
- amounts:upto(91, 10)
- amounts:upto(91, 11)
- amounts:upto(91, 12)
- amounts:upto(91, 13)
- amounts:upto(91, 14)
- amounts:upto(91, 15)
- amounts:upto(91, 16)
- amounts:upto(91, 17)
- amounts:upto(91, 18)
- amounts:upto(91, 19)
- amounts:upto(91, 20)
- amounts:upto(91, 21)
- amounts:upto(91, 22)
- amounts:upto(91, 23)
- amounts:upto(91, 24)
- amounts:upto(91, 25)
- amounts:upto(91, 26)
- amounts:upto(91, 27)
- amounts:upto(91, 28)
- amounts:upto(91, 29)
- amounts:upto(91, 30)
- amounts:upto(91, 31)
- amounts:upto(91, 32)
- amounts:upto(91, 33)
- amounts:upto(91, 34)
- amounts:upto(91, 35)
- amounts:upto(91, 36)
- amounts:upto(91, 37)
- amounts:upto(91, 38)
- amounts:upto(91, 39)
- amounts:upto(91, 40)
- amounts:upto(91, 41)
- amounts:upto(91, 42)
- amounts:upto(91, 43)
- amounts:upto(91, 44)
- amounts:upto(91, 45)
- amounts:upto(91, 46)
- amounts:upto(91, 47)
- amounts:upto(91, 48)
- amounts:upto(91, 49)
- amounts:upto(91, 50)
- amounts:upto(91, 51)
- amounts:upto(91, 52)
- amounts:upto(91, 53)
- amounts:upto(91, 54)
- amounts:upto(91, 55)
- amounts:upto(91, 56)
- amounts:upto(91, 57)
- amounts:upto(91, 58)
- amounts:upto(91, 59)
- amounts:upto(91, 60)
- amounts:upto(91, 61)
- amounts:upto(91, 62)
- amounts:upto(91, 63)
- amounts:upto(91, 64)
- amounts:upto(91, 65)
- amounts:upto(91, 66)
- amounts:upto(91, 67)
- amounts:upto(91, 68)
- amounts:upto(91, 69)
- amounts:upto(91, 70)
- amounts:upto(91, 71)
- amounts:upto(91, 72)
- amounts:upto(91, 73)
- amounts:upto(91, 74)
- amounts:upto(91, 75)
- amounts:upto(91, 76)
- amounts:upto(91, 77)
- amounts:upto(91, 78)
- amounts:upto(91, 79)
- amounts:upto(91, 80)
- amounts:upto(91, 81)
- amounts:upto(91, 82)
- amounts:upto(91, 83)
- amounts:upto(91, 84)
- amounts:upto(91, 85)
- amounts:upto(91, 86)
- amounts:upto(91, 87)
- amounts:upto(91, 88)
- amounts:upto(91, 89)
- amounts:upto(91, 90)
- amounts:upto(91, 91)

### amounts:upto(90, ?U4)

- amounts:upto(90, 1)
- amounts:upto(90, 2)
- amounts:upto(90, 3)
- amounts:upto(90, 4)
- amounts:upto(90, 5)
- amounts:upto(90, 6)
- amounts:upto(90, 7)
- amounts:upto(90, 8)
- amounts:upto(90, 9)
- amounts:upto(90, 10)
- amounts:upto(90, 11)
- amounts:upto(90, 12)
- amounts:upto(90, 13)
- amounts:upto(90, 14)
- amounts:upto(90, 15)
- amounts:upto(90, 16)
- amounts:upto(90, 17)
- amounts:upto(90, 18)
- amounts:upto(90, 19)
- amounts:upto(90, 20)
- amounts:upto(90, 21)
- amounts:upto(90, 22)
- amounts:upto(90, 23)
- amounts:upto(90, 24)
- amounts:upto(90, 25)
- amounts:upto(90, 26)
- amounts:upto(90, 27)
- amounts:upto(90, 28)
- amounts:upto(90, 29)
- amounts:upto(90, 30)
- amounts:upto(90, 31)
- amounts:upto(90, 32)
- amounts:upto(90, 33)
- amounts:upto(90, 34)
- amounts:upto(90, 35)
- amounts:upto(90, 36)
- amounts:upto(90, 37)
- amounts:upto(90, 38)
- amounts:upto(90, 39)
- amounts:upto(90, 40)
- amounts:upto(90, 41)
- amounts:upto(90, 42)
- amounts:upto(90, 43)
- amounts:upto(90, 44)
- amounts:upto(90, 45)
- amounts:upto(90, 46)
- amounts:upto(90, 47)
- amounts:upto(90, 48)
- amounts:upto(90, 49)
- amounts:upto(90, 50)
- amounts:upto(90, 51)
- amounts:upto(90, 52)
- amounts:upto(90, 53)
- amounts:upto(90, 54)
- amounts:upto(90, 55)
- amounts:upto(90, 56)
- amounts:upto(90, 57)
- amounts:upto(90, 58)
- amounts:upto(90, 59)
- amounts:upto(90, 60)
- amounts:upto(90, 61)
- amounts:upto(90, 62)
- amounts:upto(90, 63)
- amounts:upto(90, 64)
- amounts:upto(90, 65)
- amounts:upto(90, 66)
- amounts:upto(90, 67)
- amounts:upto(90, 68)
- amounts:upto(90, 69)
- amounts:upto(90, 70)
- amounts:upto(90, 71)
- amounts:upto(90, 72)
- amounts:upto(90, 73)
- amounts:upto(90, 74)
- amounts:upto(90, 75)
- amounts:upto(90, 76)
- amounts:upto(90, 77)
- amounts:upto(90, 78)
- amounts:upto(90, 79)
- amounts:upto(90, 80)
- amounts:upto(90, 81)
- amounts:upto(90, 82)
- amounts:upto(90, 83)
- amounts:upto(90, 84)
- amounts:upto(90, 85)
- amounts:upto(90, 86)
- amounts:upto(90, 87)
- amounts:upto(90, 88)
- amounts:upto(90, 89)
- amounts:upto(90, 90)

### amounts:upto(89, ?V4)

- amounts:upto(89, 1)
- amounts:upto(89, 2)
- amounts:upto(89, 3)
- amounts:upto(89, 4)
- amounts:upto(89, 5)
- amounts:upto(89, 6)
- amounts:upto(89, 7)
- amounts:upto(89, 8)
- amounts:upto(89, 9)
- amounts:upto(89, 10)
- amounts:upto(89, 11)
- amounts:upto(89, 12)
- amounts:upto(89, 13)
- amounts:upto(89, 14)
- amounts:upto(89, 15)
- amounts:upto(89, 16)
- amounts:upto(89, 17)
- amounts:upto(89, 18)
- amounts:upto(89, 19)
- amounts:upto(89, 20)
- amounts:upto(89, 21)
- amounts:upto(89, 22)
- amounts:upto(89, 23)
- amounts:upto(89, 24)
- amounts:upto(89, 25)
- amounts:upto(89, 26)
- amounts:upto(89, 27)
- amounts:upto(89, 28)
- amounts:upto(89, 29)
- amounts:upto(89, 30)
- amounts:upto(89, 31)
- amounts:upto(89, 32)
- amounts:upto(89, 33)
- amounts:upto(89, 34)
- amounts:upto(89, 35)
- amounts:upto(89, 36)
- amounts:upto(89, 37)
- amounts:upto(89, 38)
- amounts:upto(89, 39)
- amounts:upto(89, 40)
- amounts:upto(89, 41)
- amounts:upto(89, 42)
- amounts:upto(89, 43)
- amounts:upto(89, 44)
- amounts:upto(89, 45)
- amounts:upto(89, 46)
- amounts:upto(89, 47)
- amounts:upto(89, 48)
- amounts:upto(89, 49)
- amounts:upto(89, 50)
- amounts:upto(89, 51)
- amounts:upto(89, 52)
- amounts:upto(89, 53)
- amounts:upto(89, 54)
- amounts:upto(89, 55)
- amounts:upto(89, 56)
- amounts:upto(89, 57)
- amounts:upto(89, 58)
- amounts:upto(89, 59)
- amounts:upto(89, 60)
- amounts:upto(89, 61)
- amounts:upto(89, 62)
- amounts:upto(89, 63)
- amounts:upto(89, 64)
- amounts:upto(89, 65)
- amounts:upto(89, 66)
- amounts:upto(89, 67)
- amounts:upto(89, 68)
- amounts:upto(89, 69)
- amounts:upto(89, 70)
- amounts:upto(89, 71)
- amounts:upto(89, 72)
- amounts:upto(89, 73)
- amounts:upto(89, 74)
- amounts:upto(89, 75)
- amounts:upto(89, 76)
- amounts:upto(89, 77)
- amounts:upto(89, 78)
- amounts:upto(89, 79)
- amounts:upto(89, 80)
- amounts:upto(89, 81)
- amounts:upto(89, 82)
- amounts:upto(89, 83)
- amounts:upto(89, 84)
- amounts:upto(89, 85)
- amounts:upto(89, 86)
- amounts:upto(89, 87)
- amounts:upto(89, 88)
- amounts:upto(89, 89)

### cases:clause(share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, ?W4)

- cases:clause(share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\])

### cases:clause(share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \< 1, ?W4)

No answers.

### cases:clause(share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, ?W4)

- cases:clause(share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\])

### cases:clause(share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \< 1, ?W4)

No answers.

### cases:clause(share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, ?W4)

- cases:clause(share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\])

### cases:clause(share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \< 1, ?W4)

No answers.

### cases:clause(share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, ?W4)

- cases:clause(share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\])

### cases:clause(share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \< 1, ?W4)

No answers.

### cases:clause(share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, ?W4)

- cases:clause(share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\])

### cases:clause(share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \< 1, ?W4)

No answers.

### cases:clause(share(Ada, east) \>= 0, ?W4)

- cases:clause(share(Ada, east) \>= 0, \[share(Ada, east) \>= 0\])

### cases:clause(share(Ada, east) \< 0, ?W4)

No answers.

### cases:clause(share(Ada, north) \>= 0, ?W4)

- cases:clause(share(Ada, north) \>= 0, \[share(Ada, north) \>= 0\])

### cases:clause(share(Ada, north) \< 0, ?W4)

No answers.

### cases:clause(share(Ada, south) \>= 0, ?W4)

- cases:clause(share(Ada, south) \>= 0, \[share(Ada, south) \>= 0\])

### cases:clause(share(Ada, south) \< 0, ?W4)

No answers.

### cases:clause(share(Ada, west) \>= 0, ?W4)

- cases:clause(share(Ada, west) \>= 0, \[share(Ada, west) \>= 0\])

### cases:clause(share(Ada, west) \< 0, ?W4)

No answers.

### cases:clause(share(Bas, east) \>= 0, ?W4)

- cases:clause(share(Bas, east) \>= 0, \[share(Bas, east) \>= 0\])

### cases:clause(share(Bas, east) \< 0, ?W4)

No answers.

### cases:clause(share(Bas, north) \>= 0, ?W4)

- cases:clause(share(Bas, north) \>= 0, \[share(Bas, north) \>= 0\])

### cases:clause(share(Bas, north) \< 0, ?W4)

No answers.

### cases:clause(share(Bas, south) \>= 0, ?W4)

- cases:clause(share(Bas, south) \>= 0, \[share(Bas, south) \>= 0\])

### cases:clause(share(Bas, south) \< 0, ?W4)

No answers.

### cases:clause(share(Bas, west) \>= 0, ?W4)

- cases:clause(share(Bas, west) \>= 0, \[share(Bas, west) \>= 0\])

### cases:clause(share(Bas, west) \< 0, ?W4)

No answers.

### cases:clause(share(Cleo, east) \>= 0, ?W4)

- cases:clause(share(Cleo, east) \>= 0, \[share(Cleo, east) \>= 0\])

### cases:clause(share(Cleo, east) \< 0, ?W4)

No answers.

### cases:clause(share(Cleo, north) \>= 0, ?W4)

- cases:clause(share(Cleo, north) \>= 0, \[share(Cleo, north) \>= 0\])

### cases:clause(share(Cleo, north) \< 0, ?W4)

No answers.

### cases:clause(share(Cleo, south) \>= 0, ?W4)

- cases:clause(share(Cleo, south) \>= 0, \[share(Cleo, south) \>= 0\])

### cases:clause(share(Cleo, south) \< 0, ?W4)

No answers.

### cases:clause(share(Cleo, west) \>= 0, ?W4)

- cases:clause(share(Cleo, west) \>= 0, \[share(Cleo, west) \>= 0\])

### cases:clause(share(Cleo, west) \< 0, ?W4)

No answers.

### cases:clause(share(Dirk, east) \>= 0, ?W4)

- cases:clause(share(Dirk, east) \>= 0, \[share(Dirk, east) \>= 0\])

### cases:clause(share(Dirk, east) \< 0, ?W4)

No answers.

### cases:clause(share(Dirk, north) \>= 0, ?W4)

- cases:clause(share(Dirk, north) \>= 0, \[share(Dirk, north) \>= 0\])

### cases:clause(share(Dirk, north) \< 0, ?W4)

No answers.

### cases:clause(share(Dirk, south) \>= 0, ?W4)

- cases:clause(share(Dirk, south) \>= 0, \[share(Dirk, south) \>= 0\])

### cases:clause(share(Dirk, south) \< 0, ?W4)

No answers.

### cases:clause(share(Dirk, west) \>= 0, ?W4)

- cases:clause(share(Dirk, west) \>= 0, \[share(Dirk, west) \>= 0\])

### cases:clause(share(Dirk, west) \< 0, ?W4)

No answers.

### cases:clause(share(Eva, east) \>= 0, ?W4)

- cases:clause(share(Eva, east) \>= 0, \[share(Eva, east) \>= 0\])

### cases:clause(share(Eva, east) \< 0, ?W4)

No answers.

### cases:clause(share(Eva, north) \>= 0, ?W4)

- cases:clause(share(Eva, north) \>= 0, \[share(Eva, north) \>= 0\])

### cases:clause(share(Eva, north) \< 0, ?W4)

No answers.

### cases:clause(share(Eva, south) \>= 0, ?W4)

- cases:clause(share(Eva, south) \>= 0, \[share(Eva, south) \>= 0\])

### cases:clause(share(Eva, south) \< 0, ?W4)

No answers.

### cases:clause(share(Eva, west) \>= 0, ?W4)

- cases:clause(share(Eva, west) \>= 0, \[share(Eva, west) \>= 0\])

### cases:clause(share(Eva, west) \< 0, ?W4)

No answers.

### cases:clause(share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, ?W4)

- cases:clause(share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\])

### cases:clause(share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \> 1, ?W4)

No answers.

### cases:clause(share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, ?W4)

- cases:clause(share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\])

### cases:clause(share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \> 1, ?W4)

No answers.

### cases:clause(share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, ?W4)

- cases:clause(share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\])

### cases:clause(share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \> 1, ?W4)

No answers.

### cases:clause(share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, ?W4)

- cases:clause(share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\])

### cases:clause(share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \> 1, ?W4)

No answers.

### cases:clause(share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1, ?W4)

- cases:clause(share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1, \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\])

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

- cases:settle(\[never crowded(loft), share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, share(Ada, east) \>= 0, share(Ada, north) \>= 0, share(Ada, south) \>= 0, share(Ada, west) \>= 0, share(Bas, east) \>= 0, share(Bas, north) \>= 0, share(Bas, south) \>= 0, share(Bas, west) \>= 0, share(Cleo, east) \>= 0, share(Cleo, north) \>= 0, share(Cleo, south) \>= 0, share(Cleo, west) \>= 0, share(Dirk, east) \>= 0, share(Dirk, north) \>= 0, share(Dirk, south) \>= 0, share(Dirk, west) \>= 0, share(Eva, east) \>= 0, share(Eva, north) \>= 0, share(Eva, south) \>= 0, share(Eva, west) \>= 0, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], `set(c(never(struct('$md:crowded', 'loft'))), c(struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))), c(struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))), c(struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))), c(struct('$md:crowded', 'loft'), struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))), c(struct('$sum', -1, terms(of(1, struct('$amount:share', 'Ada', 'east')), of(1, struct('$amount:share', 'Ada', 'north')), of(1, struct('$amount:share', 'Ada', 'south')), of(1, struct('$amount:share', 'Ada', 'west'))))), c(struct('$sum', -1, terms(of(1, struct('$amount:share', 'Bas', 'east')), of(1, struct('$amount:share', 'Bas', 'north')), of(1, struct('$amount:share', 'Bas', 'south')), of(1, struct('$amount:share', 'Bas', 'west'))))), c(struct('$sum', -1, terms(of(1, struct('$amount:share', 'Cleo', 'east')), of(1, struct('$amount:share', 'Cleo', 'north')), of(1, struct('$amount:share', 'Cleo', 'south')), of(1, struct('$amount:share', 'Cleo', 'west'))))), c(struct('$sum', -1, terms(of(1, struct('$amount:share', 'Dirk', 'east')), of(1, struct('$amount:share', 'Dirk', 'north')), of(1, struct('$amount:share', 'Dirk', 'south')), of(1, struct('$amount:share', 'Dirk', 'west'))))), c(struct('$sum', -1, terms(of(1, struct('$amount:share', 'Eva', 'east')), of(1, struct('$amount:share', 'Eva', 'north')), of(1, struct('$amount:share', 'Eva', 'south')), of(1, struct('$amount:share', 'Eva', 'west'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'east'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'north'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'south'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Ada', 'west'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'east'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'north'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'south'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Bas', 'west'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'east'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'north'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'south'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Cleo', 'west'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'east'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'north'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'south'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Dirk', 'west'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'east'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'north'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'south'))))), c(struct('$sum', 0, terms(of(1, struct('$amount:share', 'Eva', 'west'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Ada', 'west'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Bas', 'west'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Cleo', 'west'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Dirk', 'west'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Eva', 'east')), of(-1, struct('$amount:share', 'Eva', 'north')), of(-1, struct('$amount:share', 'Eva', 'south')), of(-1, struct('$amount:share', 'Eva', 'west'))))))`, `set(c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))))`)

### amounts:upto(0, ?Y4)

No answers.

### cases:search(`set(c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))))`, \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, share(Ada, east) \>= 0, share(Ada, north) \>= 0, share(Ada, south) \>= 0, share(Ada, west) \>= 0, share(Bas, east) \>= 0, share(Bas, north) \>= 0, share(Bas, south) \>= 0, share(Bas, west) \>= 0, share(Cleo, east) \>= 0, share(Cleo, north) \>= 0, share(Cleo, south) \>= 0, share(Cleo, west) \>= 0, share(Dirk, east) \>= 0, share(Dirk, north) \>= 0, share(Dirk, south) \>= 0, share(Dirk, west) \>= 0, share(Eva, east) \>= 0, share(Eva, north) \>= 0, share(Eva, south) \>= 0, share(Eva, west) \>= 0, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], ?Z4)

- cases:search(`set(c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))))`, \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, share(Ada, east) \>= 0, share(Ada, north) \>= 0, share(Ada, south) \>= 0, share(Ada, west) \>= 0, share(Bas, east) \>= 0, share(Bas, north) \>= 0, share(Bas, south) \>= 0, share(Bas, west) \>= 0, share(Cleo, east) \>= 0, share(Cleo, north) \>= 0, share(Cleo, south) \>= 0, share(Cleo, west) \>= 0, share(Dirk, east) \>= 0, share(Dirk, north) \>= 0, share(Dirk, south) \>= 0, share(Dirk, west) \>= 0, share(Eva, east) \>= 0, share(Eva, north) \>= 0, share(Eva, south) \>= 0, share(Eva, west) \>= 0, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], none)

### cases:step(\[share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], `set(c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))))`, \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, share(Ada, east) \>= 0, share(Ada, north) \>= 0, share(Ada, south) \>= 0, share(Ada, west) \>= 0, share(Bas, east) \>= 0, share(Bas, north) \>= 0, share(Bas, south) \>= 0, share(Bas, west) \>= 0, share(Cleo, east) \>= 0, share(Cleo, north) \>= 0, share(Cleo, south) \>= 0, share(Cleo, west) \>= 0, share(Dirk, east) \>= 0, share(Dirk, north) \>= 0, share(Dirk, south) \>= 0, share(Dirk, west) \>= 0, share(Eva, east) \>= 0, share(Eva, north) \>= 0, share(Eva, south) \>= 0, share(Eva, west) \>= 0, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], ?A5)

- cases:step(\[share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], `set(c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))))`, \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, share(Ada, east) \>= 0, share(Ada, north) \>= 0, share(Ada, south) \>= 0, share(Ada, west) \>= 0, share(Bas, east) \>= 0, share(Bas, north) \>= 0, share(Bas, south) \>= 0, share(Bas, west) \>= 0, share(Cleo, east) \>= 0, share(Cleo, north) \>= 0, share(Cleo, south) \>= 0, share(Cleo, west) \>= 0, share(Dirk, east) \>= 0, share(Dirk, north) \>= 0, share(Dirk, south) \>= 0, share(Dirk, west) \>= 0, share(Eva, east) \>= 0, share(Eva, north) \>= 0, share(Eva, south) \>= 0, share(Eva, west) \>= 0, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], none)

### cases:clash(\[share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\])

No.

### cases:branch(\[share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], `set(c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))))`, \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, share(Ada, east) \>= 0, share(Ada, north) \>= 0, share(Ada, south) \>= 0, share(Ada, west) \>= 0, share(Bas, east) \>= 0, share(Bas, north) \>= 0, share(Bas, south) \>= 0, share(Bas, west) \>= 0, share(Cleo, east) \>= 0, share(Cleo, north) \>= 0, share(Cleo, south) \>= 0, share(Cleo, west) \>= 0, share(Dirk, east) \>= 0, share(Dirk, north) \>= 0, share(Dirk, south) \>= 0, share(Dirk, west) \>= 0, share(Eva, east) \>= 0, share(Eva, north) \>= 0, share(Eva, south) \>= 0, share(Eva, west) \>= 0, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], ?B5)

- cases:branch(\[share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], `set(c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))))`, \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, share(Ada, east) \>= 0, share(Ada, north) \>= 0, share(Ada, south) \>= 0, share(Ada, west) \>= 0, share(Bas, east) \>= 0, share(Bas, north) \>= 0, share(Bas, south) \>= 0, share(Bas, west) \>= 0, share(Cleo, east) \>= 0, share(Cleo, north) \>= 0, share(Cleo, south) \>= 0, share(Cleo, west) \>= 0, share(Dirk, east) \>= 0, share(Dirk, north) \>= 0, share(Dirk, south) \>= 0, share(Dirk, west) \>= 0, share(Eva, east) \>= 0, share(Eva, north) \>= 0, share(Eva, south) \>= 0, share(Eva, west) \>= 0, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], none)

### cases:settle(\[share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], `set(c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))))`, ?C5)

- cases:settle(\[share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\], `set(c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'east')), of(-1, struct('$amount:share', 'Bas', 'east')), of(-1, struct('$amount:share', 'Cleo', 'east')), of(-1, struct('$amount:share', 'Dirk', 'east')), of(-1, struct('$amount:share', 'Eva', 'east'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'north')), of(-1, struct('$amount:share', 'Bas', 'north')), of(-1, struct('$amount:share', 'Cleo', 'north')), of(-1, struct('$amount:share', 'Dirk', 'north')), of(-1, struct('$amount:share', 'Eva', 'north'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'south')), of(-1, struct('$amount:share', 'Bas', 'south')), of(-1, struct('$amount:share', 'Cleo', 'south')), of(-1, struct('$amount:share', 'Dirk', 'south')), of(-1, struct('$amount:share', 'Eva', 'south'))))), c(struct('$sum', 1, terms(of(-1, struct('$amount:share', 'Ada', 'west')), of(-1, struct('$amount:share', 'Bas', 'west')), of(-1, struct('$amount:share', 'Cleo', 'west')), of(-1, struct('$amount:share', 'Dirk', 'west')), of(-1, struct('$amount:share', 'Eva', 'west'))))))`, set)

### cases:search(set, \[share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, share(Ada, east) \>= 0, share(Ada, north) \>= 0, share(Ada, south) \>= 0, share(Ada, west) \>= 0, share(Bas, east) \>= 0, share(Bas, north) \>= 0, share(Bas, south) \>= 0, share(Bas, west) \>= 0, share(Cleo, east) \>= 0, share(Cleo, north) \>= 0, share(Cleo, south) \>= 0, share(Cleo, west) \>= 0, share(Dirk, east) \>= 0, share(Dirk, north) \>= 0, share(Dirk, south) \>= 0, share(Dirk, west) \>= 0, share(Eva, east) \>= 0, share(Eva, north) \>= 0, share(Eva, south) \>= 0, share(Eva, west) \>= 0, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], ?D5)

- cases:search(set, \[share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, share(Ada, east) \>= 0, share(Ada, north) \>= 0, share(Ada, south) \>= 0, share(Ada, west) \>= 0, share(Bas, east) \>= 0, share(Bas, north) \>= 0, share(Bas, south) \>= 0, share(Bas, west) \>= 0, share(Cleo, east) \>= 0, share(Cleo, north) \>= 0, share(Cleo, south) \>= 0, share(Cleo, west) \>= 0, share(Dirk, east) \>= 0, share(Dirk, north) \>= 0, share(Dirk, south) \>= 0, share(Dirk, west) \>= 0, share(Eva, east) \>= 0, share(Eva, north) \>= 0, share(Eva, south) \>= 0, share(Eva, west) \>= 0, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], none)

### cases:step("\[\]", set, \[share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, share(Ada, east) \>= 0, share(Ada, north) \>= 0, share(Ada, south) \>= 0, share(Ada, west) \>= 0, share(Bas, east) \>= 0, share(Bas, north) \>= 0, share(Bas, south) \>= 0, share(Bas, west) \>= 0, share(Cleo, east) \>= 0, share(Cleo, north) \>= 0, share(Cleo, south) \>= 0, share(Cleo, west) \>= 0, share(Dirk, east) \>= 0, share(Dirk, north) \>= 0, share(Dirk, south) \>= 0, share(Dirk, west) \>= 0, share(Eva, east) \>= 0, share(Eva, north) \>= 0, share(Eva, south) \>= 0, share(Eva, west) \>= 0, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], ?E5)

- cases:step("\[\]", set, \[share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, share(Ada, east) \>= 0, share(Ada, north) \>= 0, share(Ada, south) \>= 0, share(Ada, west) \>= 0, share(Bas, east) \>= 0, share(Bas, north) \>= 0, share(Bas, south) \>= 0, share(Bas, west) \>= 0, share(Cleo, east) \>= 0, share(Cleo, north) \>= 0, share(Cleo, south) \>= 0, share(Cleo, west) \>= 0, share(Dirk, east) \>= 0, share(Dirk, north) \>= 0, share(Dirk, south) \>= 0, share(Dirk, west) \>= 0, share(Eva, east) \>= 0, share(Eva, north) \>= 0, share(Eva, south) \>= 0, share(Eva, west) \>= 0, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], none)

### cases:amounts(\[share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, share(Ada, east) \>= 0, share(Ada, north) \>= 0, share(Ada, south) \>= 0, share(Ada, west) \>= 0, share(Bas, east) \>= 0, share(Bas, north) \>= 0, share(Bas, south) \>= 0, share(Bas, west) \>= 0, share(Cleo, east) \>= 0, share(Cleo, north) \>= 0, share(Cleo, south) \>= 0, share(Cleo, west) \>= 0, share(Dirk, east) \>= 0, share(Dirk, north) \>= 0, share(Dirk, south) \>= 0, share(Dirk, west) \>= 0, share(Eva, east) \>= 0, share(Eva, north) \>= 0, share(Eva, south) \>= 0, share(Eva, west) \>= 0, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], ?F5)

- cases:amounts(\[share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, share(Ada, east) \>= 0, share(Ada, north) \>= 0, share(Ada, south) \>= 0, share(Ada, west) \>= 0, share(Bas, east) \>= 0, share(Bas, north) \>= 0, share(Bas, south) \>= 0, share(Bas, west) \>= 0, share(Cleo, east) \>= 0, share(Cleo, north) \>= 0, share(Cleo, south) \>= 0, share(Cleo, west) \>= 0, share(Dirk, east) \>= 0, share(Dirk, north) \>= 0, share(Dirk, south) \>= 0, share(Dirk, west) \>= 0, share(Eva, east) \>= 0, share(Eva, north) \>= 0, share(Eva, south) \>= 0, share(Eva, west) \>= 0, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], none)

### cases:rows(\[share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, share(Ada, east) \>= 0, share(Ada, north) \>= 0, share(Ada, south) \>= 0, share(Ada, west) \>= 0, share(Bas, east) \>= 0, share(Bas, north) \>= 0, share(Bas, south) \>= 0, share(Bas, west) \>= 0, share(Cleo, east) \>= 0, share(Cleo, north) \>= 0, share(Cleo, south) \>= 0, share(Cleo, west) \>= 0, share(Dirk, east) \>= 0, share(Dirk, north) \>= 0, share(Dirk, south) \>= 0, share(Dirk, west) \>= 0, share(Eva, east) \>= 0, share(Eva, north) \>= 0, share(Eva, south) \>= 0, share(Eva, west) \>= 0, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], ?G5, ?H5)

- cases:rows(\[share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, share(Ada, east) \>= 0, share(Ada, north) \>= 0, share(Ada, south) \>= 0, share(Ada, west) \>= 0, share(Bas, east) \>= 0, share(Bas, north) \>= 0, share(Bas, south) \>= 0, share(Bas, west) \>= 0, share(Cleo, east) \>= 0, share(Cleo, north) \>= 0, share(Cleo, south) \>= 0, share(Cleo, west) \>= 0, share(Dirk, east) \>= 0, share(Dirk, north) \>= 0, share(Dirk, south) \>= 0, share(Dirk, west) \>= 0, share(Eva, east) \>= 0, share(Eva, north) \>= 0, share(Eva, south) \>= 0, share(Eva, west) \>= 0, share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\], `names(struct('$amount:share', 'Ada', 'east'), struct('$amount:share', 'Ada', 'north'), struct('$amount:share', 'Ada', 'south'), struct('$amount:share', 'Ada', 'west'), struct('$amount:share', 'Bas', 'east'), struct('$amount:share', 'Bas', 'north'), struct('$amount:share', 'Bas', 'south'), struct('$amount:share', 'Bas', 'west'), struct('$amount:share', 'Cleo', 'east'), struct('$amount:share', 'Cleo', 'north'), struct('$amount:share', 'Cleo', 'south'), struct('$amount:share', 'Cleo', 'west'), struct('$amount:share', 'Dirk', 'east'), struct('$amount:share', 'Dirk', 'north'), struct('$amount:share', 'Dirk', 'south'), struct('$amount:share', 'Dirk', 'west'), struct('$amount:share', 'Eva', 'east'), struct('$amount:share', 'Eva', 'north'), struct('$amount:share', 'Eva', 'south'), struct('$amount:share', 'Eva', 'west'))`, `rows(row(-1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1), row(-1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0), row(-1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0), row(-1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(-1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0), row(1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), row(1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), row(1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), row(1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0), row(1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1))`)

### cases:sign(share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, 1, sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Eva, east))), 1, 0)

### cases:sign(share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, 1, sum:terms(sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north))), 1, 0)

### cases:sign(share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, 1, sum:terms(sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Eva, south))), 1, 0)

### cases:sign(share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1, 1, sum:terms(sum:of(-1, amount:share(Ada, west)), sum:of(-1, amount:share(Bas, west)), sum:of(-1, amount:share(Cleo, west)), sum:of(-1, amount:share(Dirk, west)), sum:of(-1, amount:share(Eva, west))), 1, 0)

### cases:sign(share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, -1, sum:terms(sum:of(1, amount:share(Ada, east)), sum:of(1, amount:share(Ada, north)), sum:of(1, amount:share(Ada, south)), sum:of(1, amount:share(Ada, west))), 1, 0)

### cases:sign(share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, -1, sum:terms(sum:of(1, amount:share(Bas, east)), sum:of(1, amount:share(Bas, north)), sum:of(1, amount:share(Bas, south)), sum:of(1, amount:share(Bas, west))), 1, 0)

### cases:sign(share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, -1, sum:terms(sum:of(1, amount:share(Cleo, east)), sum:of(1, amount:share(Cleo, north)), sum:of(1, amount:share(Cleo, south)), sum:of(1, amount:share(Cleo, west))), 1, 0)

### cases:sign(share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, -1, sum:terms(sum:of(1, amount:share(Dirk, east)), sum:of(1, amount:share(Dirk, north)), sum:of(1, amount:share(Dirk, south)), sum:of(1, amount:share(Dirk, west))), 1, 0)

### cases:sign(share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, -1, sum:terms(sum:of(1, amount:share(Eva, east)), sum:of(1, amount:share(Eva, north)), sum:of(1, amount:share(Eva, south)), sum:of(1, amount:share(Eva, west))), 1, 0)

### cases:sign(share(Ada, east) \>= 0, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Ada, east) \>= 0, 0, sum:terms(sum:of(1, amount:share(Ada, east))), 1, 0)

### cases:sign(share(Ada, north) \>= 0, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Ada, north) \>= 0, 0, sum:terms(sum:of(1, amount:share(Ada, north))), 1, 0)

### cases:sign(share(Ada, south) \>= 0, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Ada, south) \>= 0, 0, sum:terms(sum:of(1, amount:share(Ada, south))), 1, 0)

### cases:sign(share(Ada, west) \>= 0, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Ada, west) \>= 0, 0, sum:terms(sum:of(1, amount:share(Ada, west))), 1, 0)

### cases:sign(share(Bas, east) \>= 0, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Bas, east) \>= 0, 0, sum:terms(sum:of(1, amount:share(Bas, east))), 1, 0)

### cases:sign(share(Bas, north) \>= 0, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Bas, north) \>= 0, 0, sum:terms(sum:of(1, amount:share(Bas, north))), 1, 0)

### cases:sign(share(Bas, south) \>= 0, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Bas, south) \>= 0, 0, sum:terms(sum:of(1, amount:share(Bas, south))), 1, 0)

### cases:sign(share(Bas, west) \>= 0, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Bas, west) \>= 0, 0, sum:terms(sum:of(1, amount:share(Bas, west))), 1, 0)

### cases:sign(share(Cleo, east) \>= 0, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Cleo, east) \>= 0, 0, sum:terms(sum:of(1, amount:share(Cleo, east))), 1, 0)

### cases:sign(share(Cleo, north) \>= 0, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Cleo, north) \>= 0, 0, sum:terms(sum:of(1, amount:share(Cleo, north))), 1, 0)

### cases:sign(share(Cleo, south) \>= 0, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Cleo, south) \>= 0, 0, sum:terms(sum:of(1, amount:share(Cleo, south))), 1, 0)

### cases:sign(share(Cleo, west) \>= 0, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Cleo, west) \>= 0, 0, sum:terms(sum:of(1, amount:share(Cleo, west))), 1, 0)

### cases:sign(share(Dirk, east) \>= 0, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Dirk, east) \>= 0, 0, sum:terms(sum:of(1, amount:share(Dirk, east))), 1, 0)

### cases:sign(share(Dirk, north) \>= 0, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Dirk, north) \>= 0, 0, sum:terms(sum:of(1, amount:share(Dirk, north))), 1, 0)

### cases:sign(share(Dirk, south) \>= 0, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Dirk, south) \>= 0, 0, sum:terms(sum:of(1, amount:share(Dirk, south))), 1, 0)

### cases:sign(share(Dirk, west) \>= 0, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Dirk, west) \>= 0, 0, sum:terms(sum:of(1, amount:share(Dirk, west))), 1, 0)

### cases:sign(share(Eva, east) \>= 0, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Eva, east) \>= 0, 0, sum:terms(sum:of(1, amount:share(Eva, east))), 1, 0)

### cases:sign(share(Eva, north) \>= 0, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Eva, north) \>= 0, 0, sum:terms(sum:of(1, amount:share(Eva, north))), 1, 0)

### cases:sign(share(Eva, south) \>= 0, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Eva, south) \>= 0, 0, sum:terms(sum:of(1, amount:share(Eva, south))), 1, 0)

### cases:sign(share(Eva, west) \>= 0, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Eva, west) \>= 0, 0, sum:terms(sum:of(1, amount:share(Eva, west))), 1, 0)

### cases:sign(share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, 1, sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Ada, west))), 1, 0)

### cases:sign(share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, 1, sum:terms(sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Bas, west))), 1, 0)

### cases:sign(share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, 1, sum:terms(sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Cleo, west))), 1, 0)

### cases:sign(share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, 1, sum:terms(sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Dirk, west))), 1, 0)

### cases:sign(share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1, ?_138, ?J5, ?_140, ?_141)

- cases:sign(share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1, 1, sum:terms(sum:of(-1, amount:share(Eva, east)), sum:of(-1, amount:share(Eva, north)), sum:of(-1, amount:share(Eva, south)), sum:of(-1, amount:share(Eva, west))), 1, 0)

### cases:sign(share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, 1, sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Eva, east))), 1, 0)

### cases:sign(share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, 1, sum:terms(sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north))), 1, 0)

### cases:sign(share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, 1, sum:terms(sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Eva, south))), 1, 0)

### cases:sign(share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1, 1, sum:terms(sum:of(-1, amount:share(Ada, west)), sum:of(-1, amount:share(Bas, west)), sum:of(-1, amount:share(Cleo, west)), sum:of(-1, amount:share(Dirk, west)), sum:of(-1, amount:share(Eva, west))), 1, 0)

### cases:sign(share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, -1, sum:terms(sum:of(1, amount:share(Ada, east)), sum:of(1, amount:share(Ada, north)), sum:of(1, amount:share(Ada, south)), sum:of(1, amount:share(Ada, west))), 1, 0)

### cases:sign(share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, -1, sum:terms(sum:of(1, amount:share(Bas, east)), sum:of(1, amount:share(Bas, north)), sum:of(1, amount:share(Bas, south)), sum:of(1, amount:share(Bas, west))), 1, 0)

### cases:sign(share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, -1, sum:terms(sum:of(1, amount:share(Cleo, east)), sum:of(1, amount:share(Cleo, north)), sum:of(1, amount:share(Cleo, south)), sum:of(1, amount:share(Cleo, west))), 1, 0)

### cases:sign(share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, -1, sum:terms(sum:of(1, amount:share(Dirk, east)), sum:of(1, amount:share(Dirk, north)), sum:of(1, amount:share(Dirk, south)), sum:of(1, amount:share(Dirk, west))), 1, 0)

### cases:sign(share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, -1, sum:terms(sum:of(1, amount:share(Eva, east)), sum:of(1, amount:share(Eva, north)), sum:of(1, amount:share(Eva, south)), sum:of(1, amount:share(Eva, west))), 1, 0)

### cases:sign(share(Ada, east) \>= 0, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Ada, east) \>= 0, 0, sum:terms(sum:of(1, amount:share(Ada, east))), 1, 0)

### cases:sign(share(Ada, north) \>= 0, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Ada, north) \>= 0, 0, sum:terms(sum:of(1, amount:share(Ada, north))), 1, 0)

### cases:sign(share(Ada, south) \>= 0, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Ada, south) \>= 0, 0, sum:terms(sum:of(1, amount:share(Ada, south))), 1, 0)

### cases:sign(share(Ada, west) \>= 0, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Ada, west) \>= 0, 0, sum:terms(sum:of(1, amount:share(Ada, west))), 1, 0)

### cases:sign(share(Bas, east) \>= 0, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Bas, east) \>= 0, 0, sum:terms(sum:of(1, amount:share(Bas, east))), 1, 0)

### cases:sign(share(Bas, north) \>= 0, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Bas, north) \>= 0, 0, sum:terms(sum:of(1, amount:share(Bas, north))), 1, 0)

### cases:sign(share(Bas, south) \>= 0, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Bas, south) \>= 0, 0, sum:terms(sum:of(1, amount:share(Bas, south))), 1, 0)

### cases:sign(share(Bas, west) \>= 0, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Bas, west) \>= 0, 0, sum:terms(sum:of(1, amount:share(Bas, west))), 1, 0)

### cases:sign(share(Cleo, east) \>= 0, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Cleo, east) \>= 0, 0, sum:terms(sum:of(1, amount:share(Cleo, east))), 1, 0)

### cases:sign(share(Cleo, north) \>= 0, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Cleo, north) \>= 0, 0, sum:terms(sum:of(1, amount:share(Cleo, north))), 1, 0)

### cases:sign(share(Cleo, south) \>= 0, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Cleo, south) \>= 0, 0, sum:terms(sum:of(1, amount:share(Cleo, south))), 1, 0)

### cases:sign(share(Cleo, west) \>= 0, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Cleo, west) \>= 0, 0, sum:terms(sum:of(1, amount:share(Cleo, west))), 1, 0)

### cases:sign(share(Dirk, east) \>= 0, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Dirk, east) \>= 0, 0, sum:terms(sum:of(1, amount:share(Dirk, east))), 1, 0)

### cases:sign(share(Dirk, north) \>= 0, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Dirk, north) \>= 0, 0, sum:terms(sum:of(1, amount:share(Dirk, north))), 1, 0)

### cases:sign(share(Dirk, south) \>= 0, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Dirk, south) \>= 0, 0, sum:terms(sum:of(1, amount:share(Dirk, south))), 1, 0)

### cases:sign(share(Dirk, west) \>= 0, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Dirk, west) \>= 0, 0, sum:terms(sum:of(1, amount:share(Dirk, west))), 1, 0)

### cases:sign(share(Eva, east) \>= 0, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Eva, east) \>= 0, 0, sum:terms(sum:of(1, amount:share(Eva, east))), 1, 0)

### cases:sign(share(Eva, north) \>= 0, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Eva, north) \>= 0, 0, sum:terms(sum:of(1, amount:share(Eva, north))), 1, 0)

### cases:sign(share(Eva, south) \>= 0, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Eva, south) \>= 0, 0, sum:terms(sum:of(1, amount:share(Eva, south))), 1, 0)

### cases:sign(share(Eva, west) \>= 0, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Eva, west) \>= 0, 0, sum:terms(sum:of(1, amount:share(Eva, west))), 1, 0)

### cases:sign(share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, 1, sum:terms(sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Ada, west))), 1, 0)

### cases:sign(share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, 1, sum:terms(sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Bas, west))), 1, 0)

### cases:sign(share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, 1, sum:terms(sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Cleo, west))), 1, 0)

### cases:sign(share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, 1, sum:terms(sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Dirk, west))), 1, 0)

### cases:sign(share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1, ?M5, ?J5, ?N5, ?O5)

- cases:sign(share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1, 1, sum:terms(sum:of(-1, amount:share(Eva, east)), sum:of(-1, amount:share(Eva, north)), sum:of(-1, amount:share(Eva, south)), sum:of(-1, amount:share(Eva, west))), 1, 0)

### cases:exist(`rows(row(-1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1), row(-1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0), row(-1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0), row(-1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(-1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0), row(1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), row(1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), row(1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), row(1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0), row(1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1))`, ?P5)

- cases:exist(`rows(row(-1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1), row(-1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0), row(-1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0), row(-1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(-1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0), row(1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), row(1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), row(1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), row(1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0), row(1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1))`, no)

### cases:table(`rows(row(-1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1), row(-1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0), row(-1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0), row(-1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(-1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0), row(1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), row(1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), row(1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), row(1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0), row(1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1))`, ?Q5)

- cases:table(`rows(row(-1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1), row(-1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0), row(-1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0), row(-1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(-1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0), row(1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), row(1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), row(1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), row(1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0), row(1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1))`, none)

### cases:run(1, `cols(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20)`, `rows(r(21, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1), r(22, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0), r(23, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(24, -1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, 1, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0), r(54, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1))`, ?R5)

- cases:run(1, `cols(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20)`, `rows(r(21, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1), r(22, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0), r(23, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(24, -1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, 1, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0), r(54, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1))`, none)

### cases:pivot(1, 17, 1, `cols(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20)`, `rows(r(21, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1), r(22, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0), r(23, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(24, -1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, 1, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0), r(54, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1))`, ?S5, ?T5, ?U5)

- cases:pivot(1, 17, 1, `cols(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20)`, `rows(r(21, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1), r(22, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0), r(23, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(24, -1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, 1, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0), r(54, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1))`, 1, `cols(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(22, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0), r(23, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(24, -1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`)

### cases:run(1, `cols(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(22, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0), r(23, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(24, -1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?V5)

- cases:run(1, `cols(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(22, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0), r(23, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(24, -1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, none)

### cases:pivot(2, 13, 1, `cols(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(22, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0), r(23, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(24, -1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?W5, ?X5, ?Y5)

- cases:pivot(2, 13, 1, `cols(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(22, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0), r(23, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(24, -1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, 1, `cols(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(23, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(24, -1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, -1, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`)

### cases:run(1, `cols(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(23, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(24, -1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, -1, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?Z5)

- cases:run(1, `cols(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(23, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(24, -1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, -1, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, none)

### cases:pivot(3, 9, 1, `cols(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(23, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(24, -1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, -1, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?A6, ?B6, ?C6)

- cases:pivot(3, 9, 1, `cols(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(23, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(24, -1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, -1, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, 1, `cols(1, 2, 3, 4, 5, 6, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(24, -1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, -2, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`)

### cases:run(1, `cols(1, 2, 3, 4, 5, 6, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(24, -1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, -2, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?D6)

- cases:run(1, `cols(1, 2, 3, 4, 5, 6, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(24, -1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, -2, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, none)

### cases:pivot(4, 5, 1, `cols(1, 2, 3, 4, 5, 6, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(24, -1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, -2, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?E6, ?F6, ?G6)

- cases:pivot(4, 5, 1, `cols(1, 2, 3, 4, 5, 6, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(24, -1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, -2, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, 1, `cols(1, 2, 3, 4, 24, 6, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(5, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, -3, 0, -1, 0, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`)

### cases:run(1, `cols(1, 2, 3, 4, 24, 6, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(5, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, -3, 0, -1, 0, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?H6)

- cases:run(1, `cols(1, 2, 3, 4, 24, 6, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(5, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, -3, 0, -1, 0, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, none)

### cases:pivot(5, 1, 1, `cols(1, 2, 3, 4, 24, 6, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(5, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, -3, 0, -1, 0, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?I6, ?J6, ?K6)

- cases:pivot(5, 1, 1, `cols(1, 2, 3, 4, 24, 6, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(5, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(25, -1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, -3, 0, -1, 0, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, 1, `cols(25, 2, 3, 4, 24, 6, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(5, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 1, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 1, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, -4, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`)

### cases:run(1, `cols(25, 2, 3, 4, 24, 6, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(5, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 1, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 1, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, -4, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?L6)

- cases:run(1, `cols(25, 2, 3, 4, 24, 6, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(5, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 1, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 1, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, -4, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, none)

### cases:pivot(27, 2, 1, `cols(25, 2, 3, 4, 24, 6, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(5, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 1, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 1, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, -4, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?M6, ?N6, ?O6)

- cases:pivot(27, 2, 1, `cols(25, 2, 3, 4, 24, 6, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(5, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 1, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(45, 1, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(47, -4, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(48, 1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, 1, `cols(25, 47, 3, 4, 24, 6, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(5, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, -3, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 4, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(45, -3, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 4, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(48, -3, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`)

### cases:run(1, `cols(25, 47, 3, 4, 24, 6, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(5, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, -3, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 4, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(45, -3, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 4, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(48, -3, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?P6)

- cases:run(1, `cols(25, 47, 3, 4, 24, 6, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(5, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, -3, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 4, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(45, -3, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 4, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(48, -3, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, none)

### cases:pivot(25, 6, 1, `cols(25, 47, 3, 4, 24, 6, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(5, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, -3, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 4, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(45, -3, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 4, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(48, -3, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?Q6, ?R6, ?S6)

- cases:pivot(25, 6, 1, `cols(25, 47, 3, 4, 24, 6, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(5, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, -3, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(41, 1, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 4, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(45, -3, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 4, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(48, -3, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, 1, `cols(25, 47, 3, 4, 24, 45, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(5, -2, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 3, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(41, -2, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 3, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(48, -3, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`)

### cases:run(1, `cols(25, 47, 3, 4, 24, 45, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(5, -2, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 3, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(41, -2, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 3, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(48, -3, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?T6)

- cases:run(1, `cols(25, 47, 3, 4, 24, 45, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(5, -2, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 3, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(41, -2, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 3, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(48, -3, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, none)

### cases:pivot(21, 10, 1, `cols(25, 47, 3, 4, 24, 45, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(5, -2, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 3, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(41, -2, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 3, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(48, -3, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?U6, ?V6, ?W6)

- cases:pivot(21, 10, 1, `cols(25, 47, 3, 4, 24, 45, 7, 8, 23, 10, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(5, -2, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(37, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 3, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(41, -2, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 3, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(48, -3, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, 1, `cols(25, 47, 3, 4, 24, 45, 7, 8, 23, 41, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, -1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 2, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(37, -1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(10, 2, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(48, -3, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`)

### cases:run(1, `cols(25, 47, 3, 4, 24, 45, 7, 8, 23, 41, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, -1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 2, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(37, -1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(10, 2, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(48, -3, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?X6)

- cases:run(1, `cols(25, 47, 3, 4, 24, 45, 7, 8, 23, 41, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, -1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 2, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(37, -1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(10, 2, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(48, -3, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, none)

### cases:pivot(17, 14, 1, `cols(25, 47, 3, 4, 24, 45, 7, 8, 23, 41, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, -1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 2, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(37, -1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(10, 2, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(48, -3, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?Y6, ?Z6, ?A7)

- cases:pivot(17, 14, 1, `cols(25, 47, 3, 4, 24, 45, 7, 8, 23, 41, 11, 12, 22, 14, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(9, -1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(33, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1, 0, 0, 0, 0), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 2, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(37, -1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1, -1, 1, 1, 1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(10, 2, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(48, -3, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, 1, `cols(25, 47, 3, 4, 24, 45, 7, 8, 23, 41, 11, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(10, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(48, -3, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`)

### cases:run(1, `cols(25, 47, 3, 4, 24, 45, 7, 8, 23, 41, 11, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(10, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(48, -3, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?B7)

- cases:run(1, `cols(25, 47, 3, 4, 24, 45, 7, 8, 23, 41, 11, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(10, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(48, -3, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, none)

### cases:pivot(28, 3, 1, `cols(25, 47, 3, 4, 24, 45, 7, 8, 23, 41, 11, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(10, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(48, -3, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?C7, ?D7, ?E7)

- cases:pivot(28, 3, 1, `cols(25, 47, 3, 4, 24, 45, 7, 8, 23, 41, 11, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(10, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(44, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 1, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(48, -3, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(49, 1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, 1, `cols(25, 47, 48, 4, 24, 45, 7, 8, 23, 41, 11, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(10, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 3, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(44, -2, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(6, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, -2, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(3, 3, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(49, -2, 0, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`)

### cases:run(1, `cols(25, 47, 48, 4, 24, 45, 7, 8, 23, 41, 11, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(10, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 3, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(44, -2, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(6, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, -2, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(3, 3, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(49, -2, 0, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?F7)

- cases:run(1, `cols(25, 47, 48, 4, 24, 45, 7, 8, 23, 41, 11, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(10, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 3, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(44, -2, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(6, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, -2, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(3, 3, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(49, -2, 0, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, none)

### cases:pivot(24, 7, 1, `cols(25, 47, 48, 4, 24, 45, 7, 8, 23, 41, 11, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(10, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 3, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(44, -2, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(6, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, -2, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(3, 3, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(49, -2, 0, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?G7, ?H7, ?I7)

- cases:pivot(24, 7, 1, `cols(25, 47, 48, 4, 24, 45, 7, 8, 23, 41, 11, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(40, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(10, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 3, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(44, -2, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(6, 1, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, -2, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(3, 3, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(49, -2, 0, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, 1, `cols(25, 47, 48, 4, 24, 45, 44, 8, 23, 41, 11, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 2, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(40, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(10, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 1, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(7, 2, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(6, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(3, 1, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(49, -2, 0, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`)

### cases:run(1, `cols(25, 47, 48, 4, 24, 45, 44, 8, 23, 41, 11, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 2, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(40, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(10, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 1, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(7, 2, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(6, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(3, 1, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(49, -2, 0, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?J7)

- cases:run(1, `cols(25, 47, 48, 4, 24, 45, 44, 8, 23, 41, 11, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 2, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(40, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(10, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 1, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(7, 2, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(6, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(3, 1, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(49, -2, 0, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, none)

### cases:pivot(20, 11, 1, `cols(25, 47, 48, 4, 24, 45, 44, 8, 23, 41, 11, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 2, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(40, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(10, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 1, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(7, 2, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(6, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(3, 1, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(49, -2, 0, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?K7, ?L7, ?M7)

- cases:pivot(20, 11, 1, `cols(25, 47, 48, 4, 24, 45, 44, 8, 23, 41, 11, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(36, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 2, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(40, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(10, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, -1, -1, 0, -1, 0, 0, 0, 0, 0, 0), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 1, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(7, 2, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(6, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1, -1, 0, 1, 1), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(3, 1, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(49, -2, 0, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, 1, `cols(25, 47, 48, 4, 24, 45, 44, 8, 23, 41, 40, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(36, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(11, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(10, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 1, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(7, 1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(3, 1, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(49, -2, 0, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`)

### cases:run(1, `cols(25, 47, 48, 4, 24, 45, 44, 8, 23, 41, 40, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(36, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(11, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(10, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 1, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(7, 1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(3, 1, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(49, -2, 0, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?N7)

- cases:run(1, `cols(25, 47, 48, 4, 24, 45, 44, 8, 23, 41, 40, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(36, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(11, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(10, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 1, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(7, 1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(3, 1, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(49, -2, 0, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, none)

### cases:pivot(29, 4, 1, `cols(25, 47, 48, 4, 24, 45, 44, 8, 23, 41, 40, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(36, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(11, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(10, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 1, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(7, 1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(3, 1, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(49, -2, 0, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?O7, ?P7, ?Q7)

- cases:pivot(29, 4, 1, `cols(25, 47, 48, 4, 24, 45, 44, 8, 23, 41, 40, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(36, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(11, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(10, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(42, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(43, 1, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(7, 1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(3, 1, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(49, -2, 0, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(50, 1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, 1, `cols(25, 47, 48, 49, 24, 45, 44, 8, 23, 41, 40, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(36, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(11, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(10, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(42, 2, 0, 1, 1, 1, 1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1), r(43, -1, 0, 0, -1, -1, -1, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(7, 1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(3, -1, 0, 0, -1, -1, -1, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(4, 2, 0, 1, 1, 1, 1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1), r(50, -1, 0, -1, -1, -1, -1, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`)

### cases:run(1, `cols(25, 47, 48, 49, 24, 45, 44, 8, 23, 41, 40, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(36, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(11, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(10, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(42, 2, 0, 1, 1, 1, 1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1), r(43, -1, 0, 0, -1, -1, -1, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(7, 1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(3, -1, 0, 0, -1, -1, -1, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(4, 2, 0, 1, 1, 1, 1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1), r(50, -1, 0, -1, -1, -1, -1, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?R7)

- cases:run(1, `cols(25, 47, 48, 49, 24, 45, 44, 8, 23, 41, 40, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(36, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(11, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(10, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(42, 2, 0, 1, 1, 1, 1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1), r(43, -1, 0, 0, -1, -1, -1, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(7, 1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(3, -1, 0, 0, -1, -1, -1, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(4, 2, 0, 1, 1, 1, 1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1), r(50, -1, 0, -1, -1, -1, -1, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, none)

### cases:pivot(23, 8, 1, `cols(25, 47, 48, 49, 24, 45, 44, 8, 23, 41, 40, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(36, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(11, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(10, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(42, 2, 0, 1, 1, 1, 1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1), r(43, -1, 0, 0, -1, -1, -1, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(7, 1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(3, -1, 0, 0, -1, -1, -1, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(4, 2, 0, 1, 1, 1, 1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1), r(50, -1, 0, -1, -1, -1, -1, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?S7, ?T7, ?U7)

- cases:pivot(23, 8, 1, `cols(25, 47, 48, 49, 24, 45, 44, 8, 23, 41, 40, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(36, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(39, 1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(11, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(10, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(42, 2, 0, 1, 1, 1, 1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1), r(43, -1, 0, 0, -1, -1, -1, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(7, 1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(3, -1, 0, 0, -1, -1, -1, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(4, 2, 0, 1, 1, 1, 1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1), r(50, -1, 0, -1, -1, -1, -1, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, 1, `cols(25, 47, 48, 49, 24, 45, 44, 43, 23, 41, 40, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(36, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1), r(39, 0, 0, 0, -1, -1, -1, 0, -1, -1, -1, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(11, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(10, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(42, 1, 0, 1, 0, 0, 0, 0, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(8, 1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1), r(7, 0, 0, 0, -1, -1, -1, 0, -1, -1, -1, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(4, 1, 0, 1, 0, 0, 0, 0, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(50, -1, 0, -1, -1, -1, -1, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`)

### cases:run(1, `cols(25, 47, 48, 49, 24, 45, 44, 43, 23, 41, 40, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(36, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1), r(39, 0, 0, 0, -1, -1, -1, 0, -1, -1, -1, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(11, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(10, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(42, 1, 0, 1, 0, 0, 0, 0, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(8, 1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1), r(7, 0, 0, 0, -1, -1, -1, 0, -1, -1, -1, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(4, 1, 0, 1, 0, 0, 0, 0, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(50, -1, 0, -1, -1, -1, -1, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, ?V7)

- cases:run(1, `cols(25, 47, 48, 49, 24, 45, 44, 43, 23, 41, 40, 12, 22, 37, 15, 16, 21, 18, 19, 20)`, `rows(r(17, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(13, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), r(5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), r(27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), r(28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), r(29, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, -1, -1, -1), r(30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), r(31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), r(32, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(33, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, -1, 1, 1, 1), r(34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), r(35, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(36, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(14, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, -1, -1, 1, -1, -1, -1), r(38, 1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1), r(39, 0, 0, 0, -1, -1, -1, 0, -1, -1, -1, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(11, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, -1, 1, 0, -1, -1, 1, 0, -1, -1), r(10, 0, 0, 0, -1, -1, 0, 0, -1, -1, 0, 0, -1, -1, 0, -1, -1, 1, 1, -1, 0, 1, 1), r(42, 1, 0, 1, 0, 0, 0, 0, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(8, 1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, -1, 1, 0, 0, -1, 1, 0, 0, -1), r(7, 0, 0, 0, -1, -1, -1, 0, -1, -1, -1, -1, -1, -1, 1, -1, 0, 0, 1, -1, 0, 0, 1), r(6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(46, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(4, 1, 0, 1, 0, 0, 0, 0, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(50, -1, 0, -1, -1, -1, -1, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0), r(51, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(52, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), r(53, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0), r(54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0))`, none)

### cases:found(no, `names(struct('$amount:share', 'Ada', 'east'), struct('$amount:share', 'Ada', 'north'), struct('$amount:share', 'Ada', 'south'), struct('$amount:share', 'Ada', 'west'), struct('$amount:share', 'Bas', 'east'), struct('$amount:share', 'Bas', 'north'), struct('$amount:share', 'Bas', 'south'), struct('$amount:share', 'Bas', 'west'), struct('$amount:share', 'Cleo', 'east'), struct('$amount:share', 'Cleo', 'north'), struct('$amount:share', 'Cleo', 'south'), struct('$amount:share', 'Cleo', 'west'), struct('$amount:share', 'Dirk', 'east'), struct('$amount:share', 'Dirk', 'north'), struct('$amount:share', 'Dirk', 'south'), struct('$amount:share', 'Dirk', 'west'), struct('$amount:share', 'Eva', 'east'), struct('$amount:share', 'Eva', 'north'), struct('$amount:share', 'Eva', 'south'), struct('$amount:share', 'Eva', 'west'))`, `rows(row(-1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1), row(-1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0), row(-1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0), row(-1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(-1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0), row(1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), row(1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), row(1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), row(1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0), row(1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1))`, ?W7)

- cases:found(no, `names(struct('$amount:share', 'Ada', 'east'), struct('$amount:share', 'Ada', 'north'), struct('$amount:share', 'Ada', 'south'), struct('$amount:share', 'Ada', 'west'), struct('$amount:share', 'Bas', 'east'), struct('$amount:share', 'Bas', 'north'), struct('$amount:share', 'Bas', 'south'), struct('$amount:share', 'Bas', 'west'), struct('$amount:share', 'Cleo', 'east'), struct('$amount:share', 'Cleo', 'north'), struct('$amount:share', 'Cleo', 'south'), struct('$amount:share', 'Cleo', 'west'), struct('$amount:share', 'Dirk', 'east'), struct('$amount:share', 'Dirk', 'north'), struct('$amount:share', 'Dirk', 'south'), struct('$amount:share', 'Dirk', 'west'), struct('$amount:share', 'Eva', 'east'), struct('$amount:share', 'Eva', 'north'), struct('$amount:share', 'Eva', 'south'), struct('$amount:share', 'Eva', 'west'))`, `rows(row(-1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1), row(-1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0), row(-1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0), row(-1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(-1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0), row(1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0), row(1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0), row(1, 0, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0, -1), row(1, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0), row(1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1, 0, 0, 0, 0), row(1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, -1, -1, -1))`, none)

### amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north)), sum:of(0, "1")), `struct('$sum', X7, Y7)`)

- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Eva, north)), sum:of(0, "1")), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1)

### amounts:scaled(1, ?_207, ?A8)

- amounts:scaled(1, 1, 0)

### amounts:scaled(-1, ?_207, ?A8)

- amounts:scaled(-1, -1, 0)

### amounts:scaled(0, ?_207, ?A8)

- amounts:scaled(0, 0, 0)

### amounts:scaled(1, ?B8, ?A8)

- amounts:scaled(1, 1, 0)

### amounts:scaled(0, ?B8, ?A8)

- amounts:scaled(0, 0, 0)

### amounts:total(\[1, 0\], ?C8)

- amounts:total(\[1, 0\], 1)

### amounts:total(\[1\], ?D8)

- amounts:total(\[1\], 1)

### amounts:scaled(-1, ?B8, ?A8)

- amounts:scaled(-1, -1, 0)

### amounts:total(\[-1\], ?C8)

- amounts:total(\[-1\], -1)

### amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Eva, east)), sum:of(0, "1")), `struct('$sum', X7, Y7)`)

- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Eva, east)), sum:of(0, "1")), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1)

### amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Eva, south)), sum:of(0, "1")), `struct('$sum', X7, Y7)`)

- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Eva, south)), sum:of(0, "1")), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1)

### amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, west)), sum:of(-1, amount:share(Bas, west)), sum:of(-1, amount:share(Cleo, west)), sum:of(-1, amount:share(Dirk, west)), sum:of(-1, amount:share(Eva, west)), sum:of(0, "1")), `struct('$sum', X7, Y7)`)

- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, west)), sum:of(-1, amount:share(Bas, west)), sum:of(-1, amount:share(Cleo, west)), sum:of(-1, amount:share(Dirk, west)), sum:of(-1, amount:share(Eva, west)), sum:of(0, "1")), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1)

### `struct('$sum', E8, F8)`

- share(Ada, north) \>= 0
- share(Ada, east) \>= 0
- share(Ada, south) \>= 0
- share(Ada, west) \>= 0
- share(Bas, north) \>= 0
- share(Bas, east) \>= 0
- share(Bas, south) \>= 0
- share(Bas, west) \>= 0
- share(Cleo, north) \>= 0
- share(Cleo, east) \>= 0
- share(Cleo, south) \>= 0
- share(Cleo, west) \>= 0
- share(Dirk, north) \>= 0
- share(Dirk, east) \>= 0
- share(Dirk, south) \>= 0
- share(Dirk, west) \>= 0
- share(Eva, north) \>= 0
- share(Eva, east) \>= 0
- share(Eva, south) \>= 0
- share(Eva, west) \>= 0
- share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1
- share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1
- share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1
- share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1
- share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1
- share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1
- share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1
- share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1
- share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1
- share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1

### amounts:atom(sum:products(sum:of(1, amount:share(Ada, north)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

- amounts:atom(sum:products(sum:of(1, amount:share(Ada, north)), sum:of(0, "1"), sum:of(0, "1")), share(Ada, north) \>= 0)

### amounts:total(\[0, 0\], ?I8)

- amounts:total(\[0, 0\], 0)

### amounts:total(\[0\], ?J8)

- amounts:total(\[0\], 0)

### amounts:atom(sum:products(sum:of(1, amount:share(Ada, east)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

- amounts:atom(sum:products(sum:of(1, amount:share(Ada, east)), sum:of(0, "1"), sum:of(0, "1")), share(Ada, east) \>= 0)

### amounts:atom(sum:products(sum:of(1, amount:share(Ada, south)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

- amounts:atom(sum:products(sum:of(1, amount:share(Ada, south)), sum:of(0, "1"), sum:of(0, "1")), share(Ada, south) \>= 0)

### amounts:atom(sum:products(sum:of(1, amount:share(Ada, west)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

- amounts:atom(sum:products(sum:of(1, amount:share(Ada, west)), sum:of(0, "1"), sum:of(0, "1")), share(Ada, west) \>= 0)

### amounts:atom(sum:products(sum:of(1, amount:share(Bas, north)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

- amounts:atom(sum:products(sum:of(1, amount:share(Bas, north)), sum:of(0, "1"), sum:of(0, "1")), share(Bas, north) \>= 0)

### amounts:atom(sum:products(sum:of(1, amount:share(Bas, east)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

- amounts:atom(sum:products(sum:of(1, amount:share(Bas, east)), sum:of(0, "1"), sum:of(0, "1")), share(Bas, east) \>= 0)

### amounts:atom(sum:products(sum:of(1, amount:share(Bas, south)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

- amounts:atom(sum:products(sum:of(1, amount:share(Bas, south)), sum:of(0, "1"), sum:of(0, "1")), share(Bas, south) \>= 0)

### amounts:atom(sum:products(sum:of(1, amount:share(Bas, west)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

- amounts:atom(sum:products(sum:of(1, amount:share(Bas, west)), sum:of(0, "1"), sum:of(0, "1")), share(Bas, west) \>= 0)

### amounts:atom(sum:products(sum:of(1, amount:share(Cleo, north)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

- amounts:atom(sum:products(sum:of(1, amount:share(Cleo, north)), sum:of(0, "1"), sum:of(0, "1")), share(Cleo, north) \>= 0)

### amounts:atom(sum:products(sum:of(1, amount:share(Cleo, east)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

- amounts:atom(sum:products(sum:of(1, amount:share(Cleo, east)), sum:of(0, "1"), sum:of(0, "1")), share(Cleo, east) \>= 0)

### amounts:atom(sum:products(sum:of(1, amount:share(Cleo, south)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

- amounts:atom(sum:products(sum:of(1, amount:share(Cleo, south)), sum:of(0, "1"), sum:of(0, "1")), share(Cleo, south) \>= 0)

### amounts:atom(sum:products(sum:of(1, amount:share(Cleo, west)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

- amounts:atom(sum:products(sum:of(1, amount:share(Cleo, west)), sum:of(0, "1"), sum:of(0, "1")), share(Cleo, west) \>= 0)

### amounts:atom(sum:products(sum:of(1, amount:share(Dirk, north)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

- amounts:atom(sum:products(sum:of(1, amount:share(Dirk, north)), sum:of(0, "1"), sum:of(0, "1")), share(Dirk, north) \>= 0)

### amounts:atom(sum:products(sum:of(1, amount:share(Dirk, east)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

- amounts:atom(sum:products(sum:of(1, amount:share(Dirk, east)), sum:of(0, "1"), sum:of(0, "1")), share(Dirk, east) \>= 0)

### amounts:atom(sum:products(sum:of(1, amount:share(Dirk, south)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

- amounts:atom(sum:products(sum:of(1, amount:share(Dirk, south)), sum:of(0, "1"), sum:of(0, "1")), share(Dirk, south) \>= 0)

### amounts:atom(sum:products(sum:of(1, amount:share(Dirk, west)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

- amounts:atom(sum:products(sum:of(1, amount:share(Dirk, west)), sum:of(0, "1"), sum:of(0, "1")), share(Dirk, west) \>= 0)

### amounts:atom(sum:products(sum:of(1, amount:share(Eva, north)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

- amounts:atom(sum:products(sum:of(1, amount:share(Eva, north)), sum:of(0, "1"), sum:of(0, "1")), share(Eva, north) \>= 0)

### amounts:atom(sum:products(sum:of(1, amount:share(Eva, east)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

- amounts:atom(sum:products(sum:of(1, amount:share(Eva, east)), sum:of(0, "1"), sum:of(0, "1")), share(Eva, east) \>= 0)

### amounts:atom(sum:products(sum:of(1, amount:share(Eva, south)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

- amounts:atom(sum:products(sum:of(1, amount:share(Eva, south)), sum:of(0, "1"), sum:of(0, "1")), share(Eva, south) \>= 0)

### amounts:atom(sum:products(sum:of(1, amount:share(Eva, west)), sum:of(0, "1"), sum:of(0, "1")), `struct('$sum', G8, H8)`)

- amounts:atom(sum:products(sum:of(1, amount:share(Eva, west)), sum:of(0, "1"), sum:of(0, "1")), share(Eva, west) \>= 0)

### amounts:atom(sum:products(sum:of(1, amount:share(Ada, north)), sum:of(1, amount:share(Ada, east)), sum:of(1, amount:share(Ada, south)), sum:of(1, amount:share(Ada, west)), sum:of(-1, "1"), sum:of(0, "1")), `struct('$sum', K8, L8)`)

- amounts:atom(sum:products(sum:of(1, amount:share(Ada, north)), sum:of(1, amount:share(Ada, east)), sum:of(1, amount:share(Ada, south)), sum:of(1, amount:share(Ada, west)), sum:of(-1, "1"), sum:of(0, "1")), share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1)

### amounts:total(\[-1, 0\], ?M8)

- amounts:total(\[-1, 0\], -1)

### amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Ada, west)), sum:of(0, "1")), `struct('$sum', N8, O8)`)

- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Ada, north)), sum:of(-1, amount:share(Ada, east)), sum:of(-1, amount:share(Ada, south)), sum:of(-1, amount:share(Ada, west)), sum:of(0, "1")), share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1)

### amounts:atom(sum:products(sum:of(1, amount:share(Bas, north)), sum:of(1, amount:share(Bas, east)), sum:of(1, amount:share(Bas, south)), sum:of(1, amount:share(Bas, west)), sum:of(-1, "1"), sum:of(0, "1")), `struct('$sum', K8, L8)`)

- amounts:atom(sum:products(sum:of(1, amount:share(Bas, north)), sum:of(1, amount:share(Bas, east)), sum:of(1, amount:share(Bas, south)), sum:of(1, amount:share(Bas, west)), sum:of(-1, "1"), sum:of(0, "1")), share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1)

### amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Bas, west)), sum:of(0, "1")), `struct('$sum', N8, O8)`)

- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Bas, north)), sum:of(-1, amount:share(Bas, east)), sum:of(-1, amount:share(Bas, south)), sum:of(-1, amount:share(Bas, west)), sum:of(0, "1")), share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1)

### amounts:atom(sum:products(sum:of(1, amount:share(Cleo, north)), sum:of(1, amount:share(Cleo, east)), sum:of(1, amount:share(Cleo, south)), sum:of(1, amount:share(Cleo, west)), sum:of(-1, "1"), sum:of(0, "1")), `struct('$sum', K8, L8)`)

- amounts:atom(sum:products(sum:of(1, amount:share(Cleo, north)), sum:of(1, amount:share(Cleo, east)), sum:of(1, amount:share(Cleo, south)), sum:of(1, amount:share(Cleo, west)), sum:of(-1, "1"), sum:of(0, "1")), share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1)

### amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Cleo, west)), sum:of(0, "1")), `struct('$sum', N8, O8)`)

- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Cleo, north)), sum:of(-1, amount:share(Cleo, east)), sum:of(-1, amount:share(Cleo, south)), sum:of(-1, amount:share(Cleo, west)), sum:of(0, "1")), share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1)

### amounts:atom(sum:products(sum:of(1, amount:share(Dirk, north)), sum:of(1, amount:share(Dirk, east)), sum:of(1, amount:share(Dirk, south)), sum:of(1, amount:share(Dirk, west)), sum:of(-1, "1"), sum:of(0, "1")), `struct('$sum', K8, L8)`)

- amounts:atom(sum:products(sum:of(1, amount:share(Dirk, north)), sum:of(1, amount:share(Dirk, east)), sum:of(1, amount:share(Dirk, south)), sum:of(1, amount:share(Dirk, west)), sum:of(-1, "1"), sum:of(0, "1")), share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1)

### amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Dirk, west)), sum:of(0, "1")), `struct('$sum', N8, O8)`)

- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Dirk, north)), sum:of(-1, amount:share(Dirk, east)), sum:of(-1, amount:share(Dirk, south)), sum:of(-1, amount:share(Dirk, west)), sum:of(0, "1")), share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1)

### amounts:atom(sum:products(sum:of(1, amount:share(Eva, north)), sum:of(1, amount:share(Eva, east)), sum:of(1, amount:share(Eva, south)), sum:of(1, amount:share(Eva, west)), sum:of(-1, "1"), sum:of(0, "1")), `struct('$sum', K8, L8)`)

- amounts:atom(sum:products(sum:of(1, amount:share(Eva, north)), sum:of(1, amount:share(Eva, east)), sum:of(1, amount:share(Eva, south)), sum:of(1, amount:share(Eva, west)), sum:of(-1, "1"), sum:of(0, "1")), share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1)

### amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Eva, north)), sum:of(-1, amount:share(Eva, east)), sum:of(-1, amount:share(Eva, south)), sum:of(-1, amount:share(Eva, west)), sum:of(0, "1")), `struct('$sum', N8, O8)`)

- amounts:atom(sum:products(sum:of(1, "1"), sum:of(-1, amount:share(Eva, north)), sum:of(-1, amount:share(Eva, east)), sum:of(-1, amount:share(Eva, south)), sum:of(-1, amount:share(Eva, west)), sum:of(0, "1")), share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1)

### cases:clause(`struct('$sum', P8, Q8)`, ?R8)

- cases:clause(share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1, \[crowded(loft), share(Ada, north) + share(Bas, north) + share(Cleo, north) + share(Dirk, north) + share(Eva, north) \<= 1\])
- cases:clause(share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1, \[crowded(loft), share(Ada, east) + share(Bas, east) + share(Cleo, east) + share(Dirk, east) + share(Eva, east) \<= 1\])
- cases:clause(share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1, \[crowded(loft), share(Ada, south) + share(Bas, south) + share(Cleo, south) + share(Dirk, south) + share(Eva, south) \<= 1\])
- cases:clause(share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1, \[crowded(loft), share(Ada, west) + share(Bas, west) + share(Cleo, west) + share(Dirk, west) + share(Eva, west) \<= 1\])
- cases:clause(share(Ada, north) \>= 0, \[share(Ada, north) \>= 0\])
- cases:clause(share(Ada, east) \>= 0, \[share(Ada, east) \>= 0\])
- cases:clause(share(Ada, south) \>= 0, \[share(Ada, south) \>= 0\])
- cases:clause(share(Ada, west) \>= 0, \[share(Ada, west) \>= 0\])
- cases:clause(share(Bas, north) \>= 0, \[share(Bas, north) \>= 0\])
- cases:clause(share(Bas, east) \>= 0, \[share(Bas, east) \>= 0\])
- cases:clause(share(Bas, south) \>= 0, \[share(Bas, south) \>= 0\])
- cases:clause(share(Bas, west) \>= 0, \[share(Bas, west) \>= 0\])
- cases:clause(share(Cleo, north) \>= 0, \[share(Cleo, north) \>= 0\])
- cases:clause(share(Cleo, east) \>= 0, \[share(Cleo, east) \>= 0\])
- cases:clause(share(Cleo, south) \>= 0, \[share(Cleo, south) \>= 0\])
- cases:clause(share(Cleo, west) \>= 0, \[share(Cleo, west) \>= 0\])
- cases:clause(share(Dirk, north) \>= 0, \[share(Dirk, north) \>= 0\])
- cases:clause(share(Dirk, east) \>= 0, \[share(Dirk, east) \>= 0\])
- cases:clause(share(Dirk, south) \>= 0, \[share(Dirk, south) \>= 0\])
- cases:clause(share(Dirk, west) \>= 0, \[share(Dirk, west) \>= 0\])
- cases:clause(share(Eva, north) \>= 0, \[share(Eva, north) \>= 0\])
- cases:clause(share(Eva, east) \>= 0, \[share(Eva, east) \>= 0\])
- cases:clause(share(Eva, south) \>= 0, \[share(Eva, south) \>= 0\])
- cases:clause(share(Eva, west) \>= 0, \[share(Eva, west) \>= 0\])
- cases:clause(share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1, \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \>= 1\])
- cases:clause(share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1, \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \>= 1\])
- cases:clause(share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1, \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \>= 1\])
- cases:clause(share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1, \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \>= 1\])
- cases:clause(share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1, \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \>= 1\])
- cases:clause(share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1, \[share(Ada, east) + share(Ada, north) + share(Ada, south) + share(Ada, west) \<= 1\])
- cases:clause(share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1, \[share(Bas, east) + share(Bas, north) + share(Bas, south) + share(Bas, west) \<= 1\])
- cases:clause(share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1, \[share(Cleo, east) + share(Cleo, north) + share(Cleo, south) + share(Cleo, west) \<= 1\])
- cases:clause(share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1, \[share(Dirk, east) + share(Dirk, north) + share(Dirk, south) + share(Dirk, west) \<= 1\])
- cases:clause(share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1, \[share(Eva, east) + share(Eva, north) + share(Eva, south) + share(Eva, west) \<= 1\])

### cases:clause(`never(struct('$sum', S8, T8))`, ?U8)

No answers.

### check 1 holds(?V8)

- check 1 holds(loft)

### md:count(\[Ada, Bas, Cleo, Dirk, Eva\], ?W8)

- md:count(\[Ada, Bas, Cleo, Dirk, Eva\], 5)

### md:count(\[east, north, south, west\], ?X8)

- md:count(\[east, north, south, west\], 4)

### md:compare(gt, 5, 4)

Yes.

### md:order(5, 4, ?Y8)

- md:order(5, 4, "\>")

### md:srl\_compare(5, 4, ?Z8)

- md:srl\_compare(5, 4, "\>")

### check 1 fails(?A9)

No answers.

### check 1 holds(loft)

Yes.

### certain crowded(loft)

Yes.

### cases:possible(crowded(loft))

Yes.
