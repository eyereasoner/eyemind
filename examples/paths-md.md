<!-- Ada follows Ben, Ben follows Cara, and Cara follows Ada. Shows recursion around a cycle, for one goal
     only, which ends because no new fact appears. -->

# Who reaches Ada?

Three people follow each other in a circle. Can a message go round and come back?

## Facts

- follows(Ada, Ben)
- follows(Ben, Cara)
- follows(Cara, Ada)

- goal(Ada)

## Rules

Look back from the goal.

### reaches(?from, ?goal) if

- goal(?goal)
- follows(?from, ?goal)

### reaches(?from, ?goal) if

- follows(?from, ?next)
- reaches(?next, ?goal)

## Questions

- reaches(?who, Ada)
- reaches(Ben, Ada)

## Checks

Whoever reaches the goal follows someone.

### reaches(?who, ?goal) only if

- follows(?who, ?next)
- goal(?goal)

## Expectations

- [x] reaches(Ada, Ada)
- [x] reaches(Ben, Ada)
- [x] reaches(Cara, Ada)
- [ ] reaches(Ada, Ben)
