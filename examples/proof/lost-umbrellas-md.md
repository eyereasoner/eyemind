# Proof in Logic Markdown

## Answers

### handBack(?item, ?person)

- handBack([umbrella with a wooden handle], Nora)

### disputed(?item)

- disputed([umbrella with a torn edge])

### keep(?item)

- keep([scarf])

## Check results

### handBack(?item, ?person)

- [x] handBack([umbrella with a wooden handle], Nora)

### keep(?item)

- [x] keep([scarf])

### found(?item, ?kind, ?colour, ?place)

- [x] found([umbrella with a wooden handle], umbrella, black, bus 5)
- [x] found([umbrella with a torn edge], umbrella, black, library)
- [x] found([scarf], scarf, red, library)

## Steps

### question 1([umbrella with a wooden handle], Nora)

Clause 12, line 55:

?item = [umbrella with a wooden handle], ?person = Nora

- handBack([umbrella with a wooden handle], Nora)

### handBack([umbrella with a wooden handle], Nora)

Clause 9, line 39:

?item = [umbrella with a wooden handle], ?person = Nora

- candidate([umbrella with a wooden handle], Nora)
- not disputed([umbrella with a wooden handle])

### candidate([umbrella with a wooden handle], Nora)

Clause 7, line 26:

?item = [umbrella with a wooden handle], ?kind = umbrella, ?colour = black, ?place = bus 5, ?person = Nora

- found([umbrella with a wooden handle], umbrella, black, bus 5)
- lost(Nora, umbrella, black, bus 5)

### candidate([umbrella with a torn edge], Omar)

Clause 7, line 26:

?item = [umbrella with a torn edge], ?kind = umbrella, ?colour = black, ?place = library, ?person = Omar

- found([umbrella with a torn edge], umbrella, black, library)
- lost(Omar, umbrella, black, library)

### candidate([umbrella with a torn edge], Lea)

Clause 7, line 26:

?item = [umbrella with a torn edge], ?kind = umbrella, ?colour = black, ?place = library, ?person = Lea

- found([umbrella with a torn edge], umbrella, black, library)
- lost(Lea, umbrella, black, library)

### disputed([umbrella with a torn edge])

Clause 8, line 33:

?item = [umbrella with a torn edge], ?one = Omar, ?other = Lea

- candidate([umbrella with a torn edge], Omar)
- candidate([umbrella with a torn edge], Lea)
- Omar \!= Lea

### question 2([umbrella with a torn edge])

Clause 14, line 56:

?item = [umbrella with a torn edge]

- disputed([umbrella with a torn edge])

### question 3([scarf])

Clause 16, line 57:

?item = [scarf]

- keep([scarf])

### keep([scarf])

Clause 11, line 48:

?item = [scarf], ?kind = scarf, ?colour = red, ?place = library

- found([scarf], scarf, red, library)
- not claimed([scarf])

### claimed([umbrella with a wooden handle])

Clause 10, line 44:

?item = [umbrella with a wooden handle], ?person = Nora

- candidate([umbrella with a wooden handle], Nora)

### claimed([umbrella with a torn edge])

Clause 10, line 44:

?item = [umbrella with a torn edge], ?person = Omar

- candidate([umbrella with a torn edge], Omar)

### check 1 holds([umbrella with a wooden handle], Nora)

Clause 18, line 64:

?item = [umbrella with a wooden handle], ?person = Nora, ?anybody = ?A, `List0` = \[Nora\], `Total0` = 1

- handBack([umbrella with a wooden handle], Nora)
- every ?A for candidate([umbrella with a wooden handle], ?A): \[Nora\]
- 1 = count(\[Nora\])
- 1 = 1

### check 2 holds([scarf])

Clause 22, line 68:

?item = [scarf], ?anybody = ?B, `List0` = "\[\]", `Total0` = 0

- keep([scarf])
- every ?B for candidate([scarf], ?B): \[\]
- 0 = count(\[\])
- 0 = 0

### check 3 holds([umbrella with a wooden handle], umbrella, black, bus 5)

Clause 26, line 74:

?item = [umbrella with a wooden handle], ?kind = umbrella, ?colour = black, ?place = bus 5, ?person = ?C, `List0` = \[Nora\], `Total0` = 1, `List1` = "\[\]", `Total1` = 0, `List2` = "\[\]", `Total2` = 0

- found([umbrella with a wooden handle], umbrella, black, bus 5)
- every ?C for handBack([umbrella with a wooden handle], ?C): \[Nora\]
- 1 = count(\[Nora\])
- every "\[\]" for disputed([umbrella with a wooden handle]): \[\]
- 0 = count(\[\])
- every "\[\]" for keep([umbrella with a wooden handle]): \[\]
- 0 = count(\[\])
- 1 = 1 + 0 + 0

### check 3 holds([umbrella with a torn edge], umbrella, black, library)

Clause 26, line 74:

?item = [umbrella with a torn edge], ?kind = umbrella, ?colour = black, ?place = library, ?person = ?C, `List0` = "\[\]", `Total0` = 0, `List1` = \["\[\]"\], `Total1` = 1, `List2` = "\[\]", `Total2` = 0

