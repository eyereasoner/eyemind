<!-- Section 1 of the British Nationality Act 1981, in a few rules. Shows recursion from parent to child, dates, and `not` for a
     presumption that holds until the contrary is shown. After the logic program of Sergot, Sadri, Kowalski, Kriwaczek, Hammond and Cory
     (1986). This is no legal advice. -->

# Who is a citizen by birth?

You were born in the UK **after the Act began**, and a parent was a citizen then, or was settled there.

## Facts

- start(1983-01-01)

- parent(Farid, Anna)
- parent(Anna, Ben)
- parent(Anna, Jo)
- parent(Gwen, Hugo)
- parent(Ivan, Dara)

- born(Anna, UK, 1990-05-12)
- born(Ben, UK, 2015-08-20)
- born(Jo, France, 2017-02-03)
- born(Hugo, UK, 1980-01-01)
- born(Dara, UK, 2001-03-04)

- settled(Farid, 1975-03-01)
- settled(Ivan, 2005-01-01)

Gwen is a citizen by an older law, which is not on this page.

- citizen(Gwen)

Two babies were found, and for one of them somebody showed where the baby came from.

- found(Eve, UK, 2020-06-01)
- found(Finn, UK, 2018-01-01)
- contrary(Finn)

## Rules

### qualifies(?parent, ?child) if

- parent(?parent, ?child)
- citizen(?parent)

### qualifies(?parent, ?child) if

- parent(?parent, ?child)
- born(?child, ?place, ?birthday)
- settled(?parent, ?since)
- ?since <= ?birthday

### citizen(?child) if

- born(?child, UK, ?birthday)
- start(?start)
- ?birthday >= ?start
- qualifies(?parent, ?child)

### citizen(?child) if

- found(?child, UK, ?day)
- start(?start)
- ?day >= ?start
- not contrary(?child)

## Questions

- citizen(?who)
- qualifies(?parent, ?child)

## Checks

### qualifies(?parent, ?child) only if

- parent(?parent, ?child)

Nobody who was born elsewhere, or for whom the contrary was shown.

### citizen(?who) only if

- count(born(?who, France, ?day)) = 0
- count(contrary(?who)) = 0

## Expectations

- [x] citizen(Anna)
- [x] citizen(Ben)
- [x] citizen(Eve)
- [ ] citizen(Hugo)
- [ ] citizen(Dara)
- [ ] citizen(Jo)
- [ ] citizen(Finn)
- [x] qualifies(Farid, Anna)
- [x] qualifies(Anna, Jo)
- [ ] qualifies(Ivan, Dara)
