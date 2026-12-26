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
      else if (/^(?: {4}|\t)/.test(raw)) yield { line, kind: 'code', text: raw.replace(/^(?: {4}|\t)/, '') };
      else yield { line, kind: 'text', text: content };
    }
  }
  if (fence || comment) yield { line: lines.length, kind: 'unclosed' };
}

// Split only outside JSON strings, including in a table cell.
export function fields(text, separator) {
  const values = [];
  let quoted = false, start = 0;
  for (let i = 0; i < text.length; i++) {
    if (quoted && text[i] === '\\') i++;
    else if (text[i] === '"') quoted = !quoted;
    else if (!quoted && text[i] === separator) {
      values.push(text.slice(start, i).trim());
      start = i + 1;
    }
  }
  if (quoted) return null;
  values.push(text.slice(start).trim());
  return values;
}
