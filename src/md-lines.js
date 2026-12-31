// The compiler and the playground must agree about lines of code, comments
// and quoted fields. Keep source locations even when a block is hidden.
export function* markdownLines(text) {
  const lines = text.replace(/^\uFEFF/, '').split(/\r\n?|\n/);
  let fence, comment;
  for (const [index, raw] of lines.entries()) {
    const line = index + 1, content = raw.trim();
    if (fence) {
      if (fence.test(raw)) {
        fence = null;
        yield { line, kind: 'blank' };
      } else yield { line, kind: 'code', text: raw };
    } else if (comment || content.startsWith('<!--')) {
      const end = content.indexOf('-->');
      comment = end < 0;
      // What stands behind a comment is not read, so the compiler can refuse it.
      const rest = comment ? '' : content.slice(end + 3).replace(/<!--.*?-->/g, '').trim();
      if (rest) yield { line, kind: 'hidden', text: rest };
    } else {
      const opening = /^ {0,3}(`{3,}|~{3,})/.exec(raw);
      if (opening) {
        fence = new RegExp('^ {0,3}' + opening[1][0] + '{' + opening[1].length + ',}\\s*$');
        yield { line, kind: 'blank' };
      } else if (!content) yield { line, kind: 'blank' };
      else if (/^(?: {4}|\t)/.test(raw)) yield { line, kind: 'code', indented: true, text: raw.replace(/^(?: {4}|\t)/, '') };
      else yield { line, kind: 'text', text: content };
    }
  }
  if (fence || comment) yield { line: lines.length, kind: 'unclosed' };
}

// Quoted strings, links and web addresses in angle brackets are one value,
// whatever separators or operators they contain. A link needs a plain label.
const quoted = '"(?:[^"\\\\]|\\\\.)*"';
// An address is a web address or a URN. Schemes such as javascript: would make
// a link that runs something. In angle brackets an address can have
// parentheses, which would end the address of a link.
const scheme = '(?:https?://|urn:)', address = scheme + '[^\\s()<>"|\\\\`]+';
const local = '#[^\\s()<>"|\\\\`#]+';
const label = '\\[[^\\[\\]"|*<>\\\\`]+\\]';
const link = label + '\\((?:' + address + '|' + local + ')\\)|<' + scheme + '[^\\s<>"|\\\\`]+>';
export const VALUES = quoted + '|' + link;
// What names a relation: a word, or the link to an RDF property.
export const RELATION = '(?:[A-Za-z]\\w*|' + link + ')';

// The label and address of a link, or null for other text.
export function linkParts(text) {
  if (!new RegExp('^(?:' + link + ')$').test(text)) return null;
  if (text.startsWith('<')) return { label: null, href: text.slice(1, -1) };
  const end = text.indexOf('](');
  return { label: text.slice(1, end).trim(), href: text.slice(end + 2, -1) };
}

// Markdown compares the labels of references without case and runs of spaces.
const labelKey = (text) => text.trim().replace(/\s+/g, ' ').normalize().toLowerCase();

// The addresses a file gives to labels on lines such as [Ada]: https://example.org/ada,
// as { label, href, line } by key. As in Markdown, such a line cannot
// continue a paragraph, a list or a table.
export function references(text, clash = () => {}) {
  const found = new Map(), definition = new RegExp('^(' + label + '):\\s*(' + address + '|' + local + ')$');
  let previous = 0;
  for (const { line, kind, text: s } of markdownLines(text)) {
    if (kind !== 'text') continue;
    const [, name, href] = definition.exec(s) ?? [];
    if (href && previous !== line - 1) {
      const key = labelKey(name.slice(1, -1)), other = found.get(key);
      if (other && other.href !== href) clash(name, line, other.line);
      if (key && !other) found.set(key, { label: name.slice(1, -1).trim(), href, line });
    } else if (!/^#{1,6}\s/.test(s)) previous = line;
  }
  return found;
}

// The text with each [label] outside other values written as a whole link.
// missing(label) is told of a label without an address. A label before
// parentheses names a relation, unless these hold the address of a link.
export function withLinks(text, found, missing = () => {}) {
  if (!text.includes('[')) return text;
  return text.replace(new RegExp(VALUES + '|(' + label + ')(?!\\[|\\((?:[a-z][\\w+.-]*://|urn:|#|[^\\s()?,]*\\)))', 'g'), (whole, name) => {
    if (!name?.slice(1, -1).trim()) return whole;
    const reference = found.get(labelKey(name.slice(1, -1)));
    if (!reference) missing(name);
    return reference ? name + '(' + reference.href + ')' : whole;
  });
}

// In the documents eyemind writes, all punctuation of the data is escaped. So
// there a bracket outside code and addresses starts a link or a reference.
const WRITTEN = /\\.|`[^`]*`|<[^<>\s]*>|\[((?:[^\\[\]]|\\.)+)\](?:\(([^\s()]+)\))?/g;
const writtenKey = (text) => labelKey(text.replace(/\\(.)/g, '$1'));

// Such a document with a reference for each link, and the addresses at its
// end. A label of two things, or one that would read as a checked box, keeps
// its links. labels holds those of the program, by thing.
export function shortLinks(text, labels) {
  const addresses = new Map([['x', null]]), known = new Set(), found = new Map();
  for (const label of labels.values()) {
    const key = labelKey(label);
    if (known.has(key)) addresses.set(key, null);
    known.add(key);
  }
  for (const [, label, href] of text.matchAll(WRITTEN)) {
    if (!href) continue;
    const key = writtenKey(label);
    if (!addresses.has(key)) addresses.set(key, href);
    else if (addresses.get(key) !== href) addresses.set(key, null);
  }
  const short = text.replace(WRITTEN, (whole, label, href) => {
    const key = href && writtenKey(label);
    if (!href || !addresses.get(key)) return whole;
    if (!found.has(key)) found.set(key, `[${label}]: ${href}`);
    return `[${label}]`;
  });
  return found.size ? short + '\n' + [...found.values()].join('\n') + '\n' : text;
}

// The same document with its links whole again, and without the addresses.
export function fullLinks(text) {
  const found = new Map();
  const rest = text.replace(/^\[((?:[^\\[\]]|\\.)+)\]: (\S+)\n?/gm, (whole, label, href) => {
    const key = writtenKey(label);
    if (!found.has(key)) found.set(key, href);
    return '';
  });
  if (!found.size) return text;
  return rest.replace(/\n\n$/, '\n').replace(WRITTEN, (whole, label, href) =>
    (label && !href && found.has(writtenKey(label)) ? `${whole}(${found.get(writtenKey(label))})` : whole));
}

// Split only outside those values, including in the row of a table. A lone quote
// has no closing partner, so the text has no fields.
export function fields(text, separator) {
  const values = [];
  let start = 0;
  for (const { 0: token, index } of text.matchAll(new RegExp(VALUES + '|["|,]', 'g'))) {
    if (token === '"') return null;
    if (token !== separator) continue;
    values.push(text.slice(start, index).trim());
    start = index + 1;
  }
  values.push(text.slice(start).trim());
  return values;
}
