# RDF reasoning benchmark

These workloads compare RDF reasoners on OWL 2 RL, SKOS, QUDT and SHACL, the
profiles eyemind adds with `--owl2rl`, `--skos`, `--qudt` and `--shacl`. They are
not specific to eyemind or to Logic Script (LS): any implementation that reads
Turtle and writes N-Triples or N-Quads can run them through a command adapter,
and the runner times it and compares its conclusions with a reference.

## Workloads

`node bench/workloads.js DIR` writes each workload as `DIR/ID/ontology.ttl`
(the ontology or shapes graph) and `DIR/ID/data.ttl`, with `DIR/manifest.json`
listing their identifiers, profiles, descriptions and expected counts where
defined. The generator is
deterministic, so every implementation reasons over the same triples.

| Workload | Profiles | What it exercises |
| --- | --- | --- |
| `owl-subclass-100x1`, `owl-subclass-100x100`, `owl-subclass-500x10` | owl2rl | Transitive class hierarchies, with few or many instances. |
| `owl-property-chain-250`, `owl-property-chain-2500` | owl2rl | `owl:propertyChainAxiom` over many paths. |
| `owl-family-200`, `owl-family-2000` | owl2rl | Inverse, symmetric, transitive and sub-properties, domains, ranges, equivalent classes and `owl:sameAs` aliases. |
| `skos-tree-200`, `skos-tree-2000` | skos | A concept scheme in a `skos:broader` tree. |
| `qudt-speeds-10`, `qudt-speeds-100`, `qudt-speeds-1000` | qudt | Normalizing `cdt:speed` literals in four units. |
| `owl-qudt-speeds-10` | owl2rl, qudt | The two profiles together. |
| `shacl-persons-100`, `shacl-persons-1000`, `shacl-persons-5000` | shacl | SHACL Core validation, one person in ten invalid. |

## Running

```sh
npm run bench                                         # eyemind on every workload
npm run bench -- --case skos-tree-200 --iterations 5
npm run bench -- --adapter eyemind="node bin/eyemind.js {flags} --to n-quads {ontology} {data}" \
  --adapter other="other-reasoner --profiles {profiles} {ontology} {data} -o {output}" \
  --reference eyemind --json /tmp/bench.json
```

An adapter is `NAME=COMMAND`, run by `sh`. The command may use `{flags}`
(`--owl2rl` and so on), `{profiles}` (`owl2rl,qudt`), `{ontology}`, `{data}`
and `{output}`. Without `{output}`, its standard output is its output, which
is N-Triples or N-Quads: the triples it concludes, with or without its input.
Without `--adapter`, the runner uses eyemind. Workloads are written to
`.cache/bench/` unless `--dir` names another directory.

## What is measured

Each measurement is the wall time of one adapter process, including its
start-up, parsing, reasoning and writing, and its peak resident memory where
GNU `time` is installed. After a first run, a workload is run `--iterations`
times (3 by default) and the median is reported; a first run longer than ten
seconds is the only run. A run that exceeds `--timeout` seconds (600 by
default) is reported as a timeout.

Start-up is measured separately: each adapter runs once per profile set on
an empty ontology and empty data, which costs whatever starting the process
and loading those profiles costs. The report gives each total with the time
after start-up, the total less that baseline. For an implementation that
loads its profiles once and then reasons over many inputs, the time after
start-up is the cost that repeats.

Conclusions are compared with the reference adapter (the first, or
`--reference`). For OWL 2 RL, SKOS and QUDT, the runner compares domain
triples: new triples about a subject of the input, without blank nodes. It
leaves out statements about the RDF, RDFS, OWL and XSD vocabularies,
reflexive `owl:sameAs`, `owl:equivalentClass`, `owl:equivalentProperty`,
`rdfs:subClassOf` and `rdfs:subPropertyOf` axioms, and typing as
`rdfs:Resource` or `owl:Thing`; rule sets differ there by design. QUDT
results are compared only where the implementations share a result
vocabulary. The speed workloads expect one `qconv:normalizedQuantity` link
per measurement, and the SHACL workloads expect four `sh:ValidationResult`
nodes per invalid person. The runner reports a count mismatch as an error
instead of a timing. For SHACL, the comparison matches each focus node with
the constraint component it violates.

