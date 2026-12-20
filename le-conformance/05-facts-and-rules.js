// LE-SPEC 5. Facts and Rules. Facts and rules, conditions, collections and lists.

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

conformance("LE: sum and count keep repeated values and return zero for no solutions", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a lot* contains *an item* worth *an amount*. the total is *an amount*. the count is *a number*.",
    "the knowledge base demo includes:",
    "the total is a total if the total is the sum of each amount such that a lot contains an item worth the amount.",
    "the count is a count if the count is the count of each amount such that a lot contains an item worth the amount.",
    "scenario stocked is:",
    "    alpha contains bolt worth 5.",
    "    alpha contains screw worth 2.",
    "    beta contains pin worth 5.",
    "scenario empty is:",
    "query total is: the total is which amount.",
    "query count is: the count is which number.",
  ]),
  stderr("empty"),
  stdout([
    "% query total with scenario stocked",
    "the total is 12.",
    "",
    "% query count with scenario stocked",
    "the count is 3.",
    "",
    "% query total with scenario empty",
    "the total is 0.",
    "",
    "% query count with scenario empty",
    "the count is 0.",
  ]),
])

conformance("LE: min max and average have no result for an empty collection", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *an amount*.",
    "scenario stocked is: alpha holds 2. beta holds 5.",
    "scenario empty is:",
    "query least is: which amount is the minimum of each weight such that a box holds the weight.",
    "query most is: which amount is the maximum of each weight such that a box holds the weight.",
    "query mean is: which amount is the average of each weight such that a box holds the weight.",
  ]),
  stderr("empty"),
  stdout([
    "% query least with scenario stocked",
    "2 is the minimum of each weight such that a box holds the weight.",
    "",
    "% query most with scenario stocked",
    "5 is the maximum of each weight such that a box holds the weight.",
    "",
    "% query mean with scenario stocked",
    "3.5 is the average of each weight such that a box holds the weight.",
    "",
    "% query least with scenario empty",
    "% no answers",
    "",
    "% query most with scenario empty",
    "% no answers",
    "",
    "% query mean with scenario empty",
    "% no answers",
  ]),
])

conformance("LE: list and LE1 collection preserve discovery order and duplicates", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *an amount*. the ordered weights are *a list*. the observed weights are *a list*.",
    "the knowledge base demo includes:",
    "the ordered weights are a list L if L is the list of each W such that a box holds W.",
    "the observed weights are a list L if L is a collection of a W",
    "    where a box holds W.",
    "alpha holds 9.",
    "beta holds 2.",
    "gamma holds 9.",
    "query list is: the ordered weights are which list.",
    "query collection is: the observed weights are which list.",
  ]),
  stderr("empty"),
  stdout([
    "% query list",
    "the ordered weights are [9, 2, 9].",
    "",
    "% query collection",
    "the observed weights are [9, 2, 9].",
  ]),
])

conformance("LE: any of the following lists the values that complete a condition", [
  spec("LE-SPEC.5.1"),
  args("program.le"),
  file("program.le", [
    "the templates are:",
    "    *a loss* is caused by *a cause*.",
    "    we will pay for *a loss*.",
    "the knowledge base demo includes:",
    "we will pay for a loss",
    "    if the loss is caused by any of the following:",
    "        fire;",
    "        storm; or",
    "        escape of water.",
    "loss1 is caused by escape of water.",
    "loss2 is caused by theft.",
    "query q is: we will pay for which loss.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "we will pay for loss1.",
  ]),
])

conformance("LE: none of the following drops markers and keeps commas in a value", [
  spec("LE-SPEC.5.1, LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are:",
    "    *a property* is listed.",
    "    the kind of *a property* is *a kind*.",
    "    *a property* is insured.",
    "the knowledge base demo includes:",
    "a property is insured",
    "    if the property is listed",
    "    and the kind of the property is none of the following:",
    "        (a) open structures;",
    "        (b) land, lawns, or animals.",
    "shed is listed.",
    "field is listed.",
    "house is listed.",
    "the kind of shed is open structures.",
    "the kind of field is land, lawns, or animals.",
    "the kind of house is brick house.",
    "query q is: which property is insured.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "house is insured.",
  ]),
])

conformance("LE: all of the following and a named list of a constant", [
  spec("LE-SPEC.5.1"),
  args("program.le"),
  file("program.le", [
    "the constants are:",
    "    the named perils is [fire, storm].",
    "the templates are:",
    "    *a loss* is caused by *a cause*.",
    "    *a loss* is unusual.",
    "    *a claimant* has provided *a document*.",
    "    *a claimant* may claim.",
    "the knowledge base demo includes:",
    "a loss is unusual",
    "    if the loss is caused by a cause",
    "    and the loss is caused by none of the named perils.",
    "a claimant may claim",
    "    if the claimant has provided all of the following:",
    "        receipt;",
    "        police report.",
    "loss1 is caused by meteorite.",
    "loss2 is caused by fire.",
    "ann has provided receipt.",
    "ann has provided police report.",
    "bob has provided receipt.",
    "query q is: which loss is unusual.",
    "query r is: which claimant may claim.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "loss1 is unusual.",
    "",
    "% query r",
    "ann may claim.",
  ]),
])

