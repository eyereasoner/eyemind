// LS-SPEC 24. Selective disclosure.

conformance("Selective disclosure: reject a misspelled disclosure policy", [
  spec("LS-SPEC.24.1"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Fact\",\"then\":{\"call\":\"ok\",\"args\":[\"ana\"]}},{\"@type\":\"Present\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"audience\":\"desk\",\"nonce\":\"n1\",\"neverShow\":[\"income\"]}]}"]),
  exit(1),
  stdout([]),
  stderr("nonempty")
])

conformance("Selective disclosure: a request needs a nonce", [
  spec("LS-SPEC.24.1"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Fact\",\"then\":{\"call\":\"ok\",\"args\":[\"ana\"]}},{\"@type\":\"Present\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"audience\":\"desk\"}]}"]),
  exit(1),
  stdout([]),
  stderr("nonempty")
])

conformance("Selective disclosure: a request needs an audience", [
  spec("LS-SPEC.24.1"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Fact\",\"then\":{\"call\":\"ok\",\"args\":[\"ana\"]}},{\"@type\":\"Present\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"audience\":\"\",\"nonce\":\"n1\"}]}"]),
  exit(1),
  stdout([]),
  stderr("nonempty")
])

conformance("Selective disclosure: an instant exists in the calendar", [
  spec("LS-SPEC.24.1"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Fact\",\"then\":{\"call\":\"ok\",\"args\":[\"ana\"]}},{\"@type\":\"Issue\",\"issuer\":\"city\",\"seed\":\"public demo\",\"holderKey\":\"6c8d3c120cacf033c61a25d71f260c14c49d86c3f4f433bb8762a102973403ae\",\"validFrom\":\"2026-12-01T00:00:00Z\",\"validUntil\":\"2027-02-30T00:00:00Z\"}]}"]),
  exit(1),
  stdout([]),
  stderr("nonempty")
])

conformance("Selective disclosure: a period does not end before it begins", [
  spec("LS-SPEC.24.1"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Fact\",\"then\":{\"call\":\"ok\",\"args\":[\"ana\"]}},{\"@type\":\"Issue\",\"issuer\":\"city\",\"seed\":\"public demo\",\"holderKey\":\"6c8d3c120cacf033c61a25d71f260c14c49d86c3f4f433bb8762a102973403ae\",\"validFrom\":\"2026-12-01T00:00:00Z\",\"validUntil\":\"2026-11-30T00:00:00Z\"}]}"]),
  exit(1),
  stdout([]),
  stderr("nonempty")
])

conformance("Selective disclosure: a seed and a key pair are two sources of one key", [
  spec("LS-SPEC.24.1"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Fact\",\"then\":{\"call\":\"ok\",\"args\":[\"ana\"]}},{\"@type\":\"Issue\",\"issuer\":\"city\",\"seed\":\"public demo\",\"holderKey\":\"6c8d3c120cacf033c61a25d71f260c14c49d86c3f4f433bb8762a102973403ae\",\"validFrom\":\"2026-12-01T00:00:00Z\",\"validUntil\":\"2027-11-30T23:59:59Z\"}]}"]),
  file("key.json", ["{\"@type\":\"KeyPair\",\"public\":\"6c8d3c120cacf033c61a25d71f260c14c49d86c3f4f433bb8762a102973403ae\",\"secret\":\"7c12a9a42abd38c3772457a64e1993a6f0c0eb4e6e9f6221ce32efad23707d65\"}"]),
  args("program.jsonld key.json"),
  exit(1),
  stdout([]),
  stderr("nonempty")
])

conformance("Selective disclosure: a seed gives a key pair", [
  spec("LS-SPEC.24.2"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"GenerateKey\",\"seed\":\"ana\"}]}"]),
  stdout_json(["{\"@type\":\"KeyPair\",\"public\":\"6c8d3c120cacf033c61a25d71f260c14c49d86c3f4f433bb8762a102973403ae\",\"secret\":\"7c12a9a42abd38c3772457a64e1993a6f0c0eb4e6e9f6221ce32efad23707d65\"}"])
])

conformance("Selective disclosure: a public key belongs to its secret key", [
  spec("LS-SPEC.24.2"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Present\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"audience\":\"desk\",\"nonce\":\"n1\"}]}"]),
  file("key.json", ["{\"@type\":\"KeyPair\",\"public\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\",\"secret\":\"7c12a9a42abd38c3772457a64e1993a6f0c0eb4e6e9f6221ce32efad23707d65\"}"]),
  file("credential.json", ["{\"@type\":\"Credential\",\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\",\"id\":\"a21ad6b285da469a3e6be90b46495c28\",\"holder\":\"ana\",\"holderKey\":\"6c8d3c120cacf033c61a25d71f260c14c49d86c3f4f433bb8762a102973403ae\",\"validFrom\":\"2026-12-01T00:00:00Z\",\"validUntil\":\"2027-11-30T23:59:59Z\",\"digests\":[\"6eb13185a03c0dba9962b4a354d50858d287928d5c7b9697e0cc0211f071fa3b\"],\"signature\":\"38cd86c950356f8e456d40f3a8c19f3d41ccc9701e7dea9e0e8d7429f4ef7145cd9d98b1db52e933e116f6448302fe08ba8f56e050ea3ef35b7f71a36fc5e604\",\"claims\":[{\"claim\":\"ok('ana')\",\"form\":\"ok('ana')\",\"salt\":\"d721e0b7cfe98343bf8b61b4a3981bb2\",\"openings\":[]}]}"]),
  args("program.jsonld key.json credential.json"),
  exit(1),
  stdout([]),
  stderr("nonempty")
])

conformance("Selective disclosure: one credential cannot describe two holders", [
  spec("LS-SPEC.24.3"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Fact\",\"then\":{\"call\":\"ok\",\"args\":[\"ana\"]}},{\"@type\":\"Fact\",\"then\":{\"call\":\"ok\",\"args\":[\"bob\"]}},{\"@type\":\"Issue\",\"issuer\":\"city\",\"seed\":\"public demo\",\"holderKey\":\"6c8d3c120cacf033c61a25d71f260c14c49d86c3f4f433bb8762a102973403ae\",\"validFrom\":\"2026-12-01T00:00:00Z\",\"validUntil\":\"2027-11-30T23:59:59Z\"}]}"]),
  exit(1),
  stdout([]),
  stderr("nonempty")
])

