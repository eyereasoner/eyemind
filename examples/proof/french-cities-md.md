# Proof in Logic Markdown

## Answers

### path(?city, Nantes)

- path(Angers, Nantes)
- path(Le Mans, Nantes)
- path(Chartres, Nantes)
- path(Paris, Nantes)

## Check results

### path(?city, Nantes)

- [x] path(Angers, Nantes)
- [x] path(Le Mans, Nantes)
- [x] path(Chartres, Nantes)
- [x] path(Paris, Nantes)

## Steps

### question 1(Angers)

Clause 19, line 49:

?city = Angers

- path(Angers, Nantes)

### path(Angers, Nantes)

Clause 16, line 31:

?from = Angers, ?to = Nantes

- road(Angers, Nantes)

### question 1(Le Mans)

Clause 19, line 49:

?city = Le Mans

- path(Le Mans, Nantes)

### path(Le Mans, Nantes)

Clause 17, line 35:

?from = Le Mans, ?next = Angers, ?to = Nantes

- road(Le Mans, Angers)
- path(Angers, Nantes)

### question 1(Chartres)

Clause 19, line 49:

?city = Chartres

- path(Chartres, Nantes)

### path(Chartres, Nantes)

Clause 17, line 35:

?from = Chartres, ?next = Le Mans, ?to = Nantes

- road(Chartres, Le Mans)
- path(Le Mans, Nantes)

### question 1(Paris)

Clause 19, line 49:

?city = Paris

- path(Paris, Nantes)

### path(Paris, Nantes)

Clause 17, line 35:

?from = Paris, ?next = Chartres, ?to = Nantes

- road(Paris, Chartres)
- path(Chartres, Nantes)

### path(Paris, Orléans)

Clause 16, line 31:

?from = Paris, ?to = Orléans

- road(Paris, Orléans)

### path(Paris, Chartres)

Clause 16, line 31:

?from = Paris, ?to = Chartres

- road(Paris, Chartres)

### path(Paris, Amiens)

Clause 16, line 31:

?from = Paris, ?to = Amiens

- road(Paris, Amiens)

### path(Orléans, Blois)

Clause 16, line 31:

?from = Orléans, ?to = Blois

- road(Orléans, Blois)

### path(Orléans, Bourges)

Clause 16, line 31:

?from = Orléans, ?to = Bourges

- road(Orléans, Bourges)

### path(Blois, Tours)

Clause 16, line 31:

?from = Blois, ?to = Tours

- road(Blois, Tours)

### path(Chartres, Le Mans)

Clause 16, line 31:

?from = Chartres, ?to = Le Mans

- road(Chartres, Le Mans)

### path(Le Mans, Angers)

Clause 16, line 31:

?from = Le Mans, ?to = Angers

- road(Le Mans, Angers)

### path(Le Mans, Tours)

Clause 16, line 31:

?from = Le Mans, ?to = Tours

- road(Le Mans, Tours)

### path(Paris, Blois)

Clause 17, line 35:

?from = Paris, ?next = Orléans, ?to = Blois

- road(Paris, Orléans)
- path(Orléans, Blois)

### path(Paris, Bourges)

Clause 17, line 35:

?from = Paris, ?next = Orléans, ?to = Bourges

- road(Paris, Orléans)
- path(Orléans, Bourges)

### path(Paris, Le Mans)

Clause 17, line 35:

?from = Paris, ?next = Chartres, ?to = Le Mans

- road(Paris, Chartres)
- path(Chartres, Le Mans)

### path(Orléans, Tours)

Clause 17, line 35:

?from = Orléans, ?next = Blois, ?to = Tours

- road(Orléans, Blois)
- path(Blois, Tours)

### path(Chartres, Angers)

Clause 17, line 35:

?from = Chartres, ?next = Le Mans, ?to = Angers

- road(Chartres, Le Mans)
- path(Le Mans, Angers)

### path(Chartres, Tours)

Clause 17, line 35:

?from = Chartres, ?next = Le Mans, ?to = Tours

- road(Chartres, Le Mans)
- path(Le Mans, Tours)

### path(Paris, Tours)

Clause 17, line 35:

?from = Paris, ?next = Orléans, ?to = Tours

- road(Paris, Orléans)
- path(Orléans, Tours)