conformance("LE: the rules and facts of a section share its conditions", [
  spec("LE-SPEC.5.2"),
  args("program.le"),
  file("program.le", [
    "the templates are:",
    "    *a loss* is to *a property*.",
    "    *a property* is part of the buildings.",
    "    *a loss* is a buildings loss.",
    "    *a loss* is caused by *a cause*.",
    "    *a loss* is excluded.",
    "the knowledge base demo includes:",
    "loss1 is to house1.",
    "loss2 is to car2.",
    "loss3 is to shed3.",
    "house1 is part of the buildings.",
    "shed3 is part of the buildings.",
    "loss2 is caused by rot.",
    "loss3 is caused by rot.",
    "section buildings applies where:",
    "    a loss is to a property",
    "    and the property is part of the buildings.",
    "a loss is a buildings loss.",
    "a loss is excluded if the loss is caused by rot.",
    "query q is: loss1 is a buildings loss.",
    "query r is: loss2 is a buildings loss.",
    "query s is: which loss is excluded.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "loss1 is a buildings loss.",
    "",
    "% query r",
    "% no answers",
    "",
    "% query s",
    "loss3 is excluded.",
  ]),
])

conformance("LE: a section marker without conditions ends the conditions of the section before it", [
  spec("LE-SPEC.5.2"),
  args("program.le"),
  file("program.le", [
    "the templates are:",
    "    *a loss* is to *a property*.",
    "    *a property* is part of the buildings.",
    "    *a loss* is caused by *a cause*.",
    "    *a loss* is excluded.",
    "the knowledge base demo includes:",
    "loss2 is to car2.",
    "loss2 is caused by war.",
    "section buildings applies where:",
    "    a loss is to a property",
    "    and the property is part of the buildings.",
    "section other is:",
    "a loss is excluded if the loss is caused by war.",
    "query q is: which loss is excluded.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "loss2 is excluded.",
  ]),
])

conformance("LE: write-backs limit the rules they name, an exception to an exception inside", [
  spec("LE-SPEC.5.3"),
  args("program.le"),
  file("program.le", [
    "the templates are:",
    "    *a claim* concerns *a property*.",
    "    *a property* is a vehicle.",
    "    *a property* is licensed for public roads.",
    "    *a property* is a museum piece.",
    "    *a claim* is late.",
    "    *a claim* is excluded.",
    "the knowledge base demo includes:",
    "rule vehicles:",
    "a claim is excluded if",
    "    the claim concerns a property",
    "    and the property is a vehicle.",
    "rule farm_vehicles:",
    "rule vehicles does not apply if",
    "    it is not the case that the property is licensed for public roads.",
    "rule museum:",
    "rule farm_vehicles does not apply if the property is a museum piece.",
    "rule late:",
    "a claim is excluded if the claim is late.",
    "rule endorsement:",
    "rule late does not apply.",
    "c1 concerns tractor.",
    "tractor is a vehicle.",
    "c2 concerns relic.",
    "relic is a vehicle.",
    "relic is a museum piece.",
    "c3 is late.",
    "query q is: c1 is excluded.",
    "query r is: c2 is excluded.",
    "query s is: c3 is excluded.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "% no answers",
    "",
    "% query r",
    "c2 is excluded.",
    "",
    "% query s",
    "% no answers",
  ]),
])

