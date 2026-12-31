// Why a goal of a Logic Markdown page has no answer: for each rule that could
// conclude it, the conditions that hold and the first one that fails, and then
// the same for that condition. The page's own rules are tried, so
// calculations, totals and negations give what they give in a run.
import { Solver } from './engine.js';
import { checkClaim, describe, describeTotal, escape, guardText, inCase, presenter, reasonText } from './md.js';
import { shortLinks } from './md-lines.js';
import { isCollection, replaced, totalOf } from './md-totals.js';
import { Env, Struct, Var, compareTerms, copyResolved, freshTerm, unify } from './terms.js';
import { write } from './writer.js';

const MAX_MATCHES = 3;    // of one condition, and facts shown as examples
const MAX_FACTS = 1000;   // compared to find the facts most like a goal
const MAX_LINES = 20;
const call = (name, ...args) => new Struct(name, args);
const isAtom = (goal) => goal instanceof Struct && goal.name.startsWith('$md:');
const listed = (items, last = ' and ') => (items.length > 1 ? items.slice(0, -1).join(', ') + last + items.at(-1) : items.join(''));

function variablesIn(term, found = new Set()) {
  if (term instanceof Var) found.add(term);
  else if (term instanceof Struct) for (const arg of term.args) variablesIn(arg, found);
  return found;
}

// A goal whatever its variables are called.
function variant(goal) {
  return write(replaced(goal, new Map([...variablesIn(goal)].map((variable, i) => [variable, new Var('A' + i)]))));
}

// A goal of a body without the once/1 around it.
const inner = (goal) => (goal.name === 'once' ? goal.args[0] : goal);
// Whether a goal gives a value to its first or last argument.
const assigns = (goal) => ['is', 'md:is'].includes(inner(goal).name);
const hasAmount = (goal) => goal instanceof Struct && (/^\$(?:amount:|sum$|equals$)/.test(goal.name) || goal.args.some(hasAmount));

class Inquiry {
  constructor(loaded, options, show) {
    this.loaded = loaded;
    this.show = show;
    this.solver = new Solver(loaded.program, options);
    this.solver.forward(false);
    this.lines = [];
    this.pending = [];
    this.seen = new Set();
    // Relations that a case decides are possible in some case, or in none.
    this.cased = new Set(loaded.compiled.open);
  }

  say(goal) { return describe(goal, this.show); }

  // The instances of a term for the ways that goals hold, each once.
  matches(goals, term, limit) {
    const found = new Map();
    for (const [env] of this.solver.solve(goals.length ? goals : ['true'])) {
      const value = copyResolved(term, env);
      found.set(write(value), value);
      if (found.size === limit) break;
    }
    return [...found.values()];
  }

  // A goal that a case decides holds here when a case could make it hold.
  tried(goal) {
    const atom = goal.name === 'never' ? goal.args[0] : goal;
    if (!isAtom(atom) || !this.cased.has(atom.name.slice(4))) return goal;
    return goal === atom ? call('cases:possible', atom) : 'true';
  }

  // A rule of the page for one goal, with the values of the goal and with its
  // own names for the other variables, or null when its head does not match.
  applied(source, id, goal) {
    const heads = source.head.name === 'or' ? this.alternatives(source.head) : [source.head];
    const labels = this.loaded.compiled.variables.get(id) ?? new Map();
    return heads.filter((head) => head.name === goal.name && head.args.length === goal.args.length).flatMap((head) => {
      const env = new Env(), rule = call('rule', head, ...source.body);
      const own = new Map([...variablesIn(rule)].map((variable) => [variable, new Var(variable.name)]));
      const fresh = replaced(rule, own), asked = freshTerm(goal, 'goal');
      if (!unify(fresh.args[0], asked, env)) return [];
      // Two variables can have become one, which takes the name of the rule.
      const names = new Map(), used = new Set();
      for (const [variable, copy] of own) {
        const value = copyResolved(copy, env);
        if (!(value instanceof Var) || names.has(value)) continue;
        let name = (labels.get(variable.name) ?? variable.name).replace(/^\?/, '');
        while (used.has(name)) name += '_';
        used.add(name);
        names.set(value, new Var(name));
      }
      return [replaced(copyResolved(fresh, env), names).args.filter((item) => item !== 'true')];
    });
  }

  alternatives(head) { return head.name === 'or' ? head.args.flatMap((arg) => this.alternatives(arg)) : [head]; }

  // The conditions of a body as its rule writes them, without the checks that
  // values are numbers and without the lists behind totals.
  conditions(body) {
    return body.flatMap((goal, i) => {
      if (guardText(goal) !== null || isCollection(goal)) return [];
      const total = i > 0 ? totalOf(body, i) : null;
      return [total ? describeTotal(total, this.show) : this.say(goal)];
    });
  }

