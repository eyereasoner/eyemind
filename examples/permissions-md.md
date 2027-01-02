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
