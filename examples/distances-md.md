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
