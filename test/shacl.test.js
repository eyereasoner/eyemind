// The upstream scorer must distinguish a correct report from a coincidental
// conforms value, an unsupported feature, or a broken fixture.
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { main } from '../src/cli.js';
import { checkProof, run } from '../src/index.js';
import { parseRdf } from '../src/rdf.js';
import { compileRdfLogic } from '../src/rdf-logic.js';
import { shaclOrder, shaclRules } from '../src/shacl.js';
import { Struct } from '../src/terms.js';
import { write } from '../src/writer.js';
import { compareShaclReports, runShaclCase, shaclCases, shaclResource, SHACL_BASE } from './shacl.js';
import { assert } from './helpers.js';

const P = `@prefix : <urn:example:>.
@prefix mf: <http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#>.
@prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>.
@prefix sh: <http://www.w3.org/ns/shacl#>.
@prefix sht: <http://www.w3.org/ns/shacl-test#>.
`;
const parsed = (s) => parseRdf(P + s, { scope: 'fixture' });
const root = parsed(':report a sh:ValidationReport.').quads[0][0];
const item = (fields = '') => `[a sh:ValidationResult; sh:focusNode :a; sh:sourceShape :S;
  sh:sourceConstraintComponent sh:ClassConstraintComponent; sh:resultSeverity sh:Violation; ${fields || 'sh:value :a'}]`;
const report = (items, extra = '') => parsed(':report a sh:ValidationReport; sh:conforms false; sh:result ' + items + '.' + extra).quads;

function fixture() {
  const mirror = mkdtempSync(join(tmpdir(), 'eyemind-shacl-test-'));
  const put = (name, text) => { const path = join(mirror, name); mkdirSync(dirname(path), { recursive: true }); writeFileSync(path, P + text); };
  put('manifest.ttl', '<> mf:include (<core/manifest.ttl>).');
  put('core/manifest.ttl', `<> mf:entries (<#test>).
    <#test> a sht:Validate; mf:requires sht:Core;
    mf:action [sht:dataGraph <data.ttl>; sht:shapesGraph <shapes.ttl>];
    mf:result [a sh:ValidationReport; sh:conforms true].`);
  put('core/data.ttl', ':a :p 1. :DataOnlyShape sh:targetNode :a; sh:class :Never.');
  put('core/shapes.ttl', ':a :p 2. :S sh:targetNode :a; sh:property [sh:path :p; sh:maxCount 1].');
  return { mirror, put, close: () => rmSync(mirror, { recursive: true, force: true }) };
}

