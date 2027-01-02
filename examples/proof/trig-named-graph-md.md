# Proof in Logic Markdown

## Answers

### ancestor(?a, ?b, [family])

- ancestor([Alice], [Bob], [family])
- ancestor([Bob], [Carol], [family])
- ancestor([Alice], [Carol], [family])

### added(?a, ?b, ?graph)

- added([Alice], [Carol], [family])

## Check results

### added(?a, ?b, ?graph)

- [x] added([Alice], [Carol], [family])

## Steps

### question 1([Alice], [Bob])

Clause 6, line 32:

?a = [Alice], ?b = [Bob]

- ancestor([Alice], [Bob], [family])

### ancestor([Alice], [Bob], [family])

Clause 3, line 14:

?a = [Alice], ?b = [Bob], ?graph = [family]

- parent([Alice], [Bob], [family])

### question 1([Bob], [Carol])

Clause 6, line 32:

?a = [Bob], ?b = [Carol]

- ancestor([Bob], [Carol], [family])

### ancestor([Bob], [Carol], [family])

Clause 3, line 14:

?a = [Bob], ?b = [Carol], ?graph = [family]

- parent([Bob], [Carol], [family])

### question 1([Alice], [Carol])

Clause 6, line 32:

?a = [Alice], ?b = [Carol]

- ancestor([Alice], [Carol], [family])

### ancestor([Alice], [Carol], [family])

Clause 4, line 18:

?a = [Alice], ?b = [Bob], ?graph = [family], ?c = [Carol]

- parent([Alice], [Bob], [family])
- ancestor([Bob], [Carol], [family])

### question 2([Alice], [Carol], [family])

Clause 8, line 33:

?a = [Alice], ?b = [Carol], ?graph = [family]

- added([Alice], [Carol], [family])

### added([Alice], [Carol], [family])

Clause 5, line 25:

?a = [Alice], ?b = [Carol], ?graph = [family]

- ancestor([Alice], [Carol], [family])
- not parent([Alice], [Carol], [family])

### check 1 holds([Alice], [Carol], [family])

Clause 10, line 39:

?a = [Alice], ?b = [Carol], ?graph = [family], ?child = [Bob]

- added([Alice], [Carol], [family])
- parent([Alice], [Bob], [family])
- ancestor([Bob], [Carol], [family])
- [Bob] \!= [Carol]

## Derived facts

### question 1(?A, ?B)

- question 1([Alice], [Bob])
- question 1([Bob], [Carol])
- question 1([Alice], [Carol])

### ancestor(?A, ?B, ?C)

- ancestor([Alice], [Bob], [family])
- ancestor([Bob], [Carol], [family])
- ancestor([Alice], [Carol], [family])

### question 2(?A, ?B, ?C)

- question 2([Alice], [Carol], [family])

### added(?A, ?B, ?C)

- added([Alice], [Carol], [family])

### check 1 holds(?A, ?B, ?C)

- check 1 holds([Alice], [Carol], [family])

### check 1 fails(?A, ?B, ?C)

No answers.

## Calls

### question 1(?A, ?B)

- question 1([Alice], [Bob])
- question 1([Bob], [Carol])
- question 1([Alice], [Carol])

### ancestor(?C, ?D, [family])

- ancestor([Alice], [Bob], [family])
- ancestor([Bob], [Carol], [family])
- ancestor([Alice], [Carol], [family])

### ancestor([Bob], ?E, [family])

- ancestor([Bob], [Carol], [family])

### ancestor([Carol], ?E, [family])

No answers.

### question 2(?F, ?G, ?H)

- question 2([Alice], [Carol], [family])

### added(?I, ?J, ?K)

- added([Alice], [Carol], [family])

### ancestor(?L, ?M, ?N)

- ancestor([Alice], [Bob], [family])
- ancestor([Bob], [Carol], [family])
- ancestor([Alice], [Carol], [family])

### check 1 holds(?O, ?P, ?Q)

- check 1 holds([Alice], [Carol], [family])

### ancestor([Bob], [Carol], [family])

Yes.

### check 1 fails(?R, ?S, ?T)

No answers.

### check 1 holds([Alice], [Carol], [family])

Yes.

### ancestor([Alice], [Carol], [family])

Yes.

### added([Alice], [Carol], [family])

Yes.

### added([Alice], [Bob], [family])

No.

[family]: https://example.org/family
[Alice]: https://example.org/alice
[Bob]: https://example.org/bob
[Carol]: https://example.org/carol