conformance("LE: reject a write-back that names no labelled rule", [
  spec("LE-SPEC.5.3"),
  args("program.le"),
  exit(1),
  file("program.le", [
    "the templates are: *a claim* is excluded.",
    "the knowledge base demo includes:",
    "rule late does not apply.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("LE: reject write-backs that limit each other in a cycle", [
  spec("LE-SPEC.5.3"),
  args("program.le"),
  exit(1),
  file("program.le", [
    "the templates are: *a claim* is excluded. *a claim* is late.",
    "the knowledge base demo includes:",
    "rule one:",
    "rule two does not apply if the claim is late.",
    "rule two:",
    "rule one does not apply if the claim is late.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("LE: amount phrases build a formula, each acting on all before it", [
  spec("LE-SPEC.5.4"),
  args("program.le"),
  file("program.le", [
    "the constants are:",
    "    the excess is 100.",
    "    the limit is 1500.",
    "the functions are:",
    "    the cost of repair of *an item* is *an amount*.",
    "    the market value of *an item* is *an amount*.",
    "    the settlement of *an item* is *an amount*.",
    "the knowledge base demo includes:",
    "the settlement of an item is",
    "    the cost of repair of the item or the market value of the item, whichever is the less,",
    "    less the excess,",
    "    up to the limit.",
    "the cost of repair of tv is 900.",
    "the market value of tv is 700.",
    "the cost of repair of piano is 4000.",
    "the market value of piano is 9000.",
    "the cost of repair of mug is 20.",
    "the market value of mug is 15.",
    "query q is: the settlement of tv is which amount.",
    "query r is: the settlement of piano is which amount.",
    "query s is: the settlement of mug is which amount.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "the settlement of tv is 600.",
    "",
    "% query r",
    "the settlement of piano is 1500.",
    "",
    "% query s",
    "the settlement of mug is 0.",
  ]),
])

conformance("LE: the least of the following in a condition, and up to after a formula", [
  spec("LE-SPEC.5.4"),
  args("program.le"),
  file("program.le", [
    "the constants are:",
    "    the excess is 100.",
    "    the limit is 1500.",
    "the functions are:",
    "    the market value of *an item* is *an amount*.",
    "    the payment for *an item* is *an amount*.",
    "    the nights of *a stay* is *a number*.",
    "    the benefit for *a stay* is *an amount*.",
    "the knowledge base demo includes:",
    "the payment for an item is a payment P",
    "    if P is the least of the following:",
    "        the limit; or",
    "        the market value of the item,",
    "        less the excess.",
    "the benefit for a stay is the nights of the stay * 100, up to 2000.",
    "the market value of tv is 700.",
    "the market value of piano is 9000.",
    "the nights of stay1 is 3.",
    "the nights of stay2 is 30.",
    "query q is: the payment for tv is which amount.",
    "query r is: the payment for piano is which amount.",
    "query s is: the benefit for stay1 is which amount.",
    "query t is: the benefit for stay2 is which amount.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "the payment for tv is 600.",
    "",
    "% query r",
    "the payment for piano is 1400.",
    "",
    "% query s",
    "the benefit for stay1 is 300.",
    "",
    "% query t",
    "the benefit for stay2 is 2000.",
  ]),
])

// Generated by tools/le-conformance-cases.js from LE-SPEC expectations.

conformance("rule flat or then and: lit=false, watched=false, audible=false", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if the beacon is lit",
    "    or the beacon is watched",
    "    and the beacon is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("rule flat or then and: lit=false, watched=false, audible=true", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if the beacon is lit",
    "    or the beacon is watched",
    "    and the beacon is audible.",
    "hill is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("rule flat or then and: lit=false, watched=true, audible=false", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if the beacon is lit",
    "    or the beacon is watched",
    "    and the beacon is audible.",
    "hill is watched.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("rule flat or then and: lit=false, watched=true, audible=true", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if the beacon is lit",
    "    or the beacon is watched",
    "    and the beacon is audible.",
    "hill is watched.",
    "hill is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","hill is noticed."]),
])

conformance("rule flat or then and: lit=true, watched=false, audible=false", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if the beacon is lit",
    "    or the beacon is watched",
    "    and the beacon is audible.",
    "hill is lit.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("rule flat or then and: lit=true, watched=false, audible=true", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if the beacon is lit",
    "    or the beacon is watched",
    "    and the beacon is audible.",
    "hill is lit.",
    "hill is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","hill is noticed."]),
])

conformance("rule flat or then and: lit=true, watched=true, audible=false", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if the beacon is lit",
    "    or the beacon is watched",
    "    and the beacon is audible.",
    "hill is lit.",
    "hill is watched.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("rule flat or then and: lit=true, watched=true, audible=true", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if the beacon is lit",
    "    or the beacon is watched",
    "    and the beacon is audible.",
    "hill is lit.",
    "hill is watched.",
    "hill is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","hill is noticed."]),
])

conformance("rule indented and under or: lit=false, watched=false, audible=false", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if the beacon is lit",
    "    or the beacon is watched",
    "        and the beacon is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("rule indented and under or: lit=false, watched=false, audible=true", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if the beacon is lit",
    "    or the beacon is watched",
    "        and the beacon is audible.",
    "hill is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("rule indented and under or: lit=false, watched=true, audible=false", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if the beacon is lit",
    "    or the beacon is watched",
    "        and the beacon is audible.",
    "hill is watched.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("rule indented and under or: lit=false, watched=true, audible=true", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if the beacon is lit",
    "    or the beacon is watched",
    "        and the beacon is audible.",
    "hill is watched.",
    "hill is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","hill is noticed."]),
])

conformance("rule indented and under or: lit=true, watched=false, audible=false", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if the beacon is lit",
    "    or the beacon is watched",
    "        and the beacon is audible.",
    "hill is lit.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","hill is noticed."]),
])

conformance("rule indented and under or: lit=true, watched=false, audible=true", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if the beacon is lit",
    "    or the beacon is watched",
    "        and the beacon is audible.",
    "hill is lit.",
    "hill is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","hill is noticed."]),
])

conformance("rule indented and under or: lit=true, watched=true, audible=false", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if the beacon is lit",
    "    or the beacon is watched",
    "        and the beacon is audible.",
    "hill is lit.",
    "hill is watched.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","hill is noticed."]),
])

conformance("rule indented and under or: lit=true, watched=true, audible=true", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if the beacon is lit",
    "    or the beacon is watched",
    "        and the beacon is audible.",
    "hill is lit.",
    "hill is watched.",
    "hill is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","hill is noticed."]),
])

conformance("rule flat and then or: lit=false, watched=false, audible=false", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if the beacon is lit",
    "    and the beacon is watched",
    "    or the beacon is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("rule flat and then or: lit=false, watched=false, audible=true", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if the beacon is lit",
    "    and the beacon is watched",
    "    or the beacon is audible.",
    "hill is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","hill is noticed."]),
])

