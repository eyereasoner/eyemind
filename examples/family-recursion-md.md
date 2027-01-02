<!-- The parent links of a family come from an RDF file. Shows recursion over RDF data: one rule for
     children, and one that goes a generation further. -->

# Who descends from Ann?

The data says only who is the parent of whom. The rest follows.

## Data

- parent(?parent, ?child) is [parent](http://example.org/family#parent)

## Rules

### ancestor(?a, ?b) if

- parent(?a, ?b)

The ancestor of a parent is an ancestor too.

### ancestor(?a, ?c) if

- parent(?a, ?b)
- ancestor(?b, ?c)

## Questions

- ancestor([Ann], ?who)

## Checks

Every descendant has a parent, and nobody descends from themselves.

### ancestor(?a, ?b) only if

- parent(?someone, ?b)
- ?a != ?b

## Expectations

- [x] ancestor([Ann], [Bob])
- [x] ancestor([Ann], [Dan])
- [ ] ancestor([Dan], [Ann])

[Ann]: http://example.org/family#ann
[Bob]: http://example.org/family#bob
[Dan]: http://example.org/family#dan
