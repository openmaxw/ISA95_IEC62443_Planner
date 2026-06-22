import prototypeRuntimeSource from './prototype-runtime.js?raw';

export function mountPrototypeRuntime() {
  const runner = new Function(prototypeRuntimeSource);
  runner();
}
