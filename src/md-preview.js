// A reading view of Logic Markdown. Input from URLs, shared documents and
// answers stays text. Only this renderer creates elements and attributes.
import { fields, markdownLines } from './md-lines.js';

function element(parent, tag, text = '') {
  const node = document.createElement(tag);
  node.textContent = text;
  parent.append(node);
  return node;
}

// Keep the expressions in rules and the values in tables literal. In prose
// support code, emphasis and explicit web links without loading resources.
function prose(node, text) {
  const spans = /`([^`]+)`|\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\[\]]+)\]\((https?:\/\/[^\s)]+)\)/g;
  let index = 0;
  for (const match of text.matchAll(spans)) {
    node.append(text.slice(index, match.index));
    const [full, code, strong, emphasis, label, href] = match;
    if (href) {
      const link = element(node, 'a', label);
      link.href = href;
      link.rel = 'noopener noreferrer';
      link.target = '_blank';
    } else element(node, code ? 'code' : strong ? 'strong' : 'em', code ?? strong ?? emphasis);
    index = match.index + full.length;
  }
  node.append(text.slice(index));
}

function tableRow(parent, cells, tag, alignment = []) {
  const row = element(parent, 'tr');
  for (const [index, cell] of cells.entries()) {
    const entry = element(row, tag, cell);
    if (tag === 'th') entry.scope = 'col';
    if (alignment[index]) entry.style.textAlign = alignment[index];
  }
}

function listItem(list, text, literal) {
  const item = element(list, 'li');
  const box = /^\[([ xX])\]\s+(.+)$/.exec(text);
  if (box) {
    item.className = 'task';
    const mark = element(item, 'span', box[1] === ' ' ? '☐' : '☑');
    mark.setAttribute('role', 'img');
    mark.setAttribute('aria-label', box[1] === ' ' ? 'Unchecked' : 'Checked');
    item.append(' ' + box[2]);
  } else if (literal) item.textContent = text;
  else prose(item, text);
}

// Answer strings carry the Markdown escapes added by writeMd. Decode them
// before reading their JSON quotes. Input strings keep their own escapes.
export function renderMarkdown(panel, text, output) {
  const root = document.createDocumentFragment();
  let block, section, table, alignment;
  for (const line of markdownLines(text)) {
    if (line.kind === 'code') {
      table = null;
      if (block?.localName !== 'pre') block = element(root, 'pre');
      block.append(line.text + '\n');
      continue;
    }
    if (line.kind !== 'text') {
      block = table = null;
      continue;
    }
    const s = output ? line.text.replace(/\\([\\|`*_[\]<>!&~])/g, '$1') : line.text;
    const heading = /^(#{1,6})\s+(.+)$/.exec(s);
    if (heading) {
      block = table = null;
      const title = heading[2].replace(/\s+#+$/, '');
      const level = heading[1].length;
      if (level <= 2) section = title;
      const node = element(root, 'h' + level);
      if (level === 3 || output) node.textContent = title;
      else prose(node, title);
    } else if (s.startsWith('|') && s.endsWith('|')) {
      const cells = fields(s.slice(1, -1), '|') ?? [s];
      if (!table) {
        const wrapper = element(root, 'div');
        wrapper.className = 'table-scroll';
        table = element(wrapper, 'table');
        alignment = null;
        tableRow(element(table, 'thead'), cells, 'th');
        block = element(table, 'tbody');
      } else if (!alignment && cells.every((cell) => /^:?-{3,}:?$/.test(cell))) {
        alignment = cells.map((cell) => cell.endsWith(':') ? (cell.startsWith(':') ? 'center' : 'right') : 'left');
        for (const header of table.tHead.rows[0].cells) header.style.textAlign = alignment[header.cellIndex] ?? 'left';
      } else {
        alignment ??= [];
        tableRow(block, cells, 'td', alignment);
      }
    } else {
      table = null;
      if (/^[-*+]\s+/.test(s)) {
        if (block?.localName !== 'ul') block = element(root, 'ul');
        listItem(block, s.slice(1).trim(), output || ['Questions', 'Rules', 'Expectations'].includes(section));
      } else {
        if (block?.localName !== 'p') block = element(root, 'p');
        else block.append(' ');
        if (output) block.append(s);
        else prose(block, s);
      }
    }
  }
  panel.replaceChildren(root);
}
