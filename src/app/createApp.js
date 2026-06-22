import { createPrototypeShell } from './prototypeShell.js';
import { createStore } from '../store/createStore.js';
import { pageRegistry } from '../schema/pageRegistry.js';
import { outputRegistry } from '../output/outputRegistry.js';
import { rulesRegistry } from '../rules/rulesRegistry.js';
import { templateRegistry } from '../templates/templateRegistry.js';
import { projectPersistence } from '../persistence/projectPersistence.js';

export function createApp(root) {
  const store = createStore();
  const app = createPrototypeShell({
    root,
    store,
    pageRegistry,
    outputRegistry,
    rulesRegistry,
    templateRegistry,
    projectPersistence,
  });

  app.mount();
  return app;
}
