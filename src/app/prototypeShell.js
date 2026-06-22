import { shellTemplate } from './shellTemplate.js';
import { getPrototypeMarkup } from '../utils/prototypeMarkup.js';

export function createPrototypeShell({ root, store, pageRegistry, outputRegistry, rulesRegistry, templateRegistry, projectPersistence }) {
  return {
    mount() {
      root.innerHTML = shellTemplate(getPrototypeMarkup());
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
          syncActivePage(root, store.getState().activePage);
        });
      });

      syncActivePage(root, store.getState().activePage);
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
