<!-- A town asks for a license from whoever owns more than four dogs. The rule is made up. Shows `count`, which waits
     until all facts about dogs are there. -->

# Who needs a dog license?

Two or three dogs are fine. From **the fifth one** you need a license.

## Facts

- owner(Alice)
- owner(Bob)
- owner(Carol)

- owns(Alice, Rex)
- owns(Alice, Luna)
- owns(Alice, Milo)
- owns(Alice, Bella)
- owns(Alice, Max)
- owns(Bob, Daisy)
- owns(Bob, Rocky)

- free(4)

## Rules

### dogs(?person, ?number) if

- owner(?person)
- ?number = count(owns(?person, ?dog))

### license(?person) if

- dogs(?person, ?number)
- free(?most)
- ?number > ?most

## Questions

- dogs(?person, ?number)
- license(?person)

## Checks

### license(?person) only if

- owner(?person)
- count(owns(?person, ?dog)) >= 5

### dogs(?person, ?number) only if

- owner(?person)
- ?number <= count(owns(?any, ?dog))

## Expectations

- [x] dogs(Alice, 5)
- [x] dogs(Bob, 2)
- [x] dogs(Carol, 0)
- [ ] license(Bob)
