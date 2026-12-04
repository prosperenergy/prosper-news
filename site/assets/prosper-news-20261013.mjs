document.documentElement.dataset.theme='night';document.querySelector('[data-theme-toggle]')?.remove();
const menu = document.querySelector('.site-menu');
const summary = menu?.querySelector('summary');
const letterContents = document.querySelector('.founder-toc');
if (letterContents && matchMedia('(min-width:801px)').matches) letterContents.open = true;
menu?.addEventListener('toggle', () => summary?.setAttribute('aria-label', menu.open ? 'Close site menu' : 'Open site menu'));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && menu?.open) { menu.open = false; summary?.focus(); } });
document.addEventListener('click', event => { if (menu?.open && !menu.contains(event.target)) menu.open = false; });
menu?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { menu.open = false; }));
