# Local units with QUDT

[source](https://github.com/eyereasoner/eyemind/blob/main/examples/local-units-qudt.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/local-units-qudt.ttl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/local-units-qudt.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/local-units-qudt.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=local-units-qudt)

---

## The question

A lab digitizes old instrument logs. They write Fahrenheit with a local symbol,
`local-degF`, use the Réaumur scale, which QUDT does not define, and mention a
gas mark that nobody described. When a unit is not in QUDT, or not under the
name the data uses, can eyemind still normalize the readings with the unit
descriptions the data itself gives?

## Intuitive answer

Yes, as long as the data explains its own words. "local-degF is just Fahrenheit" is enough. For Réaumur the data says
how large a degree is and where the scale begins. Nobody explained the gas mark, and eyemind does not guess: it says
that it does not know that unit.

## Historical background

Before the modern SI, thermometer makers used several scales. Daniel Gabriel
Fahrenheit reported experiments on boiling liquids to the Royal Society in
1724, and René-Antoine Ferchault de Réaumur presented his thermometer in 1730.
A conversion has to preserve each scale's own step size and zero, which is why
the unit descriptions carry both a multiplier and an offset.
[Fahrenheit's paper, Royal Society archive](https://makingscience.royalsociety.org/items/clp_6_68/paper-experimenta-circa-gradum-caloris-liquorum-nonnullorum-ebullientium-instituta-experiments-on-boiling-liquids-by-daniel-gabriel-fahrenheit) · [Réaumur's memoir, Mercure de France](https://bureaudumercure.org/mercure/element/text/2548538)

## What we tell eyemind

Two kinds of unit description, in the same Turtle file as the readings:

- An alias. `unit:DEG_F owl:sameAs :LocalFahrenheit` says the local unit is
  QUDT's Fahrenheit, and `:LocalFahrenheit qudt:symbol "local-degF"` gives the
  symbol the literals use. `owl:sameAs` and `skos:exactMatch` are symmetric,
  so `--qudt` reads them in either direction without `--owl2rl` or `--skos`;
  `qconv:alignedQudtUnit` always points from the local unit to the QUDT one.
- A new unit. `:Reaumur` gives `qudt:conversionMultiplier 1.25`,
  `qudt:conversionOffset 218.52` and the temperature dimension vector. As in
  QUDT, the offset is added before the multiplier: (value + 218.52) × 1.25
  kelvin.

The readings are CDT literals, such as `"80 degRe"^^cdt:temperature`, and
quantity values with a `qudt:unit`.

## What eyemind concludes

```js
result_rdf(iri('https://example.org/instrument-logs#patient'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('310.15 K', datatype('https://w3id.org/cdt/temperature')), 'default_graph')
result_rdf(iri('https://example.org/instrument-logs#kettle'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('373.15 K', datatype('https://w3id.org/cdt/temperature')), 'default_graph')
result_rdf(iri('https://example.org/instrument-logs#freezer'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('233.15 K', datatype('https://w3id.org/cdt/temperature')), 'default_graph')
```

98.6 local-degF is body temperature, 80 °Ré is boiling water and −40 in the
local Fahrenheit is the point where Fahrenheit and Celsius meet. The gas mark
has neither a description nor an alignment, so it is reported, not left out
silently:

```js
result_rdf(bnode('local-units-qudt.ttl', 'b2'), iri('https://eyereasoner.github.io/eyemind/qudt#unresolvedUnit'), iri('https://example.org/instrument-logs#GasMark'), 'default_graph')
```

## What the proof establishes

The saved proof is **checked** against the compiled LS program. It
establishes each normalized value from the supplied unit descriptions and
QUDT's Fahrenheit conversion. It does not establish that the local
descriptions are right: a wrong Réaumur multiplier gives a wrong kelvin
value, consistently.

## Try it

```sh
node bin/eyemind.js --qudt examples/local-units-qudt.ttl
node bin/eyemind.js --qudt --check-proof examples/proof/local-units-qudt.jsonld examples/local-units-qudt.ttl
```

Describe the gas mark, for example as an alias of a QUDT unit, and the
report disappears. Remove the `owl:sameAs` triple: the Fahrenheit readings
are no longer normalized, and the freezer's quantity value is reported as
unresolved.
