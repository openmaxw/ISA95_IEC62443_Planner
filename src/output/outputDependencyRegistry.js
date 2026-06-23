import { OUTPUT_KEYS } from '../schema/fieldDictionary.js';

export const outputDependencyRegistry = {
  [OUTPUT_KEYS.APP]: {
    label: '应用概要',
    entities: {
      project: ['name', 'scope', 'goal', 'delivery'],
      overview: ['name', 'scale'],
      scene: ['name'],
      asset: ['name', 'type', 'level'],
      constraint: ['note'],
    },
  },
  [OUTPUT_KEYS.DESIGN]: {
    label: '设计概要',
    entities: {
      principle: ['category', 'main'],
      zone: ['name', 'type', 'object'],
      conduit: ['source', 'target'],
      interconnect: ['structure', 'boundary'],
      topology: ['object', 'type'],
      layer: ['mode', 'structure'],
      selection: ['object', 'result'],
      deployment: ['object'],
      access: ['object'],
      link: ['source', 'target', 'role'],
      constraint: ['note'],
    },
  },
  [OUTPUT_KEYS.TOPO]: {
    label: '网络拓扑',
    entities: {
      project: ['name', 'scope', 'goal'],
      topology: ['object', 'type', 'backbone', 'access'],
      layer: ['mode', 'structure'],
      techSelection: ['technology', 'scopeTarget', 'constraint'],
      zone: ['name', 'object'],
      conduit: ['source', 'target', 'purpose'],
      interconnect: ['source', 'target', 'boundary', 'structure'],
      asset: ['name', 'type', 'level', 'location'],
      selection: ['object', 'result', 'capability'],
      secKey: ['name', 'focus', 'priority'],
      link: ['source', 'target', 'scene', 'type', 'role', 'redundant'],
      access: ['object', 'type', 'limit'],
      deployment: ['object', 'location', 'install'],
    },
  },
  [OUTPUT_KEYS.IP]: {
    label: 'IP规划',
    entities: {
      project: ['name', 'scope', 'goal'],
      overview: ['name', 'scale'],
      zone: ['name', 'object'],
      asset: ['name'],
      access: ['object', 'limit'],
      scene: ['name', 'purpose'],
      layer: ['structure'],
      seg: ['object', 'purpose', 'range', 'margin'],
      principle: ['main'],
      constraint: ['existing', 'note'],
      conduit: ['source', 'target'],
      techSelection: ['technology'],
    },
  },
};

export function getOutputDependencies(outputKey) {
  return outputDependencyRegistry[outputKey] || null;
}
