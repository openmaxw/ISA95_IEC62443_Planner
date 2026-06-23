import { refactorStore } from '../src/store/refactorStore.js';

const store = refactorStore();
let count = 0;
store.subscribe(() => {
  count += 1;
});
store.patchUi({ activePlanningRuleTab: 'planning-rules-tech-tab' });
const state = store.getState();
if (state.ui.activePlanningRuleTab !== 'planning-rules-tech-tab') {
  throw new Error('patchUi did not persist tab state');
}
if (count !== 1) {
  throw new Error(`patchUi should emit once, got ${count}`);
}
console.log('refactor store ui patch OK');
