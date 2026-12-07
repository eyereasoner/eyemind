// LE-SPEC Facts and rules, Functions, Negation, Embedded Prolog and Compilation to LS.

conformance("LE: a variable in a fact holds for every value", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a bird* has wings.",
    "the knowledge base demo includes:",
    "a bird has wings.",
    "query q is: tern has wings.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "tern has wings.",
  ]),
])

conformance("LE: some in a fact states one witness, not every value", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a person* likes *a thing*.",
    "the knowledge base demo includes:",
    "some person likes cats.",
    "query q is: 42 likes cats.",
    "query w is: which person likes cats.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "% no answers",
    "",
    "% query w",
    "some person likes cats.",
  ]),
])

conformance("LE: an indefinite pronoun in a fact states one witness and needs no noun", [
  spec("LE-SPEC.4, LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are:",
    "    *a person* likes *a thing*.",
    "    *a person* is happy.",
    "the knowledge base demo includes:",
    "someone likes cats.",
    "a person is happy if the person likes cats.",
    "query q is: 42 likes cats.",
    "query w is: who is happy.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "% no answers",
    "",
    "% query w",
    "someone is happy.",
  ]),
])

conformance("LE: an inline not negates a condition, and another person is an other person", [
  spec("LE-SPEC.4, LE-SPEC.7"),
  args("program.le"),
  file("program.le", [
    "the templates are:",
    "    *a person* is a citizen,",
    "    *a person* is a parent of *a person*,",
    "    the contrary is shown for *a person*,",
    "    *a person* is eligible.",
    "the knowledge base demo includes:",
    "a person is eligible",
    "    if the person is a parent of another person",
    "    and the other person is not a citizen",
    "    and the contrary is not shown for the person.",
    "Ann is a parent of Bob.",
    "Cy is a parent of Dee.",
    "Dee is a citizen.",
    "Eve is a parent of Fay.",
    "the contrary is shown for Eve.",
    "query q is: which person is eligible.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "Ann is eligible.",
  ]),
])

conformance("LE: some in a rule conclusion gives each instance its own witness", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are:",
    "    *a person* is human.",
    "    *a person* has *a parent* as parent.",
    "the knowledge base demo includes:",
    "a person has some parent as parent if the person is human.",
    "Ann is human.",
    "query q is: Ann has which parent as parent.",
    "query r is: Ann has Bob as parent.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "Ann has some parent as parent.",
    "",
    "% query r",
    "% no answers",
  ]),
])

conformance("LE: ontology kinds are transitive", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a bird* migrates.",
    "the knowledge base demo includes:",
    "the ontology is:",
    "    a tern is a seabird.",
    "    a seabird is an animal.",
    "the knowledge base demo includes: arctic is a tern.",
    "query q is: arctic is an animal.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "arctic is an animal.",
  ]),
])

conformance("LE: equal indentation and deeper indentation yield distinct groups", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a user* is local, *a user* is a member, *a user* is an adult,",
    "    *a user* may enter, *a user* may vote.",
    "the knowledge base demo includes:",
    "a user may enter",
    "    if the user is local",
    "    or the user is a member",
    "        and the user is an adult.",
    "a user may vote",
    "    if the user is local",
    "    or the user is a member",
    "    and the user is an adult.",
    "ann is local.",
    "bob is a member.",
    "bob is an adult.",
    "query entry is: which user may enter.",
    "query ballot is: which user may vote.",
  ]),
  stderr("empty"),
  stdout([
    "% query entry",
    "ann may enter.",
    "bob may enter.",
    "",
    "% query ballot",
    "bob may vote.",
  ]),
])

conformance("LE: grouped any of and all of select the matching participants", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a user* is local, *a user* is a member, *a user* is an adult, *a user* may enter.",
    "the knowledge base demo includes:",
    "a user may enter if",
    "    all of:",
    "        the user is an adult",
    "        any of:",
    "            the user is local",
    "            the user is a member.",
    "ann is local.",
    "ann is an adult.",
    "bob is a member.",
    "query q is: which user may enter.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "ann may enter.",
  ]),
])

conformance("LE: numbered rule items support nested alternatives and conjunctions", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a user* is local, *a user* is a member, *a user* is an adult, *a user* may enter.",
    "the knowledge base demo includes:",
    "a user may enter if:",
    "    1. the user is an adult; and",
    "    2. either:",
    "    2.1. the user is local",
    "    2.2. the user is a member.",
    "ann is local.",
    "ann is an adult.",
    "bob is a member.",
    "bob is an adult.",
    "cal is local.",
    "query q is: which user may enter.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "ann may enter.",
    "bob may enter.",
  ]),
])

