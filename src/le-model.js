// Quantity models are lowered to ordinary LE templates, rules and scenarios.
import { unitConversion, vector } from './qudt.js';
import { EyemindError, Struct, Var } from './terms.js';
import { leLanguage, leLanguages } from './le-languages.js';

const U = 'http://qudt.org/vocab/unit/';
const GROUPS = Object.entries({
  length: { m: 'M', cm: 'CentiM', mm: 'MilliM', km: 'KiloM' },
  area: { 'm^2': 'M2', 'cm^2': 'CentiM2' },
  time: { s: 'SEC', ms: 'MilliSEC', min: 'MIN', h: 'HR' },
  mass: { kg: 'KiloGM', g: 'GM' },
  speed: { 'm/s': 'M-PER-SEC', 'km/h': 'KiloM-PER-HR' },
  acceleration: { 'm/s^2': 'M-PER-SEC2' },
  dimensionless: { '1': 'UNITLESS' },
});
const TYPES = new Map(GROUPS.map(([type, units]) => [type, Object.keys(units)[0]]));
const UNITS = new Map(GROUPS.flatMap(([type, units]) => Object.entries(units)
  .map(([symbol, name]) => [symbol, { iri: U + name, canonical: TYPES.get(type) }])));
const SCALAR = [0, 0, 0, 0, 0, 0, 0];
const IDENTIFIER = '[A-Za-z][A-Za-z0-9_]*';
const NUMBER = '(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:[eE][+-]?[0-9]+)?';
const UNIT = '[A-Za-z][A-Za-z0-9]*(?:\\^[0-9]+)?(?:/[A-Za-z][A-Za-z0-9]*(?:\\^[0-9]+)?)*';
const LEXEME = new RegExp(`(${NUMBER})(?:[ \\t]+(${UNIT}|1(?![A-Za-z0-9._])))?|(${IDENTIFIER})|[^\\s]`, 'g');
const DECLARATION = new RegExp(`^(given|compute)\\s+(${IDENTIFIER})\\s*:\\s*(${IDENTIFIER})(?:\\s*=\\s*(.+))?$`);
const ASSIGNMENT = new RegExp(`^(${IDENTIFIER})\\s*=\\s*([+-]?${NUMBER})(?:[ \\t]+(${UNIT}|1))?$`);
const quote = JSON.stringify;
const same = (a, b) => a.every((exponent, i) => exponent === b[i]);
const finite = (number) => !/[eE]/.test(number) || Number.isFinite(Number(number));

// Formulas and declarations share one notation. These phrases give the lowered
// rules and their answers the language selected by the ordinary LE opener.
const WORDING = {
  en: ['quantity', 'was measured as', 'in', 'the model applies', 'requirement', 'expectation', 'is requested', 'is satisfied', 'has status', 'passed', 'failed', 'value', 'checks'],
  nl: ['grootheid', 'heeft meting', 'in', 'het model geldt', 'voorwaarde', 'toets', 'is gevraagd', 'is voldaan', 'heeft status', 'geslaagd', 'mislukt', 'waarde', 'toetsen'],
  pt: ['grandeza', 'foi medida como', 'em', 'o modelo aplica', 'condição', 'teste', 'foi pedido', 'foi satisfeito', 'tem estado', 'aprovado', 'reprovado', 'valor', 'testes'],
  es: ['magnitud', 'se midió como', 'en', 'el modelo aplica', 'condición', 'prueba', 'fue solicitada', 'fue satisfecha', 'tiene estado', 'superada', 'fallida', 'valor', 'pruebas'],
  fr: ['grandeur', 'a pour mesure', 'en', 'le modèle est applicable', 'condition', 'test', 'est demandé', 'est satisfait', 'a pour résultat', 'réussi', 'échoué', 'valeur', 'tests'],
  it: ['grandezza', 'ha misura', 'in', 'il modello si applica', 'condizione', 'prova', 'è richiesta', 'è soddisfatta', 'ha esito', 'superata', 'fallita', 'valore', 'prove'],
  de: ['Größe', 'wurde gemessen als', 'in', 'das Modell gilt', 'Bedingung', 'Prüfung', 'ist angefordert', 'ist erfüllt', 'hat Status', 'bestanden', 'fehlgeschlagen', 'Wert', 'Prüfungen'],
  sv: ['storhet', 'mättes som', 'i', 'modellen gäller', 'villkor', 'test', 'är begärt', 'är uppfyllt', 'har status', 'godkänt', 'underkänt', 'värde', 'tester'],
  da: ['størrelse', 'blev målt som', 'i', 'modellen gælder', 'betingelse', 'test', 'er anmodet', 'er opfyldt', 'har status', 'bestået', 'fejlet', 'værdi', 'test'],
  pl: ['wielkość', 'ma pomiar', 'w', 'model obowiązuje', 'warunek', 'test', 'jest wymagany', 'jest spełniony', 'ma wynik', 'zaliczony', 'niezaliczony', 'wartość', 'testy'],
};

