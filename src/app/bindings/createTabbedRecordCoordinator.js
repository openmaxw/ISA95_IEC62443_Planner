export function createTabbedRecordCoordinator({
  pageRootSelector,
  tabSelector,
  panelSelector,
  editorSelector,
  activeTabId,
  editorVisibility = 'hidden',
}) {
  function installTabs() {
    sync(activeTabId);
    document.querySelectorAll(`${pageRootSelector} ${tabSelector}`).forEach((tab) => {
      if (tab.dataset.bound === '1') return;
      tab.dataset.bound = '1';
      tab.addEventListener('click', () => sync(tab.dataset.tab));
    });
  }

  function sync(tabId) {
    document.querySelectorAll(`${pageRootSelector} ${tabSelector}`).forEach((node) => {
      node.classList.toggle('active', node.dataset.tab === tabId);
    });
    document.querySelectorAll(`${pageRootSelector} ${panelSelector}`).forEach((node) => {
      node.classList.toggle('active', node.id === tabId);
    });
    document.querySelectorAll(`${pageRootSelector} ${editorSelector}`).forEach((node) => {
      const active = node.dataset.editorFor === tabId;
      if (editorVisibility === 'display') {
        node.style.display = active ? '' : 'none';
      } else {
        node.hidden = !active;
      }
    });
  }

  return {
    installTabs,
    sync,
  };
}