- found([umbrella with a torn edge], umbrella, black, library)
- every ?C for handBack([umbrella with a torn edge], ?C): \[\]
- 0 = count(\[\])
- every "\[\]" for disputed([umbrella with a torn edge]): \["\[\]"\]
- 1 = count(\["\[\]"\])
- every "\[\]" for keep([umbrella with a torn edge]): \[\]
- 0 = count(\[\])
- 1 = 0 + 1 + 0

### check 3 holds([scarf], scarf, red, library)

Clause 26, line 74:

?item = [scarf], ?kind = scarf, ?colour = red, ?place = library, ?person = ?C, `List0` = "\[\]", `Total0` = 0, `List1` = "\[\]", `Total1` = 0, `List2` = \["\[\]"\], `Total2` = 1

- found([scarf], scarf, red, library)
- every ?C for handBack([scarf], ?C): \[\]
- 0 = count(\[\])
- every "\[\]" for disputed([scarf]): \[\]
- 0 = count(\[\])
- every "\[\]" for keep([scarf]): \["\[\]"\]
- 1 = count(\["\[\]"\])
- 1 = 0 + 0 + 1

## Derived facts

### question 1(?D, ?E)

- question 1([umbrella with a wooden handle], Nora)

### handBack(?D, ?E)

- handBack([umbrella with a wooden handle], Nora)

### candidate(?D, ?E)

- candidate([umbrella with a wooden handle], Nora)
- candidate([umbrella with a torn edge], Omar)
- candidate([umbrella with a torn edge], Lea)

### disputed(?D)

- disputed([umbrella with a torn edge])

### question 2(?D)

- question 2([umbrella with a torn edge])

### question 3(?D)

- question 3([scarf])

### keep(?D)

- keep([scarf])

### claimed(?D)

- claimed([umbrella with a wooden handle])
- claimed([umbrella with a torn edge])

### check 1 holds(?D, ?E)

- check 1 holds([umbrella with a wooden handle], Nora)

### check 1 fails(?D, ?E)

No answers.

### check 2 holds(?D)

- check 2 holds([scarf])

### check 2 fails(?D)

No answers.

### check 3 holds(?D, ?E, ?F, ?G)

- check 3 holds([umbrella with a wooden handle], umbrella, black, bus 5)
- check 3 holds([umbrella with a torn edge], umbrella, black, library)
- check 3 holds([scarf], scarf, red, library)

### check 3 fails(?D, ?E, ?F, ?G)

No answers.

## Calls

### question 1(?A, ?B)

- question 1([umbrella with a wooden handle], Nora)

### handBack(?C, ?D)

- handBack([umbrella with a wooden handle], Nora)

### candidate(?E, ?F)

- candidate([umbrella with a wooden handle], Nora)
- candidate([umbrella with a torn edge], Omar)
- candidate([umbrella with a torn edge], Lea)

### disputed([umbrella with a wooden handle])

No.

### disputed([umbrella with a torn edge])

Yes.

### candidate([umbrella with a wooden handle], ?G)

- candidate([umbrella with a wooden handle], Nora)

### candidate([umbrella with a torn edge], ?G)

- candidate([umbrella with a torn edge], Omar)
- candidate([umbrella with a torn edge], Lea)

### question 2(?H)

- question 2([umbrella with a torn edge])

### disputed(?I)

- disputed([umbrella with a torn edge])

### question 3(?J)

- question 3([scarf])

### keep(?K)

- keep([scarf])

### claimed([umbrella with a wooden handle])

Yes.

### claimed([umbrella with a torn edge])

Yes.

### claimed([scarf])

No.

### check 1 holds(?L, ?M)

- check 1 holds([umbrella with a wooden handle], Nora)

### md:count(\[Nora\], ?N)

- md:count(\[Nora\], 1)

### check 1 fails(?O, ?P)

No answers.

### check 1 holds([umbrella with a wooden handle], Nora)

Yes.

### check 2 holds(?Q)

- check 2 holds([scarf])

### candidate([scarf], ?R)

No answers.

### md:count("\[\]", ?S)

- md:count("\[\]", 0)

### check 2 fails(?T)

No answers.

### check 2 holds([scarf])

Yes.

### check 3 holds(?U, ?V, ?W, ?X)

- check 3 holds([umbrella with a wooden handle], umbrella, black, bus 5)
- check 3 holds([umbrella with a torn edge], umbrella, black, library)
- check 3 holds([scarf], scarf, red, library)

### handBack([umbrella with a wooden handle], ?Y)

- handBack([umbrella with a wooden handle], Nora)

### keep([umbrella with a wooden handle])

No.

### handBack([umbrella with a torn edge], ?Y)

No answers.

### md:count(\["\[\]"\], ?Z)

- md:count(\["\[\]"\], 1)

### keep([umbrella with a torn edge])

No.

### handBack([scarf], ?Y)

No answers.

### disputed([scarf])

No.

### keep([scarf])

Yes.

### check 3 fails(?A1, ?B1, ?C1, ?D1)

No answers.

### check 3 holds([umbrella with a wooden handle], umbrella, black, bus 5)

Yes.

### check 3 holds([umbrella with a torn edge], umbrella, black, library)

Yes.

### check 3 holds([scarf], scarf, red, library)

Yes.

### handBack([umbrella with a wooden handle], Nora)

Yes.

### handBack([umbrella with a torn edge], Omar)

No.

[umbrella with a wooden handle]: #umbrella-1
[umbrella with a torn edge]: #umbrella-2
[scarf]: #scarf
