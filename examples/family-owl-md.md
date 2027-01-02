<!-- A family vocabulary as rules: a father is a parent, a parent of a parent is a grandparent, and everyone has one
     father. Two names for one father then clash with the statement that they are different. Shows a conflict that
     the page reports instead of stopping. The rules follow OWL 2 RL (W3C). -->

# Who is Bob's father?

The data says Charles, and it says Charlie. It also says that these are **different** people. Something is wrong.

## Data

Read `parent(Alice, Bob)` as: Alice has the parent Bob.

- given(?who, ?parent) is [parent](https://example.org/family#parent)
- father(?who, ?father) is [father](https://example.org/family#father)
- different(?a, ?b) is [different from](http://www.w3.org/2002/07/owl#differentFrom)

## Rules

### parent(?who, ?parent) if

- given(?who, ?parent)

### parent(?who, ?father) if

- father(?who, ?father)

### child(?parent, ?who) if

- parent(?who, ?parent)

### grandparent(?who, ?old) if

- parent(?who, ?parent)
- parent(?parent, ?old)

### person(?who) if

- parent(?who, ?parent)

### person(?parent) if

- parent(?who, ?parent)

Everyone has one father. So two fathers are one person with two names.

### same(?a, ?b) if

- father(?who, ?a)
- father(?who, ?b)
- ?a != ?b

### conflict(?a, ?b) if

- same(?a, ?b)
- different(?a, ?b)

## Questions

- grandparent(?who, ?old)
- child(?parent, ?who)
- person(?who)
- same(?a, ?b)
- conflict(?a, ?b)

## Checks

### grandparent(?who, ?old) only if

- child(?old, ?between)
- child(?between, ?who)
- person(?old)

### conflict(?a, ?b) only if

- father(?who, ?a)
- father(?who, ?b)
- same(?b, ?a)

### same(?a, ?b) only if

- count(same(?a, ?a)) = 0

Four people occur in the data.

### person(?who) only if

- count(person(?any)) = 4

## Expectations

- [ ] conflict([Charlie], [Charles])
- [x] grandparent([Alice], [Charles])
- [x] child([Bob], [Alice])
- [x] same([Charlie], [Charles])
- [x] conflict([Charles], [Charlie])

[Alice]: https://example.org/family#Alice
[Bob]: https://example.org/family#Bob
[Charles]: https://example.org/family#Charles
[Charlie]: https://example.org/family#Charlie
