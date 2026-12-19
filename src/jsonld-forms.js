// The forms of a JSON-LD document beside expansion, as the JSON-LD 1.1
// Processing Algorithms and API define them: compaction against a context,
// with inverse contexts, term selection, IRI and value compaction (4.3 to
// 4.6 and 6.1), and flattening (7.1), which compacts the node map of an
// expanded document; and framing, as JSON-LD 1.1 Framing defines it, which
// matches the nodes of that map against a frame and embeds what they refer
// to. Expansion and the contexts are those of jsonld.js.
// https://www.w3.org/TR/json-ld11-api/
// https://www.w3.org/TR/json-ld11-framing/
import {
  absolute, asArray, expandDocument, expandIri, fail, isBlank, isGraph, isKeyword, isList, isMap, isValue, jsonLdState, newContext,
  nodes, processContext,
} from './jsonld.js';

const inverses = new WeakMap();
const has = (map, key) => Object.hasOwn(map, key);
// A map without inherited entries, so that a term named toString is a term.
const dict = () => Object.create(null);

// 4.3 Inverse Context Creation, made once per active context.
function inverseContext(active) {
  if (inverses.has(active)) return inverses.get(active);
  const result = dict();
  const defaultLanguage = active.language ?? '@none';
  const terms = [...active.terms.keys()].sort((a, b) => a.length - b.length || (a < b ? -1 : a > b ? 1 : 0));
  for (const term of terms) {
    const definition = active.terms.get(term);
    if (!definition || definition.iri == null) continue;
    const container = definition.container ? [...definition.container].sort().join('') : '@none';
    const containers = result[definition.iri] ??= dict();
    const typeLanguage = containers[container] ??= { '@language': dict(), '@type': dict(), '@any': Object.assign(dict(), { '@none': term }) };
    const languages = typeLanguage['@language'];
    const types = typeLanguage['@type'];
    if (definition.reverse) types['@reverse'] ??= term;
    else if (definition.type === '@none') {
      languages['@any'] ??= term;
      types['@any'] ??= term;
    } else if (definition.type !== undefined) types[definition.type] ??= term;
    else if ('language' in definition && 'direction' in definition) {
      const { language, direction } = definition;
      const key = language != null && direction != null ? `${language}_${direction}` : language != null ? language
        : direction != null ? `_${direction}` : '@null';
      languages[key.toLowerCase()] ??= term;
    } else if ('language' in definition) languages[definition.language ?? '@null'] ??= term;
    else if ('direction' in definition) languages[definition.direction != null ? `_${definition.direction}` : '@none'] ??= term;
    else if (active.direction != null) {
      languages[`${active.language ?? ''}_${active.direction}`.toLowerCase()] ??= term;
      languages['@none'] ??= term;
      types['@none'] ??= term;
    } else {
      languages[defaultLanguage] ??= term;
      languages['@none'] ??= term;
      types['@none'] ??= term;
    }
  }
  inverses.set(active, result);
  return result;
}

// 4.4 Term Selection.
function selectTerm(active, iri, containers, typeLanguage, preferred) {
  const containerMap = inverseContext(active)[iri];
  for (const container of containers) {
    const map = containerMap?.[container]?.[typeLanguage];
    if (!map) continue;
    for (const item of preferred) if (item in map) return map[item];
  }
  return null;
}