conformance("Selective disclosure: the identity is no holder key", [
  spec("LS-SPEC.24.3, LS-SPEC.24.2"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Fact\",\"then\":{\"call\":\"ok\",\"args\":[\"ana\"]}},{\"@type\":\"Issue\",\"issuer\":\"city\",\"seed\":\"public demo\",\"holderKey\":\"0100000000000000000000000000000000000000000000000000000000000000\",\"validFrom\":\"2026-12-01T00:00:00Z\",\"validUntil\":\"2027-11-30T23:59:59Z\"}]}"]),
  exit(1),
  stdout([]),
  stderr("nonempty")
])

conformance("Selective disclosure: a seed gives a reproducible credential", [
  spec("LS-SPEC.24.3"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Fact\",\"then\":{\"call\":\"ok\",\"args\":[\"ana\"]}},{\"@type\":\"Issue\",\"issuer\":\"city\",\"seed\":\"public demo\",\"holderKey\":\"6c8d3c120cacf033c61a25d71f260c14c49d86c3f4f433bb8762a102973403ae\",\"validFrom\":\"2026-12-01T00:00:00Z\",\"validUntil\":\"2027-11-30T23:59:59Z\"}]}"]),
  stdout_json(["{\"@type\":\"Credential\",\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\",\"id\":\"a21ad6b285da469a3e6be90b46495c28\",\"holder\":\"ana\",\"holderKey\":\"6c8d3c120cacf033c61a25d71f260c14c49d86c3f4f433bb8762a102973403ae\",\"validFrom\":\"2026-12-01T00:00:00Z\",\"validUntil\":\"2027-11-30T23:59:59Z\",\"digests\":[\"6eb13185a03c0dba9962b4a354d50858d287928d5c7b9697e0cc0211f071fa3b\"],\"signature\":\"38cd86c950356f8e456d40f3a8c19f3d41ccc9701e7dea9e0e8d7429f4ef7145cd9d98b1db52e933e116f6448302fe08ba8f56e050ea3ef35b7f71a36fc5e604\",\"claims\":[{\"claim\":\"ok('ana')\",\"form\":\"ok('ana')\",\"salt\":\"d721e0b7cfe98343bf8b61b4a3981bb2\",\"openings\":[]}]}"])
])

conformance("Selective disclosure: a holder needs evidence for the ground query", [
  spec("LS-SPEC.24.4"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Present\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"audience\":\"desk\",\"nonce\":\"n1\"}]}"]),
  exit(1),
  stdout([]),
  stderr("nonempty")
])

conformance("Selective disclosure: a holder uses only credentials bound to its key", [
  spec("LS-SPEC.24.4"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Present\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"audience\":\"desk\",\"nonce\":\"n1\",\"seed\":\"bob\",\"at\":\"2026-12-21T12:00:00Z\"}]}"]),
  file("credential.json", ["{\"@type\":\"Credential\",\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\",\"id\":\"a21ad6b285da469a3e6be90b46495c28\",\"holder\":\"ana\",\"holderKey\":\"6c8d3c120cacf033c61a25d71f260c14c49d86c3f4f433bb8762a102973403ae\",\"validFrom\":\"2026-12-01T00:00:00Z\",\"validUntil\":\"2027-11-30T23:59:59Z\",\"digests\":[\"6eb13185a03c0dba9962b4a354d50858d287928d5c7b9697e0cc0211f071fa3b\"],\"signature\":\"38cd86c950356f8e456d40f3a8c19f3d41ccc9701e7dea9e0e8d7429f4ef7145cd9d98b1db52e933e116f6448302fe08ba8f56e050ea3ef35b7f71a36fc5e604\",\"claims\":[{\"claim\":\"ok('ana')\",\"form\":\"ok('ana')\",\"salt\":\"d721e0b7cfe98343bf8b61b4a3981bb2\",\"openings\":[]}]}"]),
  args("program.jsonld credential.json"),
  exit(1),
  stdout([]),
  stderr("nonempty")
])

conformance("Selective disclosure: a holder leaves out a lapsed credential", [
  spec("LS-SPEC.24.4"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Present\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"audience\":\"desk\",\"nonce\":\"n1\",\"seed\":\"ana\",\"at\":\"2028-01-01T00:00:00Z\"}]}"]),
  file("credential.json", ["{\"@type\":\"Credential\",\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\",\"id\":\"a21ad6b285da469a3e6be90b46495c28\",\"holder\":\"ana\",\"holderKey\":\"6c8d3c120cacf033c61a25d71f260c14c49d86c3f4f433bb8762a102973403ae\",\"validFrom\":\"2026-12-01T00:00:00Z\",\"validUntil\":\"2027-11-30T23:59:59Z\",\"digests\":[\"6eb13185a03c0dba9962b4a354d50858d287928d5c7b9697e0cc0211f071fa3b\"],\"signature\":\"38cd86c950356f8e456d40f3a8c19f3d41ccc9701e7dea9e0e8d7429f4ef7145cd9d98b1db52e933e116f6448302fe08ba8f56e050ea3ef35b7f71a36fc5e604\",\"claims\":[{\"claim\":\"ok('ana')\",\"form\":\"ok('ana')\",\"salt\":\"d721e0b7cfe98343bf8b61b4a3981bb2\",\"openings\":[]}]}"]),
  args("program.jsonld credential.json"),
  exit(1),
  stdout([]),
  stderr("nonempty")
])

conformance("Selective disclosure: public fact yields a step with no credentials", [
  spec("LS-SPEC.24.5, LS-SPEC.24.2"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Fact\",\"then\":{\"call\":\"ok\",\"args\":[\"ana\"]}},{\"@type\":\"Present\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"audience\":\"desk\",\"nonce\":\"n1\"}]}"]),
  stdout_json(["{\"@type\":\"Presentation\",\"conclusion\":\"ok('ana')\",\"rules\":\"fc69f436f1b66b9142ff27a1eeb1ed932d73ab90089228a7a0c2fbba500bac25\",\"audience\":\"desk\",\"nonce\":\"n1\",\"credentials\":[],\"claims\":[],\"steps\":[{\"rule\":0,\"body\":[]}],\"root\":{\"step\":0},\"comparisons\":[]}"])
])

