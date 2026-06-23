import { createInitialDomainState } from './domainModels.js';

export function refactorStore() {
  const listeners = new Set();
  let state = {
    activePage: 'home',
    ui: {},
    selections: {},
    ...createInitialDomainState(),
  };

  function emit() {
    listeners.forEach((listener) => listener(state));
  }

  return {
    getState() {
      return state;
    },
    replaceState(nextState) {
      state = nextState;
      emit();
    },
    setActivePage(activePage) {
      state = { ...state, activePage };
      emit();
    },
    patchEntity(entityKey, records) {
      state = { ...state, [entityKey]: records };
      emit();
    },
    patchUi(uiPatch) {
      state = {
        ...state,
        ui: {
          ...(state.ui || {}),
          ...uiPatch,
        },
      };
      emit();
    },
    setSelection(pageKey, index) {
      state = {
        ...state,
        selections: {
          ...state.selections,
          [pageKey]: index,
        },
      };
      emit();
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}
