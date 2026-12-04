# Auditing customer and order records

*Negation, the standard order and a count find seven problems in a batch of records.*

[data-quality-audit-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/data-quality-audit-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/data-quality-audit-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/data-quality-audit-pl.js) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/data-quality-audit-pl.js) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=data-quality-audit-pl)

## The question

A batch holds three customers, three email records, four orders and one
shipment record. Which customers lack an email, have an empty one, or have
conflicting ones; which orders name an unknown customer, have a negative
amount or share a key; and which records have a shape the batch does not
allow?

## What we tell eyemind

Each record carries a row identifier, so two observations with the same
contents stay apart. A conflict pairs two rows once, in the standard order:

```prolog
finding(customer(Id), conflicting_email(Left, Right)) :-
  record(Row, email(Id, Left)),
  record(Other, email(Id, Right)),
  Row @< Other,
  Left \= Right.
```

`record_shape/3` takes each record apart with `=..`, and findings for
missing emails, unknown customers and unsupported shapes use `\+` over
the completed batch. `audit_summary/2` counts with `aggregate_all(count, ...)`.

## What eyemind concludes

```text
finding(customer(c2), empty_email).
finding(customer(c1), conflicting_email("ada@example.org", "ada.new@example.org")).
finding(order(o3), duplicate_key(r09, r10)).
finding(customer(c3), missing_email).
finding(order(o2), unknown_customer(c9)).
finding(order(o3), invalid_amount(-5)).
finding(record(r11), unsupported_shape(shipment, 1)).

% Answer 2
audit_summary(customer_count, 3).
audit_summary(finding_count, 7).
```

Each finding keeps the offending values or rows. The email check requires a
nonempty value; it does not validate address syntax.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 2, ['finding_count', 7])
```

## What the proof establishes

The saved proof is **checked**: each finding replays the rule that made it,
the negations rest on the complete listings of customers, emails and allowed
shapes, and the counts on the complete listings they count.

## Try it

```sh
node bin/eyemind.js examples/data-quality-audit-pl.pl
node bin/eyemind.js --proof examples/data-quality-audit-pl.pl
node bin/eyemind.js --check-proof examples/proof/data-quality-audit-pl.js examples/data-quality-audit-pl.pl
```
