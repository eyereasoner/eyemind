# A policy that enables a rule in Logic Markdown

*A policy is a switch: while it is active, members may read the report.*

[derived-rule-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/derived-rule-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/derived-rule-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/derived-rule-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/derived-rule-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=derived-rule-md)

## The question

Who may read the report when the membership policy is active?

## Intuitive answer

The members, and here that is Alice. The policy is a switch that turns on a rule: members may read the report. While
the policy is active, the rule is there. Without it, membership alone gives no access.

## Historical background

In 1982 the philosopher Peter Suber invented Nomic, a game in which a move
is a change to the rules. The players vote on it, and an adopted rule counts
from then on. Laws and policies work that way as well. In this example the
active policy is a fact, and what follows from it is a rule, which then
decides who may read the report.
[Nomic](https://en.wikipedia.org/wiki/Nomic) · [W3C Team Submission, Notation3](https://www.w3.org/TeamSubmission/n3/)

## What we tell eyemind

A policy is a fact with four places. The first rule takes the policies that are switched on, and the second one applies them.

```markdown
<!-- A policy says who may do what, and counts only while it is active. Shows a rule written down as a fact, which
     another rule applies, and keeps a policy that is switched off without any effect. -->

# Who may read the report?

Alice is a member. But that alone opens no door: there must be **an active policy** that says so.

## Facts

- active(membership)

A policy says: everyone in this group may do this.

- policy(membership, member, read, report)
- policy(holidays, member, delete, report)

- group(Alice, member)
- group(Bob, visitor)

## Rules

### rule(?group, ?action, ?thing) if

- active(?policy)
- policy(?policy, ?group, ?action, ?thing)

### may(?person, ?action, ?thing) if

- rule(?group, ?action, ?thing)
- group(?person, ?group)

## Questions

- rule(?group, ?action, ?thing)
- may(?person, ?action, ?thing)

## Checks

### may(?person, ?action, ?thing) only if

- group(?person, member)
- active(?policy)
- policy(?policy, member, ?action, ?thing)

## Expectations

- [x] rule(member, read, report)
- [x] may(Alice, read, report)
- [ ] may(Alice, delete, report)
- [ ] may(Bob, read, report)
```

## What eyemind concludes

```text
### rule(?group, ?action, ?thing)

- rule(member, read, report)

### may(?person, ?action, ?thing)

- may(Alice, read, report)
```

One rule is in force, and it lets Alice read the report. The policy for holidays is there, but it is off.

## What the proof establishes

The verdict is **checked**. The checker follows Alice's permission back to the active policy and to the membership.

## Try it

```sh
node bin/eyemind.js examples/derived-rule-md.md
node bin/eyemind.js --prove-and-check --to md examples/derived-rule-md.md
```

Add `- active(holidays)` and remove the expectations. Alice may now delete the report as well.