conformance("rule flat and then or: lit=false, watched=true, audible=false", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if the beacon is lit",
    "    and the beacon is watched",
    "    or the beacon is audible.",
    "hill is watched.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("rule flat and then or: lit=false, watched=true, audible=true", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if the beacon is lit",
    "    and the beacon is watched",
    "    or the beacon is audible.",
    "hill is watched.",
    "hill is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","hill is noticed."]),
])

conformance("rule flat and then or: lit=true, watched=false, audible=false", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if the beacon is lit",
    "    and the beacon is watched",
    "    or the beacon is audible.",
    "hill is lit.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("rule flat and then or: lit=true, watched=false, audible=true", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if the beacon is lit",
    "    and the beacon is watched",
    "    or the beacon is audible.",
    "hill is lit.",
    "hill is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","hill is noticed."]),
])

conformance("rule flat and then or: lit=true, watched=true, audible=false", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if the beacon is lit",
    "    and the beacon is watched",
    "    or the beacon is audible.",
    "hill is lit.",
    "hill is watched.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","hill is noticed."]),
])

conformance("rule flat and then or: lit=true, watched=true, audible=true", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if the beacon is lit",
    "    and the beacon is watched",
    "    or the beacon is audible.",
    "hill is lit.",
    "hill is watched.",
    "hill is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","hill is noticed."]),
])

conformance("rule indented or under and: lit=false, watched=false, audible=false", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if the beacon is lit",
    "    and the beacon is watched",
    "        or the beacon is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("rule indented or under and: lit=false, watched=false, audible=true", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if the beacon is lit",
    "    and the beacon is watched",
    "        or the beacon is audible.",
    "hill is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("rule indented or under and: lit=false, watched=true, audible=false", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if the beacon is lit",
    "    and the beacon is watched",
    "        or the beacon is audible.",
    "hill is watched.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("rule indented or under and: lit=false, watched=true, audible=true", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if the beacon is lit",
    "    and the beacon is watched",
    "        or the beacon is audible.",
    "hill is watched.",
    "hill is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("rule indented or under and: lit=true, watched=false, audible=false", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if the beacon is lit",
    "    and the beacon is watched",
    "        or the beacon is audible.",
    "hill is lit.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("rule indented or under and: lit=true, watched=false, audible=true", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if the beacon is lit",
    "    and the beacon is watched",
    "        or the beacon is audible.",
    "hill is lit.",
    "hill is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","hill is noticed."]),
])

conformance("rule indented or under and: lit=true, watched=true, audible=false", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if the beacon is lit",
    "    and the beacon is watched",
    "        or the beacon is audible.",
    "hill is lit.",
    "hill is watched.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","hill is noticed."]),
])

conformance("rule indented or under and: lit=true, watched=true, audible=true", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if the beacon is lit",
    "    and the beacon is watched",
    "        or the beacon is audible.",
    "hill is lit.",
    "hill is watched.",
    "hill is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","hill is noticed."]),
])

conformance("rule numbered all of with an alternative: lit=false, watched=false, audible=false", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if:",
    "    1. the beacon is lit; and",
    "    2. either:",
    "    2.1. the beacon is watched",
    "    2.2. the beacon is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("rule numbered all of with an alternative: lit=false, watched=false, audible=true", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if:",
    "    1. the beacon is lit; and",
    "    2. either:",
    "    2.1. the beacon is watched",
    "    2.2. the beacon is audible.",
    "hill is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("rule numbered all of with an alternative: lit=false, watched=true, audible=false", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if:",
    "    1. the beacon is lit; and",
    "    2. either:",
    "    2.1. the beacon is watched",
    "    2.2. the beacon is audible.",
    "hill is watched.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("rule numbered all of with an alternative: lit=false, watched=true, audible=true", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if:",
    "    1. the beacon is lit; and",
    "    2. either:",
    "    2.1. the beacon is watched",
    "    2.2. the beacon is audible.",
    "hill is watched.",
    "hill is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("rule numbered all of with an alternative: lit=true, watched=false, audible=false", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if:",
    "    1. the beacon is lit; and",
    "    2. either:",
    "    2.1. the beacon is watched",
    "    2.2. the beacon is audible.",
    "hill is lit.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("rule numbered all of with an alternative: lit=true, watched=false, audible=true", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if:",
    "    1. the beacon is lit; and",
    "    2. either:",
    "    2.1. the beacon is watched",
    "    2.2. the beacon is audible.",
    "hill is lit.",
    "hill is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","hill is noticed."]),
])

conformance("rule numbered all of with an alternative: lit=true, watched=true, audible=false", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if:",
    "    1. the beacon is lit; and",
    "    2. either:",
    "    2.1. the beacon is watched",
    "    2.2. the beacon is audible.",
    "hill is lit.",
    "hill is watched.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","hill is noticed."]),
])

conformance("rule numbered all of with an alternative: lit=true, watched=true, audible=true", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if:",
    "    1. the beacon is lit; and",
    "    2. either:",
    "    2.1. the beacon is watched",
    "    2.2. the beacon is audible.",
    "hill is lit.",
    "hill is watched.",
    "hill is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","hill is noticed."]),
])

