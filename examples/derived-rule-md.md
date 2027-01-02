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
