// Enhance the Markdown catalog after GitHub Pages renders its topic lists.
(() => {
  const contents = document.querySelector('article > #contents');
  const translations = document.getElementById('logical-english-in-twelve-languages');
  if (!contents || !translations) return;

  const search = document.createElement('label');
  search.className = 'catalog-filter';
  search.innerHTML = 'Find an example<input type="search" placeholder="Title, topic or format" autocomplete="off">';
  const query = search.querySelector('input');
  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  status.hidden = true;
  contents.before(search, status);

  const contentsLinks = [...contents.nextElementSibling.querySelectorAll('a')];
  const normalize = (text) => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/-/g, ' ');
  const topics = contentsLinks.map((link) => {
    const heading = document.getElementById(link.hash.slice(1));
    const list = heading.nextElementSibling;
    const rows = [...list.children].map((row) => ({
      row, text: normalize([heading.textContent, row.textContent, ...[...row.querySelectorAll('a')].map((a) =>
        a.pathname.split('/').at(-1))].join(' ')),
    }));
    return { link, heading, list, rows };
  });

  const { rows } = topics.find(({ heading }) => heading === translations);
  const language = document.createElement('label');
  language.className = 'catalog-filter';
  language.innerHTML = 'Deck language<select></select>';
  const select = language.querySelector('select');
  const decks = rows.map(({ row }) => [...row.querySelectorAll('a')]);
  const languageCode = (link) => link.pathname.match(/-([a-z]{2})-le$/)[1];
  select.add(new Option('English', 'en'));
  for (const link of decks[0].slice(1)) select.add(new Option(link.textContent, languageCode(link)));
  translations.after(language);

  function showDecks() {
    for (const [index, { row }] of rows.entries()) {
      const links = decks[index];
      const title = links[0].cloneNode(true);
      title.href = links.find((link) => languageCode(link) === select.value).href;
      row.replaceChildren(title);
    }
  }
  select.addEventListener('change', showDecks);
  showDecks();

  query.addEventListener('input', () => {
    const words = normalize(query.value).trim().split(/\s+/).filter(Boolean);
    let matches = false;
    for (const { link, heading, list, rows } of topics) {
      for (const { row, text } of rows) row.hidden = !words.every((word) => text.includes(word));
      const visible = rows.some(({ row }) => !row.hidden);
      link.parentElement.hidden = heading.hidden = list.hidden = !visible;
      if (heading === translations) language.hidden = !visible;
      matches ||= visible;
    }
    contents.hidden = contents.nextElementSibling.hidden = matches === false;
    status.hidden = matches;
    status.textContent = matches ? '' : 'No examples match your search.';
  });
})();