conformance("rule grouped alternatives with a nested conjunction: lit=false, watched=false, audible=false", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if",
    "    any of:",
    "        the beacon is lit",
    "        all of:",
    "            the beacon is watched",
    "            the beacon is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("rule grouped alternatives with a nested conjunction: lit=false, watched=false, audible=true", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if",
    "    any of:",
    "        the beacon is lit",
    "        all of:",
    "            the beacon is watched",
    "            the beacon is audible.",
    "hill is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("rule grouped alternatives with a nested conjunction: lit=false, watched=true, audible=false", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if",
    "    any of:",
    "        the beacon is lit",
    "        all of:",
    "            the beacon is watched",
    "            the beacon is audible.",
    "hill is watched.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("rule grouped alternatives with a nested conjunction: lit=false, watched=true, audible=true", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if",
    "    any of:",
    "        the beacon is lit",
    "        all of:",
    "            the beacon is watched",
    "            the beacon is audible.",
    "hill is watched.",
    "hill is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","hill is noticed."]),
])

conformance("rule grouped alternatives with a nested conjunction: lit=true, watched=false, audible=false", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if",
    "    any of:",
    "        the beacon is lit",
    "        all of:",
    "            the beacon is watched",
    "            the beacon is audible.",
    "hill is lit.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","hill is noticed."]),
])

conformance("rule grouped alternatives with a nested conjunction: lit=true, watched=false, audible=true", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if",
    "    any of:",
    "        the beacon is lit",
    "        all of:",
    "            the beacon is watched",
    "            the beacon is audible.",
    "hill is lit.",
    "hill is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","hill is noticed."]),
])

conformance("rule grouped alternatives with a nested conjunction: lit=true, watched=true, audible=false", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if",
    "    any of:",
    "        the beacon is lit",
    "        all of:",
    "            the beacon is watched",
    "            the beacon is audible.",
    "hill is lit.",
    "hill is watched.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","hill is noticed."]),
])

conformance("rule grouped alternatives with a nested conjunction: lit=true, watched=true, audible=true", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if",
    "    any of:",
    "        the beacon is lit",
    "        all of:",
    "            the beacon is watched",
    "            the beacon is audible.",
    "hill is lit.",
    "hill is watched.",
    "hill is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","hill is noticed."]),
])

conformance("rule negated group followed by a condition: lit=false, watched=false, audible=false", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if it is not the case that",
    "        the beacon is lit",
    "        and the beacon is watched",
    "    and the beacon is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("rule negated group followed by a condition: lit=false, watched=false, audible=true", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if it is not the case that",
    "        the beacon is lit",
    "        and the beacon is watched",
    "    and the beacon is audible.",
    "hill is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","hill is noticed."]),
])

conformance("rule negated group followed by a condition: lit=false, watched=true, audible=false", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if it is not the case that",
    "        the beacon is lit",
    "        and the beacon is watched",
    "    and the beacon is audible.",
    "hill is watched.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("rule negated group followed by a condition: lit=false, watched=true, audible=true", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if it is not the case that",
    "        the beacon is lit",
    "        and the beacon is watched",
    "    and the beacon is audible.",
    "hill is watched.",
    "hill is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","hill is noticed."]),
])

conformance("rule negated group followed by a condition: lit=true, watched=false, audible=false", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if it is not the case that",
    "        the beacon is lit",
    "        and the beacon is watched",
    "    and the beacon is audible.",
    "hill is lit.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("rule negated group followed by a condition: lit=true, watched=false, audible=true", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if it is not the case that",
    "        the beacon is lit",
    "        and the beacon is watched",
    "    and the beacon is audible.",
    "hill is lit.",
    "hill is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","hill is noticed."]),
])

conformance("rule negated group followed by a condition: lit=true, watched=true, audible=false", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if it is not the case that",
    "        the beacon is lit",
    "        and the beacon is watched",
    "    and the beacon is audible.",
    "hill is lit.",
    "hill is watched.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("rule negated group followed by a condition: lit=true, watched=true, audible=true", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a beacon* is lit, *a beacon* is watched, *a beacon* is audible, *a beacon* is noticed.",
    "the knowledge base test includes:",
    "a beacon is noticed",
    "    if it is not the case that",
    "        the beacon is lit",
    "        and the beacon is watched",
    "    and the beacon is audible.",
    "hill is lit.",
    "hill is watched.",
    "hill is audible.",
    "query q is: hill is noticed.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("universal: tern nests=false, tern tagged=false, gull tagged=false", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a bird* nests, *a bird* is tagged. all nests are marked.",
    "the knowledge base test includes:",
    "all nests are marked if for all cases in which a bird nests it is the case that the bird is tagged.",
    "gull nests.",
    "query q is: all nests are marked.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("universal: tern nests=false, tern tagged=false, gull tagged=true", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a bird* nests, *a bird* is tagged. all nests are marked.",
    "the knowledge base test includes:",
    "all nests are marked if for all cases in which a bird nests it is the case that the bird is tagged.",
    "gull nests.",
    "gull is tagged.",
    "query q is: all nests are marked.",
  ]),
  stderr("empty"),
  stdout(["% query q","all nests are marked."]),
])

