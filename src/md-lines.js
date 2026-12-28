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
      comment = !content.includes('-->');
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
const link = '\\[[^\\[\\]"|*<>\\\\`]+\\]\\((?:' + address + '|' + local + ')\\)|<' + scheme + '[^\\s<>"|\\\\`]+>';
export const VALUES = quoted + '|' + link;

// The label and address of a link, or null for other text.
export function linkParts(text) {
  if (!new RegExp('^(?:' + link + ')$').test(text)) return null;
  if (text.startsWith('<')) return { label: null, href: text.slice(1, -1) };
  const end = text.indexOf('](');
  return { label: text.slice(1, end).trim(), href: text.slice(end + 2, -1) };
}

// Split only outside those values, including in a table cell. A lone quote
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