conformance("Selective disclosure: a holder signs its presentation", [
  spec("LS-SPEC.24.5"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Present\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"audience\":\"desk\",\"nonce\":\"n1\",\"at\":\"2026-12-21T12:00:00Z\"}]}"]),
  file("key.json", ["{\"@type\":\"KeyPair\",\"public\":\"6c8d3c120cacf033c61a25d71f260c14c49d86c3f4f433bb8762a102973403ae\",\"secret\":\"7c12a9a42abd38c3772457a64e1993a6f0c0eb4e6e9f6221ce32efad23707d65\"}"]),
  file("credential.json", ["{\"@type\":\"Credential\",\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\",\"id\":\"a21ad6b285da469a3e6be90b46495c28\",\"holder\":\"ana\",\"holderKey\":\"6c8d3c120cacf033c61a25d71f260c14c49d86c3f4f433bb8762a102973403ae\",\"validFrom\":\"2026-12-01T00:00:00Z\",\"validUntil\":\"2027-11-30T23:59:59Z\",\"digests\":[\"6eb13185a03c0dba9962b4a354d50858d287928d5c7b9697e0cc0211f071fa3b\"],\"signature\":\"38cd86c950356f8e456d40f3a8c19f3d41ccc9701e7dea9e0e8d7429f4ef7145cd9d98b1db52e933e116f6448302fe08ba8f56e050ea3ef35b7f71a36fc5e604\",\"claims\":[{\"claim\":\"ok('ana')\",\"form\":\"ok('ana')\",\"salt\":\"d721e0b7cfe98343bf8b61b4a3981bb2\",\"openings\":[]}]}"]),
  args("program.jsonld key.json credential.json"),
  stdout_json(["{\"@type\":\"Presentation\",\"conclusion\":\"ok('ana')\",\"rules\":\"76fde1c29cdb235e36790fa5a0d0865e91d3f9a1fb26f57e89f592ba12f04486\",\"audience\":\"desk\",\"nonce\":\"n1\",\"credentials\":[{\"@type\":\"Credential\",\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\",\"id\":\"a21ad6b285da469a3e6be90b46495c28\",\"holder\":\"ana\",\"holderKey\":\"6c8d3c120cacf033c61a25d71f260c14c49d86c3f4f433bb8762a102973403ae\",\"validFrom\":\"2026-12-01T00:00:00Z\",\"validUntil\":\"2027-11-30T23:59:59Z\",\"digests\":[\"6eb13185a03c0dba9962b4a354d50858d287928d5c7b9697e0cc0211f071fa3b\"],\"signature\":\"38cd86c950356f8e456d40f3a8c19f3d41ccc9701e7dea9e0e8d7429f4ef7145cd9d98b1db52e933e116f6448302fe08ba8f56e050ea3ef35b7f71a36fc5e604\"}],\"claims\":[{\"credential\":0,\"index\":0,\"salt\":\"d721e0b7cfe98343bf8b61b4a3981bb2\",\"form\":\"ok('ana')\",\"openings\":[]}],\"steps\":[],\"root\":{\"claim\":0},\"comparisons\":[],\"signature\":\"1df25e199583094d5dbfa759863dbfb6dbcba143faa526e9f5432949dd833ad524781f1411c9567b5cb4b3a0b91079bd1f62eb7fd3eda83b29fb19c65ce64d0d\"}"])
])

conformance("Selective disclosure: a public derivation checks against the requested query", [
  spec("LS-SPEC.24.8"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Fact\",\"then\":{\"call\":\"ok\",\"args\":[\"ana\"]}},{\"@type\":\"Verify\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"audience\":\"desk\",\"nonce\":\"n1\",\"at\":\"2026-12-21T12:00:00Z\",\"trust\":[]}]}"]),
  file("evidence.json", ["{\"@type\":\"Presentation\",\"conclusion\":\"ok('ana')\",\"rules\":\"fc69f436f1b66b9142ff27a1eeb1ed932d73ab90089228a7a0c2fbba500bac25\",\"audience\":\"desk\",\"nonce\":\"n1\",\"credentials\":[],\"claims\":[],\"steps\":[{\"rule\":0,\"body\":[]}],\"root\":{\"step\":0},\"comparisons\":[]}"]),
  args("--check-proof evidence.json program.jsonld"),
  stdout("nonempty"),
  stderr("empty")
])

conformance("Selective disclosure: a different nonce rejects the same steps", [
  spec("LS-SPEC.24.8"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Fact\",\"then\":{\"call\":\"ok\",\"args\":[\"ana\"]}},{\"@type\":\"Verify\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"audience\":\"desk\",\"nonce\":\"new\",\"at\":\"2026-12-21T12:00:00Z\",\"trust\":[]}]}"]),
  file("evidence.json", ["{\"@type\":\"Presentation\",\"conclusion\":\"ok('ana')\",\"rules\":\"fc69f436f1b66b9142ff27a1eeb1ed932d73ab90089228a7a0c2fbba500bac25\",\"audience\":\"desk\",\"nonce\":\"n1\",\"credentials\":[],\"claims\":[],\"steps\":[{\"rule\":0,\"body\":[]}],\"root\":{\"step\":0},\"comparisons\":[]}"]),
  args("--check-proof evidence.json program.jsonld"),
  exit(2),
  stdout("nonempty")
])

conformance("Selective disclosure: an unneeded comparison is rejected", [
  spec("LS-SPEC.24.8"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Fact\",\"then\":{\"call\":\"ok\",\"args\":[\"ana\"]}},{\"@type\":\"Verify\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"audience\":\"desk\",\"nonce\":\"n1\",\"at\":\"2026-12-21T12:00:00Z\",\"trust\":[]}]}"]),
  file("evidence.json", ["{\"@type\":\"Presentation\",\"conclusion\":\"ok('ana')\",\"rules\":\"fc69f436f1b66b9142ff27a1eeb1ed932d73ab90089228a7a0c2fbba500bac25\",\"audience\":\"desk\",\"nonce\":\"n1\",\"credentials\":[],\"claims\":[],\"steps\":[{\"rule\":0,\"body\":[]}],\"root\":{\"step\":0},\"comparisons\":[{}]}"]),
  args("--check-proof evidence.json program.jsonld"),
  exit(2),
  stdout("nonempty")
])