conformance("universal: tern nests=false, tern tagged=true, gull tagged=false", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a bird* nests, *a bird* is tagged. all nests are marked.",
    "the knowledge base test includes:",
    "all nests are marked if for all cases in which a bird nests it is the case that the bird is tagged.",
    "gull nests.",
    "tern is tagged.",
    "query q is: all nests are marked.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("universal: tern nests=false, tern tagged=true, gull tagged=true", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a bird* nests, *a bird* is tagged. all nests are marked.",
    "the knowledge base test includes:",
    "all nests are marked if for all cases in which a bird nests it is the case that the bird is tagged.",
    "gull nests.",
    "tern is tagged.",
    "gull is tagged.",
    "query q is: all nests are marked.",
  ]),
  stderr("empty"),
  stdout(["% query q","all nests are marked."]),
])

conformance("universal: tern nests=true, tern tagged=false, gull tagged=false", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a bird* nests, *a bird* is tagged. all nests are marked.",
    "the knowledge base test includes:",
    "all nests are marked if for all cases in which a bird nests it is the case that the bird is tagged.",
    "gull nests.",
    "tern nests.",
    "query q is: all nests are marked.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("universal: tern nests=true, tern tagged=false, gull tagged=true", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a bird* nests, *a bird* is tagged. all nests are marked.",
    "the knowledge base test includes:",
    "all nests are marked if for all cases in which a bird nests it is the case that the bird is tagged.",
    "gull nests.",
    "tern nests.",
    "gull is tagged.",
    "query q is: all nests are marked.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("universal: tern nests=true, tern tagged=true, gull tagged=false", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a bird* nests, *a bird* is tagged. all nests are marked.",
    "the knowledge base test includes:",
    "all nests are marked if for all cases in which a bird nests it is the case that the bird is tagged.",
    "gull nests.",
    "tern nests.",
    "tern is tagged.",
    "query q is: all nests are marked.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("universal: tern nests=true, tern tagged=true, gull tagged=true", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a bird* nests, *a bird* is tagged. all nests are marked.",
    "the knowledge base test includes:",
    "all nests are marked if for all cases in which a bird nests it is the case that the bird is tagged.",
    "gull nests.",
    "tern nests.",
    "tern is tagged.",
    "gull is tagged.",
    "query q is: all nests are marked.",
  ]),
  stderr("empty"),
  stdout(["% query q","all nests are marked."]),
])

conformance("ontology class selection: an object", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: the register is ready.",
    "the knowledge base test includes:",
    "the ontology is:",
    "    a tern is a seabird.",
    "    a seabird is an animal.",
    "    an animal is an object.",
    "the knowledge base test includes: tern is a tern.",
    "query q is: tern is an object.",
  ]),
  stderr("empty"),
  stdout(["% query q","tern is an object."]),
])

conformance("ontology class selection: a seabird", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: the register is ready.",
    "the knowledge base test includes:",
    "the ontology is:",
    "    a tern is a seabird.",
    "    a seabird is an animal.",
    "    an animal is an object.",
    "the knowledge base test includes: tern is a tern.",
    "query q is: tern is a seabird.",
  ]),
  stderr("empty"),
  stdout(["% query q","tern is a seabird."]),
])

conformance("ontology class selection: an animal", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: the register is ready.",
    "the knowledge base test includes:",
    "the ontology is:",
    "    a tern is a seabird.",
    "    a seabird is an animal.",
    "    an animal is an object.",
    "the knowledge base test includes: tern is a tern.",
    "query q is: tern is an animal.",
  ]),
  stderr("empty"),
  stdout(["% query q","tern is an animal."]),
])

conformance("ontology class selection: a shorebird", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: the register is ready.",
    "the knowledge base test includes:",
    "the ontology is:",
    "    a tern is a seabird.",
    "    a seabird is an animal.",
    "    an animal is an object.",
    "the knowledge base test includes: tern is a tern.",
    "query q is: tern is a shorebird.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("ontology class selection: a plant", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: the register is ready.",
    "the knowledge base test includes:",
    "the ontology is:",
    "    a tern is a seabird.",
    "    a seabird is an animal.",
    "    an animal is an object.",
    "the knowledge base test includes: tern is a tern.",
    "query q is: tern is a plant.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("aggregate sum: empty", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the sum of each W such that a box holds W.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("aggregate count: empty", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the count of each W such that a box holds W.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("aggregate min: empty", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the min of each W such that a box holds W.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("aggregate minimum: empty", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the minimum of each W such that a box holds W.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("aggregate max: empty", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the max of each W such that a box holds W.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("aggregate maximum: empty", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the maximum of each W such that a box holds W.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("aggregate average: empty", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the average of each W such that a box holds W.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("aggregate list: empty", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the list of each W such that a box holds W.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is []."]),
])

conformance("aggregate sum: one zero", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the sum of each W such that a box holds W.",
    "box1 holds 0.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("aggregate count: one zero", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the count of each W such that a box holds W.",
    "box1 holds 0.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 1."]),
])

