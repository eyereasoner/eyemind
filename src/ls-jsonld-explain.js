// Explain a checked LS in JSON-LD claim through the source statements behind its
// clauses. Forward steps supply their own premises. For a backward answer
// recover one matching body from the certificate, with the original call's
// bindings: asking with the answer already bound could change a control.
import { caseStatements, connectedStatements, isCaseWork } from './cases.js';
import { Reliance, Settler, Unsettled } from './closure.js';
import { freshClause, variant } from './common.js';
import { checkProof, readProof } from './proof.js';
import { Env, EyemindError, Struct, copyResolved, freshTerm, isCallable, isTerm, key, properListItems, unify } from './terms.js';
import { write } from './writer.js';

function show(term) {
  if (!(term instanceof Struct)) return write(term);
  const [s, p, o, g] = term.args;
  switch (key(term)) {
    case 'iri/1': return `<${s}>`;
    case 'graph/1': return `quote { ${(properListItems(s) ?? []).map(show).join(' . ')} }`;
    case 'ls_result/1': return show(s);
    case 'cases:clause/2': return properListItems(p).map(show).join(' or ');
    case 'rdf/3':
    case 'rdf/4':
    case 'result_rdf/4':
      return `${show(s)} ${show(p)} ${show(o)}` + (g === undefined || g === 'default_graph' ? '' : ` in ${show(g)}`);
    case 'ls_statement/4': return `${show(s)} statement ${show(p)} is ${show(o)} of type ${show(g)}`;
    case 'ls_source/5': return `${show(new Struct('rdf', term.args.slice(1)))} in program ${show(s)}`;
    default: return write(term);
  }
}

export function explainLsJson({ program, compiled }, document) {
  const report = checkProof(program, document);
  if (!report.valid) throw new EyemindError(`cannot explain an invalid proof: ${report.failures[0]?.detail ?? 'check failed'}`);
  const { claims, certificate, stepOf } = readProof(document);
  const settler = new Settler(program, {
    answers: (call) => certificate.calls.get(variant(call, true)) ?? null,
    facts: (goalKey) => certificate.listings.get(goalKey) ?? null,
  });
  const calls = new Map();
  for (const [id, answers] of certificate.calls) {
    for (const answer of answers) {
      const tag = variant(answer);
      if (!calls.has(tag)) calls.set(tag, certificate.callTerms.get(id));
    }
  }
  let serial = 0;
  function support(goal) {
    if (!isCallable(goal)) return null;
    const step = stepOf(goal);
    // A clause of one literal that holds is explained as that literal.
    if (isTerm(goal, 'cases:clause', 2) && step && program.byId.get(Number(step.by.args[0]))?.origin === 0) {
      return support(properListItems(goal.args[1])[0]);
    }
    // Statements that leave no case are the reason for their contradiction.
    const connected = goal === 'false' && step?.uses.find((use) => isTerm(use, 'cases:connected', 2));
    if (connected) return { id: null, uses: connectedStatements(connected), cases: true };
    if (step) return { id: step.by instanceof Struct && step.by.name === 'clause' ? Number(step.by.args[0]) : null, uses: step.uses.filter((use) => !isCaseWork(use)) };
    if (program.hasCases && (isTerm(goal, 'certain', 1) || isTerm(goal, 'open_case', 2))) {
      const [asked] = goal.args;
      const uses = caseStatements(certificate, isTerm(asked, 'never', 1) ? asked.args[0] : asked);
      return uses ? { id: null, uses, cases: true } : { id: null, uses: [goal.args[0]] };
    }
    const original = calls.get(variant(goal)) ?? goal;
    for (const clause of program.candidates(original, new Env(), key(goal))) {
      if (clause.forward || clause.parentId !== null || (original === goal && clause.body.length)) continue;
      const env = new Env(), call = freshTerm(original, `call${++serial}`);
      const [head, body] = freshClause(clause, `explain${serial}`);
      if (!unify(call, head, env)) continue;
      try {
        for (const _ of settler.solveAll(body, 0, env, new Reliance())) { // eslint-disable-line no-unused-vars
          if (variant(copyResolved(call, env)) === variant(goal)) {
            const uses = compiled.origins.has(clause.id) ? body.map((item) => copyResolved(item, env)) : [];
            return { id: clause.id, uses };
          }
        }
      } catch (error) {
        if (!(error instanceof Unsettled || error instanceof EyemindError)) throw error;
      }
    }
    return null;
  }

  const blocks = [], seen = new Map();
  let sequence = 0;
  for (const claim of claims) {
    const lines = [];
    const pending = [{ goal: claim, depth: 0 }];
    while (pending.length) {
      const { goal, depth } = pending.pop();
      const indent = '  '.repeat(depth);
      const tag = variant(goal);
      if (depth && seen.has(tag)) {
        lines.push(`${indent}because of [${seen.get(tag)}]`);
        continue;
      }
      const number = ++sequence;
      seen.set(tag, number);
      lines.push(`${indent}${depth ? 'because' : 'Answer'} ${show(goal)} [${number}]`);
      const reason = support(goal);
      if (!reason) continue;
      if (reason.cases) lines.push(`${indent}  by considering every case`);
      const info = compiled.origins.get(program.byId.get(reason.id)?.origin || reason.id);
      if (info) {
        const name = info.node.name === 'iri' ? ` ${show(info.node)}` : '';
        lines.push(`${indent}  ${info.kind}${name} in ${info.file}, statement ${info.index} (clause ${reason.id})`);
      } else if (reason.id) lines.push(`${indent}  clause ${reason.id}`);
      for (const item of [...reason.uses].reverse()) {
        if (item instanceof Struct && ['ls_subject/1', 'ls_object/1', 'ls_graph/1', 'ls_iri/1', 'ls_quoted/3', 'is_ground/1'].includes(key(item))) continue;
        pending.push({ goal: item, depth: depth + 1 });
      }
    }
    blocks.push(lines.join('\n'));
  }
  return blocks.length ? blocks.join('\n\n') + '\n' : 'No answers.\n';
}
