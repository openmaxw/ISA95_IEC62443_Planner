import './styles/prototype-full.css';
import { createApp } from './app/createApp.js';
import { installRuntimeBridge } from './app/runtimeBridge.js';

const root = document.querySelector('#app');
const { store } = createApp(root);
installRuntimeBridge(store);