conformance("aggregate min: one zero", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the min of each W such that a box holds W.",
    "box1 holds 0.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("aggregate minimum: one zero", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the minimum of each W such that a box holds W.",
    "box1 holds 0.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("aggregate max: one zero", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the max of each W such that a box holds W.",
    "box1 holds 0.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("aggregate maximum: one zero", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the maximum of each W such that a box holds W.",
    "box1 holds 0.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("aggregate average: one zero", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the average of each W such that a box holds W.",
    "box1 holds 0.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("aggregate list: one zero", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the list of each W such that a box holds W.",
    "box1 holds 0.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is [0]."]),
])

conformance("aggregate sum: one negative value", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the sum of each W such that a box holds W.",
    "box1 holds -4.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -4."]),
])

conformance("aggregate count: one negative value", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the count of each W such that a box holds W.",
    "box1 holds -4.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 1."]),
])

conformance("aggregate min: one negative value", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the min of each W such that a box holds W.",
    "box1 holds -4.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -4."]),
])

conformance("aggregate minimum: one negative value", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the minimum of each W such that a box holds W.",
    "box1 holds -4.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -4."]),
])

conformance("aggregate max: one negative value", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the max of each W such that a box holds W.",
    "box1 holds -4.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -4."]),
])

conformance("aggregate maximum: one negative value", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the maximum of each W such that a box holds W.",
    "box1 holds -4.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -4."]),
])

conformance("aggregate average: one negative value", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the average of each W such that a box holds W.",
    "box1 holds -4.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -4."]),
])

conformance("aggregate list: one negative value", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the list of each W such that a box holds W.",
    "box1 holds -4.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is [-4]."]),
])

conformance("aggregate sum: repeated unordered values", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the sum of each W such that a box holds W.",
    "box1 holds 9.",
    "box2 holds 2.",
    "box3 holds 9.",
    "box4 holds 0.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 20."]),
])

conformance("aggregate count: repeated unordered values", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the count of each W such that a box holds W.",
    "box1 holds 9.",
    "box2 holds 2.",
    "box3 holds 9.",
    "box4 holds 0.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 4."]),
])

conformance("aggregate min: repeated unordered values", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the min of each W such that a box holds W.",
    "box1 holds 9.",
    "box2 holds 2.",
    "box3 holds 9.",
    "box4 holds 0.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("aggregate minimum: repeated unordered values", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the minimum of each W such that a box holds W.",
    "box1 holds 9.",
    "box2 holds 2.",
    "box3 holds 9.",
    "box4 holds 0.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("aggregate max: repeated unordered values", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the max of each W such that a box holds W.",
    "box1 holds 9.",
    "box2 holds 2.",
    "box3 holds 9.",
    "box4 holds 0.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 9."]),
])

conformance("aggregate maximum: repeated unordered values", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the maximum of each W such that a box holds W.",
    "box1 holds 9.",
    "box2 holds 2.",
    "box3 holds 9.",
    "box4 holds 0.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 9."]),
])

conformance("aggregate average: repeated unordered values", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the average of each W such that a box holds W.",
    "box1 holds 9.",
    "box2 holds 2.",
    "box3 holds 9.",
    "box4 holds 0.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 5."]),
])

conformance("aggregate list: repeated unordered values", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the list of each W such that a box holds W.",
    "box1 holds 9.",
    "box2 holds 2.",
    "box3 holds 9.",
    "box4 holds 0.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is [9, 2, 9, 0]."]),
])

conformance("aggregate sum: signed values cancelling", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the sum of each W such that a box holds W.",
    "box1 holds 2.",
    "box2 holds -2.",
    "box3 holds 4.",
    "box4 holds -4.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("aggregate count: signed values cancelling", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the count of each W such that a box holds W.",
    "box1 holds 2.",
    "box2 holds -2.",
    "box3 holds 4.",
    "box4 holds -4.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 4."]),
])

conformance("aggregate min: signed values cancelling", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the min of each W such that a box holds W.",
    "box1 holds 2.",
    "box2 holds -2.",
    "box3 holds 4.",
    "box4 holds -4.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -4."]),
])

conformance("aggregate minimum: signed values cancelling", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the minimum of each W such that a box holds W.",
    "box1 holds 2.",
    "box2 holds -2.",
    "box3 holds 4.",
    "box4 holds -4.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -4."]),
])

conformance("aggregate max: signed values cancelling", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the max of each W such that a box holds W.",
    "box1 holds 2.",
    "box2 holds -2.",
    "box3 holds 4.",
    "box4 holds -4.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 4."]),
])

conformance("aggregate maximum: signed values cancelling", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the maximum of each W such that a box holds W.",
    "box1 holds 2.",
    "box2 holds -2.",
    "box3 holds 4.",
    "box4 holds -4.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 4."]),
])

conformance("aggregate average: signed values cancelling", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the average of each W such that a box holds W.",
    "box1 holds 2.",
    "box2 holds -2.",
    "box3 holds 4.",
    "box4 holds -4.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("aggregate list: signed values cancelling", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the list of each W such that a box holds W.",
    "box1 holds 2.",
    "box2 holds -2.",
    "box3 holds 4.",
    "box4 holds -4.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is [2, -2, 4, -4]."]),
])