export const tests = {
  'SHACL manifests follow direct and list includes and reject missing or escaping resources'() {
    const f = fixture();
    try {
      f.put('manifest.ttl', '<> mf:include <core/manifest.ttl>, <branch.ttl>.');
      f.put('branch.ttl', '<> mf:include (<core/manifest.ttl>).');
      assert.equal(shaclCases(f).length, 1);
      assert.equal(shaclCases(f)[0].group, 'core');
      assert.throws(() => shaclResource(SHACL_BASE + '%2e%2e/escape.ttl', f.mirror), /escapes/);
      assert.throws(() => shaclResource('https://unmirrored.example/manifest.ttl', f.mirror), /outside/);
      f.put('branch.ttl', '<> mf:include <manifest.ttl>.');
      assert.throws(() => shaclCases(f), /cyclic manifest include/);
      f.put('manifest.ttl', '<> mf:include <missing.ttl>.');
      assert.throws(() => shaclCases(f), /ENOENT/);
    } finally { f.close(); }
  },

  'SHACL W3C data and shape graphs are separate, and absent target nodes still validate with proofs'() {
    const f = fixture();
    try {
      assert.equal(runShaclCase(shaclCases(f)[0], f).ok, true);
      const data = parsed(''), shapes = parsed(':S sh:targetNode :missing; sh:class :Person.');
      const loaded = compileRdfLogic({ ...data, shapes: shapes.quads }, { profiles: ['shacl'] });
      const result = run(loaded.program, { proof: true });
      assert.equal(checkProof(loaded.program, result.proof).valid, true);
      assert.ok(result.answers.some((a) => a.includes('ClassConstraintComponent')));
    } finally { f.close(); }
  },

  'SHACL 1.2 reified constraints, severities, routes, lists and closed types validate with checked proofs'() {
    const graph = parsed(`
      :S sh:targetNode :a; sh:datatype :Never {| sh:severity sh:Debug; sh:message "debug" |};
        sh:class :Never {| sh:deactivated true |}; sh:property :viaP, :viaQ.
      :viaP sh:path :p; sh:property :shared.
      :viaQ sh:path :q; sh:property :shared.
      :shared sh:path :r; sh:nodeKind sh:Literal.
      :a :p :b; :q :b. :b :r :c.
      :L sh:targetNode :list, :branch; sh:maxListLength 1; sh:uniqueMembers true.
      :list rdf:first :x; rdf:rest (:x). :branch rdf:first :x, :y; rdf:rest rdf:nil.
      :Base a rdfs:Class, sh:NodeShape; sh:closed sh:ByTypes; sh:property [sh:path :ok].
      :Sub a rdfs:Class; rdfs:subClassOf :Base. :i a :Sub; :ok 1; :extra 2.
      :D sh:targetNode :d; sh:property [sh:path :age; sh:defaultValue 0; sh:minCount 1; sh:minInclusive 18].`.replace(/^/, '@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#>.\n'));
    const loaded = compileRdfLogic(graph, { profiles: ['shacl'] });
    const result = run(loaded.program, { proof: true });
    assert.equal(checkProof(loaded.program, result.proof).valid, true);
    // Each result names its component once, as the object of sh:sourceConstraintComponent.
    const count = (name) => result.answers.filter((a) => a.includes(`#sourceConstraintComponent'), iri('http://www.w3.org/ns/shacl#${name}')`)).length;
    assert.ok(result.answers.some((a) => a.includes("#resultSeverity'), iri('http://www.w3.org/ns/shacl#Debug')")));
    assert.equal(count('ClassConstraintComponent'), 0);
    assert.equal(count('NodeKindConstraintComponent'), 2);
    assert.equal(count('MaxListLengthConstraintComponent'), 2);
    assert.equal(count('UniqueMembersConstraintComponent'), 2);
    assert.equal(count('ClosedConstraintComponent'), 1);
    assert.equal(count('MinInclusiveConstraintComponent'), 1);
    assert.equal(count('MinCountConstraintComponent'), 0);
    assert.ok(result.answers.some((a) => a.includes("literal('debug'")));
    const strict = run(compileRdfLogic({ ...parsed(':S sh:targetNode :a; sh:datatype :Never; sh:severity sh:Warning.') },
      { profiles: ['shacl'], disallows: ['http://www.w3.org/ns/shacl#Violation'] }).program).answers;
    assert.ok(strict.some((a) => a.includes("literal('true'") && a.includes('conforms')));
    assert.ok(strict.some((a) => a.includes('conformanceDisallows')));
  },

  'SHACL node expressions evaluate in order, propagate failures and drive constraints with checked proofs'() {
    const N = '@prefix shnex: <http://www.w3.org/ns/shacl-node-expr#>.\n@prefix sparql: <http://www.w3.org/ns/sparql#>.\n';
    const evaluate = (text, options = {}) => {
      const graph = parsed(N + ':e :is ' + text + '.');
      const loaded = compileRdfLogic(graph, { profiles: ['shacl'], evaluate: { expression: graph.quads.find(([t]) => t.args[0] === 'urn:example:e')[2], ...options } });
      const result = run(loaded.program, { proof: true });
      assert.equal(checkProof(loaded.program, result.proof).valid, true);
      return result.answers[0];
    };
    assert.equal(evaluate('[shnex:nodes (2.5 1 3); shnex:orderBy [shnex:var "focusNode"]]'),
      "sh_evaluation(nodes([1, literal('2.5', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 3]))");
    assert.equal(evaluate('[shnex:distinct (1 2 1 3 2)]'), 'sh_evaluation(nodes([1, 2, 3]))');
    assert.equal(evaluate('[sparql:plus ([shnex:var "x"] 4)]', { scope: [['x', 38n]] }), 'sh_evaluation(nodes([42]))');
    assert.equal(evaluate('[sparql:plus ([shnex:var "unbound"] 4)]'), 'sh_evaluation(nodes([]))');
    assert.equal(evaluate('[sparql:coalesce ((1 2) "ok")]'), "sh_evaluation(nodes([literal('ok', datatype('http://www.w3.org/2001/XMLSchema#string'))]))");
    for (const failing of ['[sparql:abs ((-1 -2))]', '[shnex:count [shnex:instancesOf 42]]', '[shnex:pathValues :p]'])
      assert.equal(evaluate(failing), "sh_evaluation('failure')");
    const graph = parsed(N + `
      :S sh:targetNode :a, :b; sh:property [sh:path :v; sh:values [shnex:pathValues :w]; sh:expression [sparql:less-than ([shnex:var "value"] 10)]].
      :T sh:targetNode :a, :b; sh:nodeByExpression :Has.
      :Has sh:property [sh:path :w; sh:minCount 1].
      :a :w 3. :b :v 12.`);
    const loaded = compileRdfLogic(graph, { profiles: ['shacl'] });
    const result = run(loaded.program, { proof: true });
    assert.equal(checkProof(loaded.program, result.proof).valid, true);
    const component = (name) => result.answers.filter((a) => a.includes(`#sourceConstraintComponent'), iri('http://www.w3.org/ns/shacl#${name}')`)).length;
    assert.equal(component('ExpressionConstraintComponent'), 1);
    assert.equal(component('NodeByExpressionConstraintComponent'), 1);
    assert.ok(result.answers.some((a) => a.includes("#sourceConstraint'), iri('urn:example:Has')")));
  },

  'SHACL expressions and named shape lookups stay within their graph'() {
    const N = '@prefix shnex: <http://www.w3.org/ns/shacl-node-expr#>.\n';
    const graph = parseRdf(P + N + `
      :good { :S sh:targetNode :a; sh:expression true, [shnex:conformsToShape (:a :Named)]; sh:nodeByExpression :Named.
        :Named sh:class :C. :a a :C. }
      :bad { :S sh:targetNode :a; sh:expression false, [shnex:conformsToShape (:a :Named)]; sh:nodeByExpression :Named.
        :Named sh:class :D. }`, { format: 'trig' });
    for (const quads of [graph.quads, [...graph.quads].reverse()]) {
      const loaded = compileRdfLogic({ ...graph, quads }, { profiles: ['shacl'] });
      const result = run(loaded.program, { proof: true });
      assert.equal(checkProof(loaded.program, result.proof).valid, true);
      const conforms = new Map(result.conclusions.filter((t) => t.args[1]?.args[0] === 'http://www.w3.org/ns/shacl#conforms')
        .map((t) => [t.args[3].args[0], t.args[2].args[0]]));
      assert.deepEqual(conforms, new Map([['urn:example:good', 'true'], ['urn:example:bad', 'false']]));
      assert.equal(result.conclusions.filter((t) => t.args[1]?.args[0] === 'http://www.w3.org/ns/shacl#sourceConstraintComponent').length, 3);
    }
  },

  'the CLI rechecks saved SHACL proofs with the captured clock and seed'() {
    const source = P + `@prefix sparql: <http://www.w3.org/ns/sparql#>.
      :S sh:targetNode :a; sh:property [sh:path :p; sh:minCount 2;
        sh:values [sparql:now ()], [sparql:rand ()]].`;
    const cli = (args, proof = '') => {
      const out = [], err = [];
      const code = main(['--shacl', ...args, 'input.ttl'], { readFile: () => source, stdin: () => proof,
        stdout: (s) => out.push(s), stderr: (s) => err.push(s) });
      return { code, stdout: out.join(''), stderr: err.join('') };
    };
    const generated = cli(['--proof']);
    assert.equal(generated.code, 0, generated.stderr);
    assert.match(generated.stdout, /^called\(srl_execution\(/m);
    const checked = cli(['--check-proof', '-'], generated.stdout);
    assert.equal(checked.code, 0, checked.stdout || checked.stderr);
    assert.match(checked.stdout, /verdict\('checked'\)/);
    const missingContext = generated.stdout.replace(/^called\(srl_execution\(.*\)\n/gm, '');
    assert.equal(cli(['--check-proof', '-'], missingContext).code, 2);
  },

  'SHACL report comparison detects wrong fields and preserves result multiplicity and input blank identities'() {
    const expected = report(item());
    assert.equal(compareShaclReports(expected, expected, root).ok, true);
    for (const actual of [report(item('sh:value :wrong')), report(item() + ', ' + item()),
      report(item().replace('sh:focusNode :a', 'sh:focusNode :wrong'))]) {
      const result = compareShaclReports(actual, expected, root);
      assert.equal(result.booleanOk, true);
      assert.equal(result.ok, false);
    }
    assert.equal(compareShaclReports(report(item('sh:value _:other')), report(item('sh:value _:input')), root).ok, false);
    const missingConforms = expected.filter(([, p]) => !p.args[0].endsWith('#conforms'));
    assert.equal(compareShaclReports(missingConforms, expected, root).ok, false);
  },

  'SHACL report paths compare structurally with sharing, and required messages must be preserved'() {
    const expected = report(item('sh:value :a; sh:resultPath (:p [sh:inversePath :q])') + ', ' + item('sh:value :b; sh:resultPath (:p [sh:inversePath :q])'));
    const actual = report(item('sh:value :a; sh:resultPath _:path') + ', ' + item('sh:value :b; sh:resultPath _:path'),
      '_:path rdf:first :p; rdf:rest [rdf:first [sh:inversePath :q]; rdf:rest rdf:nil].');
    assert.equal(compareShaclReports(actual, expected, root).ok, true);
    assert.equal(compareShaclReports(report(item('sh:value :a; sh:resultMessage "extra"')), report(item()), root).ok, true);
    assert.equal(compareShaclReports(report(item()), report(item('sh:value :a; sh:resultMessage "required"')), root).ok, false);
  },

  'SHACL-SPARQL constraints, components and expressions validate with pre-bound values and checked proofs'() {
    const S = '@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#>.\n@prefix xsd: <http://www.w3.org/2001/XMLSchema#>.\n';
    const validate = (text) => {
      const loaded = compileRdfLogic(parsed(S + text), { profiles: ['shacl'] });
      const result = run(loaded.program, { proof: true });
      if (result.haltCode === null) assert.equal(checkProof(loaded.program, result.proof).valid, true);
      return result;
    };
    // $this is pre-bound inside the OPTIONAL too, $PATH is the shape's path,
    // and a message names a projected variable and a parameter.
    const answers = validate(`
      :Labels sh:targetClass :C; sh:sparql [sh:message "missing {?what} at {$this}";
        sh:select "SELECT $this ?what WHERE { OPTIONAL { $this <http://www.w3.org/2000/01/rdf-schema#label> ?l } FILTER(!BOUND(?l)) BIND('label' AS ?what) }"].
      :Ages sh:targetClass :C; sh:path :age; sh:sparql [sh:prefixes :ns; sh:select "SELECT $this ?value WHERE { $this $PATH ?value FILTER(?value < 0) }"].
      :ns sh:declare [sh:prefix "ex"; sh:namespace "urn:example:"^^xsd:anyURI].
      :Ends a sh:ConstraintComponent; sh:parameter [sh:path :suffix];
        sh:validator [sh:ask "ASK { FILTER(STRENDS(STR($value), $suffix)) }"]; sh:message "{$value} must end with {$suffix}".
      :Names sh:targetObjectsOf :name; :suffix "son".
      :a a :C; rdfs:label "a"; :age -1; :name "Ann". :b a :C; :age 3; :name "Dickson".`).answers.join('\n');
    assert.match(answers, /literal\('missing label at urn:example:b'/);
    assert.doesNotMatch(answers, /at urn:example:a'/);
    assert.match(answers, /#resultPath'\), iri\('urn:example:age'\)/);
    assert.match(answers, /#value'\), -1, /);
    assert.match(answers, /#sourceConstraintComponent'\), iri\('urn:example:Ends'\)/);
    assert.match(answers, /literal\('Ann must end with son'/);
    assert.doesNotMatch(answers, /Dickson must/);
    // A select expression is a target; a solution with ?failure true halts.
    const target = validate(`:ns sh:declare [sh:prefix "ex"; sh:namespace "urn:example:"^^xsd:anyURI].
      :S sh:targetNode [sh:select "SELECT ?x WHERE { ?x ex:p 1 }"; sh:prefixes :ns]; sh:class :Never. :a :p 1. :b :p 2.`).answers.join('\n');
    assert.match(target, /#focusNode'\), iri\('urn:example:a'\)/);
    assert.doesNotMatch(target, /#focusNode'\), iri\('urn:example:b'\)/);
    const failing = ':S sh:targetNode :a; sh:sparql [sh:select "SELECT $this (true AS ?failure) WHERE {}"].';
    const halted = validate(failing);
    assert.equal(halted.haltCode, 65);
    assert.equal(halted.conclusions.at(-1), 'false');
    const err = [];
    const out = [];
    assert.equal(main(['--shacl', 'input.ttl'], { readFile: () => P + failing, stdout: (s) => out.push(s), stderr: (s) => err.push(s) }), 65);
    assert.deepEqual(out, []);
    assert.match(err.join(''), /validation failed: a SPARQL solution of the shape iri\('urn:example:S'\) binds \?failure to true for the focus node iri\('urn:example:a'\)/);
    // The pre-binding restrictions are failures, not unsupported features.
    for (const query of ['SELECT $this WHERE { ?x <urn:p> ?y MINUS { ?x <urn:q> ?y } }', 'SELECT $this WHERE { BIND(<urn:a> AS ?this) }',
      'SELECT $this WHERE { VALUES ?this { <urn:a> } }', 'SELECT $this WHERE { SERVICE <urn:s> { ?x <urn:p> ?y } }'])
      assert.throws(() => compileRdfLogic(parsed(`:S sh:targetNode :a; sh:sparql [sh:select "${query}"].`), { profiles: ['shacl'] }),
        (error) => /--shacl:/.test(error.message) && !/unsupported|not supported/.test(error.message));
  },

  'SHACL rules infer by layer, order and run-once rules, delete temporary triples and feed entailment'() {
    const R = '@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#>.\n@prefix shnex: <http://www.w3.org/ns/shacl-node-expr#>.\n@prefix sparql: <http://www.w3.org/ns/sparql#>.\n';
    const infer = (text) => shaclRules(parsed(R + text).quads).map(([s, p, o]) => `${write(s)} ${write(p)} ${write(o)}`).sort();
    const triple = (s, p, o) => `iri('urn:example:${s}') iri('urn:example:${p}') ${typeof o === 'bigint' ? o : `iri('urn:example:${o}')`}`;
    // A shape rule pre-binds $this; a triple rule computes its objects; a
    // template pre-binds its parameter; a global rule closes symmetry.
    assert.deepEqual(infer(`
      :Rect sh:targetClass :R; sh:rule [a sh:SPARQLRule; sh:construct "CONSTRUCT { $this <urn:example:area> ?a } WHERE { $this <urn:example:w> ?w; <urn:example:h> ?h BIND(?w * ?h AS ?a) }"];
        sh:rule [a sh:TripleRule; sh:predicate :double; sh:object [sparql:multiply ([shnex:pathValues :w] 2)]].
      :Sym a sh:SPARQLRuleTemplate; rdfs:subClassOf sh:Rule; sh:parameter [sh:path :property];
        sh:construct "CONSTRUCT { ?o $property ?s } WHERE { ?s $property ?o }".
      :Married a :Sym; :property :spouse.
      :r a :R; :w 3; :h 4. :x :spouse :y.`), [triple('r', 'area', 12n), triple('r', 'double', 6n), triple('y', 'spouse', 'x')]);
    // Layer 1 sees the closure of layer 0; a temporary triple is gone at the end.
    assert.deepEqual(infer(`
      :Close a sh:SPARQLRule; sh:construct "CONSTRUCT { ?a <urn:example:reach> ?c } WHERE { ?a <urn:example:link>|<urn:example:reach> ?b . ?b <urn:example:link> ?c }".
      :Base a sh:SPARQLRule; sh:runOnce true; sh:construct "CONSTRUCT { ?a <urn:example:reach> ?b << ?a <urn:example:reach> ?b >> <http://www.w3.org/ns/shacl#tempTriple> true } WHERE { ?a <urn:example:link> ?b }".
      :Far a sh:SPARQLRule; sh:layer 1; sh:construct "CONSTRUCT { <urn:example:a> <urn:example:far> <urn:example:c> } WHERE { FILTER NOT EXISTS { <urn:example:a> <urn:example:reach> <urn:example:d> } <urn:example:a> <urn:example:reach> <urn:example:c> }".
      :a :link :b. :b :link :c.`), [triple('a', 'far', 'c'), triple('a', 'reach', 'c')]);
    for (const [shapes, message] of [[':S sh:targetNode :a; sh:rule [a :Unknown].', /no rule type that is supported/],
      [':Rule a sh:TripleRule; sh:ruleProcessor "custom"; sh:subject :a; sh:predicate :p; sh:object 1.', /cannot apply/]])
      assert.throws(() => shaclRules(parsed(R + shapes).quads), message);
    // sh:entailment validates the data with what the rules infer, with a checked proof.
    const loaded = compileRdfLogic(parsed(R + `<urn:shapes> sh:entailment sh:RulesEntailment.
      :Typed sh:targetClass :R; sh:rule [a sh:TripleRule; sh:predicate rdf:type; sh:object :Known].
      :MustKnow sh:targetClass :R; sh:class :Known. :r a :R.`), { profiles: ['shacl'] });
    const result = run(loaded.program, { proof: true });
    assert.equal(checkProof(loaded.program, result.proof).valid, true);
    assert.ok(result.answers.some((a) => a.includes('#conforms') && a.includes("literal('true'")));
  },

  'SHACL UI orderings sort groups, nested groups, members, roles and table columns by numeric order'() {
    const U = '@prefix shui: <http://www.w3.org/ns/shacl-ui/>.\n@prefix xsd: <http://www.w3.org/2001/XMLSchema#>.\n';
    const graph = parsed(U + `
      :S sh:property :n, :a, :b, :c, :t, :d, :l1, :l2.
      :G a sh:PropertyGroup; sh:order 5. :Inner a sh:PropertyGroup; shui:parentGroup :G; sh:order 1.
      :n sh:path :name; sh:order 10. :a sh:path :a; sh:group :G; sh:order 2. :b sh:path :b; sh:group :Inner; sh:order -1.
      :c sh:path :c. :t sh:path :t; sh:order "7.5"^^xsd:decimal; sh:node :Row. :Row sh:property :y, :x.
      :y sh:path :y; sh:order 2. :x sh:path :x; sh:order 1.
      :d sh:path :d; sh:order 1; shui:propertyRole shui:LabelRole.
      :l1 sh:path :l1; sh:order 9; shui:propertyRole [shui:propertyRole shui:LabelRole; sh:order 2].
      :l2 sh:path :l2; sh:order 8; shui:propertyRole shui:LabelRole {| sh:order 1 |}.`).quads;
    const name = (e) => (e.group ? `${e.group.args[0].slice(12)}(${e.members.map(name).join(' ')})` : e.args[0].slice(12));
    const at = (local) => new Struct('iri', [`urn:example:${local}`]);
    assert.equal(shaclOrder(graph, { context: 'presentation', nodeShape: at('S') }).map(name).join(' '), 'd G(Inner(b) a) t l2 l1 n c');
    assert.equal(shaclOrder(graph, { context: 'columns', propertyShape: at('t') }).map(name).join(' '), 'x y');
    assert.equal(shaclOrder(graph, { context: 'role', nodeShape: at('S'), role: new Struct('iri', ['http://www.w3.org/ns/shacl-ui/LabelRole']) }).map(name).join(' '), 'l2 l1 d');
  },

  'SHACL UI manifest role selection finds the shape with the requested annotation'() {
    const f = fixture();
    try {
      f.put('manifest.ttl', `
        @prefix shui: <http://www.w3.org/ns/shacl-ui/>.
        <> mf:entries (<#test>).
        <#test> a sht:EvalOrder;
          mf:action [sht:shapesGraph <>; sht:orderingContext sht:RoleSelection;
            sht:nodeShape :S; sht:propertyRole shui:LabelRole];
          mf:result (:Name).
        :S sh:property :Name, :Description, :Unannotated.
        :Name sh:path :name; shui:propertyRole shui:LabelRole.
        :Description sh:path :description; shui:propertyRole shui:DescriptionRole.
        :Unannotated sh:path :label.`);
      const result = runShaclCase(shaclCases(f)[0], f);
      assert.equal(result.ok, true, result.message);
    } finally { f.close(); }
  },

  'an unsupported processor or constraint and a missing graph cannot pass an expected-failure test'() {
    const f = fixture();
    try {
      const c = shaclCases(f)[0];
      c.expected = parsed(':test mf:result sht:Failure.').quads[0][2];
      assert.equal(runShaclCase({ ...c, type: 'EvalWidget' }, f).ok, null);
      assert.equal(runShaclCase({ ...c, requires: ['http://www.w3.org/ns/shacl-test#SRLEvaluation'] }, f).ok, null);
      f.put('core/shapes.ttl', ':S sh:targetNode :a; sh:property [sh:path :p; sh:pattern "a"; sh:flags "m"].');
      const unsupported = runShaclCase(c, f);
      assert.equal(unsupported.ok, false); assert.equal(unsupported.unsupported, true);
      rmSync(join(f.mirror, 'core/data.ttl'));
      assert.throws(() => runShaclCase(c, f), /ENOENT/);
    } finally { f.close(); }
  },
};
