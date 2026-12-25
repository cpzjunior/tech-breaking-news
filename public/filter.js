// Category filter of the news page: the buttons point to #all or #<category>, so a
// filtered page can be shared by its address. Without this script the page shows
// every item and no buttons.
(() => {
  const nav = document.querySelector('.filters');
  if (!nav) return;
  const buttons = [...nav.querySelectorAll('[data-filter]')];
  const ids = new Set(buttons.map((b) => b.dataset.filter));
  const items = [...document.querySelectorAll('li[data-category]')];
  const days = [...document.querySelectorAll('section.day')];

  function apply() {
    const wanted = location.hash.slice(1);
    const filter = ids.has(wanted) ? wanted : 'all';
    for (const b of buttons) {
      if (b.dataset.filter === filter) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');
    }
    for (const li of items) li.hidden = filter !== 'all' && li.dataset.category !== filter;
    for (const day of days) day.hidden = !day.querySelector('li:not([hidden])');
  }

  nav.hidden = false;
  window.addEventListener('hashchange', apply);
  apply();
})();