conformance("aggregate sum: fractional mean", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the sum of each W such that a box holds W.",
    "box1 holds 1.",
    "box2 holds 2.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 3."]),
])

conformance("aggregate count: fractional mean", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the count of each W such that a box holds W.",
    "box1 holds 1.",
    "box2 holds 2.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 2."]),
])

conformance("aggregate min: fractional mean", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the min of each W such that a box holds W.",
    "box1 holds 1.",
    "box2 holds 2.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 1."]),
])

conformance("aggregate minimum: fractional mean", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the minimum of each W such that a box holds W.",
    "box1 holds 1.",
    "box2 holds 2.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 1."]),
])

conformance("aggregate max: fractional mean", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the max of each W such that a box holds W.",
    "box1 holds 1.",
    "box2 holds 2.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 2."]),
])

conformance("aggregate maximum: fractional mean", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the maximum of each W such that a box holds W.",
    "box1 holds 1.",
    "box2 holds 2.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 2."]),
])

conformance("aggregate average: fractional mean", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the average of each W such that a box holds W.",
    "box1 holds 1.",
    "box2 holds 2.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 1.5."]),
])

conformance("aggregate list: fractional mean", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the list of each W such that a box holds W.",
    "box1 holds 1.",
    "box2 holds 2.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is [1, 2]."]),
])

conformance("aggregate sum: all negative values", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the sum of each W such that a box holds W.",
    "box1 holds -7.",
    "box2 holds -3.",
    "box3 holds -5.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -15."]),
])

conformance("aggregate count: all negative values", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the count of each W such that a box holds W.",
    "box1 holds -7.",
    "box2 holds -3.",
    "box3 holds -5.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 3."]),
])

conformance("aggregate min: all negative values", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the min of each W such that a box holds W.",
    "box1 holds -7.",
    "box2 holds -3.",
    "box3 holds -5.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -7."]),
])

conformance("aggregate minimum: all negative values", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the minimum of each W such that a box holds W.",
    "box1 holds -7.",
    "box2 holds -3.",
    "box3 holds -5.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -7."]),
])

conformance("aggregate max: all negative values", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the max of each W such that a box holds W.",
    "box1 holds -7.",
    "box2 holds -3.",
    "box3 holds -5.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -3."]),
])

conformance("aggregate maximum: all negative values", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the maximum of each W such that a box holds W.",
    "box1 holds -7.",
    "box2 holds -3.",
    "box3 holds -5.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -3."]),
])

conformance("aggregate average: all negative values", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the average of each W such that a box holds W.",
    "box1 holds -7.",
    "box2 holds -3.",
    "box3 holds -5.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -5."]),
])

conformance("aggregate list: all negative values", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the list of each W such that a box holds W.",
    "box1 holds -7.",
    "box2 holds -3.",
    "box3 holds -5.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is [-7, -3, -5]."]),
])

conformance("aggregate sum: values that reach the same minimum", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the sum of each W such that a box holds W.",
    "box1 holds 8.",
    "box2 holds 0.",
    "box3 holds 0.",
    "box4 holds 0.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 8."]),
])

conformance("aggregate count: values that reach the same minimum", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the count of each W such that a box holds W.",
    "box1 holds 8.",
    "box2 holds 0.",
    "box3 holds 0.",
    "box4 holds 0.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 4."]),
])

conformance("aggregate min: values that reach the same minimum", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the min of each W such that a box holds W.",
    "box1 holds 8.",
    "box2 holds 0.",
    "box3 holds 0.",
    "box4 holds 0.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("aggregate minimum: values that reach the same minimum", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the minimum of each W such that a box holds W.",
    "box1 holds 8.",
    "box2 holds 0.",
    "box3 holds 0.",
    "box4 holds 0.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("aggregate max: values that reach the same minimum", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the max of each W such that a box holds W.",
    "box1 holds 8.",
    "box2 holds 0.",
    "box3 holds 0.",
    "box4 holds 0.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 8."]),
])

conformance("aggregate maximum: values that reach the same minimum", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the maximum of each W such that a box holds W.",
    "box1 holds 8.",
    "box2 holds 0.",
    "box3 holds 0.",
    "box4 holds 0.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 8."]),
])

conformance("aggregate average: values that reach the same minimum", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the average of each W such that a box holds W.",
    "box1 holds 8.",
    "box2 holds 0.",
    "box3 holds 0.",
    "box4 holds 0.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 2."]),
])

conformance("aggregate list: values that reach the same minimum", [
  spec("LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* holds *a weight*. the result is *a value*.",
    "the knowledge base test includes:",
    "the result is a total if the total is the list of each W such that a box holds W.",
    "box1 holds 8.",
    "box2 holds 0.",
    "box3 holds 0.",
    "box4 holds 0.",
    "query q is: the result is which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is [8, 0, 0, 0]."]),
])

conformance("reject missing universal consequent", [
  spec("LE-SPEC.5"),
  args("program.le"),
  exit(1),
  file("program.le", [
    "the templates are: the rule holds. *a bird* nests.",
    "the knowledge base test includes: the rule holds if for all cases in which a bird nests.",
  ]),
  stderr("nonempty"),
  stdout([]),
])
