const initialState = {
  activePage: 'home',
};

export function createStore() {
  let state = { ...initialState };

  return {
    getState() {
      return state;
    },
    setActivePage(activePage) {
      state = { ...state, activePage };
    },
  };
}
