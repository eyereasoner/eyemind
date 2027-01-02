# Shared existential in Logic Markdown

*There is someone whom everybody loves, and it is the same one for Bob and for Liz.*

[shared-existential-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/shared-existential-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/shared-existential-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/shared-existential-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/shared-existential-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=shared-existential-md)

## The question

"There is someone whom everybody loves" first points at someone, and only
then speaks about everybody. Asked whom Bob loves and whom Liz loves, the
answer must be the same unnamed person. Does a page keep that person shared?

## Intuitive answer

Yes, it is one and the same. The order of the words matters. "There is someone whom everybody loves" first points at
one person, and then lets everybody love that person. "Everybody loves someone" would leave each free to love another.
So Bob's and Liz's answers share the same unnamed somebody.

## Historical background

Charles Sanders Peirce and his student Oscar Howard Mitchell arrived at
quantifiers independently of Frege. In a paper of 1885 Peirce wrote Π for
"every" and Σ for "some", in front of the formula, so that their order
shows. Someone whom everybody loves needs the "some" first. Bob and Liz must
then love the same person, and this example checks that they do.
[Peirce's logic](https://plato.stanford.edu/entries/peirce-logic/) · [Quantifier](https://en.wikipedia.org/wiki/Quantifier_(logic))

## What we tell eyemind

The link `#beloved` has no address behind it. It stands for one person in this page, and every rule that meets it means that person. `some ?own` is a new one for each.

```markdown
<!-- Somebody is loved by everybody. Shows one unnamed person for the whole page, next to an unnamed person for each of us: the order
     of "some" and "every" matters. -->

# Is it the same someone?

"There is someone whom everybody loves." "Everybody loves someone." Only the **order of the words** differs.

## Facts

- person(Bob)
- person(Liz)

First there is someone. The link `#beloved` is a person without a name.

- special([someone](#beloved))

## Rules

Then everybody loves them.

### loves(?person, ?someone) if

- person(?person)
- special(?someone)

The other way around: each has a favourite of their own.

### favourite(?person, ?own) if

- person(?person)
- some ?own

### same(loves, ?one, ?other) if

- loves(?one, ?someone)
- loves(?other, ?someone)
- ?one != ?other

### same(favourite, ?one, ?other) if

- favourite(?one, ?someone)
- favourite(?other, ?someone)
- ?one != ?other

## Questions

- loves(?person, ?someone)
- favourite(?person, ?own)
- same(?how, ?one, ?other)

## Checks

Everybody loves one and the same.

### loves(?person, ?someone) only if

- count(loves(?any, ?someone)) = count(person(?all))

### favourite(?person, ?own) only if

- count(favourite(?any, ?own)) = 1

## Expectations

- [ ] same(favourite, Bob, Bob)
- [x] same(loves, Bob, Liz)
- [ ] same(favourite, Bob, Liz)
- [ ] same(loves, Bob, Bob)
```

## What eyemind concludes

```text
### loves(?person, ?someone)

- loves(Bob, [someone])
- loves(Liz, [someone])

### favourite(?person, ?own)

- favourite(Bob, *own 1*)
- favourite(Liz, *own 2*)

### same(?how, ?one, ?other)

- same(loves, Bob, Liz)
- same(loves, Liz, Bob)
```

Bob and Liz love the same someone. Nothing says that they have the same favourite.

## What the proof establishes

The verdict is **checked**. The checker follows both loves to the same unnamed person, and the favourites to two.

## Try it

```sh
node bin/eyemind.js examples/shared-existential-md.md
node bin/eyemind.js --prove-and-check --to md examples/shared-existential-md.md
```

Add `- person(Tom)` and remove the expectations. Tom loves the same someone, and has another favourite.
