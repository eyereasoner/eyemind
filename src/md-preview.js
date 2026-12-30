// A reading view of Logic Markdown. Input from URLs, shared documents and
// answers stays text. Only this renderer creates elements and attributes.
import { VALUES, fields, fullLinks, linkParts, markdownLines, references, withLinks } from './md-lines.js';

function element(parent, tag, text = '') {
  const node = document.createElement(tag);
  node.textContent = text;
  parent.append(node);
  return node;
}

// A link to #name stands for a thing of its file. The playground keeps its own
// state in the address after #, so show such a name without navigating.
function anchor(parent, label, href) {
  if (!/^https?:/.test(href)) {
    element(parent, 'span', label).title = href;
    return;
  }
  const link = element(parent, 'a', label);
  link.href = href;
  link.rel = 'noopener noreferrer';
  link.target = '_blank';
}

// Keep the expressions in rules and the values in tables literal, except
// that a link is a value and shows as one.
function literal(node, text) {
  let index = 0;
  for (const match of text.matchAll(new RegExp(VALUES, 'g'))) {
    const link = linkParts(match[0]);
    if (!link) continue;
    node.append(text.slice(index, match.index));
    anchor(node, link.label ?? link.href, link.href);
    index = match.index + match[0].length;
  }
  node.append(text.slice(index));
}

// In answers every punctuation mark of the data is escaped, so an unescaped
// link or emphasis is one that writeMd wrote.
function answer(node, text) {
  const spans = /\\([\\|`*_[\]<>!&~])|\[((?:[^\\[\]]|\\.)+)\]\(((?:https?:\/\/|urn:|[^\s()#]*#)[^\s()]+)\)|<((?:https?:\/\/|urn:)[^\s<>]+)>|\*\*([^*]+)\*\*|\*((?:[^\\*]|\\.)+)\*/g;
  let index = 0;
  for (const match of text.matchAll(spans)) {
    node.append(text.slice(index, match.index));
    const [full, mark, label, href, bare, verdict, unnamed] = match;
    if (mark) node.append(mark);
    else if (verdict) element(node, 'strong', verdict);
    else if (unnamed) element(node, 'em', unnamed.replace(/\\(.)/g, '$1'));
    else anchor(node, bare ?? label.replace(/\\(.)/g, '$1'), bare ?? href);
    index = match.index + full.length;
  }
  node.append(text.slice(index));
}

// In prose
// support code, emphasis and explicit web links without loading resources.
function proseText(node, text) {
  const spans = /`([^`]+)`|\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\[\]]+)\]\(((?:https?:\/\/|#)[^\s)]+)\)/g;
  let index = 0;
  for (const match of text.matchAll(spans)) {
    node.append(text.slice(index, match.index));
    const [full, code, strong, emphasis, label, href] = match;
    if (href) anchor(node, label, href);
    else element(node, code ? 'code' : strong ? 'strong' : 'em', code ?? strong ?? emphasis);
    index = match.index + full.length;
  }
  node.append(text.slice(index));
}

function tableRow(parent, cells, tag, show, alignment = []) {
  const row = element(parent, 'tr');
  for (const [index, cell] of cells.entries()) {
    const entry = element(row, tag);
    show(entry, cell);
    if (tag === 'th') entry.scope = 'col';
    if (alignment[index]) entry.style.textAlign = alignment[index];
  }
}

function listItem(list, text, show) {
  const item = element(list, 'li');
  const box = /^\[([ xX])\]\s+(.+)$/.exec(text);
  if (box) {
    item.className = 'task';
    const mark = element(item, 'span', box[1] === ' ' ? '☐' : '☑');
    mark.setAttribute('role', 'img');
    mark.setAttribute('aria-label', box[1] === ' ' ? 'Unchecked' : 'Checked');
    item.append(' ');
    show(item, box[2]);
  } else show(item, text);
}

// Answer strings carry the Markdown escapes added by writeMd. Input strings
// keep their own escapes.
export function renderMarkdown(panel, text, output) {
  const root = document.createDocumentFragment();
  // Markdown shows a reference as a link, and not the line with its address.
  if (output) text = fullLinks(text);
  const found = output ? new Map() : references(text), addresses = new Set([...found.values()].map(({ line }) => line));
  const linked = (show) => (node, text) => show(node, withLinks(text, found));
  const show = output ? answer : linked(literal), prose = linked(proseText);
  let block, section, table, alignment;
  for (const line of markdownLines(text)) {
    if (line.kind === 'code') {
      table = null;
      if (block?.localName !== 'pre') block = element(root, 'pre');
      block.append(line.text + '\n');
      continue;
    }
    if (line.kind !== 'text' || addresses.has(line.line)) {
      block = table = null;
      continue;
    }
    const s = line.text;
    const heading = /^(#{1,6})\s+(.+)$/.exec(s);
    if (heading) {
      block = table = null;
      const title = heading[2].replace(/\s+#+$/, '');
      const level = heading[1].length;
      if (level <= 2) section = title;
      const node = element(root, 'h' + level);
      if (level === 3 || output) show(node, title);
      else prose(node, title);
    } else if (s.startsWith('|') && s.endsWith('|')) {
      const cells = output ? [...s.matchAll(/\|((?:\\.|[^\\|])*)(?=\|)/g)].map((match) => match[1].trim())
        : fields(s.slice(1, -1), '|') ?? [s];
      if (!table) {
        const wrapper = element(root, 'div');
        wrapper.className = 'table-scroll';
        table = element(wrapper, 'table');
        alignment = null;
        tableRow(element(table, 'thead'), cells, 'th', show);
        block = element(table, 'tbody');
      } else if (!alignment && cells.every((cell) => /^:?-{3,}:?$/.test(cell))) {
        alignment = cells.map((cell) => cell.endsWith(':') ? (cell.startsWith(':') ? 'center' : 'right') : 'left');
        for (const header of table.tHead.rows[0].cells) header.style.textAlign = alignment[header.cellIndex] ?? 'left';
      } else {
        alignment ??= [];
        tableRow(block, cells, 'td', show, alignment);
      }
    } else {
      table = null;
      if (/^[-*+]\s+/.test(s)) {
        if (block?.localName !== 'ul') block = element(root, 'ul');
        listItem(block, s.slice(1).trim(), output || ['Data', 'Facts', 'Questions', 'Rules', 'Checks', 'Expectations'].includes(section) ? show : prose);
      } else {
        if (block?.localName !== 'p') block = element(root, 'p');
        else block.append(' ');
        (output ? answer : prose)(block, s);
      }
    }
  }
  panel.replaceChildren(root);
}