  // What fails, in words. The body has the values of the conditions before it.
  failure(body, index) {
    const goal = body[index], total = index > 0 ? totalOf(body, index) : null;
    if (total || assigns(goal)) {
      // The value that the rule calculates, whatever value was asked for.
      const at = total ? 1 : 0, value = new Var('Value'), about = inner(goal);
      const args = about.args.map((arg, i) => (i === at ? value : arg));
      const [found] = this.matches([call('once', new Struct(about.name, args))], value, 1);
      const written = total ? describeTotal(total, this.show).slice(this.show(total.result).length + 3) : this.say(about.args[1]);
      if (found === undefined) return written + ' has no value, because nothing matches';
      return written + ' is ' + this.show(found) + ' and not ' + this.show(about.args[at]);
    }
    if (goal.name === 'not') {
      const about = goal.args[0];
      this.pending.push(call('holds', about));
      return 'the rule asks for ' + this.say(goal) + ', and ' + this.say(about) + ' holds';
    }
    if (isAtom(goal) || goal.name === 'certain') this.pending.push(goal);
    return this.say(goal) + ' does not';
  }

  // One line for each closest way in which a rule fails.
  rule([head, ...body], place) {
    // Amounts that nobody knows can satisfy any comparison here.
    const goals = body.filter((item) => !hasAmount(item)), tried = goals.map((item) => this.tried(item));
    let reached = 0;
    while (reached < goals.length && this.matches(tried.slice(0, reached + 1), 'true', 1).length) reached++;
    // The first condition of a check is the answer that it is about.
    const check = checkClaim(head) !== null;
    const from = (goal, about) => '- ' + (check ? this.say(about) + ' fails the check' : this.say(goal) + ' does not follow from the rule') + place + ': ';
    if (reached === goals.length) {
      // Only a case, or a thing that some introduces, can still differ.
      const [{ args }] = this.matches(tried, new Struct('rule', [head, ...goals]), 1);
      const holds = goals.length ? listed(this.conditions(args.slice(1))) : 'it';
      this.lines.push(from(args[0]) + holds + (this.cased.has(head.name.slice(4)) ? ' can hold, but no case has this conclusion.' : (args.length > 2 ? ' hold' : ' holds') + ', but the rule concludes it about a new thing without a name.'));
      return;
    }
    const matches = this.matches(tried.slice(0, reached), new Struct('rule', [head, ...goals]), MAX_MATCHES + 1);
    for (const { args: [concluded, ...args] } of matches.slice(0, MAX_MATCHES)) {
      const before = this.conditions(args.slice(check ? 1 : 0, reached));
      const fails = this.failure(args, reached);
      const alone = fails.endsWith(' does not') ? fails + ' hold' : fails;
      this.lines.push(from(concluded, args[0]) + (before.length ? listed(before) + (before.length > 1 ? ' hold' : ' holds') + ', but ' + fails : alone) + '.');
    }
    if (matches.length > MAX_MATCHES) this.lines.push('- More matches fail at this condition of the rule' + place + '.');
  }

  // Why a goal holds that a rule forbids: the first rule that gives it.
  holds(goal) {
    for (const [source, id, place] of this.rulesOf(goal)) {
      for (const [, ...body] of this.applied(source, id, goal)) {
        const [found] = this.matches(body, new Struct('body', body), 1);
        if (found) return this.lines.push('- ' + this.say(goal) + ' follows from ' + listed(this.conditions(found.args)) + place + '.');
      }
    }
    return this.lines.push('- ' + this.say(goal) + ' is a given fact.');
  }

  // The rules of the page with this relation in their head, as [source, clause, place].
  rulesOf(goal) {
    const found = [];
    let id = 0;
    for (const source of this.loaded.program.sources) {
      if (source.kind === 'tabled') continue;
      id++;
      if (source.kind !== 'forward' || source.line === null || this.loaded.compiled.items.has(source)) continue;
      if (!this.alternatives(source.head).some(({ name }) => name === goal.name)) continue;
      found.push([source, id, ' (' + escape(String(source.file).replace(/[\r\n]+/g, ' ')) + ', line ' + source.line + ')']);
    }
    return found;
  }