conformance("Selective disclosure: a presentation signed by the holder checks", [
  spec("LS-SPEC.24.8"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Verify\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"audience\":\"desk\",\"nonce\":\"n1\",\"at\":\"2026-12-21T12:00:00Z\",\"trust\":[{\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\"}]}]}"]),
  file("evidence.json", ["{\"@type\":\"Presentation\",\"conclusion\":\"ok('ana')\",\"rules\":\"76fde1c29cdb235e36790fa5a0d0865e91d3f9a1fb26f57e89f592ba12f04486\",\"audience\":\"desk\",\"nonce\":\"n1\",\"credentials\":[{\"@type\":\"Credential\",\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\",\"id\":\"a21ad6b285da469a3e6be90b46495c28\",\"holder\":\"ana\",\"holderKey\":\"6c8d3c120cacf033c61a25d71f260c14c49d86c3f4f433bb8762a102973403ae\",\"validFrom\":\"2026-12-01T00:00:00Z\",\"validUntil\":\"2027-11-30T23:59:59Z\",\"digests\":[\"6eb13185a03c0dba9962b4a354d50858d287928d5c7b9697e0cc0211f071fa3b\"],\"signature\":\"38cd86c950356f8e456d40f3a8c19f3d41ccc9701e7dea9e0e8d7429f4ef7145cd9d98b1db52e933e116f6448302fe08ba8f56e050ea3ef35b7f71a36fc5e604\"}],\"claims\":[{\"credential\":0,\"index\":0,\"salt\":\"d721e0b7cfe98343bf8b61b4a3981bb2\",\"form\":\"ok('ana')\",\"openings\":[]}],\"steps\":[],\"root\":{\"claim\":0},\"comparisons\":[],\"signature\":\"1df25e199583094d5dbfa759863dbfb6dbcba143faa526e9f5432949dd833ad524781f1411c9567b5cb4b3a0b91079bd1f62eb7fd3eda83b29fb19c65ce64d0d\"}"]),
  args("--check-proof evidence.json program.jsonld"),
  stdout("nonempty"),
  stderr("empty")
])

conformance("Selective disclosure: a rewritten nonce breaks the holder's signature", [
  spec("LS-SPEC.24.8"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Verify\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"audience\":\"desk\",\"nonce\":\"n2\",\"at\":\"2026-12-21T12:00:00Z\",\"trust\":[{\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\"}]}]}"]),
  file("evidence.json", ["{\"@type\":\"Presentation\",\"conclusion\":\"ok('ana')\",\"rules\":\"76fde1c29cdb235e36790fa5a0d0865e91d3f9a1fb26f57e89f592ba12f04486\",\"audience\":\"desk\",\"nonce\":\"n2\",\"credentials\":[{\"@type\":\"Credential\",\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\",\"id\":\"a21ad6b285da469a3e6be90b46495c28\",\"holder\":\"ana\",\"holderKey\":\"6c8d3c120cacf033c61a25d71f260c14c49d86c3f4f433bb8762a102973403ae\",\"validFrom\":\"2026-12-01T00:00:00Z\",\"validUntil\":\"2027-11-30T23:59:59Z\",\"digests\":[\"6eb13185a03c0dba9962b4a354d50858d287928d5c7b9697e0cc0211f071fa3b\"],\"signature\":\"38cd86c950356f8e456d40f3a8c19f3d41ccc9701e7dea9e0e8d7429f4ef7145cd9d98b1db52e933e116f6448302fe08ba8f56e050ea3ef35b7f71a36fc5e604\"}],\"claims\":[{\"credential\":0,\"index\":0,\"salt\":\"d721e0b7cfe98343bf8b61b4a3981bb2\",\"form\":\"ok('ana')\",\"openings\":[]}],\"steps\":[],\"root\":{\"claim\":0},\"comparisons\":[],\"signature\":\"1df25e199583094d5dbfa759863dbfb6dbcba143faa526e9f5432949dd833ad524781f1411c9567b5cb4b3a0b91079bd1f62eb7fd3eda83b29fb19c65ce64d0d\"}"]),
  args("--check-proof evidence.json program.jsonld"),
  exit(2),
  stdout("nonempty")
])

conformance("Selective disclosure: a rewritten audience breaks the holder's signature", [
  spec("LS-SPEC.24.8"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Verify\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"audience\":\"shop\",\"nonce\":\"n1\",\"at\":\"2026-12-21T12:00:00Z\",\"trust\":[{\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\"}]}]}"]),
  file("evidence.json", ["{\"@type\":\"Presentation\",\"conclusion\":\"ok('ana')\",\"rules\":\"76fde1c29cdb235e36790fa5a0d0865e91d3f9a1fb26f57e89f592ba12f04486\",\"audience\":\"shop\",\"nonce\":\"n1\",\"credentials\":[{\"@type\":\"Credential\",\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\",\"id\":\"a21ad6b285da469a3e6be90b46495c28\",\"holder\":\"ana\",\"holderKey\":\"6c8d3c120cacf033c61a25d71f260c14c49d86c3f4f433bb8762a102973403ae\",\"validFrom\":\"2026-12-01T00:00:00Z\",\"validUntil\":\"2027-11-30T23:59:59Z\",\"digests\":[\"6eb13185a03c0dba9962b4a354d50858d287928d5c7b9697e0cc0211f071fa3b\"],\"signature\":\"38cd86c950356f8e456d40f3a8c19f3d41ccc9701e7dea9e0e8d7429f4ef7145cd9d98b1db52e933e116f6448302fe08ba8f56e050ea3ef35b7f71a36fc5e604\"}],\"claims\":[{\"credential\":0,\"index\":0,\"salt\":\"d721e0b7cfe98343bf8b61b4a3981bb2\",\"form\":\"ok('ana')\",\"openings\":[]}],\"steps\":[],\"root\":{\"claim\":0},\"comparisons\":[],\"signature\":\"1df25e199583094d5dbfa759863dbfb6dbcba143faa526e9f5432949dd833ad524781f1411c9567b5cb4b3a0b91079bd1f62eb7fd3eda83b29fb19c65ce64d0d\"}"]),
  args("--check-proof evidence.json program.jsonld"),
  exit(2),
  stdout("nonempty")
])

