# Proof in Logic Markdown

## Answers

### ancestor([Ann], ?who)

- ancestor([Ann], [Bob])
- ancestor([Ann], <http://example.org/family#cat>)
- ancestor([Ann], [Dan])

## Check results

### ancestor(?a, ?b)

- [x] ancestor([Ann], [Bob])
- [x] ancestor([Bob], <http://example.org/family#cat>)
- [x] ancestor(<http://example.org/family#cat>, [Dan])
- [x] ancestor([Ann], <http://example.org/family#cat>)
- [x] ancestor([Bob], [Dan])
- [x] ancestor([Ann], [Dan])

## Steps

### question 1([Bob])

Clause 6, line 27:

?who = [Bob]

- ancestor([Ann], [Bob])

### ancestor([Ann], [Bob])

Clause 4, line 14:

?a = [Ann], ?b = [Bob]

- parent([Ann], [Bob])

### question 1(<http://example.org/family#cat>)

Clause 6, line 27:

?who = <http://example.org/family#cat>

- ancestor([Ann], <http://example.org/family#cat>)

### ancestor([Ann], <http://example.org/family#cat>)

Clause 5, line 20:

?a = [Ann], ?b = [Bob], ?c = <http://example.org/family#cat>

- parent([Ann], [Bob])
- ancestor([Bob], <http://example.org/family#cat>)

### ancestor([Bob], <http://example.org/family#cat>)

Clause 4, line 14:

?a = [Bob], ?b = <http://example.org/family#cat>

- parent([Bob], <http://example.org/family#cat>)

### question 1([Dan])

Clause 6, line 27:

?who = [Dan]

- ancestor([Ann], [Dan])

### ancestor([Ann], [Dan])

Clause 5, line 20:

?a = [Ann], ?b = [Bob], ?c = [Dan]

- parent([Ann], [Bob])
- ancestor([Bob], [Dan])

### ancestor([Bob], [Dan])

Clause 5, line 20:

?a = [Bob], ?b = <http://example.org/family#cat>, ?c = [Dan]

- parent([Bob], <http://example.org/family#cat>)
- ancestor(<http://example.org/family#cat>, [Dan])

### ancestor(<http://example.org/family#cat>, [Dan])

Clause 4, line 14:

?a = <http://example.org/family#cat>, ?b = [Dan]

- parent(<http://example.org/family#cat>, [Dan])

### check 1 holds([Ann], [Bob])

Clause 8, line 33:

?a = [Ann], ?b = [Bob], ?someone = [Ann]

- ancestor([Ann], [Bob])
- parent([Ann], [Bob])
- [Ann] \!= [Bob]

### check 1 holds([Bob], <http://example.org/family#cat>)

Clause 8, line 33:

?a = [Bob], ?b = <http://example.org/family#cat>, ?someone = [Bob]

- ancestor([Bob], <http://example.org/family#cat>)
- parent([Bob], <http://example.org/family#cat>)
- [Bob] \!= <http://example.org/family#cat>

### check 1 holds(<http://example.org/family#cat>, [Dan])

Clause 8, line 33:

?a = <http://example.org/family#cat>, ?b = [Dan], ?someone = <http://example.org/family#cat>

- ancestor(<http://example.org/family#cat>, [Dan])
- parent(<http://example.org/family#cat>, [Dan])
- <http://example.org/family#cat> \!= [Dan]

### check 1 holds([Ann], <http://example.org/family#cat>)

Clause 8, line 33:

?a = [Ann], ?b = <http://example.org/family#cat>, ?someone = [Bob]

- ancestor([Ann], <http://example.org/family#cat>)
- parent([Bob], <http://example.org/family#cat>)
- [Ann] \!= <http://example.org/family#cat>

### check 1 holds([Bob], [Dan])

Clause 8, line 33:

?a = [Bob], ?b = [Dan], ?someone = <http://example.org/family#cat>

- ancestor([Bob], [Dan])
- parent(<http://example.org/family#cat>, [Dan])
- [Bob] \!= [Dan]

### check 1 holds([Ann], [Dan])

Clause 8, line 33:

?a = [Ann], ?b = [Dan], ?someone = <http://example.org/family#cat>

- ancestor([Ann], [Dan])
- parent(<http://example.org/family#cat>, [Dan])
- [Ann] \!= [Dan]

## Derived facts

### question 1(?A)

- question 1([Bob])
- question 1(<http://example.org/family#cat>)
- question 1([Dan])

### ancestor(?A, ?B)

- ancestor([Ann], [Bob])
- ancestor([Bob], <http://example.org/family#cat>)
- ancestor(<http://example.org/family#cat>, [Dan])
- ancestor([Ann], <http://example.org/family#cat>)
- ancestor([Bob], [Dan])
- ancestor([Ann], [Dan])

### check 1 holds(?A, ?B)

- check 1 holds([Ann], [Bob])
- check 1 holds([Bob], <http://example.org/family#cat>)
- check 1 holds(<http://example.org/family#cat>, [Dan])
- check 1 holds([Ann], <http://example.org/family#cat>)
- check 1 holds([Bob], [Dan])
- check 1 holds([Ann], [Dan])

### check 1 fails(?A, ?B)

No answers.

## Calls

### question 1(?A)

- question 1([Bob])
- question 1(<http://example.org/family#cat>)
- question 1([Dan])

### ancestor([Ann], ?B)

- ancestor([Ann], [Bob])
- ancestor([Ann], <http://example.org/family#cat>)
- ancestor([Ann], [Dan])

### ancestor([Bob], ?C)

- ancestor([Bob], <http://example.org/family#cat>)
- ancestor([Bob], [Dan])

### ancestor(<http://example.org/family#cat>, ?C)

- ancestor(<http://example.org/family#cat>, [Dan])

### ancestor([Dan], ?C)

No answers.

### check 1 holds(?D, ?E)

- check 1 holds([Ann], [Bob])
- check 1 holds([Bob], <http://example.org/family#cat>)
- check 1 holds(<http://example.org/family#cat>, [Dan])
- check 1 holds([Ann], <http://example.org/family#cat>)
- check 1 holds([Bob], [Dan])
- check 1 holds([Ann], [Dan])

### ancestor(?F, ?G)

- ancestor([Ann], [Bob])
- ancestor([Bob], <http://example.org/family#cat>)
- ancestor(<http://example.org/family#cat>, [Dan])
- ancestor([Ann], <http://example.org/family#cat>)
- ancestor([Bob], [Dan])
- ancestor([Ann], [Dan])

### check 1 fails(?H, ?I)

No answers.

### check 1 holds([Ann], [Bob])

Yes.

### check 1 holds([Bob], <http://example.org/family#cat>)

Yes.

### check 1 holds(<http://example.org/family#cat>, [Dan])

Yes.

### check 1 holds([Ann], <http://example.org/family#cat>)

Yes.

### check 1 holds([Bob], [Dan])

Yes.

### check 1 holds([Ann], [Dan])

Yes.

### ancestor([Ann], [Bob])

Yes.

### ancestor([Ann], [Dan])

Yes.

### ancestor([Dan], [Ann])

No.

[Ann]: http://example.org/family#ann
[Bob]: http://example.org/family#bob
[Dan]: http://example.org/family#dan
