import { planningRuleSeed, planningRuleTabMeta } from '../src/app/bindings/planningRuleSeed.js';

for (const [tab, meta] of Object.entries(planningRuleTabMeta)) {
  const count = planningRuleSeed.filter((item) => item.category === meta.category).length;
  if (count === 0) throw new Error(`${tab} has no seed records for ${meta.category}`);
  console.log(tab, meta.category, count);
}
console.log('planning rule tabs OK');