conformance("LE: only if blocks a base fact and derives its declared opposite", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are:",
    "    *a bird* may fly; opposite *a bird* must stay,",
    "    *a bird* is ready.",
    "the knowledge base demo includes:",
    "tern may fly.",
    "wren may fly.",
    "tern is ready.",
    "a bird may fly only if the bird is ready.",
    "query allowed is: which bird may fly.",
    "query blocked is: wren must stay.",
  ]),
  stderr("empty"),
  stdout([
    "% query allowed",
    "tern may fly.",
    "",
    "% query blocked",
    "wren must stay.",
  ]),
])

conformance("LE: a local variable under negation ranges over every possible value", [
  spec("LE-SPEC.7"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a parcel* is waiting, *a parcel* reached *a place*, *a parcel* is undelivered.",
    "the knowledge base demo includes:",
    "a parcel is undelivered if the parcel is waiting and it is not the case that the parcel reached a place.",
    "box is waiting.",
    "crate is waiting.",
    "box reached depot.",
    "query q is: which parcel is undelivered.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "crate is undelivered.",
  ]),
])

conformance("LE: an open negated variable is existential", [
  spec("LE-SPEC.7"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a bird* nests, *a bird* is free.",
    "the knowledge base demo includes:",
    "a bird is free if it is not the case that the bird nests.",
    "wren nests.",
    "query q is: which bird is free.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "% no answers",
  ]),
])

conformance("LE: a bound negated variable tests that value", [
  spec("LE-SPEC.7"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a bird* nests, *a bird* is free.",
    "the knowledge base demo includes:",
    "a bird is free if it is not the case that the bird nests.",
    "wren nests.",
    "query q is: tern is free.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "tern is free.",
  ]),
])

conformance("LE: a universal fails on a counterexample and holds vacuously", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a bird* nests, *a bird* is tagged. all nests are known.",
    "the knowledge base demo includes:",
    "all nests are known if for all cases in which a bird nests it is the case that the bird is tagged.",
    "scenario covered is: wren nests. wren is tagged.",
    "scenario missing is: tern nests.",
    "scenario empty is:",
    "query q is: all nests are known.",
  ]),
  stderr("empty"),
  stdout([
    "% query q with scenario covered",
    "all nests are known.",
    "",
    "% query q with scenario missing",
    "% no answers",
    "",
    "% query q with scenario empty",
    "all nests are known.",
  ]),
])

conformance("LE: acyclic data can pass through a recursive negation", [
  spec("LE-SPEC.7"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a bird* settles, *a bird* watches *a rival*.",
    "the knowledge base demo includes:",
    "a bird settles if the bird watches a rival and it is not the case that the rival settles.",
    "tern watches gull.",
    "gull watches wren.",
    "query q is: which bird settles.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "gull settles.",
  ]),
])

conformance("LE: source-scoped proof excludes unsourced and inadmissible scenario facts", [
  spec("LE-SPEC.7"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a claim* is accepted, *a claim* is reported.",
    "the knowledge base demo includes:",
    "a claim is accepted if the claim is reported according to verified.",
    "field log is admissible under verified.",
    "claim1 is reported.",
    "scenario check is:",
    "    claim2 is reported, according to field log.",
    "    claim3 is reported, according to draft.",
    "    claim4 is reported.",
    "query q is: which claim is accepted.",
  ]),
  stderr("empty"),
  stdout([
    "% query q with scenario check",
    "claim1 is accepted.",
    "claim2 is accepted.",
  ]),
])

conformance("LE: positive recursion reaches a fixpoint through a cycle", [
  spec("LE-SPEC.14"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a station* links to *a destination*, *a station* reaches *a destination*.",
    "the knowledge base demo includes:",
    "a station reaches a destination if the station links to the destination.",
    "a station reaches a destination if the station links to a next station and the next station reaches the destination.",
    "alpha links to beta.",
    "beta links to alpha.",
    "beta links to gamma.",
    "query q is: alpha reaches gamma.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "alpha reaches gamma.",
  ]),
])

conformance("LE: call-dependent recursion counts down", [
  spec("LE-SPEC.14"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a number* can count down.",
    "the knowledge base demo includes:",
    "0 can count down.",
    "a number N can count down if N > 0 and M = N - 1 and M can count down.",
    "query q is: 3 can count down.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "3 can count down.",
  ]),
])

conformance("LE: a function supplies an operand and accepts a formula in brackets", [
  spec("LE-SPEC.6"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a parcel* costs *an amount*.",
    "the functions are: the double of *a number* is *an amount*.",
    "the knowledge base demo includes:",
    "the double of a number N is an amount R if R = N * 2.",
    "parcel costs an amount R if R = the double of (3 + 2) + 1.",
    "query q is: parcel costs which amount.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "parcel costs 11.",
  ]),
])

conformance("LE: a function in a conclusion makes the fact a rule", [
  spec("LE-SPEC.6"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a parcel* costs *an amount*.",
    "the functions are: the double of *a number* is *an amount*.",
    "the knowledge base demo includes:",
    "the double of a number N is an amount R if R = N * 2.",
    "parcel costs the double of 3.",
    "query q is: parcel costs which amount.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "parcel costs 6.",
  ]),
])

