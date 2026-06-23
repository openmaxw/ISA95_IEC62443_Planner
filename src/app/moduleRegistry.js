export const moduleRegistry = {
  standardRecordPages: [
    'project', 'overview', 'scene', 'assets',
    'secScenario', 'secConsequence', 'secExposure', 'secBaseline', 'secLimit', 'secKey',
    'constraints', 'principles', 'topology', 'layer', 'seg', 'zone', 'conduit', 'interconnect',
    'access', 'selection', 'deployment', 'link', 'performance', 'stability', 'redundancy',
    'techSelection', 'delay', 'perf',
  ],
  specialModules: {
    planningRule: {
      type: 'special-record-module',
      owner: 'fifthBatchToolBinding',
      reason: '带 tab 分类过滤与公共编辑区，不适合走普通记录页渲染链。',
    },
    outputCenter: {
      type: 'special-output-module',
      owner: 'outputAndPersistenceBinding',
      reason: '负责格式化预览、复制、下载、项目持久化与案例模板装载。',
    },
    projectPersistence: {
      type: 'special-persistence-module',
      owner: 'outputAndPersistenceBinding',
      reason: '保存/加载/导入/导出与页面编辑无关，应独立维护。',
    },
  },
};
