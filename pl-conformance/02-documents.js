// PL-SPEC 2. Documents. Documents: several files, directives and RDF data.

conformance("PL: a request uses rules that come after it", [
  spec("PL-SPEC.2"),
  args("program.pl"),
  file("program.pl", [
    "?- grandparent(ada, Who).",
    "grandparent(X, Z) :- parent(X, Y), parent(Y, Z).",
    "parent(ada, bea).",
    "parent(bea, cy).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "grandparent(ada, cy).",
  ]),
])

conformance("PL: several files are one program", [
  spec("PL-SPEC.2"),
  args("rules.pl facts.pl"),
  file("rules.pl", [
    "mortal(P) :- human(P).",
    ":- table mortal/1.",
  ]),
  file("facts.pl", [
    "human(socrates).",
    "?- mortal(Who).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "mortal(socrates).",
  ]),
])

conformance("PL: a table directive may name a predicate without clauses", [
  spec("PL-SPEC.2"),
  args("program.pl"),
  file("program.pl", [
    ":- table unused/2.",
    "p(1).",
    "?- p(X).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "p(1).",
  ]),
])

conformance("PL: a directive other than table is rejected", [
  spec("PL-SPEC.2"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    ":- dynamic p/1.",
    "p(1).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL: RDF data states rdf/4 facts", [
  spec("PL-SPEC.2"),
  args("program.pl data.ttl"),
  file("program.pl", [
    "name(S, N) :- rdf(S, iri('http://example.org/name'), literal(N, _), default_graph).",
    "?- name(S, N).",
  ]),
  file("data.ttl", [
    "<http://example.org/ada> <http://example.org/name> \"Ada\" .",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "name(iri('http://example.org/ada'), 'Ada').",
  ]),
])

conformance("PL rejects: a negative arity in a table directive", [
  spec("PL-SPEC.2"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    ":- table p/-1.",
  ]),
  stderr("nonempty"),
  stdout([]),
])
