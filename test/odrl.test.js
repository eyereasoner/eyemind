import { readFileSync } from 'node:fs';
import { checkProof, loadText, run } from '../src/index.js';
import { loadInputs, writeConclusions } from '../src/formats.js';
import { ODRL_EVAL } from '../src/odrl.js';
import { write } from '../src/writer.js';
import { parseRdf } from '../src/rdf.js';
import { isomorphic } from './helpers.js';
import { assert, cli } from './helpers.js';

const INPUT = readFileSync(new URL('../examples/handicap-card.ttl', import.meta.url), 'utf8');
const EX = 'https://example.org/handicap-card#';
const loaded = (text = INPUT) => loadInputs([[text, 'handicap-card.ttl']], null, { odrl: true });
const evaluated = (text = INPUT) => run(loaded(text).program, { proof: true });
const field = (result, predicate) => result.conclusions.filter((t) => t.args[1]?.args[0] === ODRL_EVAL + predicate);
// The decisions on requests, without those of their open cases.
const decisions = (result) => Object.fromEntries(field(result, 'decision').filter((t) => t.args[0].name === 'iri')
  .map((t) => [t.args[0].args[0].slice(EX.length), t.args[2].args[0].slice(ODRL_EVAL.length)]));
const codes = (result, predicate = 'code') => field(result, predicate).map((t) => t.args[2].args[0].slice(ODRL_EVAL.length));
const BASELINE = { issueAlice: 'Allowed', issueBob: 'Prohibited' };
const logical = (operator, members = '(:approved :resident)') => INPUT
  .replace('odrl:constraint :approved, :resident .', 'odrl:constraint :group .') +
  `\n:group a odrl:LogicalConstraint ; odrl:${operator} ${members} .\n`;
const ALICE = /(:aliceState a eval:State ; eval:subject :Alice) ;\s+:assessmentApproved true ; :residenceVerified true/;

