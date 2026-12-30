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

## Derived facts

### question 1(?C, ?D)

- question 1([umbrella with a wooden handle], Nora)

### handBack(?C, ?D)

- handBack([umbrella with a wooden handle], Nora)

### candidate(?C, ?D)

- candidate([umbrella with a wooden handle], Nora)
- candidate([umbrella with a torn edge], Omar)
- candidate([umbrella with a torn edge], Lea)

### disputed(?C)

- disputed([umbrella with a torn edge])

### question 2(?C)

- question 2([umbrella with a torn edge])

### question 3(?C)

- question 3([scarf])

### keep(?C)

- keep([scarf])

### claimed(?C)

- claimed([umbrella with a wooden handle])
- claimed([umbrella with a torn edge])

### check 1 holds(?C, ?D)

- check 1 holds([umbrella with a wooden handle], Nora)

### check 1 fails(?C, ?D)

No answers.

### check 2 holds(?C)

- check 2 holds([scarf])

### check 2 fails(?C)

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

### handBack([umbrella with a wooden handle], Nora)

Yes.

### handBack([umbrella with a torn edge], Omar)

No.

[umbrella with a wooden handle]: #umbrella-1
[umbrella with a torn edge]: #umbrella-2
[scarf]: #scarf
