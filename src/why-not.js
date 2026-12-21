// A sample of failed paths through ordinary backward search. Read each
// frame before backtracking undoes its bindings. Only the outer search
// counts: a failed probe inside not/1 can make the enclosing goal succeed.
import { PRIMITIVE_KEYS } from './builtins.js';
import { Solver } from './engine.js';
import { goalTerm } from './goals.js';
import { Env, Struct, copyResolved, deref, freshTerm, key, unify } from './terms.js';
import { SourceNaming, write } from './writer.js';

const MAX_PATHS = 10;

// A forward head can suggest where to look. Show the corresponding body
// pattern without executing it under bindings supplied by the question.
function forwardHints(program, goal, env) {
  const hints = [];
  const target = freshTerm(copyResolved(goal, env), 'target');
  for (const clause of program.forward) {
    if (clause.parentId !== null || clause.restricted || clause.templates.length) continue;
    for (const head of clause.heads) {
      if (key(head) !== key(goal) || head === 'true' || head === 'false') continue;
      const bindings = new Env(), names = new SourceNaming();
      if (!unify(head, target, bindings)) continue;
      const body = clause.body.map((item) => write(item, bindings, names));
      hints.push(`  Forward clause ${clause.id} has a matching head. Body pattern: ${body.join(', ')}`);
      if (hints.length === 3) return hints;
    }
  }
  return hints;
}

class DiagnosticSolver extends Solver {
  attempt(frame, env, choices, force) {
    const next = super.attempt(frame, env, choices, force);
    if (next !== null || !this.question || this.truncated) return next;
    const path = [];
    for (let at = frame; at; at = at.parent) path.push(at);
    if (path.at(-1).goals !== this.question) return next;
    if (this.paths.size === MAX_PATHS) {
      this.truncated = true;
      return next;
    }
    const names = new SourceNaming();
    const show = (term) => write(term, env, names);
    const lines = [];
    for (const at of path.reverse()) {
      const by = at.pending?.by;
      if (by instanceof Struct && by.name === 'clause') {
        lines.push(`Trying ${show(at.pending.goal)} by clause ${by.args[0]}`);
      }
      for (const node of at.nodes) lines.push(`  Holds: ${show(node.goal)}`);
    }
    const goal = deref(frame.goals[frame.index], env);
    const id = key(goal);
    if (id === 'not/1') lines.push(`  Negation failed: ${show(goal.args[0])} has a solution`);
    else if (PRIMITIVE_KEYS.has(id)) lines.push(`  Test failed: ${show(goal)}`);
    else {
      lines.push(`  No match: ${show(goal)}`);
      lines.push(...forwardHints(this.program, goal, env));
    }
    this.paths.set(lines.join('\n'), path.length);
    return next;
  }
}

export function whyNot(program, input, options) {
  const goal = goalTerm(input);
  const solver = new DiagnosticSolver(program, options);
  solver.forward(false);
  const result = (message) => ({ stdout: message + '\n', stats: solver.stats, haltCode: solver.haltCode });
  if (solver.haltCode !== null) return result("Halted on 'false' before the goal could be tried.");
  solver.recording = true;
  solver.paths = new Map();
  solver.question = [goal];
  for (const [env] of solver.solve(solver.question)) {
    return result(`Goal holds: ${write(goal, env, new SourceNaming())}`);
  }
  const lines = [`No answer for ${write(goal)}.`];
  const paths = [...solver.paths].sort((a, b) => a[1] - b[1]);
  for (const [index, [path]] of paths.entries()) {
    if (paths.length > 1) lines.push(`Path ${index + 1}:`);
    lines.push(path);
  }
  if (solver.truncated) lines.push(`Showing the first ${MAX_PATHS} distinct paths.`);
  return result(lines.join('\n'));
}
