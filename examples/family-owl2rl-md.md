<!-- Bob has one father, and the data gives two names that should be different people. The OWL 2 RL profile finds the contradiction. Shows a page that
     refuses to answer when its data cannot be true. -->

# Can this family exist?

Everyone has one father. Bob's is called Charles, and Charlie, and **those are two people**.

## Data

- grandparent(?who, ?old) is [grandparent]
- father(?who, ?father) is [father]
- same(?one, ?other) is [same as]

## Rules

### names(?father, ?other) if

- father(?who, ?father)
- same(?father, ?other)
- ?father != ?other

## Questions

- grandparent(?who, ?old)
- names(?father, ?other)

## Checks

### names(?father, ?other) only if

- names(?other, ?father)

[grandparent]: https://example.org/family#grandparent
[father]: https://example.org/family#father
[same as]: http://www.w3.org/2002/07/owl#sameAs
