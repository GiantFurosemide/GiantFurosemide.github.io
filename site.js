(() => {
  'use strict';
  const root = document.documentElement;
  const one = selector => document.querySelector(selector);
  const all = selector => Array.from(document.querySelectorAll(selector));
  const links = all('nav a');
  const sections = links.map(a => one(a.hash));
  const list = one('#paper-list');
  const papers = all('.paper');
  const sorts = all('[data-sort]');
  const heading = one('#list-heading');
  const isMobile = matchMedia('(max-width: 900px)');

  function updateNavigation() {
    const marker = Math.max(100, innerHeight * 0.26);
    const current = sections.filter(section => section.getBoundingClientRect().top <= marker).at(-1) || sections[0];
    links.forEach((a,i) => {
      if (current === sections[i]) a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', updateNavigation, {passive: true});
  window.addEventListener('resize', updateNavigation);

  // Use one DOM for both languages. Keep the current reading block in view as lines reflow.
  function changeLanguage(lang) {
    if (root.lang.startsWith(lang)) return;
    const position = scrollY;
    const top = isMobile.matches ? 75 : 40;
    const candidates = all('[data-anchor]').filter(block => {
      const r = block.getBoundingClientRect();
      return r.height && r.bottom > top && r.top < innerHeight;
    });
    const anchor = candidates.findLast(el => el.getBoundingClientRect().top < top + 55)
      || candidates[0];
    const y = anchor?.getBoundingClientRect().top;
    const atEnd = position + innerHeight >= root.scrollHeight - 2;
    one('.cv-link').href = lang === 'zh' ? './cv.html?lang=zh' : './cv.html';
    root.lang = lang === 'en' ? 'en' : 'zh-CN';
    document.title = root.dataset[lang];
    const meta = one('meta[name="description"]');
    meta.content = meta.dataset[lang];
    all('[aria-label][data-en]').forEach(el => el.setAttribute('aria-label', el.dataset[lang]));
    one('.portrait img').alt = one('.portrait img').dataset[lang];
    all('[data-lang]').forEach(b => b.setAttribute('aria-pressed',String(b.dataset.lang === lang)));
    const newPosition = anchor ? position + anchor.getBoundingClientRect().top - y : position;
    window.scrollTo(0, atEnd ? root.scrollHeight : position < 30 ? position : newPosition);
    updateNavigation();
  }
  all('[data-lang]').forEach(button => button.addEventListener('click',() => changeLanguage(button.dataset.lang)));

  // The static HTML is already sorted by issue date. Move the same nodes
  // so open summaries survive sorting, with missing counts always last.
  const cited = el => el.dataset.citations === '' ? -1 : Number(el.dataset.citations);
  for (const button of sorts) {
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') === 'true') return;
      const order = button.dataset.sort === 'citations'
        ? [...papers].sort((a,b) => cited(b) - cited(a))
        : papers;
      list.append(...order);
      sorts.forEach(el => el.setAttribute('aria-pressed',String(el === button)));
      updateNavigation();
    });
  }
  // Enter the full, collapsed list through any homepage shortcut.
  all('[data-stat], nav a[href="#papers"]').forEach(link => link.addEventListener('click',event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    list.querySelectorAll('details[open]').forEach(panel => { panel.open = false; });
    if (!link.dataset.stat) return;
    event.preventDefault();
    heading.tabIndex = -1;
    heading.focus({preventScroll:true});
    heading.scrollIntoView({block:'start'});
  }));
  updateNavigation();
})();