conformance("Selective disclosure: a presentation for another audience is rejected", [
  spec("LS-SPEC.24.8"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Verify\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"audience\":\"shop\",\"nonce\":\"n1\",\"at\":\"2026-12-21T12:00:00Z\",\"trust\":[{\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\"}]}]}"]),
  file("evidence.json", ["{\"@type\":\"Presentation\",\"conclusion\":\"ok('ana')\",\"rules\":\"76fde1c29cdb235e36790fa5a0d0865e91d3f9a1fb26f57e89f592ba12f04486\",\"audience\":\"desk\",\"nonce\":\"n1\",\"credentials\":[{\"@type\":\"Credential\",\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\",\"id\":\"a21ad6b285da469a3e6be90b46495c28\",\"holder\":\"ana\",\"holderKey\":\"6c8d3c120cacf033c61a25d71f260c14c49d86c3f4f433bb8762a102973403ae\",\"validFrom\":\"2026-12-01T00:00:00Z\",\"validUntil\":\"2027-11-30T23:59:59Z\",\"digests\":[\"6eb13185a03c0dba9962b4a354d50858d287928d5c7b9697e0cc0211f071fa3b\"],\"signature\":\"38cd86c950356f8e456d40f3a8c19f3d41ccc9701e7dea9e0e8d7429f4ef7145cd9d98b1db52e933e116f6448302fe08ba8f56e050ea3ef35b7f71a36fc5e604\"}],\"claims\":[{\"credential\":0,\"index\":0,\"salt\":\"d721e0b7cfe98343bf8b61b4a3981bb2\",\"form\":\"ok('ana')\",\"openings\":[]}],\"steps\":[],\"root\":{\"claim\":0},\"comparisons\":[],\"signature\":\"1df25e199583094d5dbfa759863dbfb6dbcba143faa526e9f5432949dd833ad524781f1411c9567b5cb4b3a0b91079bd1f62eb7fd3eda83b29fb19c65ce64d0d\"}"]),
  args("--check-proof evidence.json program.jsonld"),
  exit(2),
  stdout("nonempty")
])

conformance("Selective disclosure: a presentation without the holder's signature is rejected", [
  spec("LS-SPEC.24.8"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Verify\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"audience\":\"desk\",\"nonce\":\"n1\",\"at\":\"2026-12-21T12:00:00Z\",\"trust\":[{\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\"}]}]}"]),
  file("evidence.json", ["{\"@type\":\"Presentation\",\"conclusion\":\"ok('ana')\",\"rules\":\"76fde1c29cdb235e36790fa5a0d0865e91d3f9a1fb26f57e89f592ba12f04486\",\"audience\":\"desk\",\"nonce\":\"n1\",\"credentials\":[{\"@type\":\"Credential\",\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\",\"id\":\"a21ad6b285da469a3e6be90b46495c28\",\"holder\":\"ana\",\"holderKey\":\"6c8d3c120cacf033c61a25d71f260c14c49d86c3f4f433bb8762a102973403ae\",\"validFrom\":\"2026-12-01T00:00:00Z\",\"validUntil\":\"2027-11-30T23:59:59Z\",\"digests\":[\"6eb13185a03c0dba9962b4a354d50858d287928d5c7b9697e0cc0211f071fa3b\"],\"signature\":\"38cd86c950356f8e456d40f3a8c19f3d41ccc9701e7dea9e0e8d7429f4ef7145cd9d98b1db52e933e116f6448302fe08ba8f56e050ea3ef35b7f71a36fc5e604\"}],\"claims\":[{\"credential\":0,\"index\":0,\"salt\":\"d721e0b7cfe98343bf8b61b4a3981bb2\",\"form\":\"ok('ana')\",\"openings\":[]}],\"steps\":[],\"root\":{\"claim\":0},\"comparisons\":[]}"]),
  args("--check-proof evidence.json program.jsonld"),
  exit(2),
  stdout("nonempty")
])

conformance("Selective disclosure: an added member breaks the holder's signature", [
  spec("LS-SPEC.24.5, LS-SPEC.24.8"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Verify\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"audience\":\"desk\",\"nonce\":\"n1\",\"at\":\"2026-12-21T12:00:00Z\",\"trust\":[{\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\"}]}]}"]),
  file("evidence.json", ["{\"@type\":\"Presentation\",\"conclusion\":\"ok('ana')\",\"rules\":\"76fde1c29cdb235e36790fa5a0d0865e91d3f9a1fb26f57e89f592ba12f04486\",\"audience\":\"desk\",\"nonce\":\"n1\",\"credentials\":[{\"@type\":\"Credential\",\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\",\"id\":\"a21ad6b285da469a3e6be90b46495c28\",\"holder\":\"ana\",\"holderKey\":\"6c8d3c120cacf033c61a25d71f260c14c49d86c3f4f433bb8762a102973403ae\",\"validFrom\":\"2026-12-01T00:00:00Z\",\"validUntil\":\"2027-11-30T23:59:59Z\",\"digests\":[\"6eb13185a03c0dba9962b4a354d50858d287928d5c7b9697e0cc0211f071fa3b\"],\"signature\":\"38cd86c950356f8e456d40f3a8c19f3d41ccc9701e7dea9e0e8d7429f4ef7145cd9d98b1db52e933e116f6448302fe08ba8f56e050ea3ef35b7f71a36fc5e604\"}],\"claims\":[{\"credential\":0,\"index\":0,\"salt\":\"d721e0b7cfe98343bf8b61b4a3981bb2\",\"form\":\"ok('ana')\",\"openings\":[]}],\"steps\":[],\"root\":{\"claim\":0},\"comparisons\":[],\"signature\":\"1df25e199583094d5dbfa759863dbfb6dbcba143faa526e9f5432949dd833ad524781f1411c9567b5cb4b3a0b91079bd1f62eb7fd3eda83b29fb19c65ce64d0d\",\"note\":\"x\"}"]),
  args("--check-proof evidence.json program.jsonld"),
  exit(2),
  stdout("nonempty")
])

