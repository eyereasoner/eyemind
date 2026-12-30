// Executable Logic Script text for compiled statements shown by --program.
import { loadText } from './lang.js';
import { Source } from './program.js';
import { Struct, Var } from './terms.js';
import { floatText } from './writer.js';

// Keep the LS listing and the program it describes in the same order.
// Logical English spells conjunctions as nested and/2 terms.
export function statements(renderGoals = arrayGoals) {
  const clauses = [], sources = [];
  const emit = (kind, head, body, line, file) => {
    if (line !== null) clauses.push(`// ${String(file).replace(/[\r\n\u2028\u2029]/g, ' ')}: line ${line}`);
    clauses.push(statementText(kind, head, body, renderGoals));
    if (kind === 'query') sources.push(new Source('query', 'true', [head], line, file));
    else sources.push(new Source(kind, head, kind === 'backward' && !body.length ? ['true'] : body, line, file));
  };
  const stateHelpers = (title, text) => {
    clauses.push(`// ${title}.`, text);
    sources.push(...loadText(text, title).sources.map((s) => Object.assign(s, { line: null, file: null })));
  };
  return { clauses, sources, emit, stateHelpers };
}

function arrayGoals(body) {
  return body.length === 1 ? javascript(body[0]) : `[${body.map(javascript).join(', ')}]`;
}

export function statementText(kind, head, body, renderGoals = arrayGoals) {
  if (kind === 'fact') return `fact(${javascript(head)})`;
  if (kind === 'query') return `query(${javascript(head)})`;
  const goals = renderGoals(body);
  if (kind === 'contradiction') return `contradiction(${goals})`;
  if (kind === 'backward') return `implied_by(${javascript(head)}, ${body.length ? goals : "'true'"})`;
  return `${kind === 'restricted' ? 'restricted' : 'implies'}(${goals}, ${javascript(head)})`;
}

// Explicit constructors keep quoted names, floats and reserved JS names safe.
export function javascript(term) {
  if (term instanceof Var) return `vars(${JSON.stringify(term.name)})`;
  if (term instanceof Struct) return `struct(${JSON.stringify(term.name)}, ${term.args.map(javascript).join(', ')})`;
  if (typeof term === 'bigint') return `${term}n`;
  if (typeof term === 'number') return `float(${floatText(term)})`;
  return JSON.stringify(term);
}
