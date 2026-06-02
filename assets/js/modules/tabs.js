/**
 * tabs.js — Tab navigation component
 * Controla .tabs__nav[role=tablist] + .tabs__panel[role=tabpanel]
 * Suporta click e navegação por teclado (← → Home End)
 */
export function initTabs() {
  const tabLists = document.querySelectorAll('[role="tablist"]');

  tabLists.forEach((tabList) => {
    const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => activateTab(tab, tabs));
    });

    tabList.addEventListener('keydown', (e) => {
      const idx = tabs.indexOf(document.activeElement);
      if (idx === -1) return;

      let next = idx;
      if (e.key === 'ArrowRight')      next = (idx + 1) % tabs.length;
      else if (e.key === 'ArrowLeft')  next = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home')       next = 0;
      else if (e.key === 'End')        next = tabs.length - 1;
      else return;

      e.preventDefault();
      activateTab(tabs[next], tabs);
      tabs[next].focus();
    });
  });
}

function activateTab(tab, tabs) {
  const panelId = tab.getAttribute('aria-controls');
  const panel = document.getElementById(panelId);
  if (!panel) return;

  // Desativar todos
  tabs.forEach((t) => {
    t.setAttribute('aria-selected', 'false');
    const p = document.getElementById(t.getAttribute('aria-controls'));
    if (p) p.setAttribute('aria-hidden', 'true');
  });

  // Ativar o selecionado
  tab.setAttribute('aria-selected', 'true');
  panel.setAttribute('aria-hidden', 'false');
}
