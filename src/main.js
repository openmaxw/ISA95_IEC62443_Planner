import './styles/prototype-full.css';
import prototypeBody from './app/prototype-body.html?raw';
import { mountPrototypeRuntime } from './app/mountPrototypeRuntime.js';

const root = document.querySelector('#app');
root.innerHTML = prototypeBody;
mountPrototypeRuntime();