### path(Paris, Angers)

Clause 17, line 35:

?from = Paris, ?next = Chartres, ?to = Angers

- road(Paris, Chartres)
- path(Chartres, Angers)

### check 1 holds(Angers)

Clause 21, line 55:

?city = Angers, ?next = Nantes, `List0` = "\[\]", `Total0` = 0

- path(Angers, Nantes)
- road(Angers, Nantes)
- every "\[\]" for path(Nantes, Angers): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Le Mans)

Clause 21, line 55:

?city = Le Mans, ?next = Angers, `List0` = "\[\]", `Total0` = 0

- path(Le Mans, Nantes)
- road(Le Mans, Angers)
- every "\[\]" for path(Nantes, Le Mans): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Chartres)

Clause 21, line 55:

?city = Chartres, ?next = Le Mans, `List0` = "\[\]", `Total0` = 0

- path(Chartres, Nantes)
- road(Chartres, Le Mans)
- every "\[\]" for path(Nantes, Chartres): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Paris)

Clause 21, line 55:

?city = Paris, ?next = Orléans, `List0` = "\[\]", `Total0` = 0

- path(Paris, Nantes)
- road(Paris, Orléans)
- every "\[\]" for path(Nantes, Paris): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?A)

- question 1(Angers)
- question 1(Le Mans)
- question 1(Chartres)
- question 1(Paris)

### path(?A, ?B)

- path(Paris, Orléans)
- path(Paris, Chartres)
- path(Paris, Amiens)
- path(Orléans, Blois)
- path(Orléans, Bourges)
- path(Blois, Tours)
- path(Chartres, Le Mans)
- path(Le Mans, Angers)
- path(Le Mans, Tours)
- path(Angers, Nantes)
- path(Paris, Blois)
- path(Paris, Bourges)
- path(Paris, Le Mans)
- path(Orléans, Tours)
- path(Chartres, Angers)
- path(Chartres, Tours)
- path(Le Mans, Nantes)
- path(Paris, Tours)
- path(Paris, Angers)
- path(Chartres, Nantes)
- path(Paris, Nantes)

### check 1 holds(?A)

- check 1 holds(Angers)
- check 1 holds(Le Mans)
- check 1 holds(Chartres)
- check 1 holds(Paris)

### check 1 fails(?A)

No answers.

## Calls

### question 1(?A)

- question 1(Angers)
- question 1(Le Mans)
- question 1(Chartres)
- question 1(Paris)

### path(?B, Nantes)

- path(Angers, Nantes)
- path(Le Mans, Nantes)
- path(Chartres, Nantes)
- path(Paris, Nantes)

### path(Orléans, ?C)

- path(Orléans, Blois)
- path(Orléans, Bourges)
- path(Orléans, Tours)

### path(Chartres, ?C)

- path(Chartres, Le Mans)
- path(Chartres, Angers)
- path(Chartres, Tours)
- path(Chartres, Nantes)

### path(Amiens, ?C)

No answers.

### path(Blois, ?C)

- path(Blois, Tours)

### path(Bourges, ?C)

No answers.

### path(Tours, ?C)

No answers.

### path(Le Mans, ?C)

- path(Le Mans, Angers)
- path(Le Mans, Tours)
- path(Le Mans, Nantes)

### path(Angers, ?C)

- path(Angers, Nantes)

### path(Nantes, ?C)

No answers.

### check 1 holds(?D)

- check 1 holds(Angers)
- check 1 holds(Le Mans)
- check 1 holds(Chartres)
- check 1 holds(Paris)

### path(Nantes, Angers)

No.

### md:count("\[\]", ?E)

- md:count("\[\]", 0)

### path(Nantes, Le Mans)

No.

### path(Nantes, Chartres)

No.

### path(Nantes, Paris)

No.

### check 1 fails(?F)

No answers.

### check 1 holds(Angers)

Yes.

### check 1 holds(Le Mans)

Yes.

### check 1 holds(Chartres)

Yes.

### check 1 holds(Paris)

Yes.

### path(Paris, Nantes)

Yes.

### path(Chartres, Nantes)

Yes.

### path(Le Mans, Nantes)

Yes.

### path(Angers, Nantes)

Yes.

### path(Tours, Nantes)

No.
