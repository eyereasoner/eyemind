# Proof in Logic Markdown

## Answers

### handBack(?item, ?person)

| item | person |
| --- | --- |
| [umbrella with a wooden handle](#umbrella-1) | Nora |

### disputed(?item)

| item |
| --- |
| [umbrella with a torn edge](#umbrella-2) |

### keep(?item)

| item |
| --- |
| [scarf](#scarf) |

## Steps

### question 1([umbrella with a wooden handle](#umbrella-1), Nora)

Clause 12, line 61:

| ?item | ?person |
| --- | --- |
| [umbrella with a wooden handle](#umbrella-1) | Nora |

- handBack([umbrella with a wooden handle](#umbrella-1), Nora)

### handBack([umbrella with a wooden handle](#umbrella-1), Nora)

Clause 9, line 45:

| ?item | ?person |
| --- | --- |
| [umbrella with a wooden handle](#umbrella-1) | Nora |

- candidate([umbrella with a wooden handle](#umbrella-1), Nora)
- not disputed([umbrella with a wooden handle](#umbrella-1))

### candidate([umbrella with a wooden handle](#umbrella-1), Nora)

Clause 7, line 32:

| ?item | ?kind | ?colour | ?place | ?person |
| --- | --- | --- | --- | --- |
| [umbrella with a wooden handle](#umbrella-1) | umbrella | black | bus 5 | Nora |

- found([umbrella with a wooden handle](#umbrella-1), umbrella, black, bus 5)
- lost(Nora, umbrella, black, bus 5)

### candidate([umbrella with a torn edge](#umbrella-2), Omar)

Clause 7, line 32:

| ?item | ?kind | ?colour | ?place | ?person |
| --- | --- | --- | --- | --- |
| [umbrella with a torn edge](#umbrella-2) | umbrella | black | library | Omar |

- found([umbrella with a torn edge](#umbrella-2), umbrella, black, library)
- lost(Omar, umbrella, black, library)

### candidate([umbrella with a torn edge](#umbrella-2), Lea)

Clause 7, line 32:

| ?item | ?kind | ?colour | ?place | ?person |
| --- | --- | --- | --- | --- |
| [umbrella with a torn edge](#umbrella-2) | umbrella | black | library | Lea |

- found([umbrella with a torn edge](#umbrella-2), umbrella, black, library)
- lost(Lea, umbrella, black, library)

### disputed([umbrella with a torn edge](#umbrella-2))

Clause 8, line 39:

| ?item | ?one | ?other |
| --- | --- | --- |
| [umbrella with a torn edge](#umbrella-2) | Omar | Lea |

- candidate([umbrella with a torn edge](#umbrella-2), Omar)
- candidate([umbrella with a torn edge](#umbrella-2), Lea)
- Omar \!= Lea

### question 2([umbrella with a torn edge](#umbrella-2))

Clause 14, line 62:

| ?item |
| --- |
| [umbrella with a torn edge](#umbrella-2) |

- disputed([umbrella with a torn edge](#umbrella-2))

### question 3([scarf](#scarf))

Clause 16, line 63:

| ?item |
| --- |
| [scarf](#scarf) |

- keep([scarf](#scarf))

### keep([scarf](#scarf))

Clause 11, line 54:

| ?item | ?kind | ?colour | ?place |
| --- | --- | --- | --- |
| [scarf](#scarf) | scarf | red | library |

- found([scarf](#scarf), scarf, red, library)
- not claimed([scarf](#scarf))

### claimed([umbrella with a wooden handle](#umbrella-1))

Clause 10, line 50:

| ?item | ?person |
| --- | --- |
| [umbrella with a wooden handle](#umbrella-1) | Nora |

- candidate([umbrella with a wooden handle](#umbrella-1), Nora)

### claimed([umbrella with a torn edge](#umbrella-2))

Clause 10, line 50:

| ?item | ?person |
| --- | --- |
| [umbrella with a torn edge](#umbrella-2) | Omar |

- candidate([umbrella with a torn edge](#umbrella-2), Omar)

## Derived facts

### question 1(?A, ?B)

| ?A | ?B |
| --- | --- |
| [umbrella with a wooden handle](#umbrella-1) | Nora |

### handBack(?A, ?B)

| ?A | ?B |
| --- | --- |
| [umbrella with a wooden handle](#umbrella-1) | Nora |

### candidate(?A, ?B)

| ?A | ?B |
| --- | --- |
| [umbrella with a wooden handle](#umbrella-1) | Nora |
| [umbrella with a torn edge](#umbrella-2) | Omar |
| [umbrella with a torn edge](#umbrella-2) | Lea |

### disputed(?A)

| ?A |
| --- |
| [umbrella with a torn edge](#umbrella-2) |

### question 2(?A)

| ?A |
| --- |
| [umbrella with a torn edge](#umbrella-2) |

### question 3(?A)

| ?A |
| --- |
| [scarf](#scarf) |

### keep(?A)

| ?A |
| --- |
| [scarf](#scarf) |

### claimed(?A)

| ?A |
| --- |
| [umbrella with a wooden handle](#umbrella-1) |
| [umbrella with a torn edge](#umbrella-2) |

## Calls

### question 1(?A, ?B)

| ?A | ?B |
| --- | --- |
| [umbrella with a wooden handle](#umbrella-1) | Nora |

### handBack(?C, ?D)

| ?C | ?D |
| --- | --- |
| [umbrella with a wooden handle](#umbrella-1) | Nora |

### candidate(?E, ?F)

| ?E | ?F |
| --- | --- |
| [umbrella with a wooden handle](#umbrella-1) | Nora |
| [umbrella with a torn edge](#umbrella-2) | Omar |
| [umbrella with a torn edge](#umbrella-2) | Lea |

### disputed([umbrella with a wooden handle](#umbrella-1))

No.

### disputed([umbrella with a torn edge](#umbrella-2))

Yes.

### candidate([umbrella with a wooden handle](#umbrella-1), ?G)

| ?G |
| --- |
| Nora |

### candidate([umbrella with a torn edge](#umbrella-2), ?G)

| ?G |
| --- |
| Omar |
| Lea |

### question 2(?H)

| ?H |
| --- |
| [umbrella with a torn edge](#umbrella-2) |

### disputed(?I)

| ?I |
| --- |
| [umbrella with a torn edge](#umbrella-2) |

### question 3(?J)

| ?J |
| --- |
| [scarf](#scarf) |

### keep(?K)

| ?K |
| --- |
| [scarf](#scarf) |

### claimed([umbrella with a wooden handle](#umbrella-1))

Yes.

### claimed([umbrella with a torn edge](#umbrella-2))

Yes.

### claimed([scarf](#scarf))

No.

### handBack([umbrella with a wooden handle](#umbrella-1), Nora)

Yes.

### handBack([umbrella with a torn edge](#umbrella-2), Omar)

No.
