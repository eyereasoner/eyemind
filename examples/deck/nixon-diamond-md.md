# The Nixon diamond in Logic Markdown

*Two rules of thumb clash over one person, and the stronger one wins.*

[nixon-diamond-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/nixon-diamond-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/nixon-diamond-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/nixon-diamond-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/nixon-diamond-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=nixon-diamond-md)

## The question

In a fictional rulebook, Quakers are pacifists by default and Republicans
are nonpacifists, and the Republican rule takes priority. Nixon is both a
Quaker and a Republican; Ada is only a Quaker. Who is a pacifist?

## Intuitive answer

Ada is, and Nixon is not. "Quakers are pacifists" holds here unless something speaks against it. Nothing speaks
against it for Ada. For Nixon the Republican rule does, and it goes first. A rule of thumb has to give way when
something stronger is known.

## Historical background

Raymond Reiter and Giovanni Criscuolo used the conflicting Quaker and
Republican defaults in their 1981 paper on interacting defaults. Their
overlap case concerns a person they call John; the later Nixon-diamond name
refers to the two inheritance paths. This example adds a stipulated
priority to resolve the clash.
[Reiter and Criscuolo, On Interacting Defaults](https://ijcai.org/proceedings/1981/0055.pdf)

## What we tell eyemind

The weaker rule has one more condition than it would need without the other one. That condition gives way to the stronger rule.

```markdown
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
```

## What eyemind concludes

```text
### pacifist(?person)

- pacifist(Ada)

### nonpacifist(?person)

- nonpacifist(Nixon)
```

Ada is a pacifist, and Nixon is not.

## What the proof establishes

The verdict is **checked**. Ada's answer rests on an absence: the checker confirms the complete list of nonpacifists, and Ada is not in it.

## Try it

```sh
node bin/eyemind.js examples/nixon-diamond-md.md
node bin/eyemind.js --prove-and-check --to md examples/nixon-diamond-md.md
```

Add `- member(Ada, Republicans)` and remove the expectations. What held for Ada no longer does, and nobody is a pacifist.