conformance("Selective disclosure: a lapsed credential is rejected", [
  spec("LS-SPEC.24.8"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Verify\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"audience\":\"desk\",\"nonce\":\"n1\",\"at\":\"2027-12-01T00:00:00Z\",\"trust\":[{\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\"}]}]}"]),
  file("evidence.json", ["{\"@type\":\"Presentation\",\"conclusion\":\"ok('ana')\",\"rules\":\"76fde1c29cdb235e36790fa5a0d0865e91d3f9a1fb26f57e89f592ba12f04486\",\"audience\":\"desk\",\"nonce\":\"n1\",\"credentials\":[{\"@type\":\"Credential\",\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\",\"id\":\"a21ad6b285da469a3e6be90b46495c28\",\"holder\":\"ana\",\"holderKey\":\"6c8d3c120cacf033c61a25d71f260c14c49d86c3f4f433bb8762a102973403ae\",\"validFrom\":\"2026-12-01T00:00:00Z\",\"validUntil\":\"2027-11-30T23:59:59Z\",\"digests\":[\"6eb13185a03c0dba9962b4a354d50858d287928d5c7b9697e0cc0211f071fa3b\"],\"signature\":\"38cd86c950356f8e456d40f3a8c19f3d41ccc9701e7dea9e0e8d7429f4ef7145cd9d98b1db52e933e116f6448302fe08ba8f56e050ea3ef35b7f71a36fc5e604\"}],\"claims\":[{\"credential\":0,\"index\":0,\"salt\":\"d721e0b7cfe98343bf8b61b4a3981bb2\",\"form\":\"ok('ana')\",\"openings\":[]}],\"steps\":[],\"root\":{\"claim\":0},\"comparisons\":[],\"signature\":\"1df25e199583094d5dbfa759863dbfb6dbcba143faa526e9f5432949dd833ad524781f1411c9567b5cb4b3a0b91079bd1f62eb7fd3eda83b29fb19c65ce64d0d\"}"]),
  args("--check-proof evidence.json program.jsonld"),
  exit(2),
  stdout("nonempty")
])

conformance("Selective disclosure: a credential is valid through its last second", [
  spec("LS-SPEC.24.1, LS-SPEC.24.8"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Verify\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"audience\":\"desk\",\"nonce\":\"n1\",\"at\":\"2027-11-30T23:59:59Z\",\"trust\":[{\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\"}]}]}"]),
  file("evidence.json", ["{\"@type\":\"Presentation\",\"conclusion\":\"ok('ana')\",\"rules\":\"76fde1c29cdb235e36790fa5a0d0865e91d3f9a1fb26f57e89f592ba12f04486\",\"audience\":\"desk\",\"nonce\":\"n1\",\"credentials\":[{\"@type\":\"Credential\",\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\",\"id\":\"a21ad6b285da469a3e6be90b46495c28\",\"holder\":\"ana\",\"holderKey\":\"6c8d3c120cacf033c61a25d71f260c14c49d86c3f4f433bb8762a102973403ae\",\"validFrom\":\"2026-12-01T00:00:00Z\",\"validUntil\":\"2027-11-30T23:59:59Z\",\"digests\":[\"6eb13185a03c0dba9962b4a354d50858d287928d5c7b9697e0cc0211f071fa3b\"],\"signature\":\"38cd86c950356f8e456d40f3a8c19f3d41ccc9701e7dea9e0e8d7429f4ef7145cd9d98b1db52e933e116f6448302fe08ba8f56e050ea3ef35b7f71a36fc5e604\"}],\"claims\":[{\"credential\":0,\"index\":0,\"salt\":\"d721e0b7cfe98343bf8b61b4a3981bb2\",\"form\":\"ok('ana')\",\"openings\":[]}],\"steps\":[],\"root\":{\"claim\":0},\"comparisons\":[],\"signature\":\"1df25e199583094d5dbfa759863dbfb6dbcba143faa526e9f5432949dd833ad524781f1411c9567b5cb4b3a0b91079bd1f62eb7fd3eda83b29fb19c65ce64d0d\"}"]),
  args("--check-proof evidence.json program.jsonld"),
  stdout("nonempty"),
  stderr("empty")
])

conformance("Selective disclosure: an issuer signs a sorted list without duplicates", [
  spec("LS-SPEC.24.9"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Revoke\",\"issuer\":\"city\",\"seed\":\"public demo\",\"validFrom\":\"2026-12-01T00:00:00Z\",\"validUntil\":\"2027-11-30T23:59:59Z\",\"credentials\":[\"ffffffffffffffffffffffffffffffff\",\"00000000000000000000000000000000\",\"ffffffffffffffffffffffffffffffff\"]}]}"]),
  stdout_json(["{\"@type\":\"RevocationList\",\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\",\"validFrom\":\"2026-12-01T00:00:00Z\",\"validUntil\":\"2027-11-30T23:59:59Z\",\"revoked\":[\"00000000000000000000000000000000\",\"ffffffffffffffffffffffffffffffff\"],\"signature\":\"f63ae6e81087f2d03fe654b44674319f3087e47f3b56842a185cb99947e0031beab0bae9fe50b70f7036fda5517dcd531579739e80efc4206ea68d91dbe8ea02\"}"])
])

