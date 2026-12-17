// Set the palette before the first paint, even when opening a section directly.
(() => {
  const root = document.documentElement;
  const colors = {
    classic: '#faf6ed', night: '#0d1b2a', breeze: '#ffffff',
    journal: '#f5eee4', cinema: '#121d20', golden: '#38271e'
  };
  const key = 'atlas-design';
  function apply(name) {
    root.dataset.design = name;
    document.querySelector('meta[name="theme-color"]').content = colors[name];
    for (const option of document.querySelectorAll('#design-dialog [data-style]')) {
      const current = name === option.dataset.style;
      option.setAttribute('aria-pressed', String(current));
      if (current) {
        const label = 'Дизайн сайта · ' + option.firstChild.textContent;
        for (const trigger of document.querySelectorAll('.design-toggle')) {
          trigger.setAttribute('aria-label', label);
          trigger.title = label;
        }
      }
    }
  }

  let saved;
  try { saved = localStorage.getItem(key); } catch { /* Storage can be disabled. */ }
  apply(Object.hasOwn(colors, saved) ? saved : 'classic');

  document.addEventListener('DOMContentLoaded', () => {
    apply(root.dataset.design);
    const dialog = document.querySelector('#design-dialog');
    let fromFooter = false;
    for (const trigger of document.querySelectorAll('.design-toggle')) {
      trigger.onclick = () => {
        fromFooter = !!trigger.closest('.footer');
        dialog.showModal();
        dialog.querySelector('[aria-pressed=true]').focus();
      };
    }
    dialog.onclick = event => {
      if (event.target === dialog) {
        const box = dialog.getBoundingClientRect();
        if (event.clientX < box.left || event.clientX > box.right ||
            event.clientY < box.top || event.clientY > box.bottom) dialog.close();
      }
      const option = event.target.closest('[data-style]');
      if (!option) return;
      dialog.close();
      const name = option.dataset.style;
      if (root.dataset.design === name) return;
      const change = () => {
        apply(name);
        if (fromFooter) document.querySelector('.footer').scrollIntoView({block:'end', behavior:'instant'});
        try { localStorage.setItem(key, name); } catch { /* Keep this tab's choice. */ }
      };
      if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.startViewTransition(change);
      } else {
        change();
      }
    };
  });
})();
