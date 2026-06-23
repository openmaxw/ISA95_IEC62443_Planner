import { createRecordPageBinder } from '../src/app/bindings/createRecordPageBinder.js';

const entities = { demoRecords: [{ mode: '' }] };
const selections = { demo: 0 };
const patches = [];

global.document = {
  getElementById(id) {
    if (id !== 'demo-field-mode') return null;
    return {
      tagName: 'SELECT',
      value: '',
      options: [{ value: '选项A' }, { value: '选项B' }],
    };
  },
};

const store = {
  getState() {
    return { ...entities, selections };
  },
  patchEntity(key, records) {
    entities[key] = records;
    patches.push([key, records]);
  },
  setSelection() {},
};

const binder = createRecordPageBinder({
  store,
  schemaMap: {
    demo: {
      entityKey: 'demoRecords',
      summaryBodyId: 'none',
      addButtonId: 'none',
      summaryColumns: ['mode'],
      fields: [{ domId: 'demo-field-mode', key: 'mode' }],
    },
  },
  createDefaultRecord: () => ({ mode: '' }),
  selectionMode: 'row',
});

binder.refreshAll();

if (!patches.length) throw new Error('no patch emitted');
if (entities.demoRecords[0].mode !== '选项A') throw new Error('select default not synced to store');
console.log('select default sync OK');