conformance("Selective disclosure: a list of other credentials revokes nothing", [
  spec("LS-SPEC.24.9"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Verify\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"audience\":\"desk\",\"nonce\":\"n1\",\"at\":\"2026-12-21T12:00:00Z\",\"trust\":[{\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\",\"revocation\":true}]}]}"]),
  file("list.json", ["{\"@type\":\"RevocationList\",\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\",\"validFrom\":\"2026-12-01T00:00:00Z\",\"validUntil\":\"2027-11-30T23:59:59Z\",\"revoked\":[\"00000000000000000000000000000000\",\"ffffffffffffffffffffffffffffffff\"],\"signature\":\"f63ae6e81087f2d03fe654b44674319f3087e47f3b56842a185cb99947e0031beab0bae9fe50b70f7036fda5517dcd531579739e80efc4206ea68d91dbe8ea02\"}"]),
  file("evidence.json", ["{\"@type\":\"Presentation\",\"conclusion\":\"ok('ana')\",\"rules\":\"76fde1c29cdb235e36790fa5a0d0865e91d3f9a1fb26f57e89f592ba12f04486\",\"audience\":\"desk\",\"nonce\":\"n1\",\"credentials\":[{\"@type\":\"Credential\",\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\",\"id\":\"a21ad6b285da469a3e6be90b46495c28\",\"holder\":\"ana\",\"holderKey\":\"6c8d3c120cacf033c61a25d71f260c14c49d86c3f4f433bb8762a102973403ae\",\"validFrom\":\"2026-12-01T00:00:00Z\",\"validUntil\":\"2027-11-30T23:59:59Z\",\"digests\":[\"6eb13185a03c0dba9962b4a354d50858d287928d5c7b9697e0cc0211f071fa3b\"],\"signature\":\"38cd86c950356f8e456d40f3a8c19f3d41ccc9701e7dea9e0e8d7429f4ef7145cd9d98b1db52e933e116f6448302fe08ba8f56e050ea3ef35b7f71a36fc5e604\"}],\"claims\":[{\"credential\":0,\"index\":0,\"salt\":\"d721e0b7cfe98343bf8b61b4a3981bb2\",\"form\":\"ok('ana')\",\"openings\":[]}],\"steps\":[],\"root\":{\"claim\":0},\"comparisons\":[],\"signature\":\"1df25e199583094d5dbfa759863dbfb6dbcba143faa526e9f5432949dd833ad524781f1411c9567b5cb4b3a0b91079bd1f62eb7fd3eda83b29fb19c65ce64d0d\"}"]),
  args("--check-proof evidence.json program.jsonld list.json"),
  stdout("nonempty"),
  stderr("empty")
])

conformance("Selective disclosure: a revoked credential is rejected", [
  spec("LS-SPEC.24.9"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Verify\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"audience\":\"desk\",\"nonce\":\"n1\",\"at\":\"2026-12-21T12:00:00Z\",\"trust\":[{\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\"}]}]}"]),
  file("list.json", ["{\"@type\":\"RevocationList\",\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\",\"validFrom\":\"2026-12-01T00:00:00Z\",\"validUntil\":\"2027-11-30T23:59:59Z\",\"revoked\":[\"a21ad6b285da469a3e6be90b46495c28\"],\"signature\":\"46314b752f69306ff00332ab36512b7ea4f80e5fa78f1ab53759bb3ece48a5ece5f003beefac1ed654a345e8f76b885924129a192a65d525ffb8d3e41174c702\"}"]),
  file("evidence.json", ["{\"@type\":\"Presentation\",\"conclusion\":\"ok('ana')\",\"rules\":\"76fde1c29cdb235e36790fa5a0d0865e91d3f9a1fb26f57e89f592ba12f04486\",\"audience\":\"desk\",\"nonce\":\"n1\",\"credentials\":[{\"@type\":\"Credential\",\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\",\"id\":\"a21ad6b285da469a3e6be90b46495c28\",\"holder\":\"ana\",\"holderKey\":\"6c8d3c120cacf033c61a25d71f260c14c49d86c3f4f433bb8762a102973403ae\",\"validFrom\":\"2026-12-01T00:00:00Z\",\"validUntil\":\"2027-11-30T23:59:59Z\",\"digests\":[\"6eb13185a03c0dba9962b4a354d50858d287928d5c7b9697e0cc0211f071fa3b\"],\"signature\":\"38cd86c950356f8e456d40f3a8c19f3d41ccc9701e7dea9e0e8d7429f4ef7145cd9d98b1db52e933e116f6448302fe08ba8f56e050ea3ef35b7f71a36fc5e604\"}],\"claims\":[{\"credential\":0,\"index\":0,\"salt\":\"d721e0b7cfe98343bf8b61b4a3981bb2\",\"form\":\"ok('ana')\",\"openings\":[]}],\"steps\":[],\"root\":{\"claim\":0},\"comparisons\":[],\"signature\":\"1df25e199583094d5dbfa759863dbfb6dbcba143faa526e9f5432949dd833ad524781f1411c9567b5cb4b3a0b91079bd1f62eb7fd3eda83b29fb19c65ce64d0d\"}"]),
  args("--check-proof evidence.json program.jsonld list.json"),
  exit(2),
  stdout("nonempty")
])

conformance("Selective disclosure: a required list that is missing fails the check", [
  spec("LS-SPEC.24.9"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Verify\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"audience\":\"desk\",\"nonce\":\"n1\",\"at\":\"2026-12-21T12:00:00Z\",\"trust\":[{\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\",\"revocation\":true}]}]}"]),
  file("evidence.json", ["{\"@type\":\"Presentation\",\"conclusion\":\"ok('ana')\",\"rules\":\"76fde1c29cdb235e36790fa5a0d0865e91d3f9a1fb26f57e89f592ba12f04486\",\"audience\":\"desk\",\"nonce\":\"n1\",\"credentials\":[{\"@type\":\"Credential\",\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\",\"id\":\"a21ad6b285da469a3e6be90b46495c28\",\"holder\":\"ana\",\"holderKey\":\"6c8d3c120cacf033c61a25d71f260c14c49d86c3f4f433bb8762a102973403ae\",\"validFrom\":\"2026-12-01T00:00:00Z\",\"validUntil\":\"2027-11-30T23:59:59Z\",\"digests\":[\"6eb13185a03c0dba9962b4a354d50858d287928d5c7b9697e0cc0211f071fa3b\"],\"signature\":\"38cd86c950356f8e456d40f3a8c19f3d41ccc9701e7dea9e0e8d7429f4ef7145cd9d98b1db52e933e116f6448302fe08ba8f56e050ea3ef35b7f71a36fc5e604\"}],\"claims\":[{\"credential\":0,\"index\":0,\"salt\":\"d721e0b7cfe98343bf8b61b4a3981bb2\",\"form\":\"ok('ana')\",\"openings\":[]}],\"steps\":[],\"root\":{\"claim\":0},\"comparisons\":[],\"signature\":\"1df25e199583094d5dbfa759863dbfb6dbcba143faa526e9f5432949dd833ad524781f1411c9567b5cb4b3a0b91079bd1f62eb7fd3eda83b29fb19c65ce64d0d\"}"]),
  args("--check-proof evidence.json program.jsonld"),
  exit(2),
  stdout("nonempty")
])

