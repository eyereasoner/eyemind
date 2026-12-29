# Proof in Logic Markdown

## Answers

### handBack(?item, ?person)

- handBack([umbrella with a wooden handle], Nora)

### disputed(?item)

- disputed([umbrella with a torn edge])

### keep(?item)

- keep([scarf])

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

## Derived facts

### question 1(?A, ?B)

- question 1([umbrella with a wooden handle], Nora)

### handBack(?A, ?B)

- handBack([umbrella with a wooden handle], Nora)

### candidate(?A, ?B)

- candidate([umbrella with a wooden handle], Nora)
- candidate([umbrella with a torn edge], Omar)
- candidate([umbrella with a torn edge], Lea)

### disputed(?A)

- disputed([umbrella with a torn edge])

### question 2(?A)

- question 2([umbrella with a torn edge])

### question 3(?A)

- question 3([scarf])

### keep(?A)

- keep([scarf])

### claimed(?A)

- claimed([umbrella with a wooden handle])
- claimed([umbrella with a torn edge])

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

### handBack([umbrella with a wooden handle], Nora)

Yes.

### handBack([umbrella with a torn edge], Omar)

No.

[umbrella with a wooden handle]: #umbrella-1
[umbrella with a torn edge]: #umbrella-2
[scarf]: #scarf
