import { bindFirstBatchPages } from './bindings/firstBatchBinding.js';
import { bindThirdBatchPages } from './bindings/thirdBatchBinding.js';
import { bindFourthBatchUpperPages } from './bindings/fourthBatchUpperBinding.js';
import { bindFourthBatchSecurityPages } from './bindings/fourthBatchSecurityBinding.js';
import { bindFourthBatchEngineeringPages } from './bindings/fourthBatchEngineeringBinding.js';
import { bindOutputAndPersistence } from './bindings/outputAndPersistenceBinding.js';
import { bindFifthBatchTools } from './bindings/fifthBatchToolBinding.js';
import { bindTechSelectionPage } from './bindings/techSelectionBinding.js';
import { bindRules } from './bindings/rulesBinding.js';
import { moduleRegistry } from './moduleRegistry.js';

export function installRuntimeBridge(store) {
  window.__REFactorStore = store;
  window.__getRefactorStoreState = () => store.getState();
  window.__moduleRegistry = moduleRegistry;
  bindFirstBatchPages(store);
  bindThirdBatchPages(store);
  bindFourthBatchUpperPages(store);
  bindFourthBatchSecurityPages(store);
  bindFourthBatchEngineeringPages(store);
  bindTechSelectionPage(store);
  bindOutputAndPersistence(store);
  bindFifthBatchTools(store);
  bindRules(store);
}
