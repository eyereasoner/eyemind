// LE-SPEC 13. RDF Data. RDF data, RDF Messages, named graphs and quoted graphs.

// The chapter as a whole.
conformance("LE: RDF triples of a bound property state sentences of its template", [
  spec("LE-SPEC.13"),
  args("program.le data.ttl"),
  file("program.le", [
    "the prefixes are:",
    "    ex is https://example.org/.",
    "the templates are:",
    "    *a bird* nests in *a place*,",
    "    *a bird* is ringed on *a date*,",
    "    *a bird* is named *a name*,",
    "    *a bird* is watched.",
    "the RDF properties are:",
    "    *a bird* nests in *a place* is ex:nestsIn.",
    "    *a bird* is ringed on *a date* is ex:ringedOn.",
    "    *a bird* is named *a name* is ex:name.",
    "the knowledge base birds includes:",
    "a bird is watched if the bird nests in ex:dunes and the bird is ringed on a date and the date is after 2026-01-01.",
    "query watched is: which bird is watched.",
    "query names is: which bird is named which name.",
  ]),
  file("data.ttl", [
    "@prefix ex: <https://example.org/> .",
    "@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .",
    "ex:tern ex:nestsIn ex:dunes ; ex:ringedOn \"2026-05-02\"^^xsd:date ; ex:name \"Tess\"@en .",
    "ex:gull ex:nestsIn ex:dunes ; ex:ringedOn \"2025-05-02\"^^xsd:date .",
  ]),
  stderr("empty"),
  stdout([
    "% query watched",
    "ex:tern is watched.",
    "",
    "% query names",
    "ex:tern is named Tess.",
  ]),
])

conformance("LE: each streamed RDF Message is the RDF data of its own run", [
  spec("LE-SPEC.13"),
  args("--stream-messages program.le log.ttl"),
  file("program.le", [
    "the prefixes are:",
    "    ex is https://example.org/.",
    "the templates are: *a bird* nests in *a place*.",
    "the RDF properties are:",
    "    *a bird* nests in *a place* is ex:nestsIn.",
    "query nesting is: which bird nests in which place.",
  ]),
  file("log.ttl", [
    "VERSION \"1.2-messages\"",
    "PREFIX ex: <https://example.org/>",
    "ex:tern ex:nestsIn ex:dunes .",
    "MESSAGE",
    "ex:gull ex:nestsIn ex:harbour .",
  ]),
  stderr("empty"),
  stdout([
    "% message 1",
    "% query nesting",
    "ex:tern nests in ex:dunes.",
    "",
    "% message 2",
    "% query nesting",
    "ex:gull nests in ex:harbour.",
  ]),
])

conformance("LE: a third RDF place reads the names of named graphs", [
  spec("LE-SPEC.13"),
  args("program.le data.trig"),
  file("program.le", [
    "the prefixes are: ex is https://example.org/.",
    "the templates are: *a bird* is sighted at *a place* in *a graph*.",
    "the RDF properties are: *a bird* is sighted at *a place* in *a graph* is ex:sightedAt.",
    "query sightings is: ex:tern is sighted at which place in which graph.",
  ]),
  file("data.trig", [
    "@prefix ex: <https://example.org/> .",
    "ex:tern ex:sightedAt ex:dunes .",
    "ex:survey { ex:tern ex:sightedAt ex:harbour . }",
  ]),
  stderr("empty"),
  stdout(["% query sightings", "ex:tern is sighted at ex:harbour in ex:survey."]),
])

conformance("LE: a prefixed name needs its prefix declared", [
  spec("LE-SPEC.13"),
  args("program.le"),
  exit(1),
  file("program.le", [
    "the prefixes are:",
    "    ex is https://example.org/.",
    "the templates are: *a bird* nests in *a place*.",
    "the knowledge base birds includes:",
    "zz:tern nests in ex:dunes.",
    "query nesting is: which bird nests in which place.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

// 13.1 Quoted graphs.
conformance("LE: a quoted graph is a value whose triples can be matched", [
  spec("LE-SPEC.13.1"),
  args("program.le data.n3"),
  file("program.le", [
    "the prefixes are: ex is https://example.org/.",
    "the templates are:",
    "    *a report* quotes *a graph*,",
    "    *a bird* nests in *a place*,",
    "    *a report* lists a nest at *a place*.",
    "the RDF properties are:",
    "    *a report* quotes *a graph* is ex:quotes.",
    "    *a bird* nests in *a place* is ex:nestsIn.",
    "the knowledge base includes:",
    "    a report lists a nest at a place",
    "        if the report quotes a graph",
    "        and the graph contains the triple (ex:tern, ex:nestsIn, the place).",
    "query report is: ex:survey lists a nest at which place.",
    "query recorded is: ex:tern nests in which place.",
  ]),
  file("data.n3", [
    "@prefix ex: <https://example.org/> .",
    "ex:survey ex:quotes { ex:tern ex:nestsIn ex:dunes . } .",
    "ex:tern ex:nestsIn ex:harbour .",
  ]),
  stderr("empty"),
  stdout([
    "% query report",
    "ex:survey lists a nest at ex:dunes.",
    "",
    "% query recorded",
    "ex:tern nests in ex:harbour.",
  ]),
])