conformance("LE: embedded Prolog joins facts defined in a Prolog resource", [
  spec("LE-SPEC.2, LE-SPEC.8"),
  args("program.le"),
  file("program.le", [
    "the knowledge base demo includes these resources: routes.pl.",
    "the templates are: *a site* is reached from *a place*.",
    "the knowledge base demo includes:",
    "a site is reached from a place if prolog route(the place, the site).",
    "query q is: which site is reached from east.",
  ]),
  file("routes.pl", [
    "leg(east, bridge).",
    "leg(bridge, depot).",
    "route(A, B) :- leg(A, X), leg(X, B).",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "depot is reached from east.",
  ]),
])

conformance("LE: a Prolog resource sums with an aggregate and leaves its directives out", [
  spec("LE-SPEC.2, LE-SPEC.8"),
  args("program.le"),
  file("program.le", [
    "the knowledge base demo includes these resources: stock.pl.",
    "the templates are: *a shop* stocks *a number* items.",
    "the knowledge base demo includes:",
    "a shop stocks a number items if prolog total(the shop, the number).",
    "query north is: north stocks which number items.",
    "query south is: south stocks which number items.",
  ]),
  file("stock.pl", [
    ":- dynamic item/3.",
    "item(north, apples, 4).",
    "item(north, pears, 6).",
    "item(south, apples, 3).",
    "total(Shop, N) :- aggregate_all(sum(Q), item(Shop, _, Q), N).",
  ]),
  stderr("empty"),
  stdout([
    "% query north",
    "north stocks 10 items.",
    "",
    "% query south",
    "south stocks 3 items.",
  ]),
])

conformance("LE: a Prolog resource rule computes with is and negates with \\+", [
  spec("LE-SPEC.2, LE-SPEC.8"),
  args("program.le"),
  file("program.le", [
    "the knowledge base demo includes these resources: prices.pl.",
    "the templates are: *an item* is offered at *a number*.",
    "the knowledge base demo includes:",
    "an item is offered at a number if prolog offer(the item, the number).",
    "query q is: which item is offered at which number.",
  ]),
  file("prices.pl", [
    "price(tea, 3).",
    "price(cake, 5).",
    "sold_out(cake).",
    "offer(Item, Total) :- price(Item, P), \\+ sold_out(Item), Total is P * 2 + 1.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "tea is offered at 7.",
  ]),
])

conformance("LE: a Prolog resource cannot use fresh/1", [
  spec("LE-SPEC.2"),
  args("program.le"),
  exit(1),
  file("program.le", [
    "the knowledge base demo includes these resources: witness.pl.",
    "the templates are: the rule holds.",
    "the knowledge base demo includes: the rule holds.",
  ]),
  file("witness.pl", [
    "voucher(V) :- fresh(V).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("LE: an embedded Prolog goal can test an atom and fail", [
  spec("LE-SPEC.8"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a number* has a label, *a value* is labeled.",
    "the knowledge base demo includes:",
    "dock has a label.",
    "5 has a label.",
    "a value V is labeled",
    "    if V has a label",
    "    and prolog atom(V).",
    "query q is: which value is labeled.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "dock is labeled.",
  ]),
])

conformance("LE: reject a function template without a result introduced by is", [
  spec("LE-SPEC.6"),
  args("program.le"),
  exit(1),
  file("program.le", ["the functions are: the double of *a number* plus *a number*."]),
  stderr("nonempty"),
  stdout([]),
])

conformance("LE: reject a universal missing its consequent", [
  spec("LE-SPEC.5"),
  args("program.le"),
  exit(1),
  file("program.le", [
    "the templates are: *a bird* nests. all nests are known.",
    "the knowledge base demo includes:",
    "all nests are known if for all cases in which a bird nests.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("LE: tabling ends a left-recursive rule on a cyclic graph", [
  spec("LE-SPEC.14"),
  args("--tabling program.le"),
  file("program.le", [
    "the templates are:",
    "  *a place* connects to *an other place* at *a cost*.",
    "  *a place* reaches *an other place* at *a cost*.",
    "the knowledge base routes includes:",
    "  amsterdam connects to brussels at 2.",
    "  brussels connects to paris at 3.",
    "  paris connects to amsterdam at 4.",
    "  brussels connects to amsterdam at 2.",
    "  a place reaches an other place at a cost",
    "    if the place connects to the other place at the cost.",
    "  a place reaches an other place at a cost",
    "    if the place reaches a third place at an earlier cost",
    "    and the third place connects to the other place at a step cost",
    "    and the cost = the earlier cost + the step cost",
    "    and the cost =< 12.",
    "query paris is:",
    "  amsterdam reaches paris at which cost.",
  ]),
  stderr("empty"),
  stdout([
    "% query paris",
    "amsterdam reaches paris at 5.",
    "amsterdam reaches paris at 9.",
  ]),
])
