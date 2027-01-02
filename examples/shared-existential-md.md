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
