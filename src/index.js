// eyemind: reasoning you can see, in JavaScript.
//
// Logic Script (LS) states facts, rules and queries in JavaScript syntax.
// Forward rules materialize conclusions until a fixpoint; backward rules are
// decided when a goal asks for them. A separate checker verifies proofs
// against the program, using their call tables and recorded firings.
export { VERSION } from './version.js';
export { Result, run, unusedClauses } from './engine.js';
export { readGoal } from './goals.js';
export { FloatLiteral, build, loadSources, loadText, toTerm } from './lang.js';
export { Program } from './program.js';
export { checkProof, checkReport, publicReport, verdictText } from './proof.js';
export { isLsJsonProof, lsJsonToProof, proofToLsJson, reportToLsJson } from './ls-jsonld-proofs.js';
export { readTerm, readTerms } from './reader.js';
export { EyemindError, Struct, Var } from './terms.js';
export { write } from './writer.js';
export { RdfMessageReader, parseRdfMessages, writeRdfMessages } from './messages.js';
export { credentialRequest } from './credentials.js';
export { compileLe } from './le.js';
export { writeLe } from './le-answers.js';
export { compileMd, writeMd, explainMd, whyNotMd } from './md.js';
export { mdToProof, proofToMd } from './md-proofs.js';
export { qaToProof, readQa, writeQa } from './md-qa.js';
export { compileDl, writeDl } from './dl.js';
export { compilePl, writePl } from './pl.js';
export { explainLe } from './le-explain.js';
export { parseSparqlUpdate, sparqlUpdate } from './sparql-update.js';