  // Facts of the relation, those that share most with the goal first.
  similar(goal) {
    const any = new Struct(goal.name, goal.args.map((_, i) => new Var('A' + i)));
    const text = (value) => write(value).toLowerCase(), wanted = goal.args.map((arg) => (arg instanceof Var ? null : text(arg)));
    // Of two facts that share as many values, the one that shares an earlier value.
    const shared = (fact) => fact.args.reduce((total, arg, i) => total + (text(arg) === wanted[i] ? 1 + 1 / (i + 2) ** 2 : 0), 0);
    const facts = this.matches([this.tried(any)], any, MAX_FACTS).map((fact) => [shared(fact), fact]);
    return facts.sort(([a, left], [b, right]) => b - a || compareTerms(left, right)).map(([, fact]) => fact);
  }

  atom(goal) {
    const { compiled } = this.loaded, label = this.say(goal), candidates = this.rulesOf(goal);
    let rules = 0;
    for (const [source, id, place] of candidates) {
      for (const rule of this.applied(source, id, goal)) {
        rules++;
        this.rule(rule, place);
      }
    }
    if (rules) return;
    const facts = this.similar(goal), shown = facts.slice(0, MAX_MATCHES).map((fact) => this.say(fact));
    const name = goal.name.slice(4), data = compiled.selected.has(name) ? ' in the data' : '';
    this.lines.push('- No fact' + data + ' matches ' + label + (candidates.length ? ', and no rule concludes it' : '') +
      (!facts.length ? '. There are no facts of this relation.' : facts.length > shown.length ? '. Others are ' + listed(shown) + '.' : facts.length > 1 ? '. The facts are ' + listed(shown) + '.' : '. The only fact is ' + shown[0] + '.'));
  }

  // A goal about cases: a case without it, or why no case has it.
  cases(goal) {
    const about = goal.args[0], label = this.say(about);
    if (goal.name === 'open_case' && this.matches([call('certain', about)], 'true', 1).length) {
      this.lines.push('- ' + this.say(goal) + ' has no case, because ' + label + ' holds in every case.');
      return;
    }
    const found = goal.name === 'certain' ? this.matches([call('open_case', about, new Var('Case'))], call('case', about, new Var('Case')), 1) : [];
    // The variables of the pattern are those of the goals, so ask again by name.
    const holder = new Var('Case'), cases = found.length ? this.matches([call('open_case', about, holder)], call('case', about, holder), MAX_MATCHES) : [];
    for (const { args: [literal, list] } of cases) {
      this.lines.push('- certain ' + this.say(literal) + ' fails, because ' + this.say(literal) + ' does not hold in ' + (list === '[]' ? 'a case' : 'the case ' + inCase(list, this.show)) + '.');
    }
    if (cases.length) return;
    this.lines.push('- ' + this.say(goal) + ' fails, because no case has ' + label + '.');
    if (isAtom(about)) this.pending.push(about);
  }

  explain(goals) {
    this.pending.push(...goals);
    for (const goal of this.pending) {
      const key = variant(goal);
      if (this.seen.has(key)) continue;
      this.seen.add(key);
      if (this.lines.length >= MAX_LINES) {
        this.lines.push('- Other conditions fail as well. Ask about one of them for its reason.');
        break;
      }
      if (goal.name === 'certain' || goal.name === 'open_case') this.cases(goal);
      else if (goal.name === 'holds') this.holds(goal.args[0]);
      else this.atom(goal);
    }
    return this.lines;
  }
}

// The pattern of a question, with the names of its variables.
const patternOf = ({ pattern, names }) => replaced(pattern, new Map([...variablesIn(pattern)].map((variable) => [variable, new Var(names.get(variable.name) ?? variable.name)])));

// The lines for the questions that have no answer.
export function reasonsAgainst(loaded, outputs, options, show) {
  const inquiry = new Inquiry(loaded, options, show);
  return inquiry.explain(outputs.map(patternOf));
}

// The document of --why-not, whose goal compileMd was asked about.
export function whyNotMd(loaded, options = {}) {
  const show = presenter(loaded), inquiry = new Inquiry(loaded, options, show), { solver } = inquiry;
  const document = (lines) => ({ stdout: shortLinks(lines.join('\n') + '\n', loaded.compiled.labels), stats: solver.stats, haltCode: solver.haltCode });
  const goal = patternOf([...loaded.compiled.outputs.values()][0]), heading = '## Why not ' + inquiry.say(goal);
  if (solver.haltCode !== null) {
    const reason = reasonText(loaded, solver.halt, show);
    return document([heading, '', 'The facts and rules contradict each other, so no question has an answer.', ...(reason ? ['', reason] : [])]);
  }
  const [answer] = inquiry.matches([goal], goal, 1);
  if (answer) return document([heading, '', 'It holds: ' + inquiry.say(answer) + '.']);
  return document([heading, '', ...inquiry.explain([goal])]);
}
