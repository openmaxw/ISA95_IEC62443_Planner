import { readFileSync } from 'node:fs';

const files = [
  './src/app/bindings/thirdBatchBinding.js',
  './src/app/bindings/fourthBatchEngineeringBinding.js',
  './src/app/bindings/fifthBatchToolBinding.js',
];

for (const file of files) {
  const text = readFileSync(file, 'utf8');
  if (!text.includes('createTabbedRecordCoordinator')) throw new Error(`${file} missing coordinator`);
}

const third = readFileSync('./src/app/bindings/thirdBatchBinding.js', 'utf8');
const eng = readFileSync('./src/app/bindings/fourthBatchEngineeringBinding.js', 'utf8');
const tool = readFileSync('./src/app/bindings/fifthBatchToolBinding.js', 'utf8');
for (const [name, text, forbidden] of [
  ['third', third, 'function installSecurityReqTabs'],
  ['engineering', eng, 'function installEngineeringTabs'],
  ['tool', tool, 'function installPlanningRuleTabs'],
]) {
  if (text.includes(forbidden)) throw new Error(`${name} still has legacy tab function`);
}
console.log('tab coordinator audit OK');