conformance("Selective disclosure: a shortened list has no valid signature", [
  spec("LS-SPEC.24.9"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Verify\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"audience\":\"desk\",\"nonce\":\"n1\",\"at\":\"2026-12-21T12:00:00Z\",\"trust\":[{\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\"}]}]}"]),
  file("list.json", ["{\"@type\":\"RevocationList\",\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\",\"validFrom\":\"2026-12-01T00:00:00Z\",\"validUntil\":\"2027-11-30T23:59:59Z\",\"revoked\":[],\"signature\":\"46314b752f69306ff00332ab36512b7ea4f80e5fa78f1ab53759bb3ece48a5ece5f003beefac1ed654a345e8f76b885924129a192a65d525ffb8d3e41174c702\"}"]),
  file("evidence.json", ["{\"@type\":\"Presentation\",\"conclusion\":\"ok('ana')\",\"rules\":\"76fde1c29cdb235e36790fa5a0d0865e91d3f9a1fb26f57e89f592ba12f04486\",\"audience\":\"desk\",\"nonce\":\"n1\",\"credentials\":[{\"@type\":\"Credential\",\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\",\"id\":\"a21ad6b285da469a3e6be90b46495c28\",\"holder\":\"ana\",\"holderKey\":\"6c8d3c120cacf033c61a25d71f260c14c49d86c3f4f433bb8762a102973403ae\",\"validFrom\":\"2026-12-01T00:00:00Z\",\"validUntil\":\"2027-11-30T23:59:59Z\",\"digests\":[\"6eb13185a03c0dba9962b4a354d50858d287928d5c7b9697e0cc0211f071fa3b\"],\"signature\":\"38cd86c950356f8e456d40f3a8c19f3d41ccc9701e7dea9e0e8d7429f4ef7145cd9d98b1db52e933e116f6448302fe08ba8f56e050ea3ef35b7f71a36fc5e604\"}],\"claims\":[{\"credential\":0,\"index\":0,\"salt\":\"d721e0b7cfe98343bf8b61b4a3981bb2\",\"form\":\"ok('ana')\",\"openings\":[]}],\"steps\":[],\"root\":{\"claim\":0},\"comparisons\":[],\"signature\":\"1df25e199583094d5dbfa759863dbfb6dbcba143faa526e9f5432949dd833ad524781f1411c9567b5cb4b3a0b91079bd1f62eb7fd3eda83b29fb19c65ce64d0d\"}"]),
  args("--check-proof evidence.json program.jsonld list.json"),
  exit(2),
  stdout("nonempty")
])

conformance("Selective disclosure: a lapsed list is rejected", [
  spec("LS-SPEC.24.9"),
  file("program.jsonld", ["{\"@context\":\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",\"@type\":\"Program\",\"statements\":[{\"@type\":\"Verify\",\"and\":[{\"call\":\"ok\",\"args\":[\"ana\"]}],\"audience\":\"desk\",\"nonce\":\"n1\",\"at\":\"2026-12-21T12:00:00Z\",\"trust\":[{\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\"}]}]}"]),
  file("list.json", ["{\"@type\":\"RevocationList\",\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\",\"validFrom\":\"2026-11-01T00:00:00Z\",\"validUntil\":\"2026-11-30T00:00:00Z\",\"revoked\":[],\"signature\":\"bff7df9626ae9989c1324a8204a744b3ec426df9173ece9545dc650cd30acf821300a8ab37692ce9af997454a89bf673709094ddf95b26707b8a4b5e87357d0d\"}"]),
  file("evidence.json", ["{\"@type\":\"Presentation\",\"conclusion\":\"ok('ana')\",\"rules\":\"76fde1c29cdb235e36790fa5a0d0865e91d3f9a1fb26f57e89f592ba12f04486\",\"audience\":\"desk\",\"nonce\":\"n1\",\"credentials\":[{\"@type\":\"Credential\",\"issuer\":\"city\",\"key\":\"3505d73e061fcf81ffd270555692560b5001d3d753dc5ecb49823555e868fdb6\",\"id\":\"a21ad6b285da469a3e6be90b46495c28\",\"holder\":\"ana\",\"holderKey\":\"6c8d3c120cacf033c61a25d71f260c14c49d86c3f4f433bb8762a102973403ae\",\"validFrom\":\"2026-12-01T00:00:00Z\",\"validUntil\":\"2027-11-30T23:59:59Z\",\"digests\":[\"6eb13185a03c0dba9962b4a354d50858d287928d5c7b9697e0cc0211f071fa3b\"],\"signature\":\"38cd86c950356f8e456d40f3a8c19f3d41ccc9701e7dea9e0e8d7429f4ef7145cd9d98b1db52e933e116f6448302fe08ba8f56e050ea3ef35b7f71a36fc5e604\"}],\"claims\":[{\"credential\":0,\"index\":0,\"salt\":\"d721e0b7cfe98343bf8b61b4a3981bb2\",\"form\":\"ok('ana')\",\"openings\":[]}],\"steps\":[],\"root\":{\"claim\":0},\"comparisons\":[],\"signature\":\"1df25e199583094d5dbfa759863dbfb6dbcba143faa526e9f5432949dd833ad524781f1411c9567b5cb4b3a0b91079bd1f62eb7fd3eda83b29fb19c65ce64d0d\"}"]),
  args("--check-proof evidence.json program.jsonld list.json"),
  exit(2),
  stdout("nonempty")
])
