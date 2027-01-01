# An integrity constraint

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/integrity.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/integrity.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/integrity.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/integrity.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/integrity.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=integrity)

## The question

No account balance may be negative. Alice has 30 and Bob has −5. Do the
records satisfy the constraint?

## Intuitive answer

No, Bob's balance is below zero. This is a rule of another kind: it does not add a fact, it sounds an alarm. When the
alarm goes off, the records cannot be right, so eyemind stops instead of calculating on with them.

## Historical background

Edgar F. Codd introduced the relational model of data in 1970. Among Codd's
twelve rules for relational database systems is integrity independence:
integrity constraints specific to a database must be definable in its own
data language and stored in its catalog, not in application programs. SQL's
check constraint is one such declaration, and a standard example requires
prices and quantities to be non-negative. The constraint here is of the same
kind, stated beside the JSON-LD data as a rule rather than inside a program.
[Codd's 12 rules, Wikipedia](https://en.wikipedia.org/wiki/Codd%27s_12_rules) · [Check constraint, Wikipedia](https://en.wikipedia.org/wiki/Check_constraint)

## What we tell eyemind

The JSON-LD data gives each account a numeric `balance`. One
`Contradiction` matches an account and its balance, and its `and` compares
the balance with 0 by `lt`. A contradiction concludes `'false'` when its
premises hold and stops the run, like a fuse.
[Logic Script version](https://eyereasoner.github.io/eyemind/examples/deck/integrity)

## What eyemind concludes

Bob's balance violates the constraint, so the run halts with `'false'`, as
the Logic Script example does, and the eyemind command exits with code 65.
The JSON-LD output carries `'false'` as a `ls:Answer`.

```js
'false'
```

## What the proof establishes

The contradiction replays from Bob's account triples and the comparison
−5 < 0, so the halt is justified by the data. The report ends with
`verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/integrity.jsonld examples/data/integrity.jsonld
node bin/eyemind.js --proof examples/integrity.jsonld examples/data/integrity.jsonld
node bin/eyemind.js --check-proof examples/proof/integrity.jsonld examples/integrity.jsonld examples/data/integrity.jsonld
```
