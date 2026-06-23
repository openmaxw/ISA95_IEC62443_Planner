import { createPrototypeShell } from './prototypeShell.js';
import { refactorStore } from '../store/refactorStore.js';
import prototypeBody from './prototype-body.html?raw';
import { pageRegistry } from '../schema/pageRegistry.js';
import { outputRegistry } from '../output/outputRegistry.js';
import { rulesRegistry } from '../rules/rulesRegistry.js';
import { templateRegistry } from '../templates/templateRegistry.js';
import { projectPersistence } from '../persistence/projectPersistence.js';

export function createApp(root) {
  const store = refactorStore();
  const app = createPrototypeShell({
    root,
    markup: prototypeBody,
    store,
    pageRegistry,
    outputRegistry,
    rulesRegistry,
    templateRegistry,
    projectPersistence,
  });

  app.mount();
  return { app, store };
}