// The RFC 3986 parts of an IRI.
function parts(iri) {
  const [, scheme, authority, path, query, fragment] = /^(?:([^:/?#]+):)?(?:\/\/([^/?#]*))?([^?#]*)(?:\?([^#]*))?(?:#(.*))?$/.exec(iri);
  return { scheme, authority, path, query, fragment };
}

// An IRI relative to a base, when they share a scheme and an authority.
function relative(base, iri) {
  if (base == null) return iri;
  const b = parts(base), i = parts(iri);
  if (b.scheme !== i.scheme || b.authority !== i.authority) return iri;
  const baseSegments = b.path.split('/');
  const segments = i.path.split('/');
  // The last segment of the IRI stays unless a query or fragment follows.
  const last = i.query === undefined && i.fragment === undefined ? 1 : 0;
  while (baseSegments.length > 0 && segments.length > last && baseSegments[0] === segments[0]) {
    baseSegments.shift();
    segments.shift();
  }
  let result = '';
  if (baseSegments.length > 0) {
    baseSegments.pop();
    result += '../'.repeat(baseSegments.length);
  }
  result += segments.join('/');
  if (i.query !== undefined) result += `?${i.query}`;
  if (i.fragment !== undefined) result += `#${i.fragment}`;
  // An empty reference, or one that looks like a keyword, starts with ./.
  if (result === '' || /^@[A-Za-z]+$/.test(result)) result = `./${result}`;
  // A relative reference whose first segment holds a colon would read as an IRI.
  if (/^[^/?#]*:/.test(result)) result = `./${result}`;
  return result;
}

// 4.5 IRI Compaction.
function compactIri(state, active, iri, value = null, vocab = false, reverse = false) {
  if (iri === null || iri === undefined) return iri;
  const inverse = inverseContext(active);
  if (vocab && iri in inverse) {
    const defaultLanguage = active.direction != null ? `${active.language ?? ''}_${active.direction}`.toLowerCase() : active.language ?? '@none';
    if (isMap(value) && '@preserve' in value) value = asArray(value['@preserve'])[0];
    const containers = [];
    let typeLanguage = '@language';
    let typeLanguageValue = '@null';
    if (isMap(value) && '@index' in value && !isGraph(value)) containers.push('@index', '@index@set');
    if (reverse) {
      typeLanguage = '@type';
      typeLanguageValue = '@reverse';
      containers.push('@set');
    } else if (isList(value)) {
      if (!('@index' in value)) containers.push('@list');
      const list = value['@list'];
      let commonType = null;
      let commonLanguage = list.length === 0 ? defaultLanguage : null;
      for (const item of list) {
        let itemLanguage = '@none';
        let itemType = '@none';
        if (isValue(item)) {
          if ('@direction' in item) itemLanguage = `${item['@language'] ?? ''}_${item['@direction']}`.toLowerCase();
          else if ('@language' in item) itemLanguage = item['@language'].toLowerCase();
          else if ('@type' in item) itemType = item['@type'];
          else itemLanguage = '@null';
        } else itemType = '@id';
        if (commonLanguage === null) commonLanguage = itemLanguage;
        else if (itemLanguage !== commonLanguage && isValue(item)) commonLanguage = '@none';
        if (commonType === null) commonType = itemType;
        else if (itemType !== commonType) commonType = '@none';
        if (commonLanguage === '@none' && commonType === '@none') break;
      }
      commonLanguage ??= '@none';
      commonType ??= '@none';
      if (commonType !== '@none') {
        typeLanguage = '@type';
        typeLanguageValue = commonType;
      } else typeLanguageValue = commonLanguage;
    } else if (isGraph(value)) {
      if ('@index' in value) containers.push('@graph@index', '@graph@index@set');
      if ('@id' in value) containers.push('@graph@id', '@graph@id@set');
      containers.push('@graph', '@graph@set', '@set');
      if (!('@index' in value)) containers.push('@graph@index', '@graph@index@set');
      if (!('@id' in value)) containers.push('@graph@id', '@graph@id@set');
      containers.push('@index', '@index@set');
      typeLanguage = '@type';
      typeLanguageValue = '@id';
    } else {
      if (isValue(value)) {
        if ('@direction' in value && !('@index' in value)) {
          typeLanguageValue = `${value['@language'] ?? ''}_${value['@direction']}`.toLowerCase();
          containers.push('@language', '@language@set');
        } else if ('@language' in value && !('@index' in value)) {
          typeLanguageValue = value['@language'].toLowerCase();
          containers.push('@language', '@language@set');
        } else if ('@type' in value) {
          typeLanguage = '@type';
          typeLanguageValue = value['@type'];
        }
      } else {
        typeLanguage = '@type';
        typeLanguageValue = '@id';
        containers.push('@id', '@id@set', '@type', '@set@type');
      }
      containers.push('@set');
    }
    containers.push('@none');
    if (active.mode !== 'json-ld-1.0') {
      if (!isMap(value) || !('@index' in value)) containers.push('@index', '@index@set');
      if (isValue(value) && Object.keys(value).length === 1) containers.push('@language', '@language@set');
    }
    const preferred = [];
    if (typeLanguageValue === '@reverse') preferred.push('@reverse');
    if ((typeLanguageValue === '@id' || typeLanguageValue === '@reverse') && isMap(value) && '@id' in value) {
      const compacted = compactIri(state, active, value['@id'], null, true);
      if (active.terms.get(compacted)?.iri === value['@id']) preferred.push('@vocab', '@id', '@none');
      else preferred.push('@id', '@vocab', '@none');
    } else {
      preferred.push(typeLanguageValue, '@none');
      if (isList(value) && value['@list'].length === 0) typeLanguage = '@any';
    }
    preferred.push('@any');
    const directional = preferred.find((item) => typeof item === 'string' && item.includes('_'));
    if (directional !== undefined) preferred.push(directional.slice(directional.indexOf('_')));
    const term = selectTerm(active, iri, containers, typeLanguage, preferred);
    if (term !== null) return term;
  }
  if (vocab && active.vocab != null && iri.startsWith(active.vocab) && iri.length > active.vocab.length) {
    const suffix = iri.slice(active.vocab.length);
    if (!active.terms.has(suffix)) return suffix;
  }
  let compact = null;
  for (const [term, definition] of active.terms) {
    if (!definition || definition.iri == null || definition.iri === iri || !iri.startsWith(definition.iri) || !definition.prefix) continue;
    const candidate = `${term}:${iri.slice(definition.iri.length)}`;
    const better = compact === null || candidate.length < compact.length || (candidate.length === compact.length && candidate < compact);
    const taken = active.terms.get(candidate);
    if (better && (!taken || (taken.iri === iri && value === null))) compact = candidate;
  }
  if (compact !== null) return compact;
  const scheme = /^([A-Za-z][A-Za-z0-9+.-]*):/.exec(iri)?.[1];
  if (scheme !== undefined && active.terms.get(scheme)?.prefix && !iri.slice(scheme.length + 1).startsWith('//')) {
    fail('IRI confused with prefix', iri);
  }
  if (!vocab && state.options.compactToRelative !== false) return relative(active.base, iri);
  return iri;
}

// 4.6 Value Compaction.
function compactValue(state, active, property, value) {
  const definition = active.terms.get(property);
  const language = definition && 'language' in definition ? definition.language : active.language;
  const direction = definition && 'direction' in definition ? definition.direction : active.direction;
  const keys = Object.keys(value);
  if ('@id' in value && (keys.length === 1 || (keys.length === 2 && '@index' in value))) {
    if (definition?.type === '@id') return compactIri(state, active, value['@id'], null, false);
    if (definition?.type === '@vocab') return compactIri(state, active, value['@id'], null, true);
  }
  // A node reference that is not compacted to a string stays a node.
  if (!isValue(value)) return value;
  let result = value;
  const indexed = '@index' in value && !definition?.container?.includes('@index');
  if ('@type' in value && value['@type'] === definition?.type) {
    if (!indexed) result = value['@value'];
  } else if (definition?.type === '@none' || ('@type' in value && value['@type'] !== definition?.type)) {
    if ('@type' in value) result = { ...value, '@type': compactIri(state, active, value['@type'], null, true) };
  } else if (typeof value['@value'] !== 'string') {
    if (!indexed) result = value['@value'];
  } else if (((value['@language'] ?? null) === null ? language == null : language != null && value['@language'].toLowerCase() === language.toLowerCase()) &&
      (value['@direction'] ?? null) === (direction ?? null)) {
    if (!indexed) result = value['@value'];
  }
  if (isMap(result)) {
    const aliased = {};
    for (const [key, item] of Object.entries(result)) aliased[compactIri(state, active, key, null, true)] = item;
    return aliased;
  }
  return result;
}

// Add a value to an entry, as an array when asArray or when it has one.
function addValue(map, key, value, asArray = false) {
  if (asArray && !has(map, key)) map[key] = [];
  if (asArray && !Array.isArray(map[key])) map[key] = [map[key]];
  if (Array.isArray(value)) {
    if (value.length === 0 && !has(map, key)) map[key] = [];
    for (const item of value) addValue(map, key, item, asArray);
    return;
  }
  if (!has(map, key)) map[key] = value;
  else {
    if (!Array.isArray(map[key])) map[key] = [map[key]];
    map[key].push(value);
  }
}

// 6.1.2 Compaction.
function compact(state, active, property, element, compactArrays = true, ordered = false) {
  const typeScoped = active;
  if (element === null || typeof element !== 'object') return element;
  if (Array.isArray(element)) {
    const result = [];
    for (const item of element) {
      const compacted = compact(state, active, property, item, compactArrays, ordered);
      if (compacted !== null) result.push(compacted);
    }
    const container = active.terms.get(property)?.container ?? [];
    if (result.length !== 1 || !compactArrays || property === '@graph' || property === '@set' ||
        container.includes('@list') || container.includes('@set')) return result;
    return result[0];
  }
  // A new node leaves a context that does not propagate; the scoped context
  // of its property, as the context before that defines it, then applies.
  const input = active;
  if (active.previous && !isValue(element) && !(Object.keys(element).length === 1 && '@id' in element)) active = active.previous;
  const definition = input.terms.get(property);
  if (definition && 'context' in definition) active = processContext(state, active, definition.context, definition.baseUrl, [], true);
  const keys0 = Object.keys(element);
  const reference = '@id' in element && (keys0.length === 1 || (keys0.length === 2 && '@index' in element));
  if (isValue(element) || reference) {
    const compacted = compactValue(state, active, property, element);
    if (!isMap(compacted) || active.terms.get(property)?.type === '@json') return compacted;
  }
  if (isList(element) && active.terms.get(property)?.container?.includes('@list')) {
    return compact(state, active, property, element['@list'], compactArrays, ordered);
  }
  const insideReverse = property === '@reverse';
  const result = {};
  if ('@type' in element) {
    const types = asArray(element['@type']).map((type) => compactIri(state, active, type, null, true)).sort();
    for (const term of types) {
      const typeDefinition = typeScoped.terms.get(term);
      if (typeDefinition && 'context' in typeDefinition) {
        active = processContext(state, active, typeDefinition.context, typeDefinition.baseUrl, [], false, false);
      }
    }
  }
  const keys = ordered ? Object.keys(element).sort() : Object.keys(element);
  for (const expandedProperty of keys) {
    const expandedValue = element[expandedProperty];
    if (expandedProperty === '@id') {
      result[compactIri(state, active, '@id', null, true)] = compactIri(state, active, expandedValue, null, false);
      continue;
    }
    if (expandedProperty === '@type') {
      let compacted = asArray(expandedValue).map((type) => compactIri(state, typeScoped, type, null, true));
      if (compacted.length === 1) compacted = compacted[0];
      const alias = compactIri(state, active, '@type', null, true);
      const asArrayValue = (active.mode !== 'json-ld-1.0' && active.terms.get(alias)?.container?.includes('@set')) || !compactArrays;
      addValue(result, alias, compacted, asArrayValue);
      continue;
    }
    if (expandedProperty === '@reverse') {
      const compacted = compact(state, active, '@reverse', expandedValue, compactArrays, ordered);
      for (const [key, value] of Object.entries(compacted)) {
        const reverseDefinition = active.terms.get(key);
        if (reverseDefinition?.reverse) {
          addValue(result, key, value, reverseDefinition.container?.includes('@set') || !compactArrays);
          delete compacted[key];
        }
      }
      if (Object.keys(compacted).length) result[compactIri(state, active, '@reverse', null, true)] = compacted;
      continue;
    }
    if (expandedProperty === '@preserve') {
      const compacted = compact(state, active, property, expandedValue, compactArrays, ordered);
      if (!(Array.isArray(compacted) && compacted.length === 0)) addValue(result, '@preserve', compacted);
      continue;
    }
    if (expandedProperty === '@index' && active.terms.get(property)?.container?.includes('@index')) continue;
    if (['@direction', '@index', '@language', '@value'].includes(expandedProperty)) {
      result[compactIri(state, active, expandedProperty, null, true)] = expandedValue;
      continue;
    }
    const nestOf = (itemProperty) => {
      const nest = active.terms.get(itemProperty)?.nest;
      if (nest === undefined) return result;
      if (nest !== '@nest' && expandIri(state, active, nest, false, true) !== '@nest') fail('invalid @nest value', nest);
      if (!has(result, nest) || !isMap(result[nest])) result[nest] = {};
      return result[nest];
    };
    if (Array.isArray(expandedValue) && expandedValue.length === 0) {
      const itemProperty = compactIri(state, active, expandedProperty, expandedValue, true, insideReverse);
      addValue(nestOf(itemProperty), itemProperty, [], true);
    }
    for (const expandedItem of asArray(expandedValue)) {
      const itemProperty = compactIri(state, active, expandedProperty, expandedItem, true, insideReverse);
      const nestResult = nestOf(itemProperty);
      const itemDefinition = active.terms.get(itemProperty);
      const container = itemDefinition?.container ?? [];
      const asArrayValue = container.includes('@set') || itemProperty === '@graph' || itemProperty === '@list' || !compactArrays;
      const inner = isList(expandedItem) ? expandedItem['@list'] : isGraph(expandedItem) ? expandedItem['@graph'] : expandedItem;
      let compactedItem = compact(state, active, itemProperty, inner, compactArrays, ordered);
      if (isList(expandedItem)) {
        if (!Array.isArray(compactedItem)) compactedItem = [compactedItem];
        if (!container.includes('@list')) {
          compactedItem = { [compactIri(state, active, '@list', null, true)]: compactedItem };
          if ('@index' in expandedItem) compactedItem[compactIri(state, active, '@index', null, true)] = expandedItem['@index'];
          addValue(nestResult, itemProperty, compactedItem, asArrayValue);
        } else nestResult[itemProperty] = compactedItem;
      } else if (isGraph(expandedItem)) {
        const simple = !('@id' in expandedItem);
        if (container.includes('@graph') && container.includes('@id')) {
          const map = has(nestResult, itemProperty) ? nestResult[itemProperty] : (nestResult[itemProperty] = {});
          const key = '@id' in expandedItem ? compactIri(state, active, expandedItem['@id'], null, false) : compactIri(state, active, '@none', null, true);
          addValue(map, key, compactedItem, asArrayValue);
        } else if (container.includes('@graph') && container.includes('@index') && simple) {
          const map = has(nestResult, itemProperty) ? nestResult[itemProperty] : (nestResult[itemProperty] = {});
          addValue(map, expandedItem['@index'] ?? compactIri(state, active, '@none', null, true), compactedItem, asArrayValue);
        } else if (container.includes('@graph') && simple) {
          if (Array.isArray(compactedItem) && compactedItem.length > 1) {
            compactedItem = { [compactIri(state, active, '@included', null, true)]: compactedItem };
          }
          addValue(nestResult, itemProperty, compactedItem, asArrayValue);
        } else {
          compactedItem = { [compactIri(state, active, '@graph', null, true)]: compactedItem };
          if ('@id' in expandedItem) compactedItem[compactIri(state, active, '@id', null, true)] = compactIri(state, active, expandedItem['@id'], null, false);
          if ('@index' in expandedItem) compactedItem[compactIri(state, active, '@index', null, true)] = expandedItem['@index'];
          addValue(nestResult, itemProperty, compactedItem, asArrayValue);
        }
      } else if (['@language', '@index', '@id', '@type'].some((c) => container.includes(c)) && !container.includes('@graph')) {
        const map = has(nestResult, itemProperty) ? nestResult[itemProperty] : (nestResult[itemProperty] = {});
        const which = ['@language', '@index', '@id', '@type'].find((c) => container.includes(c));
        let containerKey = compactIri(state, active, which, null, true);
        const indexKey = itemDefinition?.index ?? '@index';
        let key;
        // The first value of an entry is the key; the others stay.
        const take = (entry) => {
          const values = asArray(compactedItem[entry]);
          key = values[0];
          if (values.length > 1) compactedItem[entry] = values.length === 2 ? values[1] : values.slice(1);
          else delete compactedItem[entry];
        };
        if (which === '@language') {
          if ('@value' in expandedItem) compactedItem = expandedItem['@value'];
          key = expandedItem['@language'];
        } else if (which === '@index' && indexKey === '@index') key = expandedItem['@index'];
        else if (which === '@index') {
          // The index key itself, when it is a term for the property it names.
          const indexIri = expandIri(state, active, indexKey, false, true);
          containerKey = active.terms.get(indexKey)?.iri === indexIri ? indexKey : compactIri(state, active, indexIri, null, true);
          if (isMap(compactedItem) && typeof asArray(compactedItem[containerKey])[0] === 'string') take(containerKey);
        } else if (which === '@id') {
          key = compactedItem[containerKey];
          delete compactedItem[containerKey];
        } else {
          if (isMap(compactedItem) && containerKey in compactedItem) take(containerKey);
          if (isMap(compactedItem) && Object.keys(compactedItem).length === 1 &&
              expandIri(state, active, Object.keys(compactedItem)[0], false, true) === '@id') {
            compactedItem = compact(state, active, itemProperty, { '@id': expandedItem['@id'] }, compactArrays, ordered);
          }
        }
        if (key === undefined || key === null) key = compactIri(state, active, '@none', null, true);
        addValue(map, key, compactedItem, asArrayValue);
      } else addValue(nestResult, itemProperty, compactedItem, asArrayValue);
    }
  }
  return result;
}

// The active context of a context document or value, for compaction.
function contextFor(state, context, base) {
  if (isMap(context) && '@context' in context) context = context['@context'];
  return { context, active: processContext(state, newContext(base, state.options.processingMode ?? 'json-ld-1.2'), context ?? {}, base) };
}

// A compacted result with its context: an array becomes the @graph of a map.
// With graph, it always does, as a frame without omitGraph has it.
function withContext(state, active, compacted, context, graph = false) {
  let output = compacted;
  if (Array.isArray(output)) {
    output = output.length || graph ? { [compactIri(state, active, '@graph', null, true)]: output } : {};
  }
  const empty = context == null || (isMap(context) && !Object.keys(context).length) || (Array.isArray(context) && !context.length);
  return empty ? output : { '@context': context, ...output };
}

// The compacted form of a JSON-LD document. Options: base, processingMode,
// compactArrays, compactToRelative, expandContext, loadDocument.
export function jsonLdCompact(input, context, options = {}) {
  const state = jsonLdState(options);
  const expanded = expandDocument(state, input, options);
  const { context: local, active } = contextFor(state, context, options.base ?? null);
  return withContext(state, active, compact(state, active, null, expanded, options.compactArrays !== false, options.ordered === true), local);
}

// 7.1 Flattening: the nodes of every graph, each once, named graphs as the
// @graph of their node in the default graph; compacted when given a context.
export function jsonLdFlatten(input, context = null, options = {}) {
  const state = jsonLdState(options);
  const expanded = expandDocument(state, input, options);
  const map = { '@default': {} };
  nodes(state, expanded, map, '@default');
  const flattened = flattenMap(map, options.ordered === true);
  if (context === null || context === undefined) return flattened;
  const { context: local, active } = contextFor(state, context, options.base ?? null);
  let compacted = compact(state, active, null, flattened, options.compactArrays !== false, options.ordered === true);
  // A flattened document always has an array of nodes.
  if (!Array.isArray(compacted)) compacted = [compacted];
  const output = compacted.length ? { [compactIri(state, active, '@graph', null, true)]: compacted } : { [compactIri(state, active, '@graph', null, true)]: [] };
  const empty = local == null || (isMap(local) && !Object.keys(local).length);
  return empty ? output : { '@context': local, ...output };
}

// The default graph of a node map, its named graphs nested in their nodes.
function flattenMap(map, ordered) {
  const order = (keys) => (ordered ? [...keys].sort() : [...keys]);
  const defaultGraph = map['@default'];
  for (const graphName of order(Object.keys(map))) {
    if (graphName === '@default') continue;
    const entry = defaultGraph[graphName] ??= { '@id': graphName };
    entry['@graph'] = [];
    const graph = map[graphName];
    for (const id of order(Object.keys(graph))) {
      const node = graph[id];
      if (!(Object.keys(node).length === 1 && '@id' in node)) entry['@graph'].push(node);
    }
  }
  const flattened = [];
  for (const id of order(Object.keys(defaultGraph))) {
    const node = defaultGraph[id];
    if (!(Object.keys(node).length === 1 && '@id' in node)) flattened.push(node);
  }
  return flattened;
}

// 4.1 Framing of JSON-LD 1.1 Framing. Options: embed, explicit, requireAll,
// omitDefault, omitGraph, ordered, and those of compaction.
export function jsonLdFrame(input, frame, options = {}) {
  const document = typeof frame === 'string' ? JSON.parse(frame) : frame;
  if (!isMap(document) && !Array.isArray(document)) fail('invalid frame', 'a frame is a map');
  const local = isMap(document) ? document['@context'] ?? null : null;
  const state = jsonLdState(options);
  const { active } = contextFor(state, local, options.base ?? null);
  const is11 = active.mode !== 'json-ld-1.0';
  const expanded = expandDocument(state, input, options);
  // Frame expansion keeps wildcards, match-none arrays and framing keywords.
  const frameState = { ...jsonLdState(options), frame: true };
  const expandedFrame = expandDocument(frameState, document, options);
  const map = { '@default': {} };
  nodes(state, expanded, map, '@default');
  // Without a top-level @graph, a frame matches the merge of all graphs.
  const merged = !(isMap(document) && Object.keys(document).some((k) => expandIri(state, active, k, false, true) === '@graph'));
  if (merged) map['@merged'] = mergeGraphs(map);
  const framing = {
    options: { embed: options.embed ?? '@once', explicit: options.explicit ?? false, requireAll: options.requireAll ?? false, omitDefault: options.omitDefault ?? false },
    graph: merged ? '@merged' : '@default', map, embedded: false, stack: [], link: {}, blanks: new Map(), unique: null, is11,
  };
  const framed = [];
  frameNodes(framing, Object.keys(map[framing.graph]).sort(), expandedFrame, framed, null);
  // A blank node named only once needs no name.
  const once = new Set([...framing.blanks].filter(([, uses]) => uses === 1).map(([id]) => id));
  const pruned = cleanupPreserve(framed, (options.pruneBlankNodeIdentifiers ?? is11) ? once : new Set());
  const omitGraph = options.omitGraph ?? is11;
  let compacted = compact(state, active, null, pruned, options.compactArrays !== false, options.ordered === true);
  if (!omitGraph && !Array.isArray(compacted)) compacted = [compacted];
  return cleanupNull(withContext(state, active, compacted, local, !omitGraph));
}

// The node maps of all graphs merged into one.
function mergeGraphs(map) {
  const merged = {};
  for (const name of Object.keys(map).sort()) {
    for (const id of Object.keys(map[name]).sort()) {
      const node = map[name][id];
      const target = merged[id] ??= { '@id': id };
      for (const property of Object.keys(node).sort()) {
        if (isKeyword(property) && property !== '@type') target[property] = structuredClone(node[property]);
        else {
          const values = target[property] ??= [];
          for (const value of node[property]) if (!values.some((v) => JSON.stringify(v) === JSON.stringify(value))) values.push(structuredClone(value));
        }
      }
    }
  }
  return merged;
}

// @first and @last are those of JSON-LD 1.0 framing.
const EMBEDS = ['@always', '@never', '@once', '@link', '@first', '@last'];

// The value of a framing flag: the frame's, or the default of the options.
function frameFlag(frame, options, name) {
  let value = `@${name}` in frame ? frame[`@${name}`][0] : options[name];
  if (isValue(value)) value = value['@value'];
  if (name !== 'embed') return value === true || value === 'true';
  if (value === true) return '@once';
  if (value === false) return '@never';
  if (!EMBEDS.includes(value)) fail('invalid @embed value', String(value));
  return value;
}

function validateFrame(frame) {
  if (!Array.isArray(frame) || frame.length !== 1 || !isMap(frame[0])) fail('invalid frame', 'a frame is one map');
  for (const key of ['@id', '@type']) {
    for (const item of asArray(frame[0][key] ?? [])) {
      if (isMap(item) || (key === '@type' && item === '@json')) continue;
      if (typeof item !== 'string' || !absolute(item) || isBlank(item)) fail('invalid frame', `${key} ${item} is not an IRI`);
    }
  }
}

function addOutput(parent, property, output) {
  if (Array.isArray(parent)) parent.push(output);
  else (parent[property] ??= []).push(output);
}

// 4.1.2 Framing: the nodes among subjects that match the frame, embedded in
// parent under property.
function frameNodes(state, subjects, frame, parent, property) {
  validateFrame(frame);
  frame = frame[0];
  const options = state.options;
  const flags = { embed: frameFlag(frame, options, 'embed'), explicit: frameFlag(frame, options, 'explicit'), requireAll: frameFlag(frame, options, 'requireAll') };
  const graph = state.map[state.graph];
  const link = state.link[state.graph] ??= {};
  for (const id of subjects.filter((s) => graph[s] && matchNode(state, graph[s], frame, flags)).sort()) {
    const node = graph[id];
    if (property === null) state.unique = { [state.graph]: {} };
    else state.unique[state.graph] ??= {};
    const unique = state.unique[state.graph];
    if (flags.embed === '@link' && id in link) {
      addOutput(parent, property, link[id]);
      continue;
    }
    const output = { '@id': id };
    if (isBlank(id)) state.blanks.set(id, (state.blanks.get(id) ?? 0) + 1);
    link[id] = output;
    if ((flags.embed === '@first' || flags.embed === '@last') && state.is11) fail('invalid @embed value', `${flags.embed} is JSON-LD 1.0`);
    // A node embedded elsewhere is not repeated at the top.
    if (!state.embedded && Object.hasOwn(unique, id)) continue;
    if (state.embedded && (flags.embed === '@never' || state.stack.some((s) => s.graph === state.graph && s.id === id) ||
        ((flags.embed === '@once' || flags.embed === '@first') && Object.hasOwn(unique, id)))) {
      addOutput(parent, property, output);
      continue;
    }
    if (flags.embed === '@last' && Object.hasOwn(unique, id)) removeEmbed(unique, id);
    unique[id] = { parent, property };
    state.stack.push({ id, graph: state.graph });
    if (id in state.map) {
      let recurse, subframe;
      if (!('@graph' in frame)) {
        recurse = state.graph !== '@merged';
        subframe = {};
      } else {
        subframe = isMap(frame['@graph'][0]) ? frame['@graph'][0] : {};
        recurse = id !== '@merged' && id !== '@default';
      }
      if (recurse) frameNodes({ ...state, graph: id, embedded: false }, Object.keys(state.map[id]).sort(), [subframe], output, '@graph');
    }
    if ('@included' in frame) frameNodes({ ...state, embedded: false }, subjects, frame['@included'], output, '@included');
    for (const key of Object.keys(node).sort()) {
      if (isKeyword(key)) {
        output[key] = structuredClone(node[key]);
        if (key === '@type') for (const type of node['@type']) if (isBlank(type)) state.blanks.set(type, (state.blanks.get(type) ?? 0) + 1);
        continue;
      }
      if (flags.explicit && !(key in frame)) continue;
      const implicit = [{ '@embed': [flags.embed], '@explicit': [flags.explicit], '@requireAll': [flags.requireAll] }];
      const subframe = key in frame ? frame[key] : implicit;
      for (const value of node[key]) {
        if (isList(value)) {
          const listFrame = frame[key]?.[0]?.['@list'] ?? implicit;
          const list = { '@list': [] };
          addOutput(output, key, list);
          for (const item of value['@list']) {
            if (isReference(item)) frameNodes({ ...state, embedded: true }, [item['@id']], listFrame, list['@list'], '@list');
            else list['@list'].push(structuredClone(item));
          }
        } else if (isReference(value)) frameNodes({ ...state, embedded: true }, [value['@id']], subframe, output, key);
        else if (matchValue(subframe[0], value)) addOutput(output, key, structuredClone(value));
      }
    }
    // Defaults for the properties of the frame that the node lacks.
    for (const key of Object.keys(frame).sort()) {
      if (key === '@type') {
        if (!isMap(frame[key][0]) || !('@default' in frame[key][0])) continue;
      } else if (isKeyword(key) || key.startsWith('@')) continue;
      const next = frame[key][0] ?? {};
      if (!frameFlag(next, options, 'omitDefault') && !(key in output)) {
        const preserve = '@default' in next ? structuredClone(next['@default']) : ['@null'];
        output[key] = [{ '@preserve': asArray(preserve) }];
      }
    }
    // Nodes that refer to this one, by the reverse properties of the frame.
    for (const reverse of Object.keys(frame['@reverse'] ?? {}).sort()) {
      for (const subject of Object.keys(graph)) {
        if (!(graph[subject][reverse] ?? []).some((v) => v['@id'] === id)) continue;
        const reverseMap = output['@reverse'] ??= {};
        reverseMap[reverse] ??= [];
        frameNodes({ ...state, embedded: true }, [subject], frame['@reverse'][reverse], reverseMap[reverse], property);
      }
    }
    addOutput(parent, property, output);
    state.stack.pop();
  }
}

// For @last: the earlier embed of a node becomes a reference, and the embeds
// inside it are forgotten.
function removeEmbed(unique, id) {
  const { parent, property } = unique[id];
  const reference = { '@id': id };
  const values = Array.isArray(parent) ? parent : parent[property];
  const index = values.findIndex((v) => isMap(v) && v['@id'] === id);
  if (index >= 0) values[index] = reference;
  const dependents = (owner) => {
    for (const next of Object.keys(unique)) {
      if (next in unique && isMap(unique[next].parent) && unique[next].parent['@id'] === owner) {
        delete unique[next];
        dependents(next);
      }
    }
  };
  dependents(id);
}

const isReference = (v) => isMap(v) && '@id' in v && !('@value' in v) && !('@list' in v) && Object.keys(v).length === 1;
const isEmptyMap = (v) => isMap(v) && Object.keys(v).length === 0;

// Whether a node matches a frame, by its @id, its @type or its properties.
function matchNode(state, node, frame, flags) {
  let wildcard = true;
  let some = false;
  for (const key of Object.keys(frame)) {
    let match = false;
    const values = key === '@id' ? (node['@id'] === undefined ? [] : [node['@id']]) : asArray(node[key] ?? []);
    const frameValues = asArray(frame[key]);
    const empty = frameValues.length === 0;
    if (key === '@id') {
      match = isEmptyMap(frameValues[0] ?? {}) || frameValues.includes(values[0]);
      if (!flags.requireAll) return match;
    } else if (key === '@type') {
      wildcard = false;
      if (empty) {
        if (values.length) return false;
        match = true;
      } else if (frameValues.length === 1 && isEmptyMap(frameValues[0])) match = values.length > 0;
      else {
        for (const type of frameValues) {
          if (isMap(type) && '@default' in type) match = true;
          else match ||= values.includes(type);
        }
        if (!flags.requireAll) return match;
      }
    } else if (isKeyword(key) || key.startsWith('@')) continue;
    else {
      const subframe = frameValues[0];
      let hasDefault = false;
      if (subframe !== undefined) {
        validateFrame([subframe]);
        hasDefault = '@default' in subframe;
      }
      wildcard = false;
      if (values.length === 0 && hasDefault) continue;
      if (values.length > 0 && empty) return false;
      if (subframe === undefined) {
        if (values.length > 0) return false;
        match = true;
      } else if (isList(subframe)) {
        const pattern = subframe['@list'][0];
        if (isList(values[0])) {
          const items = values[0]['@list'];
          if (isValue(pattern)) match = items.some((item) => matchValue(pattern, item));
          else if (isMap(pattern)) match = items.some((item) => matchReference(state, pattern, item, flags));
        }
      } else if (isValue(subframe)) match = values.some((value) => matchValue(subframe, value));
      else if (isReference(subframe)) match = values.some((value) => matchReference(state, subframe, value, flags));
      else if (isMap(subframe)) match = values.length > 0;
    }
    if (!match && flags.requireAll) return false;
    some ||= match;
  }
  return wildcard || some;
}

function matchReference(state, pattern, value, flags) {
  if (!isMap(value) || !('@id' in value)) return false;
  const node = state.map[state.graph][value['@id']];
  return node !== undefined && matchNode(state, node, pattern, flags);
}

// Whether a value matches a value pattern, whose wildcard is {}.
function matchValue(pattern, value) {
  const patterns = (key) => (pattern[key] === undefined ? [] : asArray(pattern[key]));
  const v2 = patterns('@value'), t2 = patterns('@type'), l2 = patterns('@language');
  if (!v2.length && !t2.length && !l2.length) return true;
  const v1 = value['@value'], t1 = value['@type'], l1 = value['@language'];
  if (!(v2.includes(v1) || isEmptyMap(v2[0]))) return false;
  if (!((t1 === undefined && !t2.length) || t2.includes(t1) || (t1 !== undefined && isEmptyMap(t2[0])))) return false;
  if (!((l1 === undefined && !l2.length) || l2.map((l) => (typeof l === 'string' ? l.toLowerCase() : l)).includes(l1?.toLowerCase()) ||
      (l1 !== undefined && isEmptyMap(l2[0])))) return false;
  return true;
}

// The framed output without @preserve, the defaults it held taking its
// place, and without the names of blank nodes used once.
function cleanupPreserve(input, prune, seen = new Set()) {
  if (Array.isArray(input)) return input.map((item) => cleanupPreserve(item, prune, seen));
  if (!isMap(input)) return input;
  if ('@preserve' in input) return input['@preserve'][0];
  if (isValue(input)) return input;
  if (isList(input)) return { ...input, '@list': cleanupPreserve(input['@list'], prune, seen) };
  // A node shared by @link is cleaned once.
  if (seen.has(input)) return input;
  seen.add(input);
  for (const key of Object.keys(input)) {
    if (key === '@id' && prune.has(input[key])) delete input[key];
    else input[key] = cleanupPreserve(input[key], prune, seen);
  }
  return input;
}

// The compacted output with @null, a default of nothing, removed.
function cleanupNull(input, seen = new Set()) {
  if (Array.isArray(input)) return input.map((item) => cleanupNull(item, seen)).filter((item) => item !== null);
  if (input === '@null') return null;
  if (!isMap(input) || seen.has(input)) return input;
  seen.add(input);
  for (const key of Object.keys(input)) input[key] = cleanupNull(input[key], seen);
  return input;
}

