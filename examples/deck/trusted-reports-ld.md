# Trusted reopening reports in JSON-LD Rules

[Bulletin](https://github.com/eyereasoner/eyemind/blob/main/examples/trusted-reports-ld.jsonld) · [Policy](https://github.com/eyereasoner/eyemind/blob/main/examples/data/trusted-reports-ld.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/trusted-reports-ld.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/trusted-reports-ld.js) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/trusted-reports-ld.js) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=trusted-reports-ld)

## The question

A dispatcher reports that North Station reopened. A traveller reports
the same about South Station. Which report can the rail bulletin cite?

## Historical background

In 2013 the W3C Provenance Working Group published
[PROV-O](https://www.w3.org/TR/prov-o/) as a Recommendation. It distinguishes
attributing an entity to an agent from tracing its derivation to another
entity. Here the bulletin uses the first relation to check the issuer
and the second to cite the report it accepts.

## What we tell eyemind

The bulletin requires the program named `ex:policy`. It quotes both claims
and attributes each report to its issuer. The policy checks that the
quoted graph says exactly that a station is open. It finds its own rule
with `ls_statement` and reads the rule's `ex:accepts` annotation with
`ls_source`. Only the dispatcher matches.

## What eyemind concludes

North Station gets a link to the dispatcher's notice.

```js
result_rdf(iri('https://example.org/rail/North'), iri('http://www.w3.org/ns/prov#wasDerivedFrom'), iri('https://example.org/rail/notice'), 'default_graph')
```

## What the proof establishes

The proof establishes the citation under the supplied policy and
attributions. Both reopening claims stay quoted. Verifying who sent the
reports and whether the stations actually opened requires outside evidence.
The check ends with `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/trusted-reports-ld.jsonld examples/data/trusted-reports-ld.jsonld
node bin/eyemind.js --proof examples/trusted-reports-ld.jsonld examples/data/trusted-reports-ld.jsonld
node bin/eyemind.js --check-proof examples/proof/trusted-reports-ld.js examples/trusted-reports-ld.jsonld examples/data/trusted-reports-ld.jsonld
```

Choose `--explain` in the playground. Change the South Station post's
issuer to `ex:dispatcher` and run again. The bulletin now cites both
reports.
