// LS-SPEC 24. Veil, the optional LS disclosure profile.

conformance("Veil: reject a misspelled disclosure policy", [
  spec("LS-SPEC.24.1"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"veil\":{\"role\":\"holder\",\"neverShow\":[\"income\"]},\"statements\":[{\"@type\":\"Fact\",\"then\":{\"call\":\"ok\",\"args\":[\"ana\"]}},{\"@type\":\"Query\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"then\":{\"call\":\"ok\",\"args\":[\"ana\"]}}]}"]),
  exit(1),
  stdout([]),
  stderr("nonempty")
])

conformance("Veil: one credential cannot describe two holders", [
  spec("LS-SPEC.24.3"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"veil\":{\"role\":\"issuer\",\"issuer\":\"city\",\"seed\":\"public demo\"},\"statements\":[{\"@type\":\"Fact\",\"then\":{\"call\":\"ok\",\"args\":[\"ana\"]}},{\"@type\":\"Fact\",\"then\":{\"call\":\"ok\",\"args\":[\"bob\"]}}]}"]),
  exit(1),
  stdout([]),
  stderr("nonempty")
])

conformance("Veil: a holder needs evidence for the ground query", [
  spec("LS-SPEC.24.4"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"veil\":{\"role\":\"holder\"},\"statements\":[{\"@type\":\"Query\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"then\":{\"call\":\"ok\",\"args\":[\"ana\"]}}]}"]),
  exit(1),
  stdout([]),
  stderr("nonempty")
])

conformance("Veil: public fact yields a step with no credentials", [
  spec("LS-SPEC.24.5, LS-SPEC.24.2"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"veil\":{\"role\":\"holder\"},\"statements\":[{\"@type\":\"Fact\",\"then\":{\"call\":\"ok\",\"args\":[\"ana\"]}},{\"@type\":\"Query\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"then\":{\"call\":\"ok\",\"args\":[\"ana\"]}}]}"]),
  stdout_json(["{\"@type\":\"VeilPresentation\",\"conclusion\":\"ok('ana')\",\"rules\":\"a7fb213c163bf780ef441df8cc77c3082bc854245d60461e5d13491975ba2c3b\",\"nonce\":\"\",\"credentials\":[],\"claims\":[],\"steps\":[{\"rule\":0,\"body\":[]}],\"root\":{\"step\":0},\"comparisons\":[]}"])
])

conformance("Veil: a public derivation checks against the requested query", [
  spec("LS-SPEC.24.8"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"veil\":{\"role\":\"verifier\",\"trust\":[]},\"statements\":[{\"@type\":\"Fact\",\"then\":{\"call\":\"ok\",\"args\":[\"ana\"]}},{\"@type\":\"Query\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"then\":{\"call\":\"ok\",\"args\":[\"ana\"]}}]}"]),
  args("--check-proof evidence.json program.jsonld"),
  file("evidence.json", ["{\"@type\":\"VeilPresentation\",\"conclusion\":\"ok('ana')\",\"rules\":\"a7fb213c163bf780ef441df8cc77c3082bc854245d60461e5d13491975ba2c3b\",\"nonce\":\"\",\"credentials\":[],\"claims\":[],\"steps\":[{\"rule\":0,\"body\":[]}],\"root\":{\"step\":0},\"comparisons\":[]}"]),
  stdout("nonempty"),
  stderr("empty")
])

conformance("Veil: a different nonce rejects the same steps", [
  spec("LS-SPEC.24.8"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"veil\":{\"role\":\"verifier\",\"trust\":[],\"nonce\":\"new\"},\"statements\":[{\"@type\":\"Fact\",\"then\":{\"call\":\"ok\",\"args\":[\"ana\"]}},{\"@type\":\"Query\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"then\":{\"call\":\"ok\",\"args\":[\"ana\"]}}]}"]),
  args("--check-proof evidence.json program.jsonld"),
  file("evidence.json", ["{\"@type\":\"VeilPresentation\",\"conclusion\":\"ok('ana')\",\"rules\":\"a7fb213c163bf780ef441df8cc77c3082bc854245d60461e5d13491975ba2c3b\",\"nonce\":\"\",\"credentials\":[],\"claims\":[],\"steps\":[{\"rule\":0,\"body\":[]}],\"root\":{\"step\":0},\"comparisons\":[]}"]),
  exit(2),
  stdout("nonempty")
])

conformance("Veil: an unneeded comparison is rejected", [
  spec("LS-SPEC.24.8"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"veil\":{\"role\":\"verifier\",\"trust\":[]},\"statements\":[{\"@type\":\"Fact\",\"then\":{\"call\":\"ok\",\"args\":[\"ana\"]}},{\"@type\":\"Query\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"then\":{\"call\":\"ok\",\"args\":[\"ana\"]}}]}"]),
  args("--check-proof evidence.json program.jsonld"),
  file("evidence.json", ["{\"@type\":\"VeilPresentation\",\"conclusion\":\"ok('ana')\",\"rules\":\"a7fb213c163bf780ef441df8cc77c3082bc854245d60461e5d13491975ba2c3b\",\"nonce\":\"\",\"credentials\":[],\"claims\":[],\"steps\":[{\"rule\":0,\"body\":[]}],\"root\":{\"step\":0},\"comparisons\":[{}]}"]),
  exit(2),
  stdout("nonempty")
])
