# Permissions in Logic Markdown

*Roles give rights, and a suspended editor gets none of them.*

[permissions-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/permissions-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/permissions-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/permissions-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/permissions-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=permissions-md)

## The question

Many computer systems hand out rights through *roles*: editors may read and
write documents, viewers may only read them. On top of that, a person can be
*suspended*, and a suspended person may do nothing at all.

Alice and Carol are editors, Bob is a viewer, and Carol is suspended.

**Who is allowed to do what?**

## Intuitive answer

Alice may read and write, Bob may read, and Carol may do nothing. Look at the role first, and then at the list of
suspended people. Carol has the right role, but her name is on that list. For Alice and Bob it is the *absence* of
their name that counts, so the list has to be complete.

## Historical background

David Ferraiolo and Richard Kuhn presented role-based access control in
October 1992. They described how permissions could be assigned to roles that
reflect responsibilities in an organization. This makes it possible to reuse
a role's permissions across several people. The example adds an explicit
exclusion for a person whose ordinary role would otherwise grant access.
[Ferraiolo and Kuhn, Role-Based Access Controls](https://www.nist.gov/publications/role-based-access-controls)

## What we tell eyemind

The first rule goes from the person to the role, and from the role to the rights. The second one takes away what a suspension forbids.

```markdown
<!-- Roles give people rights, and a suspended person has none. Shows a rule through a role, and `not` for an exception
     that goes before everything else. -->

# Who may do what?

Editors may read and write, and viewers may only read. Whoever is **suspended** may do nothing.

## Facts

- role(Alice, editor)
- role(Bob, viewer)
- role(Carol, editor)

- permits(editor, read)
- permits(editor, write)
- permits(viewer, read)

- suspended(Carol)

## Rules

### candidate(?person, ?action) if

- role(?person, ?role)
- permits(?role, ?action)

### allowed(?person, ?action) if

- candidate(?person, ?action)
- not suspended(?person)

## Questions

- allowed(?person, ?action)

## Checks

Writing is for editors.

### allowed(?person, write) only if

- role(?person, editor)

### allowed(?person, ?action) only if

- role(?person, ?role)
- permits(?role, ?action)
- not suspended(?person)

## Expectations

- [x] allowed(Alice, write)
- [x] allowed(Bob, read)
- [ ] allowed(Bob, write)
- [ ] allowed(Carol, read)
```

## What eyemind concludes

```text
### allowed(?person, ?action)

- allowed(Alice, read)
- allowed(Alice, write)
- allowed(Bob, read)
```

Alice may read and write, and Bob may read. Carol has the right role, and still gets nothing.

## What the proof establishes

The verdict is **checked**. The checker confirms that Alice and Bob are not on the list of suspended people.

## Try it

```sh
node bin/eyemind.js examples/permissions-md.md
node bin/eyemind.js --prove-and-check --to md examples/permissions-md.md
```

Suspend Bob instead: change the last fact to `suspended(Bob)`, and remove the expectations. Now Carol may read and write, and Bob may do nothing.