export const tests = {
  'one Turtle snapshot returns decisions and a conflict with both source rules'() {
    const result = evaluated();
    assert.deepEqual(decisions(result), BASELINE);
    assert.deepEqual(field(result, 'canHappen').map((t) => t.args[2].args[0]), [EX + 'issueAlice']);
    assert.deepEqual(field(result, 'conflictCount').map((t) => t.args[2]), [1n]);
    assert.deepEqual(field(result, 'permissionRule').map((t) => t.args[2].args[0]), [EX + 'mayIssue']);
    assert.deepEqual(field(result, 'prohibitionRule').map((t) => t.args[2].args[0]), [EX + 'mustWait']);
    assert.ok(result.proofReport.valid);
    const command = cli(['--odrl', 'examples/handicap-card.ttl']);
    assert.equal(command.code, 0, command.stderr);
    assert.match(command.stdout, /:issueAlice eval:decision eval:Allowed/);
    assert.match(command.stdout, /:issueBob eval:decision eval:Prohibited/);
  },

  'the compiled JavaScript includes validation and evaluation and reproduces the graph and proof'() {
    const compiled = cli(['--program', '--odrl', 'examples/handicap-card.ttl']);
    assert.equal(compiled.code, 0, compiled.stderr);
    assert.match(compiled.stdout, /\/\/ Validation:/);
    assert.match(compiled.stdout, /odrl_decision/);
    assert.doesNotMatch(compiled.stdout, /\bimport\s/);
    const program = loadText(compiled.stdout);
    const result = run(program, { proof: true });
    assert.deepEqual(decisions(result), BASELINE);
    const output = writeConclusions({ kind: 'js', text: compiled.stdout, prefixes: {} }, result, { format: 'turtle' });
    assert.ok(isomorphic(parseRdf(output).quads, parseRdf(cli(['--odrl', 'examples/handicap-card.ttl']).stdout).quads));
    assert.ok(checkProof(program, result.proof).valid);
    const forged = result.proof.replaceAll(ODRL_EVAL + 'Allowed', ODRL_EVAL + 'Prohibited');
    assert.ok(!checkProof(program, forged).valid);
  },

  'missing and ambiguous world observations remain undetermined'() {
    for (const [observation, reason] of [
      [':residenceVerified true .', 'MissingObservation'],
      [':residenceVerified true ; :administrativeHold false, true .', 'AmbiguousObservation'],
    ]) {
      const result = evaluated(INPUT.replace(':residenceVerified true ; :administrativeHold false .', observation));
      assert.equal(decisions(result).issueAlice, 'Undetermined');
      assert.equal(decisions(result).issueBob, 'Prohibited');
      assert.ok(codes(result, 'reason').includes(reason));
      assert.equal(field(result, 'canHappen').length, 0);
    }
  },

  'integer constraints and boolean lexical equivalents are evaluated as values'() {
    const numeric = INPUT.replace('odrl:leftOperand :assessmentApproved ; odrl:operator odrl:eq ; odrl:rightOperand true',
      'odrl:leftOperand :assessmentApproved ; odrl:operator odrl:gteq ; odrl:rightOperand 60')
      .replaceAll(':assessmentApproved true', ':assessmentApproved 70');
    assert.deepEqual(decisions(evaluated(numeric)), BASELINE);
    assert.equal(decisions(evaluated(numeric.replace(':assessmentApproved 70', ':assessmentApproved 50'))).issueAlice, 'NotApplicable');
    const boolean = INPUT.replace(':administrativeHold false', ':administrativeHold "0"^^<http://www.w3.org/2001/XMLSchema#boolean>');
    assert.deepEqual(decisions(evaluated(boolean)), BASELINE);
    const mistyped = INPUT.replace(':administrativeHold false', ':administrativeHold "false"');
    assert.equal(decisions(evaluated(mistyped)).issueAlice, 'Undetermined');
  },

  'ODRL logical operators decide only when every possible result agrees'() {
    assert.match(INPUT, ALICE);
    const states = [
      [['true', 'true'], ['Allowed', 'Allowed', 'NotApplicable']],
      [['true', 'false'], ['NotApplicable', 'Allowed', 'Allowed']],
      [['false', 'false'], ['NotApplicable', 'NotApplicable', 'NotApplicable']],
      [['true', null], ['Undetermined', 'Allowed', 'Undetermined']],
      [['false', null], ['NotApplicable', 'Undetermined', 'Undetermined']],
      [[null, null], ['Undetermined', 'Undetermined', 'Undetermined']],
    ];
    for (const [observations, expected] of states) {
      const predicates = ['assessmentApproved', 'residenceVerified'];
      const state = observations.flatMap((value, i) => value === null ? [] : [` ; :${predicates[i]} ${value}`]).join('');
      for (const [i, operator] of ['and', 'or', 'xone'].entries()) {
        const input = logical(operator).replace(ALICE, '$1' + state);
        const result = run(loaded(input).program);
        assert.equal(decisions(result).issueAlice, expected[i], operator + ' ' + observations);
        const issues = field(result, 'uncertainty').filter((t) => t.args[0].args[0] === EX + 'issueAlice');
        assert.equal(issues.length, expected[i] === 'Undetermined' ? 1 : 0);
      }
    }
    const source = logical('xone').replace(ALICE, '$1 ; :assessmentApproved true');
    const program = loaded(source).program, result = run(program, { proof: true });
    assert.equal(decisions(result).issueAlice, 'Undetermined');
    assert.ok(result.proofReport.valid);
    assert.ok(codes(result, 'reason').includes('LogicalConstraintUndetermined'));
    assert.equal(checkProof(program, result.proof.replaceAll(ODRL_EVAL + 'Undetermined', ODRL_EVAL + 'Allowed')).valid, false);
  },

  'logical operands must be a single proper list of distinct atomic constraints'() {
    const cases = [
      logical('and', '()'),
      logical('and', '(:approved)'),
      logical('or', '(:approved :approved)'),
      logical('or') + ':group odrl:and (:approved :resident) .',
      logical('andSequence'),
      logical('or', '_:a') + '_:a rdf:first :approved ; rdf:rest _:a .',
      logical('or', '_:a') + '_:a rdf:first :approved, :resident ; rdf:rest rdf:nil .',
    ];
    for (const input of cases) {
      const result = run(loaded('@prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .\n' + input).program, { proof: true });
      assert.ok(codes(result).includes('InvalidLogicalOperands'));
      assert.equal(field(result, 'canHappen').length, 0);
      assert.ok(result.proofReport.valid);
    }
    const nested = evaluated(logical('and', '(:approved :nested)') + ':nested a odrl:LogicalConstraint ; odrl:or (:approved :resident) .');
    assert.ok(codes(nested).includes('UnsupportedType'));
    assert.equal(field(nested, 'canHappen').length, 0);
  },

  'request-local evidence is required for every permission duty'() {
    const input = INPUT + '\n:mayIssue odrl:duty :credit, :review .\n' +
      ':credit a odrl:Duty ; odrl:action odrl:attribute .\n:review a odrl:Duty ; odrl:action odrl:reviewPolicy .\n' +
      ':issueBob eval:fulfilledDuty :credit, :review .\n:issueAlice eval:fulfilledDuty :credit .\n';
    for (const [evidence, decision, reason] of [
      ['', 'Undetermined', 'MissingDutyEvidence'],
      [':issueAlice eval:fulfilledDuty :review .', 'Allowed', null],
      [':issueAlice eval:unfulfilledDuty :review .', 'NotApplicable', null],
      [':issueAlice eval:fulfilledDuty :review ; eval:unfulfilledDuty :review .', 'Undetermined', 'ConflictingDutyEvidence'],
    ]) {
      const program = loaded(input + evidence).program, result = run(program, { proof: true });
      assert.equal(decisions(result).issueAlice, decision);
      assert.equal(decisions(result).issueBob, 'Prohibited');
      assert.ok(result.proofReport.valid);
      if (reason) {
        assert.ok(codes(result, 'reason').includes(reason));
        assert.equal(checkProof(program, result.proof.replaceAll(ODRL_EVAL + 'Undetermined', ODRL_EVAL + 'Allowed')).valid, false);
      }
      if (decision === 'NotApplicable') assert.equal(field(result, 'unmetDuty')[0].args[2].args[0], EX + 'review');
    }
    assert.ok(codes(evaluated(input + ':issueAlice eval:fulfilledDuty :unknown .')).includes('UnknownDuty'));
  },

  'unsupported features and malformed shapes block authorization with validation errors'() {
    for (const [source, code] of [
      [INPUT + '\n:eligibility odrl:inheritFrom :other .', 'UnsupportedProperty'],
      [INPUT + '\n:mayIssue odrl:duty :payment .', 'MissingValue'],
      [INPUT + '\n:mustWait odrl:duty :payment .', 'UnsupportedProperty'],
      [INPUT + '\n:issueHandicapCard odrl:includedIn odrl:use .', 'UnsupportedProperty'],
      [INPUT + '\n:CivicOffice odrl:partOf :group .', 'UnsupportedProperty'],
      [INPUT.replaceAll('eval:SnapshotProfile', ':UnknownProfile'), 'UnsupportedValue'],
      [INPUT.replace('odrl:operator odrl:eq', 'odrl:operator :unknown'), 'UnsupportedValue'],
      [INPUT.replace('odrl:rightOperand true', 'odrl:rightOperand 1.5'), 'UnsupportedValue'],
      [INPUT.replace('odrl:rightOperand true', ''), 'MissingValue'],
      [INPUT + '\n:mayIssue odrl:assignee :OtherOffice .', 'TooManyValues'],
      [INPUT.replace(':aliceState a eval:State ; eval:subject :Alice', ':aliceState a eval:State ; eval:subject :Bob'), 'SubjectMismatch'],
    ]) {
      const result = evaluated(source);
      assert.deepEqual(decisions(result), { issueAlice: 'Undetermined', issueBob: 'Undetermined' });
      assert.ok(codes(result).includes(code), code);
      assert.equal(field(result, 'canHappen').length, 0);
    }
  },

  'local conflict strategies include the default invalid and preserve the conflict evidence'() {
    const local = INPUT.replace('eval:policy :eligibility, :administrativeHold', 'eval:policy :eligibility')
      .replace('odrl:permission :mayIssue .', 'odrl:permission :mayIssue ; odrl:prohibition :mustWait .');
    for (const [strategy, expected] of [
      ['', { issueAlice: 'Undetermined', issueBob: 'Undetermined' }],
      ['perm', { issueAlice: 'Allowed', issueBob: 'Allowed' }], ['prohibit', BASELINE],
    ]) {
      const result = evaluated(local + (strategy ? '\n:eligibility odrl:conflict odrl:' + strategy + ' .' : ''));
      assert.deepEqual(decisions(result), expected);
      assert.equal(field(result, 'conflictCount')[0].args[2], 1n);
    }
  },

  'cross-policy composition and an empty conflict set are explicit in the report'() {
    assert.deepEqual(decisions(evaluated(INPUT.replace('eval:conflictStrategy odrl:prohibit', 'eval:conflictStrategy odrl:perm'))),
      { issueAlice: 'Allowed', issueBob: 'Allowed' });
    const invalid = evaluated(INPUT.replace('eval:conflictStrategy odrl:prohibit', 'eval:conflictStrategy odrl:invalid'));
    assert.deepEqual(decisions(invalid), { issueAlice: 'Undetermined', issueBob: 'Undetermined' });
    assert.ok(codes(invalid, 'reason').includes('ConflictingPolicies'));
    const clear = evaluated(INPUT.replace(':administrativeHold true', ':administrativeHold false'));
    assert.equal(field(clear, 'conflictCount')[0].args[2], 0n);
    assert.equal(field(clear, 'conflict').length, 0);
  },

  'duplicate RDF statements are one fact and ordinary RDF inputs keep their behavior'() {
    assert.deepEqual(decisions(evaluated(INPUT + '\n:mayIssue odrl:assignee :CivicOffice .')), BASELINE);
    assert.equal(loadInputs([['<http://e/s> <http://e/p> <http://e/o> .', 'plain.ttl']]).kind, 'rdf');
    assert.equal(loadInputs([[INPUT, 'snapshot.ttl']]).kind, 'rdf');
    const ordinary = cli(['examples/handicap-card.ttl']);
    assert.equal(ordinary.code, 0, ordinary.stderr);
    assert.doesNotMatch(ordinary.stdout, /canHappen|EvaluationReport/);
    assert.equal(cli(['--odrl'], INPUT).code, 0);
    assert.match(cli(['--odrl', '--stream-messages', 'examples/handicap-card.ttl']).stderr, /needs an RDF Message Log/);
    assert.match(cli(['--odrl', 'examples/handicap-card.ttl', 'test/programs/socrates.jsonld']).stderr, /not rules or queries/);
    // A file of rules is named as such, also when it is the only input.
    for (const file of ['examples/beetle-n3.n3', 'examples/socrates-srl.srl', 'test/programs/socrates.jsonld']) {
      const refused = cli(['--odrl', file]);
      assert.equal(refused.code, 1);
      assert.ok(refused.stderr.includes(`not rules or queries such as ${file}`), refused.stderr);
    }
    assert.match(cli(['--odrl'], '@prefix : <http://e/>. :s :p :o.').stderr, /eval:Evaluation/);
  },

  'RDF logic profiles feed entailed state observations to the snapshot, and only those'() {
    // The residence observation comes from the subject's record by a property
    // chain; every node's rdfs:Resource type must not fail validation.
    const chained = INPUT.replace(':aliceState a eval:State ; eval:subject :Alice ;\n    :assessmentApproved true ; :residenceVerified true ;',
      ':aliceState a eval:State ; eval:subject :Alice ;\n    :assessmentApproved true ;') +
      '\n:Alice :residenceVerified true .\n:residenceVerified <http://www.w3.org/2002/07/owl#propertyChainAxiom> (eval:subject :residenceVerified) .\n';
    assert.notEqual(chained, INPUT);
    const combined = (text, profiles) => run(loadInputs([[text, 'handicap-card.ttl']], null, { odrl: true, ...profiles }).program, { proof: true });
    assert.equal(decisions(evaluated(chained)).issueAlice, 'Undetermined');
    const result = combined(chained, { owl2rl: true });
    assert.deepEqual(decisions(result), BASELINE);
    assert.deepEqual(codes(result, 'validationStatus'), ['Valid']);
    assert.ok(result.proofReport.valid);
    const program = loadInputs([[chained, 'handicap-card.ttl']], null, { odrl: true, owl2rl: true }).program;
    assert.ok(!checkProof(program, result.proof.replaceAll(ODRL_EVAL + 'Allowed', ODRL_EVAL + 'Prohibited')).valid);
    // An entailed type of a state is not an observation, and the profiles'
    // new triples are not written; their reports are.
    const typed = combined(INPUT + '\n:assessmentApproved <http://www.w3.org/2000/01/rdf-schema#domain> :Assessed .\n', { owl2rl: true });
    assert.deepEqual(decisions(typed), BASELINE);
    assert.ok(!typed.conclusions.some((t) => t.args[2]?.args?.[0] === EX + 'Assessed'));
    const shaped = combined(INPUT + '\n:S a <http://www.w3.org/ns/shacl#NodeShape> ; <http://www.w3.org/ns/shacl#targetClass> eval:State .\n', { shacl: true });
    assert.deepEqual(decisions(shaped), BASELINE);
    assert.ok(shaped.conclusions.some((t) => t.name === 'result_rdf' && t.args[1].args[0] === 'http://www.w3.org/ns/shacl#conforms'));
    // Entailed SKOS links between categories reach eval:withinCategory.
    const category = INPUT.replace('odrl:leftOperand :assessmentApproved ; odrl:operator odrl:eq ; odrl:rightOperand true',
      'odrl:leftOperand <https://w3id.org/dpv#hasPurpose> ; odrl:operator eval:withinCategory ; odrl:rightOperand :Care')
      .replaceAll(':assessmentApproved true', '<https://w3id.org/dpv#hasPurpose> :parking') +
      '\n:parking <http://www.w3.org/2004/02/skos/core#broadMatch> :Care .\n';
    assert.equal(decisions(evaluated(category)).issueAlice, 'NotApplicable');
    assert.deepEqual(decisions(combined(category, { skos: true })), BASELINE);
    assert.match(cli(['--odrl', '--owl2rl', 'examples/handicap-card.ttl', 'examples/research-snapshot-odrl.ttl']).stderr, /takes one Turtle snapshot/);
    assert.match(cli(['--odrl', '--owl2rl', '--shacl-out', 'examples/shape-planning-owl2rl-shacl-out.ttl', 'examples/handicap-card.ttl']).stderr, /cannot be combined with --shacl-in or --shacl-out/);
  },

  'an open value decides as the snapshots with each of its values do'() {
    const head = INPUT.slice(0, INPUT.indexOf('\n\n', INPUT.lastIndexOf('@prefix'))) + '\n@prefix dpv: <https://w3id.org/dpv#> .\n';
    // Constraint a or b, or both in a group, on a permission with a duty and
    // on a prohibition, for every conflict strategy.
    const snapshot = ({ strategy, local, permission, prohibition, duty }, x, y) => `${head}
:e a eval:Evaluation ; eval:policy :p ; eval:request :q ; eval:conflictStrategy odrl:${strategy} .
:p a odrl:Set ; odrl:profile eval:SnapshotProfile ; odrl:conflict odrl:${local} ; odrl:permission :yes ; odrl:prohibition :no .
:yes odrl:assignee :a ; odrl:action odrl:use ; odrl:target :t ; odrl:constraint ${permission} ; odrl:duty :pay .
:no odrl:assignee :a ; odrl:action odrl:use ; odrl:target :t ; odrl:constraint ${prohibition} .
:pay a odrl:Duty ; odrl:action odrl:compensate .
:x odrl:leftOperand :level ; odrl:operator odrl:gteq ; odrl:rightOperand 2 .
:y odrl:leftOperand :member ; odrl:operator odrl:eq ; odrl:rightOperand true .
:both a odrl:LogicalConstraint ; odrl:and (:x :y) .
:either a odrl:LogicalConstraint ; odrl:or (:x :y) .
:one a odrl:LogicalConstraint ; odrl:xone (:x :y) .
:q a eval:Request ; odrl:assignee :a ; odrl:action odrl:use ; odrl:target :t ; eval:subject :a ; eval:state :s${duty} .
:s a eval:State ; eval:subject :a ; :level ${x} ; :member ${y} ; :unread [ eval:oneOf (1 2) ] .
`;
    const only = (result) => decisions(result).q;
    const constraints = [':x', ':y', ':both', ':either', ':one'];
    let open = 0, settled = 0;
    for (const [i, permission] of constraints.entries()) for (const [j, prohibition] of constraints.entries()) {
      const shape = { permission, prohibition, strategy: ['prohibit', 'perm', 'invalid'][(i + j) % 3], local: ['perm', 'prohibit'][i % 2],
        duty: ['', ' ; eval:fulfilledDuty :pay', ' ; eval:unfulfilledDuty :pay'][(i + 2 * j) % 3] };
      // Levels 2 and 3 both reach the bound, so that cases can agree.
      const levels = (i + j) % 2 ? [2, 3] : [1, 2];
      const members = j % 2 ? [true] : [true, false];
      const cases = levels.flatMap((x) => members.map((y) => only(run(loaded(snapshot(shape, x, y)).program))));
      const result = evaluated(snapshot(shape, `[ eval:oneOf (${levels.join(' ')}) ]`, `[ eval:oneOf (${members.join(' ')}) ]`));
      const same = new Set(cases).size === 1;
      assert.equal(only(result), same ? cases[0] : 'Undetermined', JSON.stringify([shape, cases]));
      const reported = field(result, 'openCase').map((t) => t.args[2]);
      const shown = reported.map((node) => field(result, 'decision').find((t) => write(t.args[0]) === write(node)).args[2].args[0].split('#')[1]);
      // A value that no constraint reads makes no further cases.
      assert.deepEqual([...new Set(shown)].sort(), same ? [] : [...new Set(cases)].sort());
      if (same) settled++;
      else open++;
    }
    assert.ok(open >= 5 && settled >= 5, `${open} open, ${settled} settled`);
  },

  'open values are read strictly, bounded, and decided with checked proofs'() {
    const source = readFileSync(new URL('../examples/unclear-purpose-odrl.ttl', import.meta.url), 'utf8');
    const program = loaded(source).program, result = run(program, { proof: true });
    const byRequest = (r) => Object.fromEntries(['thesis', 'sponsored', 'mailing', 'survey'].map((name) =>
      [name, field(r, 'decision').find((t) => write(t.args[0]).endsWith(`#${name}')`)).args[2].args[0].split('#')[1]]));
    assert.deepEqual(byRequest(result), { thesis: 'Allowed', sponsored: 'Allowed', mailing: 'Prohibited', survey: 'Undetermined' });
    assert.equal(field(result, 'openCase').length, 2);
    assert.ok(result.proofReport.valid);
    for (const [from, to] of [['Undetermined', 'Allowed'], ['Prohibited', 'Allowed']]) {
      assert.ok(!checkProof(program, result.proof.replaceAll(ODRL_EVAL + from, ODRL_EVAL + to)).valid);
    }
    const survey = '( dpv:CommercialResearch dpv:DirectMarketing )';
    for (const bad of ['()', '( dpv:Marketing dpv:Marketing )', '( 1.5 dpv:Marketing )', '( dpv:Marketing ) ; :note 1', '( dpv:Marketing ), ( dpv:Advertising )', ':notAList']) {
      const invalid = evaluated(source.replace(survey, bad));
      assert.ok(codes(invalid).includes('InvalidAlternatives'), bad);
      assert.equal(byRequest(invalid).thesis, 'Undetermined');
      assert.equal(field(invalid, 'canHappen').length, 0);
    }
    // At most 64 cases: longer or circular lists are invalid, and so are more
    // combinations of values.
    const values = (n) => `( ${Array.from({ length: n }, (_, i) => `:c${i}`).join(' ')} )`;
    const longest = evaluated(source.replace(survey, values(64)));
    assert.deepEqual([codes(longest), byRequest(longest).survey], [[], 'NotApplicable']);
    assert.ok(codes(evaluated(source.replace(survey, values(65)))).includes('InvalidAlternatives'));
    assert.ok(codes(evaluated(source.replace(`[ eval:oneOf ${survey} ]`, '[ eval:oneOf _:l ]') +
      '\n_:l <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> :c ; <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> _:l .\n')).includes('InvalidAlternatives'));
    const combined = source.replace(survey, `${values(33)} ] ; :level [ eval:oneOf ( 1 2 )`)
      .replace('odrl:constraint :forMarketing', 'odrl:constraint :forMarketing, :levelled') + '\n:levelled odrl:leftOperand :level ; odrl:operator odrl:gt ; odrl:rightOperand 1 .\n';
    assert.ok(codes(evaluated(combined)).includes('TooManyCases'));
    // The SKOS profile supplies a category that decides an open value.
    const mapped = source.replace(survey, '( dpv:CommercialResearch :pilot )') + '\n:pilot skos:broadMatch dpv:AcademicResearch .\n';
    assert.equal(byRequest(evaluated(mapped)).survey, 'Undetermined');
    assert.equal(byRequest(run(loadInputs([[mapped, 'snapshot.ttl']], null, { odrl: true, skos: true }).program)).survey, 'Allowed');
  },

  'a snapshot is the union of its RDF inputs, and each streamed message joins them'() {
    // The policies in one file and the evaluation, requests and states in
    // another decide as the one snapshot does.
    const split = INPUT.indexOf(':evaluation a eval:Evaluation');
    assert.ok(split > 0);
    const prefixes = INPUT.slice(0, INPUT.indexOf('\n\n', INPUT.lastIndexOf('@prefix')));
    const union = loadInputs([[INPUT.slice(0, split), 'policies.ttl'], [`${prefixes}\n${INPUT.slice(split)}`, 'requests.ttl']], null, { odrl: true });
    assert.deepEqual(decisions(run(union.program, { proof: true })), BASELINE);
    // Each message of a log is a snapshot with the background.
    const streamed = cli(['--odrl', '--stream-messages', 'examples/research-requests-odrl.ttl', 'examples/data/research-requests-odrl.jelly']);
    assert.equal(streamed.code, 0, streamed.stderr);
    const decided = [...streamed.stdout.matchAll(/^:(\w+) eval:decision eval:(\w+) \.$/gm)].map(([, request, status]) => `${request} ${status}`);
    assert.deepEqual(decided, ['ready Allowed', 'pending Undetermined', 'marketing NotApplicable']);
    assert.match(cli(['--odrl', 'examples/research-requests-odrl.ttl', 'examples/data/research-requests-odrl.jelly']).stderr,
      /reads an RDF Message Log one message at a time, with --stream-messages/);
    assert.match(cli(['--odrl', '--owl2rl', '--stream-messages', 'examples/research-requests-odrl.ttl', 'examples/data/research-requests-odrl.jelly']).stderr,
      /--odrl with --owl2rl cannot be combined with --stream-messages/);
  },

  'policy strings stay data in the generated JavaScript'() {
    const payload = "'); globalThis.__eyemindOdrlInputExecuted = true; ('";
    const text = INPUT + '\n:eligibility <http://www.w3.org/2000/01/rdf-schema#comment> ' + JSON.stringify(payload) + ' .';
    assert.deepEqual(decisions(evaluated(text)), BASELINE);
    assert.equal(globalThis.__eyemindOdrlInputExecuted, undefined);
  },
};
