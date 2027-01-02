<!-- Two cats and one rule. Every cat is an animal, and nothing says that Milo is a dog.
     Shows a rule over facts, a count in a condition and an answer No, which means
     that nothing on the page leads to it. -->

# Who is an animal?

Milo and Luna are cats. Is Milo a dog too?

## Facts

- isA(Milo, cat)
- isA(Luna, cat)

## Rules

Every cat is an animal.

### isA(?pet, animal) if

- isA(?pet, cat)

Count the animals once all of them are known.

### animals(?number) if

- ?number = count(isA(?pet, animal))

## Questions

- isA(?pet, animal)
- isA(Milo, dog)
- animals(?number)

## Checks

Here only cats can become animals.

### isA(?pet, animal) only if

- isA(?pet, cat)

## Expectations

- [x] isA(Milo, animal)
- [x] isA(Luna, animal)
- [x] animals(2)
- [ ] isA(Milo, dog)
