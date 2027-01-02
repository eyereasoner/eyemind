<!-- Two defaults of a fictional rulebook clash: Quakers are pacifists, Republicans are not, and the second rule goes
     first. Shows a default as a rule with `not`, after R. Reiter and G. Criscuolo, "On Interacting
     Defaults" (1981). -->

# Is Nixon a pacifist?

Quakers are pacifists, unless we know better. Republicans are not. Nixon is **both**.

## Facts

- member(Nixon, Quakers)
- member(Nixon, Republicans)
- member(Ada, Quakers)

## Rules

This rule is the stronger one. It looks at nothing else.

### nonpacifist(?person) if

- member(?person, Republicans)

This rule holds unless something speaks against it.

### pacifist(?person) if

- member(?person, Quakers)
- not nonpacifist(?person)

## Questions

- pacifist(?person)
- nonpacifist(?person)

## Checks

Nobody is both.

### pacifist(?person) only if

- member(?person, Quakers)
- not member(?person, Republicans)

### nonpacifist(?person) only if

- member(?person, ?group)
- not pacifist(?person)

## Expectations

- [x] pacifist(Ada)
- [x] nonpacifist(Nixon)
- [ ] pacifist(Nixon)
