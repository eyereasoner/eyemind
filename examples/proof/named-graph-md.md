# Proof in Logic Markdown

## Answers

### ancestor(?a, ?b, ?graph)

- ancestor([Alice], [Bob], [family])
- ancestor([Bob], [Carol], [family])
- ancestor([Bob], [Dan], [neighbors])
- ancestor([Alice], [Carol], [family])

## Check results

### ancestor(?a, ?b, ?graph)

- [x] ancestor([Alice], [Bob], [family])
- [x] ancestor([Bob], [Carol], [family])
- [x] ancestor([Bob], [Dan], [neighbors])
- [x] ancestor([Alice], [Carol], [family])

## Steps

### question 1([Alice], [Bob], [family])

Clause 6, line 28:

?a = [Alice], ?b = [Bob], ?graph = [family]

- ancestor([Alice], [Bob], [family])

### ancestor([Alice], [Bob], [family])

Clause 4, line 15:

?a = [Alice], ?b = [Bob], ?graph = [family]

- parent([Alice], [Bob], [family])

### question 1([Bob], [Carol], [family])

Clause 6, line 28:

?a = [Bob], ?b = [Carol], ?graph = [family]

- ancestor([Bob], [Carol], [family])

### ancestor([Bob], [Carol], [family])

Clause 4, line 15:

?a = [Bob], ?b = [Carol], ?graph = [family]

- parent([Bob], [Carol], [family])

### question 1([Bob], [Dan], [neighbors])

Clause 6, line 28:

?a = [Bob], ?b = [Dan], ?graph = [neighbors]

- ancestor([Bob], [Dan], [neighbors])

### ancestor([Bob], [Dan], [neighbors])

Clause 4, line 15:

?a = [Bob], ?b = [Dan], ?graph = [neighbors]

- parent([Bob], [Dan], [neighbors])

### question 1([Alice], [Carol], [family])

Clause 6, line 28:

?a = [Alice], ?b = [Carol], ?graph = [family]

- ancestor([Alice], [Carol], [family])

### ancestor([Alice], [Carol], [family])

Clause 5, line 21:

?a = [Alice], ?b = [Bob], ?graph = [family], ?c = [Carol]

- parent([Alice], [Bob], [family])
- ancestor([Bob], [Carol], [family])

### check 1 holds([Alice], [Bob], [family])

Clause 8, line 34:

?a = [Alice], ?b = [Bob], ?graph = [family], ?child = [Bob], ?parent = [Alice]

- ancestor([Alice], [Bob], [family])
- parent([Alice], [Bob], [family])
- parent([Alice], [Bob], [family])

### check 1 holds([Bob], [Carol], [family])

Clause 8, line 34:

?a = [Bob], ?b = [Carol], ?graph = [family], ?child = [Carol], ?parent = [Bob]

- ancestor([Bob], [Carol], [family])
- parent([Bob], [Carol], [family])
- parent([Bob], [Carol], [family])

### check 1 holds([Bob], [Dan], [neighbors])

Clause 8, line 34:

?a = [Bob], ?b = [Dan], ?graph = [neighbors], ?child = [Dan], ?parent = [Bob]

- ancestor([Bob], [Dan], [neighbors])
- parent([Bob], [Dan], [neighbors])
- parent([Bob], [Dan], [neighbors])

### check 1 holds([Alice], [Carol], [family])

Clause 8, line 34:

?a = [Alice], ?b = [Carol], ?graph = [family], ?child = [Bob], ?parent = [Bob]

- ancestor([Alice], [Carol], [family])
- parent([Alice], [Bob], [family])
- parent([Bob], [Carol], [family])

## Derived facts

### question 1(?A, ?B, ?C)

- question 1([Alice], [Bob], [family])
- question 1([Bob], [Carol], [family])
- question 1([Bob], [Dan], [neighbors])
- question 1([Alice], [Carol], [family])

### ancestor(?A, ?B, ?C)

- ancestor([Alice], [Bob], [family])
- ancestor([Bob], [Carol], [family])
- ancestor([Bob], [Dan], [neighbors])
- ancestor([Alice], [Carol], [family])

### check 1 holds(?A, ?B, ?C)

- check 1 holds([Alice], [Bob], [family])
- check 1 holds([Bob], [Carol], [family])
- check 1 holds([Bob], [Dan], [neighbors])
- check 1 holds([Alice], [Carol], [family])

### check 1 fails(?A, ?B, ?C)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1([Alice], [Bob], [family])
- question 1([Bob], [Carol], [family])
- question 1([Bob], [Dan], [neighbors])
- question 1([Alice], [Carol], [family])

### ancestor(?D, ?E, ?F)

- ancestor([Alice], [Bob], [family])
- ancestor([Bob], [Carol], [family])
- ancestor([Bob], [Dan], [neighbors])
- ancestor([Alice], [Carol], [family])

### ancestor([Bob], ?G, [family])

- ancestor([Bob], [Carol], [family])

### ancestor([Carol], ?G, [family])

No answers.

### ancestor([Dan], ?G, [neighbors])

No answers.

### check 1 holds(?H, ?I, ?J)

- check 1 holds([Alice], [Bob], [family])
- check 1 holds([Bob], [Carol], [family])
- check 1 holds([Bob], [Dan], [neighbors])
- check 1 holds([Alice], [Carol], [family])

### check 1 fails(?K, ?L, ?M)

No answers.

### check 1 holds([Alice], [Bob], [family])

Yes.

### check 1 holds([Bob], [Carol], [family])

Yes.

### check 1 holds([Bob], [Dan], [neighbors])

Yes.

### check 1 holds([Alice], [Carol], [family])

Yes.

### ancestor([Alice], [Carol], [family])

Yes.

### ancestor([Bob], [Dan], [neighbors])

Yes.

### ancestor([Alice], [Dan], [family])

No.

### ancestor([Alice], [Dan], [neighbors])

No.

[Alice]: https://example.org/alice
[Bob]: https://example.org/bob
[family]: https://example.org/family
[Carol]: https://example.org/carol
[Dan]: https://example.org/dan
[neighbors]: https://example.org/neighbors
