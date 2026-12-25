// Executable Logic Script text for compiled statements shown by --program.
import { Struct, Var } from './terms.js';
import { floatText } from './writer.js';

export function statementText(kind, head, body) {
  const goals = body.length === 1 ? js(body[0]) : `[${body.map(js).join(', ')}]`;
  if (kind === 'fact') return `fact(${js(head)})`;
  if (kind === 'query') return `query(${js(head)})`;
  if (kind === 'backward') return `implied_by(${js(head)}, ${body.length ? goals : "'true'"})`;
  return `${kind === 'restricted' ? 'restricted' : 'implies'}(${goals}, ${js(head)})`;
}

// Explicit constructors keep quoted names, floats and reserved JS names safe.
function js(term) {
  if (term instanceof Var) return `vars(${JSON.stringify(term.name)})`;
  if (term instanceof Struct) return `struct(${JSON.stringify(term.name)}, ${term.args.map(js).join(', ')})`;
  if (typeof term === 'bigint') return `${term}n`;
  if (typeof term === 'number') return `float(${floatText(term)})`;
  return JSON.stringify(term);
}
