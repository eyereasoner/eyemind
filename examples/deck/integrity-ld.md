# An integrity constraint in JSON-LD Rules

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/integrity-ld.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/integrity-ld.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/integrity-ld.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/integrity-ld.js) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/integrity-ld.js) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=integrity-ld)

## The question

No account balance may be negative. Alice has 30 and Bob has −5. Do the
records satisfy the constraint?

## Historical background

Among Edgar F. Codd's twelve rules for relational database systems is
integrity independence: integrity constraints specific to a database must be
definable in its own data language and stored in its catalog, not in
application programs. SQL's check constraint is one such declaration, and a
standard example requires prices and quantities to be non-negative. The
constraint here is of the same kind, stated beside the JSON-LD data as a
rule rather than inside a program.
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
node bin/eyemind.js examples/integrity-ld.jsonld examples/data/integrity-ld.jsonld
node bin/eyemind.js --proof examples/integrity-ld.jsonld examples/data/integrity-ld.jsonld
node bin/eyemind.js --check-proof examples/proof/integrity-ld.js examples/integrity-ld.jsonld examples/data/integrity-ld.jsonld
```