Run the benchmark under a memory cap on a small machine, as the full test
suite runs: `systemd-run --user --scope -q -p MemoryMax=3G -p MemorySwapMax=0 -- npm run bench`.
For eyemind alone, every workload takes about six minutes, more than two of
them for `owl-subclass-500x10`.

## Jelly codecs

`bench/jelly.js` compares eyemind with Pieter Colpaert's rdfjs-jelly on
the 112,899-triple OurAirports snapshot in this repository and the
10,000-message `osm-dk-10k.jelly.gz` fixture used by rdfjs-jelly. The
OpenStreetMap input contains 300,656 statements. The benchmark follows
the retained-array workload in Pieter's performance notes.
[rdfjs-jelly performance notes](https://github.com/KNowledgeOnWebScale/rdfjs-jelly/blob/016d04952de96fe4d4b2d95e3da4bbcbd8a4e4be/PERFORMANCE.md)

Use Node.js 24 or newer for the comparison. Build the pinned comparison
checkout outside eyemind.

```sh
git clone https://github.com/KNowledgeOnWebScale/rdfjs-jelly.git /tmp/rdfjs-jelly
git -C /tmp/rdfjs-jelly checkout 016d04952de96fe4d4b2d95e3da4bbcbd8a4e4be
(cd /tmp/rdfjs-jelly && npm ci)
systemd-run --user --scope -q -p MemoryMax=3G -p MemorySwapMax=0 -- \
  node --expose-gc bench/jelly.js --rdfjs /tmp/rdfjs-jelly/dist/index.mjs
```

The runner reports median wall time, relative throughput, and output
bytes per statement. Both writers use Jelly 1.2, a 1,024-statement batch
budget, and persistent lookup tables of 4,096 names, 256 prefixes and
32 datatypes. Both readers consume each writer's exact byte stream. The
OpenStreetMap case also times both readers on the decompressed original
row-layout fixture. The runner verifies statements and message boundaries
in both directions, allowing blank-node relabeling within each group.

Inputs are in memory. File I/O, gunzip, Turtle parsing, term conversion
and result comparison are outside the timing. Each codec reads and
writes its own term representation. The read result stays live until the
operation ends. With `--expose-gc`, GC runs before each operation and GC
during the operation counts toward its time. The default is two warmups
and five measurements per codec, run sequentially in alternating order.
Use `--case airports` or `--case osm-messages` to select one workload and
`--iterations N` or `--warmups N` to change the run counts. The
`--messages FILE.jelly.gz` option supplies another RDF 1.1 message fixture.

### Sample comparison

Median milliseconds on an AMD Ryzen 5 7520U with Node.js 26.11.1, using
rdfjs-jelly 0.3.0 at the revision above.

| Workload | Operation | eyemind | rdfjs-jelly |
| --- | --- | ---: | ---: |
| OurAirports | Write Jelly 1.2 | 189.38 | 160.61 |
| OurAirports | Read eyemind bytes | 78.97 | 54.01 |
| OurAirports | Read rdfjs-jelly bytes | 78.58 | 54.19 |
| OpenStreetMap | Write Jelly 1.2 | 533.81 | 434.96 |
| OpenStreetMap | Read eyemind bytes | 233.83 | 163.36 |
| OpenStreetMap | Read rdfjs-jelly bytes | 214.49 | 159.45 |
| OpenStreetMap | Read original row layout | 285.79 | 215.39 |

The OurAirports outputs are 17.32 bytes per statement each. The
OpenStreetMap outputs are 25.18 for eyemind and 24.58 for rdfjs-jelly.
The original OpenStreetMap fixture is 33.74 bytes per statement.
