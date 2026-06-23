import { fieldDictionary } from '../schema/fieldDictionary.js';

export function createDefaultRecord(entityKey) {
  const fields = fieldDictionary[entityKey] ?? [];
  return fields.reduce((record, field) => {
    record[field.key] = field.defaultValue;
    return record;
  }, {});
}

export function createInitialDomainState() {
  return {
    projectRecords: [createDefaultRecord('project')],
    overviewRecords: [createDefaultRecord('overview')],
    sceneRecords: [createDefaultRecord('scene')],
    assetRecords: [createDefaultRecord('asset')],
    secScenarioRecords: [createDefaultRecord('secScenario')],
    secConsequenceRecords: [createDefaultRecord('secConsequence')],
    secExposureRecords: [createDefaultRecord('secExposure')],
    secBaselineRecords: [createDefaultRecord('secBaseline')],
    secLimitRecords: [createDefaultRecord('secLimit')],
    secKeyRecords: [createDefaultRecord('secKey')],
    envRecords: [createDefaultRecord('env')],
    constraintRecords: [createDefaultRecord('constraint')],
    principleRecords: [createDefaultRecord('principle')],
    topologyRecords: [createDefaultRecord('topology')],
    layerRecords: [createDefaultRecord('layer')],
    segRecords: [createDefaultRecord('seg')],
    zoneRecords: [createDefaultRecord('zone')],
    conduitRecords: [createDefaultRecord('conduit')],
    interconnectRecords: [createDefaultRecord('interconnect')],
    accessRecords: [createDefaultRecord('access')],
    selectionRecords: [createDefaultRecord('selection')],
    deploymentRecords: [createDefaultRecord('deployment')],
    linkRecords: [createDefaultRecord('link')],
    performanceRecords: [createDefaultRecord('performance')],
    stabilityRecords: [createDefaultRecord('stability')],
    redundancyRecords: [createDefaultRecord('redundancy')],
    techSelectionRecords: [createDefaultRecord('techSelection')],
    delayRecords: [createDefaultRecord('delay')],
    perfRecords: [createDefaultRecord('perf')],
    planningRuleRecords: [createDefaultRecord('planningRule')],
  };
}
