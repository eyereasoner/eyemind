// JSON-LD and YAML-LD embedded in HTML, as the JSON-LD 1.1 Processing
// Algorithms and API (Process HTML) and YAML-LD 1.0 read them: the content of
// each <script> element of type application/ld+json or application/ld+yaml,
// as written, whitespace included. A fragment selects the script with that
// id; otherwise the first script, or with extractAllScripts every script,
// whose documents, or their items when a document is an array, form one
// array. A YAML-LD script is a YAML stream of one document. Nothing in the
// page is executed.
import { YamlLdError, yamlLdJson } from './yaml.js';

const TYPES = { 'application/ld+json': 'json', 'application/ld+yaml': 'yaml' };

// The attributes of a start tag, by lowercase name.
function attributes(tag) {
  const found = {};
  for (const [, name, double, single, bare] of tag.matchAll(/([^\s"'>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g)) {
    found[name.toLowerCase()] ??= double ?? single ?? bare ?? '';
  }
  return found;
}

// The script elements of a page that hold JSON-LD or YAML-LD, in order:
// { kind, id, content }; and the href of its first base element, or null.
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
    if (end < 0) throw new YamlLdError('a script element is not closed');
    const kind = TYPES[String(attrs.type ?? '').split(';')[0].trim().toLowerCase()];
    if (kind) scripts.push({ kind, id: attrs.id ?? null, content: text.slice(start, start + end) });
  }
  return { scripts, base };
}

// The JSON-LD document a page holds, as JSON-LD 1.1 extracts it, and the
// base its base element sets. extended reads YAML-LD with the tags of the
// informative Extended Profile.
export function htmlJsonLd(html, { extractAllScripts = false, fragment = null, extended = false } = {}) {
  const { scripts, base } = htmlScripts(html);
  const parse = ({ kind, content }) => {
    if (kind === 'yaml') return JSON.parse(yamlLdJson(content, { extended }));
    try {
      return JSON.parse(content);
    } catch (error) {
      throw new YamlLdError(`a JSON-LD script is not JSON: ${error.message}`, 'invalid script element');
    }
  };
  if (fragment !== null) {
    const script = scripts.find((item) => item.id === fragment);
    if (!script) throw new YamlLdError(`the page has no JSON-LD or YAML-LD script with the id ${fragment}`);
    return { document: parse(script), base };
  }
  if (!extractAllScripts) {
    if (!scripts.length) throw new YamlLdError('the page has no JSON-LD or YAML-LD script');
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
