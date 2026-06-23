import { fieldDictionary } from '../schema/fieldDictionary.js';

const stateToRecordKey = {
  projectRecords: 'project',
  overviewRecords: 'overview',
  sceneRecords: 'scene',
  assetRecords: 'asset',
  secScenarioRecords: 'secScenario',
  secConsequenceRecords: 'secConsequence',
  secExposureRecords: 'secExposure',
  secBaselineRecords: 'secBaseline',
  secLimitRecords: 'secLimit',
  secKeyRecords: 'secKey',
  envRecords: 'env',
  constraintRecords: 'constraint',
  principleRecords: 'principle',
  zoneRecords: 'zone',
  conduitRecords: 'conduit',
  interconnectRecords: 'interconnect',
  topologyRecords: 'topology',
  layerRecords: 'layer',
  performanceRecords: 'performance',
  stabilityRecords: 'stability',
  redundancyRecords: 'redundancy',
  segRecords: 'seg',
  accessRecords: 'access',
  selectionRecords: 'selection',
  deploymentRecords: 'deployment',
  linkRecords: 'link',
  techSelectionRecords: 'techSelection',
};

export function normalizeCaseTemplate(template, dictionary = fieldDictionary) {
  const next = {};
  for (const [stateKey, records] of Object.entries(template)) {
    const recordKey = stateToRecordKey[stateKey];
    const fields = dictionary[recordKey] ?? [];
    const allowed = new Set(fields.map((field) => field.key));
    next[stateKey] = (records ?? []).map((record) => {
      const normalized = {};
      for (const field of fields) normalized[field.key] = record[field.key] ?? field.defaultValue;
      if (recordKey === 'overview') {
        normalized.scale = normalized.scale || record.objectCount || record.keyCount || '';
      }
      if (recordKey === 'scene') {
        normalized.note = normalized.note || [record.traffic, record.interface, record.protocol, record.priority].filter(Boolean).join(' / ');
      }
      if (recordKey === 'asset') {
        normalized.note = normalized.note || [record.count, record.planCount, record.addressing, record.protocol].filter(Boolean).join(' / ');
      }
      if (recordKey === 'constraint') {
        normalized.note = normalized.note || [record.ops, record.acceptance, record.outage, record.owner].filter(Boolean).join(' / ');
      }
      if (recordKey === 'interconnect') {
        normalized.note = normalized.note || [record.dmz, record.direct].filter(Boolean).join(' / ');
      }
      if (recordKey === 'performance') {
        normalized.object = normalized.object || record.service || '';
        normalized.risk = normalized.risk || record.risk || '';
        normalized.latency = normalized.latency || record.delay || normalized.latency;
      }
      if (recordKey === 'stability') {
        normalized.measure = normalized.measure || [record.impact, record.control, record.maintain].filter(Boolean).join(' / ');
      }
      if (recordKey === 'redundancy') {
        normalized.mode = normalized.mode || record.type || '';
        normalized.switch = normalized.switch || record.structure || '';
        normalized.note = normalized.note || record.required || normalized.note;
      }
      if (recordKey === 'seg') {
        normalized.object = normalized.object || record.zone || record.id || '';
        normalized.purpose = normalized.purpose || record.usage || record.type || '';
        normalized.range = normalized.range || record.fixed || '';
        normalized.margin = normalized.margin || record.reserve || record.expand || '';
        normalized.note = normalized.note || [record.gateway, record.gatewayNode, record.capacityBasis].filter(Boolean).join(' / ');
      }
      for (const [key, value] of Object.entries(record)) {
        if (!allowed.has(key) && !normalized.note && typeof value === 'string' && value) {
          normalized.note = value;
        }
      }
      return normalized;
    });
  }
  return next;
}
