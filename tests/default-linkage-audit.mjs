import { createInitialDomainState } from '../src/store/domainModels.js';

const state = createInitialDomainState();
const checks = [];

const assetNames = (state.assetRecords ?? []).map((r) => r.name).filter(Boolean);
const overviewNames = (state.overviewRecords ?? []).map((r) => r.name).filter(Boolean);
const sceneNames = (state.sceneRecords ?? []).map((r) => r.name).filter(Boolean);
const zoneNames = (state.zoneRecords ?? []).map((r) => r.name).filter(Boolean);

checks.push(['secConsequence.name', state.secConsequenceRecords[0]?.name, assetNames]);
checks.push(['secExposure.name', state.secExposureRecords[0]?.name, assetNames]);
checks.push(['secBaseline.object', state.secBaselineRecords[0]?.object, assetNames]);
checks.push(['secLimit.object', state.secLimitRecords[0]?.object, assetNames]);
checks.push(['secKey.name', state.secKeyRecords[0]?.name, assetNames]);
checks.push(['env.topic', state.envRecords[0]?.topic, overviewNames]);
checks.push(['constraint.scope', state.constraintRecords[0]?.scope, overviewNames]);
checks.push(['principle.scope', state.principleRecords[0]?.scope, overviewNames]);
checks.push(['zone.object', state.zoneRecords[0]?.object, assetNames]);
checks.push(['zone.scope', state.zoneRecords[0]?.scope, overviewNames]);
checks.push(['conduit.source', state.conduitRecords[0]?.source, zoneNames]);
checks.push(['conduit.target', state.conduitRecords[0]?.target, zoneNames]);
checks.push(['conduit.scene', state.conduitRecords[0]?.scene, sceneNames]);
checks.push(['interconnect.source', state.interconnectRecords[0]?.source, zoneNames]);
checks.push(['interconnect.target', state.interconnectRecords[0]?.target, zoneNames]);
checks.push(['access.object', state.accessRecords[0]?.object, assetNames]);
checks.push(['access.scope', state.accessRecords[0]?.scope, overviewNames]);
checks.push(['selection.object', state.selectionRecords[0]?.object, assetNames]);
checks.push(['deployment.object', state.deploymentRecords[0]?.object, assetNames]);
checks.push(['deployment.location', state.deploymentRecords[0]?.location, overviewNames]);
checks.push(['link.source', state.linkRecords[0]?.source, assetNames]);
checks.push(['link.target', state.linkRecords[0]?.target, assetNames]);
checks.push(['link.scene', state.linkRecords[0]?.scene, sceneNames]);
checks.push(['link.sourceLocation', state.linkRecords[0]?.sourceLocation, overviewNames]);
checks.push(['link.targetLocation', state.linkRecords[0]?.targetLocation, overviewNames]);
checks.push(['techSelection.scopeTarget@区域', state.techSelectionRecords[0]?.scopeTarget, zoneNames]);

const failures = checks.filter(([name, value, options]) => value && options.length && !options.includes(value));
if (failures.length) {
  failures.forEach(([name, value, options]) => console.log(`${name}: ${value} not in [${options.join(', ')}]`));
  process.exit(1);
}
console.log('default linkage audit OK');
