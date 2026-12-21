// LS-SPEC 24. Selective disclosure.

conformance("Selective disclosure: reject a misspelled disclosure policy", [
  spec("LS-SPEC.24.1"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Fact\",\"then\":{\"call\":\"ok\",\"args\":[\"ana\"]}},{\"@type\":\"Present\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"neverShow\":[\"income\"]}]}"]),
  exit(1),
  stdout([]),
  stderr("nonempty")
])

conformance("Selective disclosure: one credential cannot describe two holders", [
  spec("LS-SPEC.24.3"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Fact\",\"then\":{\"call\":\"ok\",\"args\":[\"ana\"]}},{\"@type\":\"Fact\",\"then\":{\"call\":\"ok\",\"args\":[\"bob\"]}},{\"@type\":\"Issue\",\"issuer\":\"city\",\"seed\":\"public demo\"}]}"]),
  exit(1),
  stdout([]),
  stderr("nonempty")
])

conformance("Selective disclosure: a holder needs evidence for the ground query", [
  spec("LS-SPEC.24.4"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Present\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}]}]}"]),
  exit(1),
  stdout([]),
  stderr("nonempty")
])

conformance("Selective disclosure: public fact yields a step with no credentials", [
  spec("LS-SPEC.24.5, LS-SPEC.24.2"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Fact\",\"then\":{\"call\":\"ok\",\"args\":[\"ana\"]}},{\"@type\":\"Present\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}]}]}"]),
  stdout_json(["{\"@type\":\"Presentation\",\"conclusion\":\"ok('ana')\",\"rules\":\"fc69f436f1b66b9142ff27a1eeb1ed932d73ab90089228a7a0c2fbba500bac25\",\"nonce\":\"\",\"credentials\":[],\"claims\":[],\"steps\":[{\"rule\":0,\"body\":[]}],\"root\":{\"step\":0},\"comparisons\":[]}"])
])

conformance("Selective disclosure: a public derivation checks against the requested query", [
  spec("LS-SPEC.24.8"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Fact\",\"then\":{\"call\":\"ok\",\"args\":[\"ana\"]}},{\"@type\":\"Verify\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"trust\":[]}]}"]),
  args("--check-proof evidence.json program.jsonld"),
  file("evidence.json", ["{\"@type\":\"Presentation\",\"conclusion\":\"ok('ana')\",\"rules\":\"fc69f436f1b66b9142ff27a1eeb1ed932d73ab90089228a7a0c2fbba500bac25\",\"nonce\":\"\",\"credentials\":[],\"claims\":[],\"steps\":[{\"rule\":0,\"body\":[]}],\"root\":{\"step\":0},\"comparisons\":[]}"]),
  stdout("nonempty"),
  stderr("empty")
])

conformance("Selective disclosure: a different nonce rejects the same steps", [
  spec("LS-SPEC.24.8"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Fact\",\"then\":{\"call\":\"ok\",\"args\":[\"ana\"]}},{\"@type\":\"Verify\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"trust\":[],\"nonce\":\"new\"}]}"]),
  args("--check-proof evidence.json program.jsonld"),
  file("evidence.json", ["{\"@type\":\"Presentation\",\"conclusion\":\"ok('ana')\",\"rules\":\"fc69f436f1b66b9142ff27a1eeb1ed932d73ab90089228a7a0c2fbba500bac25\",\"nonce\":\"\",\"credentials\":[],\"claims\":[],\"steps\":[{\"rule\":0,\"body\":[]}],\"root\":{\"step\":0},\"comparisons\":[]}"]),
  exit(2),
  stdout("nonempty")
])

conformance("Selective disclosure: an unneeded comparison is rejected", [
  spec("LS-SPEC.24.8"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Fact\",\"then\":{\"call\":\"ok\",\"args\":[\"ana\"]}},{\"@type\":\"Verify\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"trust\":[]}]}"]),
  args("--check-proof evidence.json program.jsonld"),
  file("evidence.json", ["{\"@type\":\"Presentation\",\"conclusion\":\"ok('ana')\",\"rules\":\"fc69f436f1b66b9142ff27a1eeb1ed932d73ab90089228a7a0c2fbba500bac25\",\"nonce\":\"\",\"credentials\":[],\"claims\":[],\"steps\":[{\"rule\":0,\"body\":[]}],\"root\":{\"step\":0},\"comparisons\":[{}]}"]),
  exit(2),
  stdout("nonempty")
])
