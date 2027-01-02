# Completing route distances in Logic Markdown

*Calculate kilometres only where nobody wrote them down.*

[distances-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/distances-md.md) · [data/distances-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/distances-md.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/distances-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/distances-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/distances-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=distances-md)

## The question

Which kilometre distances need computing from miles?

## Intuitive answer

Those to Bruges and to Brussels: 48 and 56 kilometres. For Antwerp the sign already says 60, so there is nothing to
compute. First look whether the answer is there, and only calculate when it is missing. So what was measured is never
painted over.

## Historical background

A 1959 agreement fixed the international yard at exactly 0.9144 metres.
That makes 5,280 international feet exactly 1.609344 kilometres, the
multiplier used by this example. The final integer conversion is a choice
made by the rule.
[US National Bureau of Standards, 1959 annual report](https://nvlpubs.nist.gov/nistpubs/Legacy/MP/nbsmiscellaneouspub229.pdf) · [NIST, exact conversion factors](https://www.nist.gov/pml/us-surveyfoot/revised-unit-conversion-factors)

## What we tell eyemind

The rule `signed` knows which routes already have kilometres. The calculation leaves those alone, and `floor` cuts off the decimals.

```markdown
<!-- Three routes with a distance in miles, and one of them in kilometres as well. Shows `not` to fill in only what is missing, and a
     result without decimals. -->

# What does the sign already say?

Only calculate what is missing. **Never paint over a sign.**

## Data

- miles(?route, ?miles) is [distance in miles](http://example.org/routes#distanceMiles)
- given(?route, ?km) is [distance in km](http://example.org/routes#distanceKm)

## Rules

### signed(?route) if

- given(?route, ?km)

### calculated(?route, ?km) if

- miles(?route, ?miles)
- not signed(?route)
- ?km = floor(?miles * 1.609344)

### distance(?route, ?km) if

- given(?route, ?km)

### distance(?route, ?km) if

- calculated(?route, ?km)

## Questions

- calculated(?route, ?km)
- distance(?route, ?km)

## Checks

Go back to miles: less than one kilometre got lost.

### calculated(?route, ?km) only if

- miles(?route, ?miles)
- ?km / 1.609344 <= ?miles
- (?km + 1) / 1.609344 > ?miles

Every route has one distance.

### distance(?route, ?km) only if

- count(distance(?route, ?any)) = 1
- count(distance(?r, ?k)) = count(miles(?s, ?m))

## Expectations

- [x] distance([Ghent to Bruges], 48)
- [x] calculated([Ghent to Bruges], 48)
- [x] calculated([Ghent to Brussels], 56)
- [x] distance([Ghent to Antwerp], 60)
- [ ] distance([Ghent to Antwerp], 59)

[Ghent to Bruges]: http://example.org/routes#ghent-bruges
[Ghent to Brussels]: http://example.org/routes#ghent-brussels
[Ghent to Antwerp]: http://example.org/routes#ghent-antwerp
```

## What eyemind concludes

```text
### calculated(?route, ?km)

- calculated([Ghent to Bruges], 48)
- calculated([Ghent to Brussels], 56)

### distance(?route, ?km)

- distance([Ghent to Antwerp], 60)
- distance([Ghent to Bruges], 48)
- distance([Ghent to Brussels], 56)
```

Ghent to Bruges is 48 kilometres and Ghent to Brussels 56. For Antwerp the sign says 60, and that stays.

## What the proof establishes

The verdict is **checked**. The checker multiplies again and confirms that two routes had no sign.

## Try it

```sh
node bin/eyemind.js examples/distances-md.md examples/data/distances-md.ttl
node bin/eyemind.js --prove-and-check --to md examples/distances-md.md examples/data/distances-md.ttl
```

Use `round` instead of `floor`, and remove the checks. These two routes come out the same. With 37 miles it would make a difference: 60 instead of 59.
