# British citizenship in Logic Markdown

*Citizenship passes from parent to child, and a child who was found gets the benefit of the doubt.*

[british-citizenship-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/british-citizenship-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/british-citizenship-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/british-citizenship-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/british-citizenship-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=british-citizenship-md)

## The question

Section 1 of the British Nationality Act 1981 makes a person a British citizen
by birth in the United Kingdom after the Act's commencement, when a parent was
then a British citizen or settled there. A new-born infant found abandoned in
the United Kingdom is treated the same way, unless the contrary is shown. Which
of eight people are citizens under these two subsections?

## Intuitive answer

Anna, Ben and Eve. Citizenship is handed on, like a torch. Farid was settled, so Anna is a citizen, and so her son Ben
is one too. Eve was found as a baby, and nobody has shown that the conditions fail, so she gets the benefit of the
doubt. For Finn somebody has. The others miss something: born too early, born abroad, or a parent who settled too
late.

## Historical background

The British Nationality Act 1981 came into force on 1 January 1983. Sergot,
Sadri, Kowalski, Kriwaczek, Hammond and Cory published their formalization of
the Act as a logic program in 1986 in *Communications of the ACM*. This
example follows that work for citizenship at birth and foundlings, using
Logical English, developed by Kowalski and his colleagues.
[Home Office, history of nationality law](https://www.gov.uk/government/publications/historical-background-information-on-nationality/historical-background-information-on-nationality-accessible) · [The British Nationality Act as a Logic Program](https://doi.org/10.1145/5689.5920)

## What we tell eyemind

The rule for citizens needs a parent who qualifies, and a parent may qualify as a citizen. So the rules go round, one generation at a time.

```markdown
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
```

## What eyemind concludes

```text
### citizen(?who)

- citizen(Anna)
- citizen(Ben)
- citizen(Eve)
- citizen(Gwen)

### qualifies(?parent, ?child)

- qualifies(Anna, Ben)
- qualifies(Anna, Jo)
- qualifies(Farid, Anna)
- qualifies(Gwen, Hugo)
```

Anna, Ben and Eve are citizens by these rules, and Gwen was one already. Anna qualifies as a parent of Jo, but Jo was born in France.

## What the proof establishes

The verdict is **checked**. For Eve the checker confirms that the page has nothing to the contrary. It cannot know what somebody may still find out.

## Try it

```sh
node bin/eyemind.js examples/british-citizenship-md.md
node bin/eyemind.js --prove-and-check --to md examples/british-citizenship-md.md
```

Change the day on which Ivan settled to 2000-01-01, and remove the expectations. Dara then has a parent who was settled in time, and is a citizen.