function modelLines(text) {
  return String(text).split('\n').map((source, i) => ({
    line: i + 1, source: source.replace(/[%#].*$/, '').trim(),
  })).filter(({ source }) => source);
}

const LEADING_COMMENTS = /^\s*(?:[%#][^\n]*\n\s*)*/;
const MODEL = /^model(?:\s|$)/;
export function isLeModel(text) {
  const first = String(text).replace(LEADING_COMMENTS, '');
  if (MODEL.test(first)) return true;
  const end = first.indexOf('\n');
  return end >= 0 && MODEL.test(first.slice(end + 1).replace(LEADING_COMMENTS, '')) && Boolean(leLanguage(first));
}

function conversion(unit, fail, target = UNITS.get(unit)?.canonical) {
  const from = UNITS.get(unit);
  if (!from) fail(`unknown unit ${unit}`);
  const result = unitConversion(from.iri, UNITS.get(target).iri);
  if (!result || result.offset !== 0) fail(`unit ${unit} is incompatible with ${target}`);
  return { scale: result.scale, dimension: vector(result.dimensionVector.split('/').at(-1)) };
}

function dimensionOf(expression, dimensions, fail) {
  const visit = (term) => {
    if (term instanceof Var) {
      const dimension = dimensions.get(term.name);
      if (!dimension) fail(`unknown quantity ${term.name}`);
      return dimension;
    }
    if (typeof term === 'bigint' || typeof term === 'number' || term === 'pi' || term instanceof Struct && term.name === 'decimal') return SCALAR;
    if (!(term instanceof Struct)) fail('expected a quantity, number or pi');
    const [left, right] = term.args.map(visit);
    switch (term.name) {
      case 'add': case 'sub':
        if (!same(left, right)) fail('addition and subtraction require matching dimensions');
        return left;
      case 'mul': return left.map((power, i) => power + right[i]);
      case 'div': return left.map((power, i) => power - right[i]);
      case 'sqrt': return left.map((power) => power / 2);
      case 'abs': case 'neg': return left;
      default: return fail(`unsupported function ${term.name}`);
    }
  };
  // The LE expression parser gives each division a result variable.
  for (const { name, args } of expression.goals) {
    if (name !== 'le:divide') fail('invalid arithmetic expression');
    const [left, right, quotient] = args;
    dimensions.set(quotient.name, visit(new Struct('div', [left, right])));
  }
  return visit(expression.term);
}

function formula(text, quantities, parse, fail) {
  const dimensions = new Map(), references = new Set(), typed = [], rendered = [];
  for (const [token, number, unit, identifier] of text.matchAll(LEXEME)) {
    if (number) {
      if (!finite(number)) fail(`nonfinite number ${number}`);
      if (unit) {
        const { dimension, scale } = conversion(unit, fail);
        const variable = `Y${dimensions.size + 1}`;
        dimensions.set(variable, dimension);
        typed.push(variable);
        rendered.push(scale === 1 ? number : `(${number} * ${scale})`);
      } else {
        typed.push(number);
        rendered.push(number);
      }
      continue;
    }
    const quantity = quantities.get(identifier);
    if (quantity) {
      references.add(quantity);
      dimensions.set(quantity.variable, quantity.dimension);
      typed.push(quantity.variable);
      rendered.push(quantity.variable);
    } else {
      if (identifier && !['pi', 'sqrt', 'abs'].includes(identifier)) fail(`unknown quantity or function ${identifier}`);
      if (!identifier && !'+-*/()'.includes(token)) fail(`unexpected ${token} in an arithmetic expression`);
      typed.push(token);
      rendered.push(token);
    }
  }
  const expression = parse(typed.join(' '));
  if (!expression) fail('invalid arithmetic expression');
  const dimension = dimensionOf(expression, dimensions, fail);
  // LE evaluates pi inside arithmetic, so a formula consisting of pi still needs an operation.
  return { text: expression.term === 'pi' ? '0 + pi' : rendered.join(' '), dimension, references };
}

function condition(text, quantities, parse, fail) {
  const match = /^(.+?)\s*(<=|>=|!=|=|<|>)\s*(.+)$/.exec(text);
  if (!match) fail('expected a comparison');
  const [, lhs, op, rhs] = match;
  const left = formula(lhs, quantities, parse, fail), right = formula(rhs, quantities, parse, fail);
  if (!same(left.dimension, right.dimension)) fail('comparison requires matching dimensions');
  // Force numeric equality even when both sides consist of a single term.
  const comparison = op === '=' || op === '!=' ? `(0 + ${left.text}) ${op} (0 + ${right.text})` : `${left.text} ${op} ${right.text}`;
  return { text: comparison, references: new Set([...left.references, ...right.references]) };
}

export function expandLeModel(text, file, parse) {
  const code = leLanguage(text) ?? 'en';
  const locale = leLanguages[code];
  const rows = modelLines(text);
  const stop = (line, message) => { throw new EyemindError(`${file}: line ${line}: Logical English model: ${message}`); };
  if (!MODEL.test(rows[0].source)) {
    const opener = rows.shift();
    if (!/:\s*prolog\.$/i.test(opener.source)) stop(opener.line, 'expected prolog as the target language');
  }
  const [header, ...lines] = rows;
  if (!/^model\s+\S/.test(header.source)) stop(header.line, 'expected a model name');
  const quantities = new Map(), inputs = new Map(), requirements = [], computations = [], scenarios = new Map();
  let scenario = null;
  for (const { source, line } of lines) {
    const fail = (message) => stop(line, message);
    const start = /^scenario\s+([a-z][a-z0-9-]*)$/.exec(source);
    if (start) {
      const name = start[1];
      if (scenarios.has(name)) fail(`duplicate scenario ${name}`);
      scenario = { name, line, values: new Map(), checks: [] };
      scenarios.set(name, scenario);
    } else if (scenario) {
      if (/^expect\s+/.test(source)) {
        scenario.checks.push({ ...condition(source.replace(/^expect\s+/, ''), quantities, parse, fail), line });
        continue;
      }
      const assignment = ASSIGNMENT.exec(source);
      if (!assignment) fail('expected an input measurement or an expect comparison');
      const [, name, number, unit = '1'] = assignment, input = inputs.get(name);
      if (!input) fail(`scenario values must name a given quantity, found ${name}`);
      if (scenario.values.has(name)) fail(`duplicate value for ${name}`);
      if (!finite(number)) fail(`nonfinite number ${number}`);
      const { scale } = conversion(unit, fail, input.unit);
      if (!input.units.has(unit)) input.units.set(unit, { scale, line });
      scenario.values.set(name, { number: number.replace(/^\+/, ''), unit, line });
    } else if (/^require\s+/.test(source)) {
      requirements.push({ ...condition(source.replace(/^require\s+/, ''), inputs, parse, fail), line });
    } else {
      const declaration = DECLARATION.exec(source);
      if (!declaration) fail('expected given NAME : TYPE, require COMPARISON, compute NAME : TYPE = FORMULA or scenario NAME');
      const [, kind, name, type, expression] = declaration, unit = TYPES.get(type);
      if (!unit) fail(`unknown quantity type ${type}`);
      if (quantities.has(name) || ['pi', 'sqrt', 'abs'].includes(name)) fail(`quantity name ${name} is already in use`);
      const { dimension } = conversion(unit, fail);
      const quantity = { name, variable: `X${quantities.size + 1}`, unit, dimension, line };
      if (kind === 'given') {
        if (expression !== undefined) fail('put input values in a scenario');
        inputs.set(name, { ...quantity, units: new Map() });
      } else {
        if (expression === undefined) fail(`expected a formula for ${name}`);
        const value = formula(expression, quantities, parse, fail);
        if (!same(value.dimension, dimension)) fail(`formula for ${name} does not have the dimension of ${type}`);
        computations.push({ quantity, value });
      }
      quantities.set(name, quantity);
    }
  }
  if (!computations.length) stop(header.line, 'expected at least one compute declaration');
  if (!scenarios.size) stop(header.line, 'expected at least one scenario');
  for (const { name, line, values } of scenarios.values()) {
    for (const input of inputs.keys()) if (!values.has(input)) stop(line, `scenario ${name} needs a value for ${input}`);
  }

  const output = [], origins = [];
  const write = (line, ...sentences) => {
    for (const sentence of sentences) { output.push(sentence); origins.push(line); }
  };
  const [quantityWord, measuredWord, inWord, applies, requirement, expectation, requested, satisfied, status, passed, failed, valueWord, checksWord] = WORDING[code];
  const phrasing = (key, en, nl = en) => locale?.phrases[key][0] ?? (code === 'nl' ? nl : en);
  const is = phrasing('is', 'is'), and = phrasing('and', 'and', 'en'), ifWord = phrasing('if', 'if', 'als');
  const not = phrasing('not', 'it is not the case that', 'het is niet zo dat');
  const dialectNumbers = (expression) => locale ? expression.replaceAll(/(\d*)\.(?=\d)/g, (_, digits) => `${digits || '0'},`) : expression;
  const valueOf = ({ name, variable, unit }) => `${quantityWord} ${quote(name)} ${is} ${variable} ${quote(unit)}`;
  const measured = (name, variable, unit) => `${quantityWord} ${name} ${measuredWord} ${variable} ${inWord} ${unit}`;
  const rule = (line, head, body) => write(line, `${head} ${ifWord} ${body.join(` ${and} `)}.`);
  const query = (name) => `${phrasing('query', 'query', 'vraag')} ${name} ${is}:`;
  const anyChecks = [...scenarios.values()].some(({ checks }) => checks.length);
  write(header.line, `${phrasing('templates', 'the templates are', 'de sjablonen zijn')}:`,
    `    ${measured('*symbol*', '*value*', '*unit*')}.`,
    `    ${quantityWord} *symbol* ${is} *value* *unit*.`,
    `    ${applies}.`,
    `    ${requirement} *number* ${satisfied}.`,
    `    ${expectation} *number* ${requested}.`,
    `    ${expectation} *number* ${satisfied}.`,
    `    ${expectation} *number* ${status} *status*.`,
    `${phrasing('kb', 'the knowledge base', 'de kennisbank')} model ${phrasing('includes', 'includes', 'bevat')}:`);
  for (const input of inputs.values()) {
    for (const [unit, { scale, line }] of input.units) {
      const observation = measured(quote(input.name), scale === 1 ? input.variable : 'R', quote(unit));
      rule(line, valueOf(input), scale === 1 ? [observation] : [observation, `${input.variable} = R * ${dialectNumbers(String(scale))}`]);
    }
  }
  const required = requirements.map(({ text: test, references, line }, i) => {
    // Each requirement gets a separate relation so its comparison retains its source line.
    const label = `${requirement} ${i + 1} ${satisfied}`;
    rule(line, label, [...references].map(valueOf).concat(dialectNumbers(test)));
    return label;
  });
  if (required.length) rule(header.line, applies, required);
  for (const { quantity, value } of computations) {
    const body = [...value.references].map(valueOf);
    if (required.length) body.unshift(applies);
    rule(quantity.line, valueOf(quantity), body.concat(`${quantity.variable} = ${dialectNumbers(value.text)}`));
  }
  if (anyChecks) {
    rule(header.line, `${expectation} N ${status} ${quote(passed)}`, [`${expectation} N ${requested}`, `${expectation} N ${satisfied}`]);
    rule(header.line, `${expectation} N ${status} ${quote(failed)}`, [`${expectation} N ${requested}`, `${not} ${expectation} N ${satisfied}`]);
  }
  for (const { name, line, values, checks } of scenarios.values()) {
    write(line, `${phrasing('scenario', 'scenario')} ${name} ${is}:`);
    for (const [symbol, { number, unit, line }] of values) write(line, `${measured(quote(symbol), dialectNumbers(number), quote(unit))}.`);
    for (const [i, { text: test, references, line }] of checks.entries()) {
      write(line, `${expectation} ${i + 1} ${requested}.`);
      rule(line, `${expectation} ${i + 1} ${satisfied}`, [...references].map(valueOf).concat(dialectNumbers(test)));
    }
  }
  for (const { quantity } of computations) write(quantity.line, query(`${valueWord} ${quantity.name}`),
    `    ${valueOf({ ...quantity, variable: 'N' })}.`);
  if (anyChecks) write(header.line, query(checksWord), `    ${expectation} N ${status} S.`);
  return { text: output.join('\n'), origins, code, locale };
}
