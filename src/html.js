// JSON-LD embedded in HTML, following the JSON-LD 1.1 Processing
// Algorithms and API. A fragment selects the script with that id.
// Otherwise read the first script, or with extractAllScripts combine all
// their documents in one array. Nothing in the page is executed.
import { JsonLdError } from './jsonld.js';

// The attributes of a start tag, by lowercase name.
function attributes(tag) {
  const found = {};
  for (const [, name, double, single, bare] of tag.matchAll(/([^\s"'>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g)) {
    found[name.toLowerCase()] ??= double ?? single ?? bare ?? '';
  }
  return found;
}

// The script elements of a page that hold JSON-LD, in order:
// { id, content }; and the href of its first base element, or null.
export function htmlScripts(html) {
  const text = String(html);
  const scripts = [];
  let base = null;
  // Comments hide what they hold.
  const visible = text.replace(/<!--[\s\S]*?-->/g, (comment) => ' '.repeat(comment.length));
  for (const match of visible.matchAll(/<(script|base)\b([^>]*)>/gi)) {
    const attrs = attributes(match[2].replace(/^\s*/, ''));
    if (match[1].toLowerCase() === 'base') {
      if (base === null && attrs.href !== undefined) base = attrs.href;
      continue;
    }
    const start = match.index + match[0].length;
    const end = visible.slice(start).search(/<\/script\s*>/i);
    if (end < 0) throw new JsonLdError('loading document failed', 'a script element is not closed');
    const type = String(attrs.type ?? '').split(';')[0].trim().toLowerCase();
    if (type === 'application/ld+json') scripts.push({ id: attrs.id ?? null, content: text.slice(start, start + end) });
  }
  return { scripts, base };
}

// The JSON-LD document a page holds, as JSON-LD 1.1 extracts it, and the
// base its base element sets.
export function htmlJsonLd(html, { extractAllScripts = false, fragment = null } = {}) {
  const { scripts, base } = htmlScripts(html);
  const parse = ({ content }) => {
    try {
      return JSON.parse(content);
    } catch (error) {
      throw new JsonLdError('invalid script element', `a JSON-LD script is not JSON: ${error.message}`);
    }
  };
  if (fragment !== null) {
    const script = scripts.find((item) => item.id === fragment);
    if (!script) throw new JsonLdError('loading document failed', `the page has no JSON-LD script with the id ${fragment}`);
    return { document: parse(script), base };
  }
  if (!extractAllScripts) {
    if (!scripts.length) throw new JsonLdError('loading document failed', 'the page has no JSON-LD script');
    return { document: parse(scripts[0]), base };
  }
  const document = [];
  for (const script of scripts) {
    const value = parse(script);
    if (Array.isArray(value)) document.push(...value);
    else if (value !== null) document.push(value);
  }
  return { document, base };
}
