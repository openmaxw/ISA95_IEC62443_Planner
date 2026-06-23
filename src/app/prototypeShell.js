import { shellTemplate } from './shellTemplate.js';

export function createPrototypeShell({ root, markup, store, pageRegistry, outputRegistry, rulesRegistry, templateRegistry, projectPersistence }) {
  return {
    mount() {
      root.innerHTML = shellTemplate(markup);
      root.dataset.architecture = 'refactor-shell';
      root.dataset.pageRegistry = String(pageRegistry.length);
      root.dataset.outputRegistry = String(outputRegistry.length);
      root.dataset.rulesRegistry = String(rulesRegistry.length);
      root.dataset.templateRegistry = String(templateRegistry.length);
      root.dataset.persistence = projectPersistence.key;
      root.dataset.activePage = store.getState().activePage;

      root.querySelectorAll('.nav-item[data-page]').forEach((item) => {
        item.addEventListener('click', () => {
          const page = item.dataset.page;
          store.setActivePage(page);
        });
      });

      root.querySelector('#go-tool-cases')?.addEventListener('click', () => {
        store.setActivePage('tool-cases');
      });
      root.querySelector('#go-tool-project-data')?.addEventListener('click', () => {
        store.setActivePage('tool-project-data');
      });

      syncActivePage(root, store.getState().activePage);
      store.subscribe((state) => {
        syncActivePage(root, state.activePage);
      });
    },
  };
}

function syncActivePage(root, activePage) {
  root.dataset.activePage = activePage;
  root.querySelectorAll('.nav-item[data-page]').forEach((item) => {
    item.classList.toggle('active', item.dataset.page === activePage);
  });
  root.querySelectorAll('.page').forEach((page) => {
    page.classList.toggle('active', page.id === `page-${activePage}`);
  });
}
