const pageMap = {
        project: 'page-project',
        overview: 'page-overview',
        scene: 'page-scene',
        assets: 'page-assets',
        'security-req': 'page-security-req',
        env: 'page-env',
        constraints: 'page-constraints',
        principles: 'page-principles',
        'security-design': 'page-security-design',
        'tech-selection': 'page-tech-selection',
        'network-design': 'page-network-design',
        'engineering-design': 'page-engineering-design',
        'output-app': 'page-output-app',
        'output-design-md': 'page-output-design-md',
        'output-topo': 'page-output-topo',
        'output-ip': 'page-output-ip',
        home: 'page-home',
        'tool-delay': 'page-tool-delay',
        'tool-performance': 'page-tool-performance',
        'tool-planning-rules': 'page-tool-planning-rules',
        'tool-cases': 'page-tool-cases',
        'tool-project-data': 'page-tool-project-data'
      };

      const pageRegistry = [
        { key:'project', pageId:'page-project', stage:'interview', type:'record-page', title:'项目目标', entity:'project' },
        { key:'overview', pageId:'page-overview', stage:'interview', type:'record-page', title:'范围界定', entity:'overview' },
        { key:'scene', pageId:'page-scene', stage:'interview', type:'record-page', title:'业务流程', entity:'scene' },
        { key:'assets', pageId:'page-assets', stage:'interview', type:'record-page', title:'设备归属', entity:'asset' },
        { key:'security-req', pageId:'page-security-req', stage:'interview', type:'tab-page', title:'安全需求', entity:'security' },
        { key:'env', pageId:'page-env', stage:'interview', type:'record-page', title:'环境条件', entity:'env' },
        { key:'constraints', pageId:'page-constraints', stage:'interview', type:'record-page', title:'实施约束', entity:'constraint' },
        { key:'principles', pageId:'page-principles', stage:'design', type:'record-page', title:'设计原则', entity:'principle' },
        { key:'security-design', pageId:'page-security-design', stage:'design', type:'tab-page', title:'架构划分', entity:'securityDesign' },
        { key:'tech-selection', pageId:'page-tech-selection', stage:'design', type:'record-page', title:'技术选择', entity:'techSelection' },
        { key:'network-design', pageId:'page-network-design', stage:'design', type:'tab-page', title:'网络设计', entity:'networkDesign' },
        { key:'engineering-design', pageId:'page-engineering-design', stage:'design', type:'tab-page', title:'工程设计', entity:'engineeringDesign' },
        { key:'output-app', pageId:'page-output-app', stage:'output', type:'output-page', title:'应用概要', entity:'outputApp' },
        { key:'output-design-md', pageId:'page-output-design-md', stage:'output', type:'output-page', title:'设计概要', entity:'outputDesign' },
        { key:'output-topo', pageId:'page-output-topo', stage:'output', type:'output-page', title:'网络拓扑', entity:'outputTopo' },
        { key:'output-ip', pageId:'page-output-ip', stage:'output', type:'output-page', title:'IP规划', entity:'outputIp' },
        { key:'home', pageId:'page-home', stage:'summary', type:'home-page', title:'首页', entity:'home' },
        { key:'tool-delay', pageId:'page-tool-delay', stage:'tool', type:'tool-page', title:'链路时延估算', entity:'toolDelay' },
        { key:'tool-performance', pageId:'page-tool-performance', stage:'tool', type:'tool-page', title:'性能估算', entity:'toolPerformance' },
        { key:'tool-planning-rules', pageId:'page-tool-planning-rules', stage:'tool', type:'tool-page', title:'设计规则库', entity:'planningRule' },
        { key:'tool-cases', pageId:'page-tool-cases', stage:'tool', type:'tool-page', title:'案例验证', entity:'toolCases' },
        { key:'tool-project-data', pageId:'page-tool-project-data', stage:'tool', type:'tool-page', title:'项目数据', entity:'toolProjectData' }
      ];

      const outputRegistry = {
        app: { key:'output-app', downloadId:'download-app-md', statusId:'download-app-status', traceId:'output-app-trace' },
        design: { key:'output-design-md', downloadId:'download-design-md', statusId:'download-design-status', traceId:'output-design-trace' },
        topo: { key:'output-topo', traceId:'output-topo-trace' },
        ip: { key:'output-ip', downloadId:'download-ip-md', statusId:'download-ip-status', traceId:'output-ip-trace' }
      };

      function refreshAllOutputs() {
        updateAppOutput();
        updateDesignOutput();
        updateTopoOutput();
        updateIpOutput();
      }

      function refreshAllDerivedViews() {
        refreshAllOutputs();
        renderDependencySummary();
        renderGapSummary();
        renderOutputTrace();
      }

      const defaultRecords = {
        project: { name:'新项目', customer:'', industry:'离散制造', scope:'单车间', goal:'新建', delivery:'', owner:'', confirmStatus:'待确认' },
        overview: { name:'新现场', space:'', distribution:'', cross:'', scale:'', objectCount:'', keyCount:'', growth:'', source:'待确认', existingNetwork:'', inheritance:'', type:'单车间', category:'集中部署', phase:'首期', note:'' },
        scene: { name:'新业务记录', mode:'单线独立', source:'MES-01', target:'PLC-01', purpose:'生产数据', medium:'有线', continuity:'中', traffic:'', interface:'', protocol:'', priority:'首期必须', note:'' },
        asset: { name:'新对象', type:'PLC', system:'', location:'', level:'Level 1', status:'待确认', access:'待定', criticality:'中', count:'', planCount:'', addressing:'待确认', countSource:'待确认', protocol:'', traffic:'', note:'' },
        constraint: { name:'待定义约束', type:'预算', required:'是', scope:'', existing:'', ops:'', acceptance:'', outage:'', owner:'', note:'' },
        techSelection: { name:'新技术选择', category:'可靠性技术', technology:'PRP', scopeType:'区域', scopeTarget:'', scopeNote:'', goal:'', reason:'', alternative:'', alternativeReason:'', constraint:'', confirmStatus:'待确认', note:'' },
        topology: { object:'新拓扑记录', type:'星型', backbone:'', access:'', scope:'', basis:'', tech:'', note:'' },
        seg: { zone:'控制区', type:'控制网段', id:'', mode:'固定地址', usage:'', count:'', fixed:'', gateway:'', gatewayNode:'', reserve:'', expand:'', note:'' },
        planningRule: { name:'新设计规则', domain:'网络设计', category:'拓扑设计', trigger:'', scene:'', recommend:'', avoid:'', reason:'', impact:'', example:'', note:'' }
      };

      function cloneRecord(record) {
        return JSON.parse(JSON.stringify(record));
      }

      function showPage(pageKey) {
        const pageMeta = pageRegistry.find((item) => item.key === pageKey);
        document.querySelectorAll('.nav-item').forEach((node) => {
          node.classList.toggle('active', node.dataset.page === pageKey);
        });
        document.querySelectorAll('.page').forEach((node) => {
          node.classList.toggle('active', node.id === pageMap[pageKey]);
        });
        syncInnerEditors(document.getElementById(pageMap[pageKey]));
        if (pageMeta && pageMeta.type === 'output-page') {
          renderDocPreviews();
          renderIpTablePreview();
          renderOutputTrace();
        }
      }
      window.showPage = showPage;
      document.getElementById('go-tool-cases')?.addEventListener('click', () => showPage('tool-cases'));
      document.getElementById('go-tool-project-data')?.addEventListener('click', () => showPage('tool-project-data'));
      const navItems = Array.from(document.querySelectorAll('.nav-item'));
      navItems.forEach((item) => {
        item.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          showPage(item.dataset.page);
        });
      });
      window.__pendingInitialPage = 'home';
            const sceneRecords = [
        { name: '包装线控制', mode: '单线独立', source: 'MES-01', target: 'PLC-01', purpose: '生产数据', medium: '有线', continuity: '高', note: '' },
        { name: 'SCADA监控', mode: '多区域协同', source: 'SCADA-01', target: 'HMI-01', purpose: '监控', medium: '有线', continuity: '中', note: '' }
      ];
      let activeSceneIndex = 0;
      const sceneSummaryBody = document.getElementById('scene-summary-body');
      const sceneAddBtn = document.getElementById('scene-add-btn');
            const sceneFields = {
        name: document.getElementById('scene-field-name'),
        mode: document.getElementById('scene-field-mode'),
        source: document.getElementById('scene-field-source'),
        target: document.getElementById('scene-field-target'),
        purpose: document.getElementById('scene-field-purpose'),
        medium: document.getElementById('scene-field-medium'),
        continuity: document.getElementById('scene-field-continuity'),
        traffic: document.getElementById('scene-field-traffic'),
        interface: document.getElementById('scene-field-interface'),
        protocol: document.getElementById('scene-field-protocol'),
        priority: document.getElementById('scene-field-priority'),
        note: document.getElementById('scene-field-note')
      };
      const sceneApi=bindRecordEditor(sceneRecords,()=>activeSceneIndex,(v)=>activeSceneIndex=v,sceneSummaryBody,(record,index,active)=>`
          <tr class="selectable-row ${index === active ? 'active' : ''}" data-sceneIndex="${index}">
            <td>${record.name || ''}</td>
            <td>${record.mode || ''}</td>
            <td>${record.source || ''}</td>
            <td>${record.target || ''}</td>
            <td>${record.purpose || ''}</td>
            <td>${record.medium || ''}</td>
            <td>${record.continuity || ''}</td>
            <td><span class="action-link scene-delete-link">删除</span></td>
          </tr>
        `,sceneFields,defaultRecords.scene,'sceneIndex','scene-delete-link',{ afterSync: () => { updateAppOutput(); updateDesignOutput(); updateTopoOutput(); } });
      function renderSceneSummary() { sceneApi.render(); }
      function loadSceneRecord(index) { sceneApi.load(index); }
      function bindSceneActions() { sceneApi.bind(); }
      if (sceneAddBtn) {
        sceneAddBtn.onclick = () => {
          sceneRecords.push(cloneRecord(defaultRecords.scene));
          sceneApi.render();
          sceneApi.bind();
          sceneApi.load(sceneRecords.length - 1);
          updateAppOutput(); updateDesignOutput(); updateTopoOutput();
        };
      }
      sceneApi.render();
      sceneApi.bind();
      sceneApi.load(0);

      const zoneRecords = [
        { name: '控制区', type: '基础控制区', object: 'PLC-01', main: '风险边界', support: '同一控制单元', legacy: '尽量保留', level: '高', note: '' },
        { name: '信息处理区', type: '信息处理区', object: 'SCADA-01', main: '业务单元', support: '同一监控范围', legacy: '尽量保留', level: '中', note: '' }
      ];
      let activeZoneIndex = 0;
      const zoneSummaryBody = document.getElementById('zone-summary-body');
      const zoneAddBtn = document.getElementById('zone-add-btn');
            const zoneFields = {
        name: document.getElementById('zone-field-name'),
        type: document.getElementById('zone-field-type'),
        object: document.getElementById('zone-field-object'),
        main: document.getElementById('zone-field-main'),
        support: document.getElementById('zone-field-support'),
        legacy: document.getElementById('zone-field-legacy'),
        level: document.getElementById('zone-field-level'),
        note: document.getElementById('zone-field-note')
      };
      const zoneApi=bindRecordEditor(zoneRecords,()=>activeZoneIndex,(v)=>activeZoneIndex=v,zoneSummaryBody,(record,index,active)=>`
          <tr class="selectable-row ${index === active ? 'active' : ''}" data-zoneIndex="${index}">
            <td>${record.name}</td><td>${record.type}</td><td>${record.object}</td><td>${record.main}</td><td>${record.level}</td><td><span class="action-link zone-delete-link">删除</span></td>
          </tr>`,zoneFields,{ name: '新区域', type: '基础控制区', object: 'PLC-01', main: '风险边界', support: '', legacy: '尽量保留', level: '中', note: '' },'zoneIndex','zone-delete-link',{ afterSync: () => { refreshLinkedSelects(); updateDesignOutput(); updateTopoOutput(); updateIpOutput(); } });
      function renderZoneSummary() { zoneApi.render(); }
      function loadZoneRecord(index) { zoneApi.load(index); }
      function bindZoneActions() { zoneApi.bind(); }
      if (zoneAddBtn) zoneAddBtn.onclick = () => { zoneRecords.push({ name: '新区域', type: '基础控制区', object: 'PLC-01', main: '风险边界', support: '', legacy: '尽量保留', level: '中', note: '' }); zoneApi.render(); zoneApi.bind(); zoneApi.load(zoneRecords.length - 1); refreshLinkedSelects(); updateDesignOutput(); updateTopoOutput(); updateIpOutput(); };
            zoneApi.render(); zoneApi.bind(); zoneApi.load(0); refreshLinkedSelects();

      const conduitRecords = [
        { source: '控制区', target: '信息处理区', scene: '包装线控制', purpose: '数据采集', direction: '单向', medium: '有线', control: '受控开放', note: '' },
        { source: '信息处理区', target: '控制区', scene: '远程维护', purpose: '远程维护', direction: '受限双向', medium: '有线', control: '经边界设备开放', note: '' }
      ];
      let activeConduitIndex = 0;
      const conduitSummaryBody = document.getElementById('conduit-summary-body');
      const conduitAddBtn = document.getElementById('conduit-add-btn');
            const conduitFields = {
        source: document.getElementById('conduit-field-source'), target: document.getElementById('conduit-field-target'), scene: document.getElementById('conduit-field-scene'), purpose: document.getElementById('conduit-field-purpose'), direction: document.getElementById('conduit-field-direction'), medium: document.getElementById('conduit-field-medium'), control: document.getElementById('conduit-field-control'), delay: document.getElementById('conduit-field-delay'), criticality: document.getElementById('conduit-field-criticality'), note: document.getElementById('conduit-field-note')
      };
      const conduitApi=bindRecordEditor(conduitRecords,()=>activeConduitIndex,(v)=>activeConduitIndex=v,conduitSummaryBody,(record,index,active)=>`
          <tr class="selectable-row ${index === active ? 'active' : ''}" data-conduitIndex="${index}">
            <td>${record.source}</td><td>${record.target}</td><td>${record.purpose}</td><td>${record.direction}</td><td>${record.control}</td><td><span class="action-link conduit-delete-link">删除</span></td>
          </tr>`,conduitFields,{ source: '控制区', target: '信息处理区', scene: '包装线控制', purpose: '数据采集', direction: '单向', medium: '有线', control: '受控开放', note: '' },'conduitIndex','conduit-delete-link',{ afterSync: () => { refreshLinkedSelects(); updateDesignOutput(); updateTopoOutput(); updateIpOutput(); } });
      function renderConduitSummary() { conduitApi.render(); }
      function loadConduitRecord(index) { conduitApi.load(index); }
      function bindConduitActions() { conduitApi.bind(); }
      if (conduitAddBtn) conduitAddBtn.onclick = () => { conduitRecords.push({ source: '控制区', target: '信息处理区', scene: '包装线控制', purpose: '数据采集', direction: '单向', medium: '有线', control: '受控开放', note: '' }); conduitApi.render(); conduitApi.bind(); conduitApi.load(conduitRecords.length - 1); refreshLinkedSelects(); updateDesignOutput(); updateTopoOutput(); updateIpOutput(); };
            conduitApi.render(); conduitApi.bind(); conduitApi.load(0); refreshLinkedSelects();

      const interconnectRecords = [
        { source: '控制区', target: '信息处理区', structure: '经边界设备互联', boundary: '工业防火墙', dmz: '否', direct: '不允许直连', control: '白名单', note: '' },
        { source: '信息处理区', target: '工业DMZ', structure: '经工业DMZ 互联', boundary: '防火墙', dmz: '是', direct: '仅受控直连', control: '审计+账号控制', note: '' }
      ];
      let activeInterconnectIndex = 0;
      const interconnectSummaryBody = document.getElementById('interconnect-summary-body');
      const interconnectAddBtn = document.getElementById('interconnect-add-btn');
            const interconnectFields = {
        source: document.getElementById('interconnect-field-source'), target: document.getElementById('interconnect-field-target'), structure: document.getElementById('interconnect-field-structure'), boundary: document.getElementById('interconnect-field-boundary'), dmz: document.getElementById('interconnect-field-dmz'), direct: document.getElementById('interconnect-field-direct'), control: document.getElementById('interconnect-field-control'), note: document.getElementById('interconnect-field-note')
      };
      const interconnectApi=bindRecordEditor(interconnectRecords,()=>activeInterconnectIndex,(v)=>activeInterconnectIndex=v,interconnectSummaryBody,(record,index,active)=>`
          <tr class="selectable-row ${index === active ? 'active' : ''}" data-interconnectIndex="${index}">
            <td>${record.source}</td><td>${record.target}</td><td>${record.structure}</td><td>${record.boundary}</td><td>${record.dmz}</td><td><span class="action-link interconnect-delete-link">删除</span></td>
          </tr>`,interconnectFields,{ source: '控制区', target: '信息处理区', structure: '经边界设备互联', boundary: '工业防火墙', dmz: '否', direct: '不允许直连', control: '白名单', note: '' },'interconnectIndex','interconnect-delete-link',{ afterSync: () => { refreshLinkedSelects(); updateDesignOutput(); updateTopoOutput(); updateIpOutput(); } });
      function renderInterconnectSummary() { interconnectApi.render(); }
      function loadInterconnectRecord(index) { interconnectApi.load(index); }
      function bindInterconnectActions() { interconnectApi.bind(); }
      if (interconnectAddBtn) interconnectAddBtn.onclick = () => { interconnectRecords.push({ source: '控制区', target: '信息处理区', structure: '经边界设备互联', boundary: '工业防火墙', dmz: '否', direct: '不允许直连', control: '白名单', note: '' }); interconnectApi.render(); interconnectApi.bind(); interconnectApi.load(interconnectRecords.length - 1); refreshLinkedSelects(); updateDesignOutput(); updateTopoOutput(); updateIpOutput(); };
            interconnectApi.render(); interconnectApi.bind(); interconnectApi.load(0); refreshLinkedSelects();

      const topologyRecords=[cloneRecord(defaultRecords.topology)];
      let activeTopologyIndex=0; const topologySummaryBody=document.getElementById('topology-summary-body'); const topologyAddBtn=document.getElementById('topology-add-btn');
      const topologyFields={ object:document.getElementById('topology-field-object'), type:document.getElementById('topology-field-type'), backbone:document.getElementById('topology-field-backbone'), access:document.getElementById('topology-field-access'), scope:document.getElementById('topology-field-scope'), basis:document.getElementById('topology-field-basis'), tech:document.getElementById('topology-field-tech'), note:document.getElementById('topology-field-note') };
      const topologyApi=bindRecordEditor(topologyRecords,()=>activeTopologyIndex,(v)=>activeTopologyIndex=v,topologySummaryBody,(r,i,a)=>`<tr class="selectable-row ${i===a?'active':''}" data-topologyIndex="${i}"><td>${r.object || ''}</td><td>${r.type || ''}</td><td>${r.backbone || ''}</td><td>${r.access || ''}</td><td><span class="action-link topology-delete-link">删除</span></td></tr>`,topologyFields,defaultRecords.topology,'topologyIndex','topology-delete-link',{ afterSync: () => { updateDesignOutput(); updateTopoOutput(); updateIpOutput(); } });
      function renderTopologySummary(){ topologyApi.render(); }
      function loadTopologyRecord(i){ topologyApi.load(i); }
      function bindTopologyActions(){ topologyApi.bind(); }
      if(topologyAddBtn) topologyAddBtn.onclick=()=>{topologyRecords.push(cloneRecord(defaultRecords.topology)); topologyApi.render(); topologyApi.bind(); topologyApi.load(topologyRecords.length-1); updateDesignOutput(); updateTopoOutput(); updateIpOutput();}; topologyApi.render(); topologyApi.bind(); topologyApi.load(0);

      const layerRecords = [{ object: '', mode: '二三层混合', structure: '', scope: '', policy: '', note: '' }];
      let activeLayerIndex = 0;
      const layerSummaryBody = document.getElementById('layer-summary-body');
      const layerAddBtn = document.getElementById('layer-add-btn');
      const layerFields = { object: document.getElementById('layer-field-object'), mode: document.getElementById('layer-field-mode'), structure: document.getElementById('layer-field-structure'), policy: document.getElementById('layer-field-policy'), scope: document.getElementById('layer-field-scope'), note: document.getElementById('layer-field-note') };
      const layerApi=bindRecordEditor(layerRecords,()=>activeLayerIndex,(v)=>activeLayerIndex=v,layerSummaryBody,(r,i,a)=>`<tr class="selectable-row ${i===a?'active':''}" data-layerIndex="${i}"><td>${r.object}</td><td>${r.mode}</td><td>${r.structure}</td><td>${r.scope}</td><td><span class="action-link layer-delete-link">删除</span></td></tr>`,layerFields,{ object: '新分层记录', mode: '二层', structure: '接入', scope: '', policy: '', note: '' },'layerIndex','layer-delete-link',{ afterSync: () => { updateDesignOutput(); updateTopoOutput(); updateIpOutput(); } });
      function renderLayerSummary() { layerApi.render(); }
      function loadLayerRecord(i){ layerApi.load(i); }
      function bindLayerActions(){ layerApi.bind(); }
      if(layerAddBtn) layerAddBtn.onclick=()=>{layerRecords.push({ object: '新分层记录', mode: '二层', structure: '接入', scope: '', policy: '', note: '' }); layerApi.render(); layerApi.bind(); layerApi.load(layerRecords.length-1); updateDesignOutput(); updateTopoOutput(); updateIpOutput();}; layerApi.render(); layerApi.bind(); layerApi.load(0);

      const performanceRecords = [{ object:'', service:'', delay:'普通', bandwidth:'千兆', risk:'中', note:'' }];
      let activePerformanceIndex=0; const performanceSummaryBody=document.getElementById('performance-summary-body'); const performanceAddBtn=document.getElementById('performance-add-btn');
      const performanceFields={ object:document.getElementById('performance-field-object'), service:document.getElementById('performance-field-service'), delay:document.getElementById('performance-field-delay'), bandwidth:document.getElementById('performance-field-bandwidth'), risk:document.getElementById('performance-field-risk'), note:document.getElementById('performance-field-note') };
      const performanceApi=bindRecordEditor(performanceRecords,()=>activePerformanceIndex,(v)=>activePerformanceIndex=v,performanceSummaryBody,(r,i,a)=>`<tr class="selectable-row ${i===a?'active':''}" data-performanceIndex="${i}"><td>${r.object}</td><td>${r.service}</td><td>${r.delay}</td><td>${r.bandwidth}</td><td><span class="action-link performance-delete-link">删除</span></td></tr>`,performanceFields,{ object:'新性能记录', service:'', delay:'普通', bandwidth:'百兆', risk:'低', note:'' },'performanceIndex','performance-delete-link',{ afterSync: () => { updateDesignOutput(); updateTopoOutput(); updateIpOutput(); } });
      function renderPerformanceSummary(){ performanceApi.render(); }
      function loadPerformanceRecord(i){ performanceApi.load(i); }
      function bindPerformanceActions(){ performanceApi.bind(); }
      if(performanceAddBtn) performanceAddBtn.onclick=()=>{performanceRecords.push({ object:'新性能记录', service:'', delay:'普通', bandwidth:'百兆', risk:'低', note:'' }); performanceApi.render(); performanceApi.bind(); performanceApi.load(performanceRecords.length-1); updateDesignOutput(); updateTopoOutput(); updateIpOutput();}; performanceApi.render(); performanceApi.bind(); performanceApi.load(0);

      const stabilityRecords=[{ object:'', risk:'', impact:'', control:'', maintain:'', note:'' }];
      let activeStabilityIndex=0; const stabilitySummaryBody=document.getElementById('stability-summary-body'); const stabilityAddBtn=document.getElementById('stability-add-btn');
      const stabilityFields={ object:document.getElementById('stability-field-object'), risk:document.getElementById('stability-field-risk'), impact:document.getElementById('stability-field-impact'), control:document.getElementById('stability-field-control'), maintain:document.getElementById('stability-field-maintain'), note:document.getElementById('stability-field-note') };
      const stabilityApi=bindRecordEditor(stabilityRecords,()=>activeStabilityIndex,(v)=>activeStabilityIndex=v,stabilitySummaryBody,(r,i,a)=>`<tr class="selectable-row ${i===a?'active':''}" data-stabilityIndex="${i}"><td>${r.object}</td><td>${r.risk}</td><td>${r.impact}</td><td>${r.control}</td><td><span class="action-link stability-delete-link">删除</span></td></tr>`,stabilityFields,{ object:'新稳定性记录', risk:'', impact:'', control:'', maintain:'', note:'' },'stabilityIndex','stability-delete-link',{ afterSync: () => { updateDesignOutput(); updateTopoOutput(); updateIpOutput(); } });
      function renderStabilitySummary(){ stabilityApi.render(); }
      function loadStabilityRecord(i){ stabilityApi.load(i); }
      function bindStabilityActions(){ stabilityApi.bind(); }
      if(stabilityAddBtn) stabilityAddBtn.onclick=()=>{stabilityRecords.push({ object:'新稳定性记录', risk:'', impact:'', control:'', maintain:'', note:'' }); stabilityApi.render(); stabilityApi.bind(); stabilityApi.load(stabilityRecords.length-1); updateDesignOutput(); updateTopoOutput(); updateIpOutput();}; stabilityApi.render(); stabilityApi.bind(); stabilityApi.load(0);

      const redundancyRecords=[{ object:'', type:'双上联', structure:'', required:'按关键性决定', switch:'', note:'' }];
      let activeRedundancyIndex=0; const redundancySummaryBody=document.getElementById('redundancy-summary-body'); const redundancyAddBtn=document.getElementById('redundancy-add-btn');
      const redundancyFields={ object:document.getElementById('redundancy-field-object'), type:document.getElementById('redundancy-field-type'), structure:document.getElementById('redundancy-field-structure'), switch:document.getElementById('redundancy-field-switch'), required:document.getElementById('redundancy-field-required'), note:document.getElementById('redundancy-field-note') };
      const redundancyApi=bindRecordEditor(redundancyRecords,()=>activeRedundancyIndex,(v)=>activeRedundancyIndex=v,redundancySummaryBody,(r,i,a)=>`<tr class="selectable-row ${i===a?'active':''}" data-redundancyIndex="${i}"><td>${r.object}</td><td>${r.type}</td><td>${r.structure}</td><td>${r.required}</td><td><span class="action-link redundancy-delete-link">删除</span></td></tr>`,redundancyFields,{ object:'新冗余记录', type:'链路冗余', structure:'', required:'否', switch:'', note:'' },'redundancyIndex','redundancy-delete-link',{ afterSync: () => { updateDesignOutput(); updateTopoOutput(); updateIpOutput(); } });
      function renderRedundancySummary(){ redundancyApi.render(); }
      function loadRedundancyRecord(i){ redundancyApi.load(i); }
      function bindRedundancyActions(){ redundancyApi.bind(); }
      if(redundancyAddBtn) redundancyAddBtn.onclick=()=>{redundancyRecords.push({ object:'新冗余记录', type:'链路冗余', structure:'', required:'否', switch:'', note:'' }); redundancyApi.render(); redundancyApi.bind(); redundancyApi.load(redundancyRecords.length-1); updateDesignOutput(); updateTopoOutput(); updateIpOutput();}; redundancyApi.render(); redundancyApi.bind(); redundancyApi.load(0);

      const segRecords=[{ zone:'', type:'控制网段', id:'', mode:'固定地址', usage:'', count:'', fixed:'', gateway:'', gatewayNode:'', reserve:'', expand:'', note:'' }];
      let activeSegIndex=0; const segSummaryBody=document.getElementById('seg-summary-body'); const segAddBtn=document.getElementById('seg-add-btn');
      const segFields={ zone:document.getElementById('seg-field-zone'), type:document.getElementById('seg-field-type'), id:document.getElementById('seg-field-id'), mode:document.getElementById('seg-field-mode'), usage:document.getElementById('seg-field-usage'), count:document.getElementById('seg-field-count'), fixed:document.getElementById('seg-field-fixed'), gateway:document.getElementById('seg-field-gateway'), gatewayNode:document.getElementById('seg-field-gateway-node'), reserve:document.getElementById('seg-field-reserve'), expand:document.getElementById('seg-field-expand'), objectType:document.getElementById('seg-field-object-type'), capacityBasis:document.getElementById('seg-field-capacity-basis'), note:document.getElementById('seg-field-note') };
      const segApi=bindRecordEditor(segRecords,()=>activeSegIndex,(v)=>activeSegIndex=v,segSummaryBody,(r,i,a)=>`<tr class="selectable-row ${i===a?'active':''}" data-segIndex="${i}"><td>${r.zone}</td><td>${r.id}</td><td>${r.usage}</td><td>${r.count}</td><td>${r.gatewayNode}</td><td><span class="action-link seg-delete-link">删除</span></td></tr>`,segFields,defaultRecords.seg,'segIndex','seg-delete-link',{ afterSync: () => { updateDesignOutput(); updateIpOutput(); } });
      function renderSegSummary(){ segApi.render(); }
      function loadSegRecord(i){ segApi.load(i); }
      function bindSegActions(){ segApi.bind(); }
      if(segAddBtn) segAddBtn.onclick=()=>{segRecords.push(cloneRecord(defaultRecords.seg)); segApi.render(); segApi.bind(); segApi.load(segRecords.length-1); updateDesignOutput(); updateIpOutput();}; segApi.render(); segApi.bind(); segApi.load(0);

      const accessRecords=[{ object:'', type:'有线', scope:'', limit:'', reason:'', note:'' }];
      let activeAccessIndex=0; const accessSummaryBody=document.getElementById('access-summary-body'); const accessAddBtn=document.getElementById('access-add-btn');
      const accessFields={ object:document.getElementById('access-field-object'), type:document.getElementById('access-field-type'), scope:document.getElementById('access-field-scope'), limit:document.getElementById('access-field-limit'), reason:document.getElementById('access-field-reason'), note:document.getElementById('access-field-note') };
      const accessApi=bindRecordEditor(accessRecords,()=>activeAccessIndex,(v)=>activeAccessIndex=v,accessSummaryBody,(r,i,a)=>`<tr class="selectable-row ${i===a?'active':''}" data-accessIndex="${i}"><td>${r.object}</td><td>${r.type}</td><td>${r.scope}</td><td>${r.limit}</td><td><span class="action-link access-delete-link">删除</span></td></tr>`,accessFields,{ object:'新接入记录', type:'有线', scope:'', limit:'', reason:'', note:'' },'accessIndex','access-delete-link',{ afterSync: () => { updateDesignOutput(); updateTopoOutput(); updateIpOutput(); } });
      function renderAccessSummary(){ accessApi.render(); }
      function loadAccessRecord(i){ accessApi.load(i); }
      function bindAccessActions(){ accessApi.bind(); }
      if(accessAddBtn) accessAddBtn.onclick=()=>{accessRecords.push({ object:'新接入记录', type:'有线', scope:'', limit:'', reason:'', note:'' }); accessApi.render(); accessApi.bind(); accessApi.load(accessRecords.length-1); updateDesignOutput(); updateTopoOutput(); updateIpOutput();}; accessApi.render(); accessApi.bind(); accessApi.load(0);

      const techSelectionRecords=[cloneRecord(defaultRecords.techSelection)];
      let activeTechSelectionIndex=0; const techSelectionSummaryBody=document.getElementById('tech-selection-summary-body'); const techSelectionAddBtn=document.getElementById('tech-selection-add-btn');
      const techSelectionFields={ name:document.getElementById('tech-selection-field-name'), category:document.getElementById('tech-selection-field-category'), technology:document.getElementById('tech-selection-field-technology'), scopeType:document.getElementById('tech-selection-field-scope-type'), scopeTarget:document.getElementById('tech-selection-field-scope-target'), scopeNote:document.getElementById('tech-selection-field-scope-note'), goal:document.getElementById('tech-selection-field-goal'), reason:document.getElementById('tech-selection-field-reason'), alternative:document.getElementById('tech-selection-field-alternative'), alternativeReason:document.getElementById('tech-selection-field-alternative-reason'), constraint:document.getElementById('tech-selection-field-constraint'), confirmStatus:document.getElementById('tech-selection-field-confirm-status'), note:document.getElementById('tech-selection-field-note') };
      const techSelectionApi=bindRecordEditor(techSelectionRecords,()=>activeTechSelectionIndex,(v)=>activeTechSelectionIndex=v,techSelectionSummaryBody,(r,i,a)=>`<tr class="selectable-row ${i===a?'active':''}" data-techSelectionIndex="${i}"><td>${r.name || ''}</td><td>${r.scopeType || ''}</td><td>${r.scopeTarget || ''}</td><td>${r.category || ''}</td><td>${r.technology || ''}</td><td>${r.goal || ''}</td><td><span class="action-link tech-selection-delete-link">删除</span></td></tr>`,techSelectionFields,defaultRecords.techSelection,'techSelectionIndex','tech-selection-delete-link',{ afterSync: () => { refreshTechSelectionTechnologyOptions(); refreshTechSelectionTargets(); updateDesignOutput(); updateTopoOutput(); updateIpOutput(); } });
      function renderTechSelectionSummary(){ techSelectionApi.render(); }
      function loadTechSelectionRecord(i){ techSelectionApi.load(i); refreshTechSelectionTechnologyOptions(); refreshTechSelectionTargets(); }
      function bindTechSelectionActions(){ techSelectionApi.bind(); }
      if(techSelectionAddBtn) techSelectionAddBtn.onclick=()=>{ techSelectionRecords.push(cloneRecord(defaultRecords.techSelection)); techSelectionApi.render(); techSelectionApi.bind(); techSelectionApi.load(techSelectionRecords.length-1); refreshTechSelectionTargets(); refreshTechSelectionTechnologyOptions(); updateDesignOutput(); updateTopoOutput(); updateIpOutput(); }; techSelectionApi.render(); techSelectionApi.bind(); techSelectionApi.load(0);

      const selectionRecords=[{ object:'', demand:'', capability:'', result:'', reason:'', note:'' }];
      let activeSelectionIndex=0; const selectionSummaryBody=document.getElementById('selection-summary-body'); const selectionAddBtn=document.getElementById('selection-add-btn');
      const selectionFields={ object:document.getElementById('selection-field-object'), demand:document.getElementById('selection-field-demand'), capability:document.getElementById('selection-field-capability'), result:document.getElementById('selection-field-result'), reason:document.getElementById('selection-field-reason'), note:document.getElementById('selection-field-note') };
      const selectionApi=bindRecordEditor(selectionRecords,()=>activeSelectionIndex,(v)=>activeSelectionIndex=v,selectionSummaryBody,(r,i,a)=>`<tr class="selectable-row ${i===a?'active':''}" data-selectionIndex="${i}"><td>${r.object}</td><td>${r.demand}</td><td>${r.result}</td><td>${r.reason}</td><td><span class="action-link selection-delete-link">删除</span></td></tr>`,selectionFields,{ object:'新选型记录', demand:'', capability:'', result:'', reason:'', note:'' },'selectionIndex','selection-delete-link',{ afterSync: () => { updateDesignOutput(); updateTopoOutput(); updateIpOutput(); } });
      function renderSelectionSummary(){ selectionApi.render(); }
      function loadSelectionRecord(i){ selectionApi.load(i); }
      function bindSelectionActions(){ selectionApi.bind(); }
      if(selectionAddBtn) selectionAddBtn.onclick=()=>{selectionRecords.push({ object:'新选型记录', demand:'', capability:'', result:'', reason:'', note:'' }); selectionApi.render(); selectionApi.bind(); selectionApi.load(selectionRecords.length-1); updateDesignOutput(); updateTopoOutput(); updateIpOutput();}; selectionApi.render(); selectionApi.bind(); selectionApi.load(0);

      const deploymentRecords=[{ object:'', location:'', install:'', cabling:'', requirement:'', note:'' }];
      let activeDeploymentIndex=0; const deploymentSummaryBody=document.getElementById('deployment-summary-body'); const deploymentAddBtn=document.getElementById('deployment-add-btn');
      const deploymentFields={ object:document.getElementById('deployment-field-object'), location:document.getElementById('deployment-field-location'), install:document.getElementById('deployment-field-install'), cabling:document.getElementById('deployment-field-cabling'), requirement:document.getElementById('deployment-field-requirement'), note:document.getElementById('deployment-field-note') };
      const deploymentApi=bindRecordEditor(deploymentRecords,()=>activeDeploymentIndex,(v)=>activeDeploymentIndex=v,deploymentSummaryBody,(r,i,a)=>`<tr class="selectable-row ${i===a?'active':''}" data-deploymentIndex="${i}"><td>${r.object}</td><td>${r.location}</td><td>${r.install}</td><td>${r.requirement}</td><td><span class="action-link deployment-delete-link">删除</span></td></tr>`,deploymentFields,{ object:'新部署记录', location:'', install:'', cabling:'', requirement:'', note:'' },'deploymentIndex','deployment-delete-link',{ afterSync: () => { updateDesignOutput(); updateTopoOutput(); updateIpOutput(); } });
      function renderDeploymentSummary(){ deploymentApi.render(); }
      function loadDeploymentRecord(i){ deploymentApi.load(i); }
      function bindDeploymentActions(){ deploymentApi.bind(); }
      if(deploymentAddBtn) deploymentAddBtn.onclick=()=>{deploymentRecords.push({ object:'新部署记录', location:'', install:'', cabling:'', requirement:'', note:'' }); deploymentApi.render(); deploymentApi.bind(); deploymentApi.load(deploymentRecords.length-1); updateDesignOutput(); updateTopoOutput(); updateIpOutput();}; deploymentApi.render(); deploymentApi.bind(); deploymentApi.load(0);

      const linkRecords=[{ source:'', target:'', scene:'', type:'电口', role:'接入链路', redundant:'否', sourceLocation:'', targetLocation:'', medium:'', note:'' }];
      let activeLinkIndex=0; const linkSummaryBody=document.getElementById('link-summary-body'); const linkAddBtn=document.getElementById('link-add-btn');
      const linkFields={ source:document.getElementById('link-field-source'), target:document.getElementById('link-field-target'), scene:document.getElementById('link-field-scene'), type:document.getElementById('link-field-type'), role:document.getElementById('link-field-role'), redundant:document.getElementById('link-field-redundant'), sourceLocation:document.getElementById('link-field-source-location'), targetLocation:document.getElementById('link-field-target-location'), medium:document.getElementById('link-field-medium'), note:document.getElementById('link-field-note') };
      const linkApi=bindRecordEditor(linkRecords,()=>activeLinkIndex,(v)=>activeLinkIndex=v,linkSummaryBody,(r,i,a)=>`<tr class="selectable-row ${i===a?'active':''}" data-linkIndex="${i}"><td>${r.source}</td><td>${r.target}</td><td>${r.type}</td><td>${r.role}</td><td>${r.redundant}</td><td><span class="action-link link-delete-link">删除</span></td></tr>`,linkFields,{ source:'', target:'', scene:'', type:'电口', role:'接入链路', redundant:'否', sourceLocation:'', targetLocation:'', medium:'', note:'' },'linkIndex','link-delete-link',{ afterSync: () => { updateTopoOutput(); updateIpOutput(); } });
      function renderLinkSummary(){ linkApi.render(); }
      function loadLinkRecord(i){ linkApi.load(i); }
      function bindLinkActions(){ linkApi.bind(); }
      if(linkAddBtn) linkAddBtn.onclick=()=>{linkRecords.push({ source:'', target:'', scene:'', type:'电口', role:'接入链路', redundant:'否', sourceLocation:'', targetLocation:'', medium:'', note:'' }); linkApi.render(); linkApi.bind(); linkApi.load(linkRecords.length-1); updateTopoOutput(); updateIpOutput();}; linkApi.render(); linkApi.bind(); linkApi.load(0);

      const planningRuleRecords=[
        { name:'区域骨干优先星型汇聚', domain:'网络设计', category:'拓扑设计', trigger:'存在多车间、多站点或多配线间上联关系', scene:'跨车间骨干 / 厂级到车间级汇聚', recommend:'骨干层优先采用星型汇聚结构，明确上联节点与汇聚节点', avoid:'在骨干层无约束扩展环路或层次混乱互联', reason:'星型汇聚更利于边界清晰、故障定位、容量扩展和后续分层管理', impact:'网络设计、网络拓扑、设计概要', example:'信息中心汇聚到各车间汇聚交换机，再下接产线接入交换机', note:'若局部工艺连续性要求高，可在局部控制层再评估环网或冗余方案' },
        { name:'控制环节局部拓扑独立评估', domain:'网络设计', category:'拓扑设计', trigger:'控制单元对连续性、切换时间或布线条件有明确要求', scene:'连续工艺单元 / 环形产线 / 分布式控制岛', recommend:'在骨干结构确定后，再对控制层局部评估环网、双上联或链型结构', avoid:'在尚未明确对象关系前直接全网统一指定一种拓扑', reason:'骨干拓扑与控制层拓扑关注点不同，前者重边界和汇聚，后者重对象级可用性与落地条件', impact:'网络设计、工程设计、网络拓扑', example:'骨干星型不变，焊装岛内部采用环网冗余', note:'设计说明中应明确“整体结构”与“局部控制单元结构”分别是什么' },
        { name:'跨建筑互联优先主备链路明确', domain:'网络设计', category:'拓扑设计', trigger:'网络跨楼栋、跨厂房或跨远距离站点互联', scene:'厂房间互联 / 动力站到主控室 / 跨建筑控制网络', recommend:'优先明确主链路、备用链路和汇聚节点关系，必要时分开描述生产业务与管理业务路径', avoid:'只写“跨楼互联”而不定义主备路径和边界节点', reason:'跨建筑链路故障面更大，若不先明确主备和落点，后续施工与切换策略容易失控', impact:'网络设计、网络拓扑、设计概要', example:'车间 A 通过主光纤链路接入中心汇聚，备用链路经独立管廊回路接入', note:'若两条链路共路由，则不应在设计中表述为真正独立冗余' },
        { name:'现场末端拓扑服从维护便利性', domain:'网络设计', category:'拓扑设计', trigger:'现场设备数量多、分布散或维护队伍以电气运维为主', scene:'产线末端交换机 / 远端 I/O 岛 / 辅助设备接入', recommend:'末端拓扑优先保持简单清晰，能星型不链型，能就地汇聚不跨柜跳接', avoid:'为了节省少量端口而形成复杂串接关系', reason:'末端网络最容易在检修、替换和临时改造时出问题，简单结构比理论最省资源更有长期价值', impact:'网络设计、工程设计、网络拓扑', example:'同一控制柜内设备就近接入柜内交换机，而不是跨多个柜体串接', note:'若必须链型连接，应在部署要求中明确中断影响范围' },
        { name:'分层深度按业务复杂度确定', domain:'网络设计', category:'网络分层', trigger:'项目需要同时承载厂级、车间级、控制级和现场级对象', scene:'MES / SCADA / PLC / 现场设备并存', recommend:'按厂级、车间级、控制级、现场级分层描述，必要时仅保留关键层次', avoid:'为了形式完整而机械套用过多层级', reason:'分层的目的是理清职责、流量路径和边界，不是固定套模板', impact:'网络设计、设计概要、网络拓扑', example:'整厂项目采用三级至四级描述，单机台项目仅保留控制层与现场层', note:'层级数量应与项目范围和对象数量匹配' },
        { name:'管理流量与控制流量分层表达', domain:'网络设计', category:'网络分层', trigger:'同一项目同时存在控制通信、监控采集、视频、维护接入等多类流量', scene:'SCADA + 视频 + 远程维护 + 控制互联', recommend:'在分层说明中区分控制类、监控类、管理类和外联类流量的归属与路径', avoid:'把所有流量都描述成同一类“工业网络通信”', reason:'不同流量的实时性、带宽和安全要求不同，混在一起会导致设计依据不清', impact:'网络设计、技术选择、设计概要', example:'PLC 与远端 I/O 归入控制通信，视频监控归入业务承载或独立承载网络', note:'若共网承载，应说明隔离、优先级或带宽保障方式' },
        { name:'分层结果必须能映射到对象清单', domain:'网络设计', category:'网络分层', trigger:'已采集设备对象、系统对象和区域对象，但分层描述仍较抽象', scene:'设计评审 / 输出编制 / 方案澄清', recommend:'每一层至少能对应到一类对象、一类节点或一组区域，不只停留在概念命名', avoid:'只有“核心层 / 接入层 / 现场层”等名词，没有对应对象', reason:'分层不是抽象标签，必须能落到真实对象，否则后续拓扑与地址规划无法衔接', impact:'网络设计、设备归属、IP规划', example:'车间汇聚交换机属于车间层，PLC/HMI 属于控制层，远端 I/O 属于现场层', note:'若某层没有明确对象承载，应考虑删除该层或重新定义' },
        { name:'安全边界与网络层次协同定义', domain:'网络设计', category:'网络分层', trigger:'存在 IT/OT 互通、第三方接入或远程运维要求', scene:'MES 对接控制网 / 云平台采集 / 远程运维', recommend:'在分层说明的同时明确边界节点、访问方向和受控方式', avoid:'只描述层次结构但不说明跨层互通约束', reason:'分层只回答“谁属于哪一层”，边界设计回答“谁可以怎样互通”', impact:'架构划分、技术选择、设计概要', example:'信息层经工业 DMZ 访问控制层数据服务，不直接访问 PLC 网段', note:'边界设备和访问原则应在设计概要中同步体现' },
        { name:'重复地址设备互通', domain:'技术选择', category:'技术选择', trigger:'多个第三方子系统或成套设备默认地址重复且需要统一互通', scene:'FMCS / skid / 第三方成套设备接入', recommend:'优先采用 NAT + 边界控制', avoid:'直接二层互通或现场临时逐台改址', reason:'可降低现场改造风险，保留厂商默认地址，同时通过地址转换与边界控制实现受控互通', impact:'技术选择、IP规划、边界设计、运维台账', example:'多套公用工程 skid 默认 IP 相同但需统一接入 FMCS', note:'NAT 映射关系必须进入 IP 规划与运维台账' },
        { name:'高精度同步需求判断', domain:'技术选择', category:'技术选择', trigger:'存在高精度时间同步、确定性协同控制或严格时钟一致性要求', scene:'高精度控制 / 协同运动 / 严格时序采集', recommend:'优先评估 PTP 或更高确定性同步体系', avoid:'默认仅用 NTP 覆盖全部同步需求', reason:'NTP 适合监控、审计和一般趋势一致性，不适合高精度控制时钟同步', impact:'技术选择、网络设计、设计概要', example:'多控制单元高精度协同控制', note:'若仅为告警、趋势和审计一致性，NTP 通常已足够' },
        { name:'无线方案由移动性与布线条件驱动', domain:'技术选择', category:'技术选择', trigger:'对象存在移动、旋转、跨区搬运或难以布线场景', scene:'AGV / 移动终端 / 旋转设备 / 改造现场', recommend:'先判断是否必须无线，再按漫游、时延、覆盖和隔离要求选择 5G 或 Wi‑Fi', avoid:'仅因“看起来方便”就以无线替代有线', reason:'无线是为解决移动性和布线难题，不应无依据替代更稳定的有线接入', impact:'技术选择、工程设计、设计概要', example:'AGV 调度与状态回传采用无线，固定机台仍保持有线接入', note:'需在设计中补充现场勘测、覆盖与抗干扰要求' },
        { name:'冗余技术选择先匹配业务切换目标', domain:'技术选择', category:'技术选择', trigger:'客户提出高可靠性、连续生产或链路故障快速恢复要求', scene:'连续生产 / 公用工程不中断 / 关键控制网络', recommend:'先明确可接受切换时间和故障范围，再选择 PRP、HSR、环网、双上联等不同层面的方案', avoid:'只因“要高可靠”就直接套用某一种冗余技术', reason:'不同技术解决的问题层次不同，有的是协议级冗余，有的是链路/拓扑级冗余，不能混用概念', impact:'技术选择、网络设计、设计概要', example:'控制单元要求零恢复感知可评估 PRP，普通车间汇聚可采用双上联或环网冗余', note:'设计说明中应写清“技术级冗余”和“物理拓扑冗余”的区别' },
        { name:'SPE适用于末端简化布线场景', domain:'技术选择', category:'技术选择', trigger:'对象位于末端现场，强调轻量布线、长距离单对传输或传感器/执行器接入简化', scene:'现场传感器密集区 / 新建轻量化设备接入 / 设备小型化设计', recommend:'将 SPE 作为末端接入技术候选，在对象、供电、生态兼容性满足时采用', avoid:'把 SPE 当作全网骨干替代方案使用', reason:'SPE 更适合末端接入和布线简化，不应脱离生态成熟度和对象兼容性盲目上升为全网主技术', impact:'技术选择、工程设计、设备选型', example:'新建检测工位的末端传感器采用 SPE 接入到边缘节点', note:'需结合现场设备接口生态和维护团队熟悉度判断' },
        { name:'边界访问技术按访问对象与控制粒度选择', domain:'技术选择', category:'技术选择', trigger:'存在远程维护、第三方接入、跨域数据访问或外网采集需求', scene:'运维接入 / MES 采集 / 第三方厂商维护 / 云平台上传', recommend:'先区分是“人访问设备”还是“系统访问系统”，再选择 VPN、跳板、代理、网关或 NAT 等技术组合', avoid:'所有跨域访问都用同一种接入手段处理', reason:'不同访问对象需要的身份、审计、转发和地址适配机制不同，统一处理往往要么过度要么不足', impact:'技术选择、架构划分、IP规划', example:'厂商远程维护采用跳板+审计，系统采集采用受控数据网关或代理服务', note:'技术名称只是实现手段，设计中应同时描述访问原则与控制要求' },
        { name:'技术选择结果必须能追溯到采集需求', domain:'技术选择', category:'技术选择', trigger:'已经形成技术选择结果，但评审时难以说明依据', scene:'方案评审 / 业主确认 / 内部技术复盘', recommend:'每项技术选择至少对应一个明确需求来源，如实时性、可靠性、移动性、地址冲突、施工限制', avoid:'仅保留技术名称和结论，不记录驱动原因', reason:'技术选择不是偏好表达，而是对前序需求的响应；没有来源就无法在评审中自证合理性', impact:'技术选择、设计概要、应用概要', example:'因存在重复地址设备互通需求，边界访问技术选择 NAT；因存在移动终端漫游需求，选择无线接入', note:'后续可将该规则进一步用于自动生成设计选择理由' },
        { name:'接入方式优先匹配对象属性', domain:'工程设计', category:'接入方式', trigger:'需要为对象确定电口、光口、无线或串口接入方式', scene:'PLC 柜 / 远端 I/O / 摄像机 / AP / 第三方网关', recommend:'按距离、带宽、抗干扰、供电条件和安装位置综合确定接入方式', avoid:'脱离对象安装环境统一规定单一接入介质', reason:'接入方式属于对象级落地设计，应服从对象属性和现场环境', impact:'工程设计、网络拓扑、IP规划', example:'车间跨区域骨干用光纤，柜内设备短距离用电口，移动终端用无线', note:'若涉及 PoE、隔离电源或本安要求，应在部署要求中补充说明' },
        { name:'骨干与末端接入介质分开判断', domain:'工程设计', category:'接入方式', trigger:'同一项目同时存在跨区域链路与柜内/机旁短距离接入', scene:'厂房骨干 + 控制柜末端接入', recommend:'骨干链路优先按距离、抗干扰和带宽选择光纤或高等级有线介质，末端再按对象接口属性确定电口、无线或串口', avoid:'用同一介质判断逻辑覆盖全部层级', reason:'骨干链路和末端链路的设计目标不同，前者重传输质量和隔离，后者重接口兼容和安装便利', impact:'工程设计、网络设计、设备选型', example:'车间间采用光纤上联，柜内 PLC/HMI 采用电口，现场扫码终端采用无线', note:'接入说明应标明其所处层级，避免与拓扑结构描述混淆' },
        { name:'无线接入必须补充覆盖与漫游条件', domain:'工程设计', category:'接入方式', trigger:'对象确定采用 Wi‑Fi、5G 或其他无线方式接入', scene:'AGV / 手持终端 / 巡检平板 / 移动设备', recommend:'在接入方案中同步写明覆盖区域、漫游要求、认证方式和可能干扰源', avoid:'只写“采用无线接入”，不写可用性前提', reason:'无线接入的可用性高度依赖现场电磁环境和覆盖规划，缺少前提条件会让设计停留在概念层', impact:'工程设计、设计概要、实施勘测', example:'AGV 需在车间 A/B 连续漫游，漫游切换期间业务不中断，需重点校核覆盖和切换策略', note:'若现场尚未勘测，应在输出中明确标注为待确认项' },
        { name:'第三方设备接入先确认协议与物理接口', domain:'工程设计', category:'接入方式', trigger:'需要接入 OEM 设备、成套 skid、仪表网关或历史设备', scene:'第三方设备接入 / 旧设备改造 / 多厂家设备混接', recommend:'先确认设备支持的物理接口、协议类型和地址修改能力，再决定接入方式', avoid:'未确认接口能力就直接假定可按标准以太网接入', reason:'老设备和第三方设备往往是落地风险最高的对象，接口与协议误判会直接导致方案返工', impact:'工程设计、技术选择、IP规划', example:'第三方控制柜仅提供 Modbus TCP 单口且地址不可改，需要结合 NAT 或边界网关设计', note:'建议把“接口是否已确认”作为接入方案的显式状态字段' },
        { name:'设备选型先看能力匹配再看品牌型号', domain:'工程设计', category:'设备选型', trigger:'需要确定交换机、AP、防火墙、网关等设备类型', scene:'方案初选 / 设备清单论证 / 技术澄清', recommend:'先明确端口数量、介质类型、冗余能力、环境等级、管理能力，再落到具体设备系列', avoid:'直接按习惯品牌或历史项目复制型号', reason:'同类项目的对象数量、接口类型和环境条件可能完全不同，先定能力边界才能避免选型失配', impact:'工程设计、设备清单、设计概要', example:'先确定需要千兆光口、环网冗余、宽温，再筛选工业交换机型号', note:'型号可替换，但能力约束应保持稳定' },
        { name:'交换机选型由端口结构反推', domain:'工程设计', category:'设备选型', trigger:'需要确定接入交换机、汇聚交换机或骨干交换机规格', scene:'交换机预选型 / 柜内点位整理 / 设备清单编制', recommend:'先统计电口、光口、上联口、预留口与 PoE 需求，再选择交换机规格', avoid:'按“常用 8 口 / 16 口”习惯直接下型号', reason:'端口结构是交换机选型最基本的边界，若未先统计清楚，后续最容易出现口数不足或能力浪费', impact:'工程设计、设备清单、部署要求', example:'柜内已有 6 个电口对象且需 2 个上联光口、20% 预留，因此不应选单纯 8 电口设备', note:'端口预留建议与扩容范围保持一致' },
        { name:'环境等级决定工业级设备边界', domain:'工程设计', category:'设备选型', trigger:'设备需要部署于高温、粉尘、振动、潮湿或强电磁干扰区域', scene:'车间现场柜 / 户外箱体 / 动力设备附近', recommend:'将温度范围、防护等级、抗振动、电源适应性作为选型前置约束', avoid:'只按通信能力选型，不看环境适应性', reason:'通信能力匹配但环境不匹配的设备，在工业现场仍然是错误选型', impact:'工程设计、设备选型、部署要求', example:'高温焊装区域交换机需优先满足宽温和抗振动要求，再比较端口规格', note:'若设备部署在机房或空调配电间，可适当放宽工业环境要求' },
        { name:'边界设备选型先明确控制目标', domain:'工程设计', category:'设备选型', trigger:'需要确定防火墙、NAT 网关、远程运维网关或数据采集边界设备', scene:'IT/OT 互联 / 第三方接入 / 远程维护 / 重复地址接入', recommend:'先明确是做访问控制、地址转换、协议代理、审计留痕还是远程运维，再匹配设备能力', avoid:'把所有边界问题都交给同一种设备解决', reason:'边界设备的本质是控制目标不同，若目标不清，选型很容易失焦或叠加过度', impact:'技术选择、工程设计、IP规划', example:'重复地址互通优先看 NAT 能力，远程维护优先看账号审计与跳转控制能力', note:'同一边界可采用多设备协同，但需明确各自职责' },
        { name:'部署要求与拓扑职责分离', domain:'工程设计', category:'部署要求', trigger:'页面中同时存在拓扑设计与工程设计内容', scene:'方案整理 / 设计评审 / 输出文档编制', recommend:'拓扑设计描述连接关系与结构角色，工程设计描述安装位置、接线方式、供电和施工要求', avoid:'在工程设计中重复描述全网结构，或在拓扑设计中写过多施工细节', reason:'两者关注层级不同，分离后更便于评审和落地执行', impact:'网络设计、工程设计、设计概要', example:'拓扑页写“控制交换机双上联至车间汇聚”，工程页写“交换机安装于控制柜、采用 24VDC 供电”', note:'输出文档应分别保留“结构说明”和“部署要求”章节' },
        { name:'部署说明必须落到具体位置', domain:'工程设计', category:'部署要求', trigger:'需要说明设备如何安装、落在哪里、由谁接入', scene:'控制柜安装 / 机柜安装 / 现场壁挂 / 天花吊装', recommend:'每条部署要求至少说明安装位置、安装方式、供电条件和主要接线对象', avoid:'只写“现场安装”或“就近部署”这类模糊描述', reason:'部署设计的价值在于指导实施，若不落到位置与条件，就无法支撑施工和验收', impact:'工程设计、施工交底、设计概要', example:'工业交换机安装于 2# 焊装控制柜内，DIN 导轨安装，24VDC 供电，上联至车间汇聚交换机', note:'若位置尚未确认，应标识为暂定点位' },
        { name:'供电与接地条件属于部署前置项', domain:'工程设计', category:'部署要求', trigger:'新增网络设备需要落地安装或替换旧设备', scene:'工业交换机 / AP / 边界设备 / 网关 / 摄像机', recommend:'在部署要求中同步确认供电制式、备用电源、接地和与现有配电关系', avoid:'只关注通信连接，不检查供电和接地条件', reason:'网络设备最终能否稳定工作，往往首先取决于供电与接地，而不是逻辑拓扑是否正确', impact:'工程设计、施工实施、稳定性设计', example:'柜内交换机采用 24VDC 双电源，AP 采用 PoE 供电并说明 PoE 来源设备', note:'对关键设备应写明是否纳入 UPS 或后备电源范围' },
        { name:'施工路径与检修可达性应提前说明', domain:'工程设计', category:'部署要求', trigger:'方案涉及新增布线、跨区域穿线或现场箱柜改造', scene:'新建产线 / 老线改造 / 跨楼穿线 / 户外箱体增设', recommend:'在部署说明中补充施工路径约束、检修空间和后续维护可达性要求', avoid:'只从图纸上看能连通就默认可实施', reason:'现场很多问题不在网络逻辑，而在施工通道、停机窗口和后续检修是否可达', impact:'工程设计、实施约束、项目计划', example:'跨楼光纤需沿现有桥架敷设，控制柜前保留检修开门空间，不得影响操作通道', note:'若依赖土建或其他专业配合，应作为外部条件列出' },
        { name:'地址规划先按边界与对象分段', domain:'IP规划', category:'IP规划', trigger:'开始规划网段、地址池或 VLAN', scene:'新建项目 / 旧网改造 / 多区域接入', recommend:'先按区域、层次、对象类型和边界关系分段，再分配具体地址', avoid:'先按零散设备逐台编号，后续再反推分段', reason:'IP 规划本质是结构规划，先分段才能保证可维护、可扩展和可追溯', impact:'IP规划、网络拓扑、设计概要', example:'按厂级服务区、车间控制区、现场设备区分别规划网段', note:'如存在 NAT，应同时保留原地址与映射后地址视图' },
        { name:'NAT关系必须形成成对台账', domain:'IP规划', category:'IP规划', trigger:'方案中采用 NAT、PAT 或边界地址转换', scene:'重复地址接入 / 第三方设备纳管 / 跨域互访', recommend:'在 IP 规划中同时登记原地址域、转换后地址域、转换位置和通信方向', avoid:'仅在技术选择中提及 NAT，而不进入地址台账', reason:'没有映射台账时，后续调试、运维和故障定位会失去依据', impact:'IP规划、设计概要、运维交付', example:'原 skid 网段 192.168.0.0/24 映射为厂内 172.16.40.0/24，经边界网关转换', note:'若存在双向或静态映射，应说明映射粒度与访问控制条件' }
      ];
      let activePlanningRuleIndex=0;
      let activePlanningRuleTab='planning-rules-topology-tab';
      const planningRuleSummaryBody=document.getElementById('planning-rule-summary-body');
      const planningRuleAddBtn=document.getElementById('planning-rule-add-btn');
      const planningRuleFields={ name:document.getElementById('planning-rule-field-name'), domain:document.getElementById('planning-rule-field-domain'), trigger:document.getElementById('planning-rule-field-trigger'), scene:document.getElementById('planning-rule-field-scene'), recommend:document.getElementById('planning-rule-field-recommend'), avoid:document.getElementById('planning-rule-field-avoid'), reason:document.getElementById('planning-rule-field-reason'), impact:document.getElementById('planning-rule-field-impact'), example:document.getElementById('planning-rule-field-example'), note:document.getElementById('planning-rule-field-note') };
      const planningRuleTabMeta={ 'planning-rules-topology-tab':{ domain:'网络设计', category:'拓扑设计' }, 'planning-rules-layer-tab':{ domain:'网络设计', category:'网络分层' }, 'planning-rules-tech-tab':{ domain:'技术选择', category:'技术选择' }, 'planning-rules-access-tab':{ domain:'工程设计', category:'接入方式' }, 'planning-rules-selection-tab':{ domain:'工程设计', category:'设备选型' }, 'planning-rules-deployment-tab':{ domain:'工程设计', category:'部署要求' }, 'planning-rules-ip-tab':{ domain:'IP规划', category:'IP规划' } };
      function normalizePlanningRuleCategory(record){ return record.category || (planningRuleTabMeta[activePlanningRuleTab]||{}).category || '拓扑设计'; }
      function getVisiblePlanningRuleIndexes(){ const meta = planningRuleTabMeta[activePlanningRuleTab] || { category:'拓扑设计' }; return planningRuleRecords.map((record,index)=>({record,index})).filter(({record}) => normalizePlanningRuleCategory(record) === meta.category).map(({index})=>index); }
      function renderPlanningRuleSummary(){ const visibleIndexes = getVisiblePlanningRuleIndexes(); planningRuleSummaryBody.innerHTML = visibleIndexes.map((actualIndex) => { const r = planningRuleRecords[actualIndex] || {}; return `<tr class="selectable-row ${actualIndex===activePlanningRuleIndex?'active':''}" data-planningRuleIndex="${actualIndex}"><td>${r.name || ''}</td><td>${r.category || ''}</td><td>${r.trigger || ''}</td><td>${r.recommend || ''}</td><td>${r.impact || ''}</td><td><span class="action-link planning-rule-delete-link">删除</span></td></tr>`; }).join(''); }
      function loadPlanningRuleRecord(i){ activePlanningRuleIndex = i; const r=planningRuleRecords[i]; if(!r) return; renderPlanningRuleSummary(); Object.keys(planningRuleFields).forEach((k)=>planningRuleFields[k] && (planningRuleFields[k].value = r[k] || '')); }
      function loadVisiblePlanningRule(visibleIndex){ const visibleIndexes = getVisiblePlanningRuleIndexes(); const actualIndex = visibleIndexes[visibleIndex] ?? visibleIndexes[0] ?? 0; loadPlanningRuleRecord(actualIndex); }
      function bindPlanningRuleActions(){ if (!planningRuleSummaryBody || planningRuleSummaryBody.dataset.bound === '1') return; planningRuleSummaryBody.dataset.bound='1'; planningRuleSummaryBody.addEventListener('click', (e) => { const deleteNode = e.target.closest('.planning-rule-delete-link'); if (deleteNode) { e.stopPropagation(); const row = deleteNode.closest('tr'); if (!row) return; const i = Number(row.getAttribute('data-planningRuleIndex') || 0); planningRuleRecords.splice(i, 1); if (!planningRuleRecords.length) planningRuleRecords.push(cloneRecord(defaultRecords.planningRule)); loadVisiblePlanningRule(0); return; } const row = e.target.closest('.selectable-row'); if (!row || !planningRuleSummaryBody.contains(row)) return; loadPlanningRuleRecord(Number(row.getAttribute('data-planningRuleIndex') || 0)); }); Object.keys(planningRuleFields).forEach((k)=>{ const f=planningRuleFields[k]; if(!f || f.dataset.bound==='1') return; f.dataset.bound='1'; const sync=()=>{ if(!planningRuleRecords[activePlanningRuleIndex]) return; planningRuleRecords[activePlanningRuleIndex][k]=f.value; renderPlanningRuleSummary(); }; f.addEventListener('input',sync); f.addEventListener('change',sync); }); }
      if(planningRuleAddBtn) planningRuleAddBtn.onclick=()=>{ const meta=planningRuleTabMeta[activePlanningRuleTab] || { domain:'网络设计', category:'拓扑设计' }; planningRuleRecords.push(cloneRecord(defaultRecords.planningRule)); planningRuleRecords[planningRuleRecords.length-1].domain=meta.domain; planningRuleRecords[planningRuleRecords.length-1].category=meta.category; renderPlanningRuleSummary(); bindPlanningRuleActions(); loadPlanningRuleRecord(planningRuleRecords.length-1); };
      const projectRecords=[cloneRecord({ ...defaultRecords.project, name:'待定义项目' })];
      let activeProjectIndex=0; const projectSummaryBody=document.getElementById('project-summary-body'); const projectAddBtn=document.getElementById('project-add-btn');
      const projectFields={ name:document.getElementById('project-field-name'), customer:document.getElementById('project-field-customer'), industry:document.getElementById('project-field-industry'), scope:document.getElementById('project-field-scope'), goal:document.getElementById('project-field-goal'), delivery:document.getElementById('project-field-delivery'), owner:document.getElementById('project-field-owner'), confirmStatus:document.getElementById('project-field-confirm-status') };
      const projectApi=bindRecordEditor(projectRecords,()=>activeProjectIndex,(v)=>activeProjectIndex=v,projectSummaryBody,(r,i,a)=>`<tr class="selectable-row ${i===a?'active':''}" data-projectIndex="${i}"><td>${r.name}</td><td>${r.customer}</td><td>${r.industry}</td><td>${r.scope}</td><td>${r.goal}</td><td><span class="action-link project-delete-link">删除</span></td></tr>`,projectFields,defaultRecords.project,'projectIndex','project-delete-link',{ afterSync: refreshAllOutputs });
      function renderProjectSummary(){ projectApi.render(); }
      function loadProjectRecord(i){ projectApi.load(i); }
      function bindProjectActions(){ projectApi.bind(); }
      if(projectAddBtn) projectAddBtn.onclick=()=>{projectRecords.push(cloneRecord(defaultRecords.project)); projectApi.render(); projectApi.bind(); projectApi.load(projectRecords.length-1); refreshAllOutputs();}; projectApi.render(); projectApi.bind(); projectApi.load(0);

      const overviewRecords=[cloneRecord({ ...defaultRecords.overview, name:'待定义现场' })];
      let activeOverviewIndex=0; const overviewSummaryBody=document.getElementById('overview-summary-body'); const overviewAddBtn=document.getElementById('overview-add-btn');
      const overviewFields={ name:document.getElementById('overview-field-name'), space:document.getElementById('overview-field-space'), distribution:document.getElementById('overview-field-distribution'), cross:document.getElementById('overview-field-cross'), scale:document.getElementById('overview-field-scale'), objectCount:document.getElementById('overview-field-object-count'), keyCount:document.getElementById('overview-field-key-count'), growth:document.getElementById('overview-field-growth'), source:document.getElementById('overview-field-source'), existingNetwork:document.getElementById('overview-field-existing-network'), inheritance:document.getElementById('overview-field-inheritance'), type:document.getElementById('overview-field-type'), phase:document.getElementById('overview-field-phase'), category:document.getElementById('overview-field-category'), note:document.getElementById('overview-field-note') };
      const overviewApi=bindRecordEditor(overviewRecords,()=>activeOverviewIndex,(v)=>activeOverviewIndex=v,overviewSummaryBody,(r,i,a)=>`<tr class="selectable-row ${i===a?'active':''}" data-overviewIndex="${i}"><td>${r.name}</td><td>${r.space}</td><td>${r.distribution}</td><td>${r.cross}</td><td>${r.scale}</td><td><span class="action-link overview-delete-link">删除</span></td></tr>`,overviewFields,defaultRecords.overview,'overviewIndex','overview-delete-link',{ afterSync: () => { refreshLinkedSelects(); updateAppOutput(); updateTopoOutput(); updateIpOutput(); } });
      function renderOverviewSummary(){ overviewApi.render(); }
      function loadOverviewRecord(i){ overviewApi.load(i); }
      function bindOverviewActions(){ overviewApi.bind(); }
      if(overviewAddBtn) overviewAddBtn.onclick=()=>{overviewRecords.push(cloneRecord(defaultRecords.overview)); overviewApi.render(); overviewApi.bind(); overviewApi.load(overviewRecords.length-1); refreshLinkedSelects(); updateAppOutput(); updateTopoOutput(); updateIpOutput();}; overviewApi.render(); overviewApi.bind(); overviewApi.load(0); refreshLinkedSelects();


      const dependencyMatrixHead=document.getElementById('dependency-matrix-head');
      const dependencyMatrixBody=document.getElementById('dependency-matrix-body');
      const dependencyPages=[
        '01 项目目标','02 范围界定','03 业务流程','04 设备归属','05 安全需求','06 环境条件','07 实施约束','08 设计原则','09 架构划分','10 技术选择','11 网络设计','12 工程设计','13 应用概要','14 设计概要','15 网络拓扑','16 IP 规划'
      ];
      function fieldHasValue(records, key) {
        return (records || []).some((record) => validValue(record[key]));
      }
      function fieldHasAll(records, keys) {
        return (records || []).some((record) => (keys || []).every((key) => validValue(record[key])));
      }
      function buildFieldMatrix() {
        const rows = [
          { field:'项目名称', sourceReady: fieldHasValue(projectRecords, 'name'), outputReady: fieldHasValue(projectRecords, 'name'), map:{'01 项目目标':'S','13 应用概要':'O','15 网络拓扑':'O','16 IP 规划':'O'} },
          { field:'客户名称', sourceReady: fieldHasValue(projectRecords, 'customer'), outputReady: fieldHasValue(projectRecords, 'customer'), map:{'01 项目目标':'S','13 应用概要':'O'} },
          { field:'所属行业', sourceReady: fieldHasValue(projectRecords, 'industry'), outputReady: fieldHasValue(projectRecords, 'industry'), map:{'01 项目目标':'S','13 应用概要':'O'} },
          { field:'建设范围', sourceReady: fieldHasValue(projectRecords, 'scope'), outputReady: fieldHasValue(projectRecords, 'scope'), map:{'01 项目目标':'S','13 应用概要':'O','15 网络拓扑':'O','16 IP 规划':'O'} },
          { field:'建设目标', sourceReady: fieldHasValue(projectRecords, 'goal'), outputReady: fieldHasValue(projectRecords, 'goal'), map:{'01 项目目标':'S','13 应用概要':'O','15 网络拓扑':'O','16 IP 规划':'O'} },
          { field:'现场名称', sourceReady: fieldHasValue(overviewRecords, 'name'), outputReady: fieldHasValue(overviewRecords, 'name'), map:{'02 范围界定':'S','04 设备归属':'U','06 环境条件':'U','12 工程设计':'U','13 应用概要':'O'} },
          { field:'空间范围', sourceReady: fieldHasValue(overviewRecords, 'space'), outputReady: fieldHasValue(overviewRecords, 'space'), map:{'02 范围界定':'S','13 应用概要':'O','15 网络拓扑':'O'} },
          { field:'业务场景名称', sourceReady: fieldHasValue(sceneRecords, 'name'), outputReady: fieldHasValue(sceneRecords, 'name'), map:{'03 业务流程':'S','09 架构划分':'U','13 应用概要':'O','15 网络拓扑':'O'} },
          { field:'源对象', sourceReady: fieldHasValue(sceneRecords, 'source'), outputReady: fieldHasValue(sceneRecords, 'source'), map:{'03 业务流程':'S','12 工程设计':'U','15 网络拓扑':'O'} },
          { field:'目标对象', sourceReady: fieldHasValue(sceneRecords, 'target'), outputReady: fieldHasValue(sceneRecords, 'target'), map:{'03 业务流程':'S','12 工程设计':'U','15 网络拓扑':'O'} },
          { field:'对象名称', sourceReady: fieldHasValue(assetRecords, 'name'), outputReady: fieldHasValue(assetRecords, 'name'), map:{'04 设备归属':'S','03 业务流程':'U','05 安全需求':'U','11 网络设计':'U','12 工程设计':'U','13 应用概要':'O','15 网络拓扑':'O','16 IP 规划':'O'} },
          { field:'对象位置', sourceReady: fieldHasValue(assetRecords, 'location'), outputReady: fieldHasValue(assetRecords, 'location'), map:{'04 设备归属':'S','12 工程设计':'U','13 应用概要':'O','15 网络拓扑':'O'} },
          { field:'ISA95层级', sourceReady: fieldHasValue(assetRecords, 'level'), outputReady: fieldHasValue(assetRecords, 'level'), map:{'04 设备归属':'S','13 应用概要':'O','15 网络拓扑':'O'} },
          { field:'环境干扰', sourceReady: fieldHasValue(envRecords, 'interference'), outputReady: fieldHasValue(envRecords, 'interference'), map:{'06 环境条件':'S','12 工程设计':'U','13 应用概要':'O','14 设计概要':'O'} },
          { field:'实施约束', sourceReady: fieldHasValue(constraintRecords, 'name'), outputReady: fieldHasValue(constraintRecords, 'name'), map:{'07 实施约束':'S','11 网络设计':'U','12 工程设计':'U','13 应用概要':'O','14 设计概要':'O','16 IP 规划':'O'} },
          { field:'设计原则', sourceReady: fieldHasValue(principleRecords, 'main'), outputReady: fieldHasValue(principleRecords, 'main'), map:{'08 设计原则':'S','14 设计概要':'O','16 IP 规划':'O'} },
          { field:'区域名称', sourceReady: fieldHasValue(zoneRecords, 'name'), outputReady: fieldHasValue(zoneRecords, 'name'), map:{'09 架构划分':'S','11 网络设计':'U','15 网络拓扑':'O','16 IP 规划':'O'} },
          { field:'区域边界角色', sourceReady: fieldHasValue(zoneRecords, 'boundaryRole'), outputReady: fieldHasValue(zoneRecords, 'boundaryRole'), map:{'09 架构划分':'S','14 设计概要':'O','15 网络拓扑':'O'} },
          { field:'通道源区域', sourceReady: fieldHasValue(conduitRecords, 'source'), outputReady: fieldHasValue(conduitRecords, 'source'), map:{'09 架构划分':'S','14 设计概要':'O','15 网络拓扑':'O'} },
          { field:'通道目标区域', sourceReady: fieldHasValue(conduitRecords, 'target'), outputReady: fieldHasValue(conduitRecords, 'target'), map:{'09 架构划分':'S','14 设计概要':'O','15 网络拓扑':'O'} },
          { field:'通道业务目的', sourceReady: fieldHasValue(conduitRecords, 'purpose'), outputReady: fieldHasValue(conduitRecords, 'purpose'), map:{'09 架构划分':'S','14 设计概要':'O','15 网络拓扑':'O'} },
          { field:'通道时延要求', sourceReady: fieldHasValue(conduitRecords, 'delay'), outputReady: fieldHasValue(conduitRecords, 'delay'), map:{'09 架构划分':'S','15 网络拓扑':'O'} },
          { field:'连接关系源对象', sourceReady: fieldHasValue(linkRecords, 'source'), outputReady: fieldHasAll(linkRecords, ['source','target','type','role']), map:{'12 工程设计':'S','15 网络拓扑':'O'} },
          { field:'连接关系目标对象', sourceReady: fieldHasValue(linkRecords, 'target'), outputReady: fieldHasAll(linkRecords, ['source','target','type','role']), map:{'12 工程设计':'S','15 网络拓扑':'O'} },
          { field:'连接类型', sourceReady: fieldHasValue(linkRecords, 'type'), outputReady: fieldHasAll(linkRecords, ['source','target','type','role']), map:{'12 工程设计':'S','15 网络拓扑':'O'} },
          { field:'链路角色', sourceReady: fieldHasValue(linkRecords, 'role'), outputReady: fieldHasAll(linkRecords, ['source','target','type','role']), map:{'12 工程设计':'S','15 网络拓扑':'O'} },
          { field:'源位置', sourceReady: fieldHasValue(linkRecords, 'sourceLocation'), outputReady: fieldHasValue(linkRecords, 'sourceLocation'), map:{'12 工程设计':'S','15 网络拓扑':'O'} },
          { field:'目标位置', sourceReady: fieldHasValue(linkRecords, 'targetLocation'), outputReady: fieldHasValue(linkRecords, 'targetLocation'), map:{'12 工程设计':'S','15 网络拓扑':'O'} },
          { field:'地址分段标识', sourceReady: fieldHasValue(segRecords, 'id'), outputReady: fieldHasAll(segRecords, ['zone','id','usage','gatewayNode']), map:{'11 网络设计':'S','14 设计概要':'O','16 IP 规划':'O'} },
          { field:'地址用途', sourceReady: fieldHasValue(segRecords, 'usage'), outputReady: fieldHasAll(segRecords, ['zone','id','usage','gatewayNode']), map:{'11 网络设计':'S','16 IP 规划':'O'} },
          { field:'预计数量', sourceReady: fieldHasValue(segRecords, 'count'), outputReady: fieldHasValue(segRecords, 'count'), map:{'11 网络设计':'S','16 IP 规划':'O'} },
          { field:'固定地址对象', sourceReady: fieldHasValue(segRecords, 'fixed'), outputReady: fieldHasValue(segRecords, 'fixed'), map:{'11 网络设计':'S','16 IP 规划':'O'} },
          { field:'网关位置', sourceReady: fieldHasValue(segRecords, 'gatewayNode'), outputReady: fieldHasAll(segRecords, ['zone','id','usage','gatewayNode']), map:{'11 网络设计':'S','16 IP 规划':'O'} },
          { field:'对象到区域映射', sourceReady: false, outputReady: false, map:{'16 IP 规划':'M'} },
          { field:'地址范围起止规则', sourceReady: false, outputReady: false, map:{'16 IP 规划':'M'} }
        ];
        return rows;
      }
function renderDependencySummary() {
        if (!dependencyMatrixHead || !dependencyMatrixBody) return;
        dependencyMatrixHead.innerHTML = '<th>字段项</th>' + dependencyPages.map((page) => `<th>${page}</th>`).join('');
        dependencyMatrixBody.innerHTML = buildFieldMatrix().map((row) => {
          const hasSource = Object.values(row.map).includes('S');
          const hasConsumption = Object.values(row.map).includes('U') || Object.values(row.map).includes('O');
          return `<tr><td>${row.field}</td>${dependencyPages.map((page) => {
            let code = row.map[page] || '';
            let cls = 'cell-empty';
            if (code === 'S') {
              cls = row.sourceReady ? 'cell-source' : 'cell-unused';
              if (!row.sourceReady) code = 'X';
            } else if (code === 'U') {
              cls = row.sourceReady ? 'cell-used' : 'cell-missing';
              if (!row.sourceReady) code = 'M';
            } else if (code === 'O') {
              cls = row.outputReady ? 'cell-output' : 'cell-missing';
              if (!row.outputReady) code = 'M';
            } else if (code === 'M') {
              cls = 'cell-missing';
            } else if (!code && hasSource && !hasConsumption) {
              code = 'X'; cls = 'cell-unused';
            }
            return `<td><span class="matrix-cell ${cls}">${code || ''}</span></td>`;
          }).join('')}</tr>`;
        }).join('');
      }
      
const delayRecords=[{ name:'待定义链路', length:'', medium:'光纤', hops:'', boundary:'无', dmz:'否', demand:'普通', risk:'低', result:'' }];
      let activeDelayIndex=0; const delaySummaryBody=document.getElementById('delay-summary-body'); const delayAddBtn=document.getElementById('delay-add-btn');
      const delayFields={ name:document.getElementById('delay-field-name'), length:document.getElementById('delay-field-length'), medium:document.getElementById('delay-field-medium'), hops:document.getElementById('delay-field-hops'), boundary:document.getElementById('delay-field-boundary'), dmz:document.getElementById('delay-field-dmz'), demand:document.getElementById('delay-field-demand'), risk:document.getElementById('delay-field-risk'), result:document.getElementById('delay-field-result') };
      const delayApi=bindRecordEditor(delayRecords,()=>activeDelayIndex,(v)=>activeDelayIndex=v,delaySummaryBody,(r,i,a)=>`<tr class="selectable-row ${i===a?'active':''}" data-delayIndex="${i}"><td>${r.name}</td><td>${r.length}</td><td>${r.medium}</td><td>${r.hops}</td><td>${r.risk}</td><td><span class="action-link delay-delete-link">删除</span></td></tr>`,delayFields,{ name:'新链路', length:'', medium:'双绞线', hops:'', boundary:'无', dmz:'否', demand:'普通', risk:'低', result:'' },'delayIndex','delay-delete-link',{ afterSync: () => { updateDesignOutput(); updateTopoOutput(); updateIpOutput(); } });
      function renderDelaySummary(){ delayApi.render(); }
      function loadDelayRecord(i){ delayApi.load(i); }
      function bindDelayActions(){ delayApi.bind(); }
      if(delayAddBtn) delayAddBtn.onclick=()=>{ delayRecords.push({ name:'新链路', length:'', medium:'双绞线', hops:'', boundary:'无', dmz:'否', demand:'普通', risk:'低', result:'' }); delayApi.render(); delayApi.bind(); delayApi.load(delayRecords.length-1); updateDesignOutput(); updateTopoOutput(); updateIpOutput(); }; delayApi.render(); delayApi.bind(); delayApi.load(0);

      const perfRecords=[{ object:'待定义对象', type:'链路', load:'低', bandwidth:'千兆', path:'', risk:'低', result:'' }];
      let activePerfIndex=0; const perfSummaryBody=document.getElementById('perf-summary-body'); const perfAddBtn=document.getElementById('perf-add-btn');
      const perfFields={ object:document.getElementById('perf-field-object'), type:document.getElementById('perf-field-type'), load:document.getElementById('perf-field-load'), bandwidth:document.getElementById('perf-field-bandwidth'), path:document.getElementById('perf-field-path'), risk:document.getElementById('perf-field-risk'), result:document.getElementById('perf-field-result') };
      const perfApi=bindRecordEditor(perfRecords,()=>activePerfIndex,(v)=>activePerfIndex=v,perfSummaryBody,(r,i,a)=>`<tr class="selectable-row ${i===a?'active':''}" data-perfIndex="${i}"><td>${r.object}</td><td>${r.type}</td><td>${r.load}</td><td>${r.bandwidth}</td><td>${r.risk}</td><td><span class="action-link perf-delete-link">删除</span></td></tr>`,perfFields,{ object:'新评估对象', type:'区域', load:'低', bandwidth:'百兆', path:'', risk:'低', result:'' },'perfIndex','perf-delete-link',{ afterSync: () => { updateDesignOutput(); updateTopoOutput(); updateIpOutput(); } });
      function renderPerfSummary(){ perfApi.render(); }
      function loadPerfRecord(i){ perfApi.load(i); }
      function bindPerfActions(){ perfApi.bind(); }
      if(perfAddBtn) perfAddBtn.onclick=()=>{ perfRecords.push({ object:'新评估对象', type:'区域', load:'低', bandwidth:'百兆', path:'', risk:'低', result:'' }); perfApi.render(); perfApi.bind(); perfApi.load(perfRecords.length-1); updateDesignOutput(); updateTopoOutput(); updateIpOutput(); }; perfApi.render(); perfApi.bind(); perfApi.load(0);

      const envRecords=[{ topic:'', interference:'无明显干扰', install:'', distance:'10-100m', medium:'无特殊限制', power:'', wireless:'', note:'' }];
      let activeEnvIndex=0; const envSummaryBody=document.getElementById('env-summary-body'); const envAddBtn=document.getElementById('env-add-btn');
      const envFields={ topic:document.getElementById('env-field-topic'), interference:document.getElementById('env-field-interference'), install:document.getElementById('env-field-install'), distance:document.getElementById('env-field-distance'), medium:document.getElementById('env-field-medium'), power:document.getElementById('env-field-power'), wireless:document.getElementById('env-field-wireless'), note:document.getElementById('env-field-note') };
      const envApi=bindRecordEditor(envRecords,()=>activeEnvIndex,(v)=>activeEnvIndex=v,envSummaryBody,(r,i,a)=>`<tr class="selectable-row ${i===a?'active':''}" data-envIndex="${i}"><td>${r.topic}</td><td>${r.interference}</td><td>${r.install}</td><td>${r.distance}</td><td>${r.power}</td><td><span class="action-link env-delete-link">删除</span></td></tr>`,envFields,{ topic:'新环境主题', interference:'无明显干扰', install:'', distance:'10-100m', medium:'无特殊限制', power:'', wireless:'', note:'' },'envIndex','env-delete-link',{ afterSync: () => { updateAppOutput(); updateDesignOutput(); } });
      function renderEnvSummary(){ envApi.render(); }
      function loadEnvRecord(i){ envApi.load(i); }
      function bindEnvActions(){ envApi.bind(); }
      if(envAddBtn) envAddBtn.onclick=()=>{ envRecords.push({ topic:'新环境主题', interference:'无明显干扰', install:'', distance:'10-100m', medium:'无特殊限制', power:'', wireless:'', note:'' }); envApi.render(); envApi.bind(); envApi.load(envRecords.length-1); updateAppOutput(); updateDesignOutput(); }; envApi.render(); envApi.bind(); envApi.load(0);

      const constraintRecords=[cloneRecord(defaultRecords.constraint)];
      let activeConstraintIndex=0; const constraintSummaryBody=document.getElementById('constraint-summary-body'); const constraintAddBtn=document.getElementById('constraint-add-btn');
      const constraintFields={ name:document.getElementById('constraint-field-name'), type:document.getElementById('constraint-field-type'), required:document.getElementById('constraint-field-required'), scope:document.getElementById('constraint-field-scope'), existing:document.getElementById('constraint-field-existing'), ops:document.getElementById('constraint-field-ops'), acceptance:document.getElementById('constraint-field-acceptance'), outage:document.getElementById('constraint-field-outage'), owner:document.getElementById('constraint-field-owner'), note:document.getElementById('constraint-field-note') };
      const constraintApi=bindRecordEditor(constraintRecords,()=>activeConstraintIndex,(v)=>activeConstraintIndex=v,constraintSummaryBody,(r,i,a)=>`<tr class="selectable-row ${i===a?'active':''}" data-constraintIndex="${i}"><td>${r.name}</td><td>${r.type}</td><td>${r.required}</td><td>${r.scope}</td><td>${r.existing}</td><td><span class="action-link constraint-delete-link">删除</span></td></tr>`,constraintFields,defaultRecords.constraint,'constraintIndex','constraint-delete-link',{ afterSync: () => { updateAppOutput(); updateDesignOutput(); updateIpOutput(); } });
      function renderConstraintSummary(){ constraintApi.render(); }
      function loadConstraintRecord(i){ constraintApi.load(i); }
      function bindConstraintActions(){ constraintApi.bind(); }
      if(constraintAddBtn) constraintAddBtn.onclick=()=>{ constraintRecords.push(cloneRecord(defaultRecords.constraint)); constraintApi.render(); constraintApi.bind(); constraintApi.load(constraintRecords.length-1); updateAppOutput(); updateDesignOutput(); updateIpOutput(); }; constraintApi.render(); constraintApi.bind(); constraintApi.load(0);

      const principleRecords=[{ category:'区域划分思路', main:'优先按风险边界', scope:'', basis:'', desc:'', note:'' }];
      let activePrincipleIndex=0; const principleSummaryBody=document.getElementById('principle-summary-body'); const principleAddBtn=document.getElementById('principle-add-btn');
      const principleFields={ category:document.getElementById('principle-field-category'), main:document.getElementById('principle-field-main'), scope:document.getElementById('principle-field-scope'), basis:document.getElementById('principle-field-basis'), desc:document.getElementById('principle-field-desc'), note:document.getElementById('principle-field-note') };
      const principleApi=bindRecordEditor(principleRecords,()=>activePrincipleIndex,(v)=>activePrincipleIndex=v,principleSummaryBody,(r,i,a)=>`<tr class="selectable-row ${i===a?'active':''}" data-principleIndex="${i}"><td>${r.category}</td><td>${r.main}</td><td>${r.scope}</td><td>${r.basis}</td><td><span class="action-link principle-delete-link">删除</span></td></tr>`,principleFields,{ category:'区域划分思路', main:'优先按风险边界', scope:'', basis:'', desc:'', note:'' },'principleIndex','principle-delete-link',{ afterSync: () => { updateDesignOutput(); updateIpOutput(); } });
      function renderPrincipleSummary(){ principleApi.render(); }
      function loadPrincipleRecord(i){ principleApi.load(i); }
      function bindPrincipleActions(){ principleApi.bind(); }
      if(principleAddBtn) principleAddBtn.onclick=()=>{ principleRecords.push({ category:'区域划分思路', main:'优先按风险边界', scope:'', basis:'', desc:'', note:'' }); principleApi.render(); principleApi.bind(); principleApi.load(principleRecords.length-1); updateDesignOutput(); updateIpOutput(); }; principleApi.render(); principleApi.bind(); principleApi.load(0);

      const assetRecords=[cloneRecord(defaultRecords.asset)];
      let activeAssetIndex=0; const assetSummaryBody=document.getElementById('asset-summary-body'); const assetAddBtn=document.getElementById('asset-add-btn');
      const assetFields={ name:document.getElementById('asset-field-name'), type:document.getElementById('asset-field-type'), system:document.getElementById('asset-field-system'), location:document.getElementById('asset-field-location'), level:document.getElementById('asset-field-level'), status:document.getElementById('asset-field-status'), access:document.getElementById('asset-field-access'), criticality:document.getElementById('asset-field-criticality'), count:document.getElementById('asset-field-count'), planCount:document.getElementById('asset-field-plan-count'), addressing:document.getElementById('asset-field-addressing'), countSource:document.getElementById('asset-field-count-source'), protocol:document.getElementById('asset-field-protocol'), traffic:document.getElementById('asset-field-traffic'), note:document.getElementById('asset-field-note') };
      const assetApi=bindRecordEditor(assetRecords,()=>activeAssetIndex,(v)=>activeAssetIndex=v,assetSummaryBody,(r,i,a)=>`<tr class="selectable-row ${i===a?'active':''}" data-assetIndex="${i}"><td>${r.name}</td><td>${r.type}</td><td>${r.system}</td><td>${r.location}</td><td>${r.level}</td><td><span class="action-link asset-delete-link">删除</span></td></tr>`,assetFields,defaultRecords.asset,'assetIndex','asset-delete-link',{ afterSync: () => { refreshLinkedSelects(); updateAppOutput(); updateDesignOutput(); updateTopoOutput(); updateIpOutput(); } });
      function renderAssetSummary(){ assetApi.render(); }
      function loadAssetRecord(i){ assetApi.load(i); }
      function bindAssetActions(){ assetApi.bind(); }
      if(assetAddBtn) assetAddBtn.onclick=()=>{ assetRecords.push(cloneRecord(defaultRecords.asset)); assetApi.render(); assetApi.bind(); assetApi.load(assetRecords.length-1); refreshLinkedSelects(); updateAppOutput(); updateDesignOutput(); updateTopoOutput(); updateIpOutput(); }; assetApi.render(); assetApi.bind(); assetApi.load(0); refreshLinkedSelects();

      const secScenarioRecords=[{ name:'待定义场景', type:'本地生产', scope:'', remote:'无', external:'无', note:'' }];
      const secConsequenceRecords=[{ name:'待定义对象', type:'停产', impact:'', severity:'中', recovery:'', note:'' }];
      const secExposureRecords=[{ name:'待定义暴露对象', type:'远程访问', source:'', control:'', risk:'中', note:'' }];
      const secBaselineRecords=[{ type:'身份认证', object:'', status:'未知', evidence:'', gap:'', note:'' }];
      const secLimitRecords=[{ name:'待定义约束', type:'停机窗口', object:'', required:'是', note:'' }];
      const secKeyRecords=[{ name:'', type:'设备', reason:'', focus:'', priority:'中', note:'' }];
      let activeSecScenarioIndex=0, activeSecConsequenceIndex=0, activeSecExposureIndex=0, activeSecBaselineIndex=0, activeSecLimitIndex=0, activeSecKeyIndex=0;
      const secScenarioSummaryBody=document.getElementById('sec-scenario-summary-body'); const secConsequenceSummaryBody=document.getElementById('sec-consequence-summary-body'); const secExposureSummaryBody=document.getElementById('sec-exposure-summary-body'); const secBaselineSummaryBody=document.getElementById('sec-baseline-summary-body'); const secLimitSummaryBody=document.getElementById('sec-limit-summary-body'); const secKeySummaryBody=document.getElementById('sec-key-summary-body');
      const secScenarioAddBtn=document.getElementById('sec-scenario-add-btn'); const secConsequenceAddBtn=document.getElementById('sec-consequence-add-btn'); const secExposureAddBtn=document.getElementById('sec-exposure-add-btn'); const secBaselineAddBtn=document.getElementById('sec-baseline-add-btn'); const secLimitAddBtn=document.getElementById('sec-limit-add-btn'); const secKeyAddBtn=document.getElementById('sec-key-add-btn');
      const secScenarioFields={ name:document.getElementById('sec-scenario-field-name'), type:document.getElementById('sec-scenario-field-type'), scope:document.getElementById('sec-scenario-field-scope'), remote:document.getElementById('sec-scenario-field-remote'), external:document.getElementById('sec-scenario-field-external'), note:document.getElementById('sec-scenario-field-note') };
      const secConsequenceFields={ name:document.getElementById('sec-consequence-field-name'), type:document.getElementById('sec-consequence-field-type'), impact:document.getElementById('sec-consequence-field-impact'), severity:document.getElementById('sec-consequence-field-severity'), recovery:document.getElementById('sec-consequence-field-recovery'), note:document.getElementById('sec-consequence-field-note') };
      const secExposureFields={ name:document.getElementById('sec-exposure-field-name'), type:document.getElementById('sec-exposure-field-type'), source:document.getElementById('sec-exposure-field-source'), control:document.getElementById('sec-exposure-field-control'), risk:document.getElementById('sec-exposure-field-risk'), note:document.getElementById('sec-exposure-field-note') };
      const secBaselineFields={ type:document.getElementById('sec-baseline-field-type'), object:document.getElementById('sec-baseline-field-object'), status:document.getElementById('sec-baseline-field-status'), evidence:document.getElementById('sec-baseline-field-evidence'), gap:document.getElementById('sec-baseline-field-gap'), note:document.getElementById('sec-baseline-field-note') };
      const secLimitFields={ name:document.getElementById('sec-limit-field-name'), type:document.getElementById('sec-limit-field-type'), object:document.getElementById('sec-limit-field-object'), required:document.getElementById('sec-limit-field-required'), note:document.getElementById('sec-limit-field-note') };
      const secKeyFields={ name:document.getElementById('sec-key-field-name'), type:document.getElementById('sec-key-field-type'), reason:document.getElementById('sec-key-field-reason'), focus:document.getElementById('sec-key-field-focus'), priority:document.getElementById('sec-key-field-priority'), note:document.getElementById('sec-key-field-note') };
      function bindRecordEditor(records, activeGetter, activeSetter, summaryBody, renderRow, fields, emptyRecord, rowKey, deleteCls, options = {}){
        const afterSync = options.afterSync || (() => {});
        let delegated = false;
        function render(){ if(!summaryBody) return; summaryBody.innerHTML=records.map((r,i)=>renderRow(r,i,activeGetter())).join(''); }
        function load(i){ activeSetter(i); const r=records[i]; if(!r) return; render(); Object.keys(fields).forEach(k=>fields[k]&&(fields[k].value=r[k]||'')); }
        function bind(){
          if (!summaryBody || delegated) return;
          summaryBody.addEventListener('click', (e) => {
            const deleteNode = e.target.closest(`.${deleteCls}`);
            if (deleteNode) {
              e.stopPropagation();
              const row = deleteNode.closest('tr');
              if (!row) return;
              const i = Number(row.getAttribute(`data-${rowKey}`) || 0);
              records.splice(i, 1);
              if (!records.length) records.push(cloneRecord(emptyRecord));
              const next = Math.max(0, Math.min(i, records.length - 1));
              load(next);
              afterSync();
              return;
            }
            const row = e.target.closest('.selectable-row');
            if (!row || !summaryBody.contains(row)) return;
            load(Number(row.getAttribute(`data-${rowKey}`) || 0));
            afterSync();
          });
          delegated = true;
        }
        Object.keys(fields).forEach(k=>{ const f=fields[k]; if(!f) return; const sync=()=>{ const currentIndex = activeGetter(); if(!records[currentIndex]) return; records[currentIndex][k]=f.value; render(); bind(); }; f.addEventListener('input',sync); f.addEventListener('change',()=>{ sync(); afterSync(); }); });
        return {render,bind,load};
      }
      const secScenarioApi=bindRecordEditor(secScenarioRecords,()=>activeSecScenarioIndex,(v)=>activeSecScenarioIndex=v,secScenarioSummaryBody,(r,i,a)=>`<tr class="selectable-row ${i===a?'active':''}" data-secScenarioIndex="${i}"><td>${r.name}</td><td>${r.type}</td><td>${r.scope}</td><td>${r.remote}</td><td>${r.external}</td><td><span class="action-link sec-scenario-delete-link">删除</span></td></tr>`,secScenarioFields,{ name:'新场景', type:'本地生产', scope:'', remote:'无', external:'无', note:'' },'secScenarioIndex','sec-scenario-delete-link');
      const secConsequenceApi=bindRecordEditor(secConsequenceRecords,()=>activeSecConsequenceIndex,(v)=>activeSecConsequenceIndex=v,secConsequenceSummaryBody,(r,i,a)=>`<tr class="selectable-row ${i===a?'active':''}" data-secConsequenceIndex="${i}"><td>${r.name}</td><td>${r.type}</td><td>${r.impact}</td><td>${r.severity}</td><td>${r.recovery}</td><td><span class="action-link sec-consequence-delete-link">删除</span></td></tr>`,secConsequenceFields,{ name:'新对象', type:'停产', impact:'', severity:'中', recovery:'', note:'' },'secConsequenceIndex','sec-consequence-delete-link');
      const secExposureApi=bindRecordEditor(secExposureRecords,()=>activeSecExposureIndex,(v)=>activeSecExposureIndex=v,secExposureSummaryBody,(r,i,a)=>`<tr class="selectable-row ${i===a?'active':''}" data-secExposureIndex="${i}"><td>${r.name}</td><td>${r.type}</td><td>${r.source}</td><td>${r.control}</td><td>${r.risk}</td><td><span class="action-link sec-exposure-delete-link">删除</span></td></tr>`,secExposureFields,{ name:'新暴露对象', type:'远程访问', source:'', control:'', risk:'中', note:'' },'secExposureIndex','sec-exposure-delete-link');
      const secBaselineApi=bindRecordEditor(secBaselineRecords,()=>activeSecBaselineIndex,(v)=>activeSecBaselineIndex=v,secBaselineSummaryBody,(r,i,a)=>`<tr class="selectable-row ${i===a?'active':''}" data-secBaselineIndex="${i}"><td>${r.type}</td><td>${r.object}</td><td>${r.status}</td><td>${r.evidence}</td><td>${r.gap}</td><td><span class="action-link sec-baseline-delete-link">删除</span></td></tr>`,secBaselineFields,{ type:'身份认证', object:'', status:'未知', evidence:'', gap:'', note:'' },'secBaselineIndex','sec-baseline-delete-link');
      const secLimitApi=bindRecordEditor(secLimitRecords,()=>activeSecLimitIndex,(v)=>activeSecLimitIndex=v,secLimitSummaryBody,(r,i,a)=>`<tr class="selectable-row ${i===a?'active':''}" data-secLimitIndex="${i}"><td>${r.name}</td><td>${r.type}</td><td>${r.object}</td><td>${r.required}</td><td>${r.note}</td><td><span class="action-link sec-limit-delete-link">删除</span></td></tr>`,secLimitFields,{ name:'新约束', type:'停机窗口', object:'', required:'是', note:'' },'secLimitIndex','sec-limit-delete-link');
      const secKeyApi=bindRecordEditor(secKeyRecords,()=>activeSecKeyIndex,(v)=>activeSecKeyIndex=v,secKeySummaryBody,(r,i,a)=>`<tr class="selectable-row ${i===a?'active':''}" data-secKeyIndex="${i}"><td>${r.name}</td><td>${r.type}</td><td>${r.reason}</td><td>${r.focus}</td><td>${r.priority}</td><td><span class="action-link sec-key-delete-link">删除</span></td></tr>`,secKeyFields,{ name:'新关键对象', type:'设备', reason:'', focus:'', priority:'中', note:'' },'secKeyIndex','sec-key-delete-link');
      if(secScenarioAddBtn) secScenarioAddBtn.onclick=()=>{ secScenarioRecords.push({ name:'新场景', type:'本地生产', scope:'', remote:'无', external:'无', note:'' }); secScenarioApi.render(); secScenarioApi.bind(); secScenarioApi.load(secScenarioRecords.length-1); };
      if(secConsequenceAddBtn) secConsequenceAddBtn.onclick=()=>{ secConsequenceRecords.push({ name:'新对象', type:'停产', impact:'', severity:'中', recovery:'', note:'' }); secConsequenceApi.render(); secConsequenceApi.bind(); secConsequenceApi.load(secConsequenceRecords.length-1); };
      if(secExposureAddBtn) secExposureAddBtn.onclick=()=>{ secExposureRecords.push({ name:'新暴露对象', type:'远程访问', source:'', control:'', risk:'中', note:'' }); secExposureApi.render(); secExposureApi.bind(); secExposureApi.load(secExposureRecords.length-1); };
      if(secBaselineAddBtn) secBaselineAddBtn.onclick=()=>{ secBaselineRecords.push({ type:'身份认证', object:'', status:'未知', evidence:'', gap:'', note:'' }); secBaselineApi.render(); secBaselineApi.bind(); secBaselineApi.load(secBaselineRecords.length-1); };
      if(secLimitAddBtn) secLimitAddBtn.onclick=()=>{ secLimitRecords.push({ name:'新约束', type:'停机窗口', object:'', required:'是', note:'' }); secLimitApi.render(); secLimitApi.bind(); secLimitApi.load(secLimitRecords.length-1); };
      if(secKeyAddBtn) secKeyAddBtn.onclick=()=>{ secKeyRecords.push({ name:'新关键对象', type:'设备', reason:'', focus:'', priority:'中', note:'' }); secKeyApi.render(); secKeyApi.bind(); secKeyApi.load(secKeyRecords.length-1); };
      secScenarioApi.render(); secScenarioApi.bind(); secScenarioApi.load(0);
      secConsequenceApi.render(); secConsequenceApi.bind(); secConsequenceApi.load(0);
      secExposureApi.render(); secExposureApi.bind(); secExposureApi.load(0);
      secBaselineApi.render(); secBaselineApi.bind(); secBaselineApi.load(0);
      secLimitApi.render(); secLimitApi.bind(); secLimitApi.load(0);
      secKeyApi.render(); secKeyApi.bind(); secKeyApi.load(0);


      var linkagesReady = false;

      function setSelectOptions(select, values, keepValue = true) {
        if (!select) return;
        const current = keepValue ? select.value : '';
        const items = Array.from(new Set((values || []).filter(Boolean)));
        if (!items.length) items.push('');
        select.innerHTML = items.map((value) => `<option value="${value}">${value || '未定义'}</option>`).join('');
        if (keepValue && items.includes(current)) select.value = current;
      }
      function assetNames(){ return assetRecords.map((r)=>r.name).filter(Boolean); }
      function zoneNames(){ return zoneRecords.map((r)=>r.name).filter(Boolean); }
      function sceneNames(){ return sceneRecords.map((r)=>r.name).filter(Boolean); }
      function overviewNames(){ return overviewRecords.map((r)=>r.name).filter(Boolean); }
      const techCategoryOptions = {
        '可靠性技术': ['PRP','HSR','其他'],
        '实时/确定性技术': ['TSN','标准工业以太网','其他'],
        '有线承载技术': ['标准工业以太网','光纤','SPE','其他'],
        '无线接入技术': ['Wi‑Fi','5G','其他'],
        '时间同步技术': ['PTP','NTP','其他'],
        '边界访问技术': ['工业防火墙','NAT','VPN','堡垒机','其他'],
        '边缘接入技术': ['SPE','标准工业以太网','其他'],
        '其他': ['其他']
      };
      const techCategoryHints = {
        '可靠性技术': '推荐用于关键区域、关键通道或关键链路，并补充可靠性目标与切换要求。',
        '实时/确定性技术': '推荐用于控制区、关键控制链路或关键控制对象，并补充时延与同步要求。',
        '有线承载技术': '推荐用于区域骨干、固定终端接入或边缘有线布线场景。',
        '无线接入技术': '推荐用于移动终端、维护终端或无线覆盖场景，不建议默认承载关键闭环控制流量。',
        '时间同步技术': '推荐用于控制区、关键通道或关键对象，并补充同步精度要求。',
        '边界访问技术': '推荐用于跨区访问、远程维护、重复地址隔离或受控开放场景；若存在不同设备或子系统使用重复 IP 且需互通，可在此考虑 NAT 方案。',
        '边缘接入技术': '推荐用于现场边缘终端、传感器或空间受限接入场景。',
        '其他': '如标准候选不满足，可补充特殊技术名称和使用约束。'
      };
      function refreshTechSelectionTechnologyOptions(){
        const categoryField = document.getElementById('tech-selection-field-category');
        const technologyField = document.getElementById('tech-selection-field-technology');
        const helpNode = document.getElementById('tech-selection-technology-help');
        if (!categoryField || !technologyField) return;
        const current = technologyField.value;
        const options = techCategoryOptions[categoryField.value] || ['其他'];
        technologyField.innerHTML = options.map((value) => `<option value="${value}">${value}</option>`).join('');
        technologyField.value = options.includes(current) ? current : options[0];
        if (helpNode) helpNode.textContent = techCategoryHints[categoryField.value] || '请根据技术类别选择对应技术名称。';
      }

      function buildTechSelectionTargets(scopeType){
        if (scopeType === '区域') return zoneRecords.map((r)=>r.name).filter(Boolean);
        if (scopeType === '通道') return conduitRecords.map((r)=>[r.source,r.target].filter(Boolean).join(' → ')).filter(Boolean);
        if (scopeType === '对象') return assetRecords.map((r)=>r.name).filter(Boolean);
        if (scopeType === '链路') return linkRecords.map((r)=>[r.source,r.target].filter(Boolean).join(' → ')).filter(Boolean);
        if (scopeType === '场景') return sceneRecords.map((r)=>r.name).filter(Boolean);
        return [];
      }
      function refreshTechSelectionTargets(){
        const scopeTypeField = document.getElementById('tech-selection-field-scope-type');
        const targetField = document.getElementById('tech-selection-field-scope-target');
        if (!scopeTypeField || !targetField) return;
        setSelectOptions(targetField, buildTechSelectionTargets(scopeTypeField.value));
      }

      refreshTechSelectionTechnologyOptions();
      refreshTechSelectionTargets();

      function refreshLinkedSelects(){
        if (!linkagesReady) return;
        const objectSelectIds=['scene-field-source','scene-field-target','sec-consequence-field-name','sec-exposure-field-name','sec-baseline-field-object','sec-limit-field-object','sec-key-field-name','performance-field-object','stability-field-object','redundancy-field-object','access-field-object','selection-field-object','deployment-field-object','link-field-source','link-field-target'];
        const zoneSelectIds=['conduit-field-source','conduit-field-target','interconnect-field-source','interconnect-field-target','seg-field-zone'];
        const sceneSelectIds=['conduit-field-scene','link-field-scene'];
        const overviewSelectIds=['asset-field-location','deployment-field-location','access-field-scope','env-field-topic','constraint-field-scope','principle-field-scope','link-field-source-location','link-field-target-location','zone-field-scope'];
        objectSelectIds.forEach((id)=>setSelectOptions(document.getElementById(id), assetNames()));
        zoneSelectIds.forEach((id)=>setSelectOptions(document.getElementById(id), zoneNames()));
        sceneSelectIds.forEach((id)=>setSelectOptions(document.getElementById(id), sceneNames()));
        overviewSelectIds.forEach((id)=>setSelectOptions(document.getElementById(id), overviewNames()));
        refreshTechSelectionTargets();
      }
      document.getElementById('tech-selection-field-category')?.addEventListener('change', () => {
        refreshTechSelectionTechnologyOptions();
      });
      document.getElementById('tech-selection-field-scope-type')?.addEventListener('change', () => {
        refreshTechSelectionTargets();
      });

      function syncInnerEditors(scope){
        if (!scope) return;
        const activeTab = scope.querySelector('.inner-tabs .inner-tab.active');
        const activeTabId = activeTab ? activeTab.dataset.tab : '';
        scope.querySelectorAll('[data-editor-for]').forEach((node) => {
          const matched = node.dataset.editorFor === activeTabId;
          node.hidden = !matched;
          node.style.display = matched ? '' : 'none';
        });
      }

      function activateInnerTab(scope, tabId) {
        if (!scope || !tabId) return;
        const tabs = scope.querySelectorAll('.inner-tabs .inner-tab');
        const panels = scope.querySelectorAll('.inner-panel');
        tabs.forEach((node) => node.classList.toggle('active', node.dataset.tab === tabId));
        panels.forEach((node) => node.classList.toggle('active', node.id === tabId));
        syncInnerEditors(scope);
      }

      function bindInnerTabs() {
        document.querySelectorAll('.page').forEach((scope) => {
          if (scope.id === 'page-tool-planning-rules') return;
          const tabs = Array.from(scope.querySelectorAll('.inner-tabs .inner-tab'));
          if (!tabs.length) return;
          tabs.forEach((tab) => {
            const handler = (event) => {
              if (event) {
                event.preventDefault();
                event.stopPropagation();
              }
              activateInnerTab(scope, tab.dataset.tab);
              return false;
            };
            tab.onclick = handler;
            tab.addEventListener('click', handler);
            tab.setAttribute('role', 'button');
            tab.setAttribute('tabindex', '0');
          });
          const initial = tabs.find((tab) => tab.classList.contains('active')) || tabs[0];
          if (initial) activateInnerTab(scope, initial.dataset.tab);
        });
      }

      document.querySelectorAll('[data-copy-target]').forEach((button) => {
        button.addEventListener('click', async () => {
          const target = document.getElementById(button.dataset.copyTarget);
          if (!target) return;
          try {
            await navigator.clipboard.writeText(target.value || target.textContent || '');
            const oldText = button.textContent;
            button.textContent = '已复制';
            setTimeout(() => { button.textContent = oldText; }, 1200);
          } catch (error) {
            target.select();
            document.execCommand('copy');
            const oldText = button.textContent;
            button.textContent = '已复制';
            setTimeout(() => { button.textContent = oldText; }, 1200);
          }
        });
      });

      linkagesReady = true;
      refreshLinkedSelects();

      const caseLibrary = {
        mes: {
          projectRecords:[{ name:'白色家电制造执行集成改造项目', customer:'某白色家电制造企业', industry:'离散制造', scope:'单厂区', goal:'改造', delivery:'应用概要 / 设计概要 / 网络拓扑 / IP 规划 / 设备部署说明 / 实施切换建议', owner:'业主信息化经理', confirmStatus:'业主已确认' }],
          overviewRecords:[{ name:'总装车间与信息中心', space:'1 个厂区 / 2 个车间 / 1 个信息中心', distribution:'跨楼栋', cross:'跨车间', scale:'中等规模（服务器 6 台、监控操作站 18 台、控制器 24 台）', objectCount:'约 160 台生产、监控与网络对象', keyCount:'PLC 24 / HMI 18 / 服务器 6 / 核心网络设备 12', growth:'未来 3 年扩容约 30%', source:'设备台账', existingNetwork:'已有核心/汇聚/接入三层骨架网络', inheritance:'保留现网主干与 10.10.x 地址规则', type:'单厂区', category:'跨楼栋', phase:'分步实施', note:'信息中心与总装车间之间已有单模光纤主干' }],
          sceneRecords:[{ name:'MES下发工单', mode:'多区域协同', source:'MES-01', target:'SCADA-01', purpose:'生产数据', medium:'有线', continuity:'中', traffic:'工单、配方、条码绑定与计划状态下发', interface:'MES接口服务', protocol:'HTTPS / 数据库接口', priority:'首期必须', note:'生产工单、工艺参数、工位条码绑定信息与计划状态由 MES 下发至车间监控侧' },{ name:'SCADA采集PLC', mode:'单线独立', source:'SCADA-01', target:'PLC-01', purpose:'控制', medium:'有线', continuity:'高', traffic:'状态采集与受限控制命令', interface:'SCADA采控接口', protocol:'OPC UA / 厂商驱动', priority:'首期必须', note:'SCADA 实时采集 PLC 状态并下发受限控制命令' },{ name:'历史库汇总', mode:'多区域协同', source:'SCADA-01', target:'HIST-01', purpose:'生产数据', medium:'有线', continuity:'中', traffic:'趋势、告警、能耗与追溯数据入库', interface:'历史库采集接口', protocol:'SQL / OPC UA', priority:'首期建议', note:'关键生产、告警与质量追溯数据需集中入库并保留 12 个月' }],
          assetRecords:[{ name:'MES-01', type:'MES', system:'MES系统', location:'总装车间与信息中心', level:'Level 4', status:'现有', access:'有线', criticality:'中', count:'2', planCount:'3', addressing:'固定地址', countSource:'设备台账', protocol:'HTTPS / SQL', traffic:'计划与工单交互', note:'部署在信息中心虚拟化平台' },{ name:'SCADA-01', type:'SCADA', system:'监控系统', location:'总装车间与信息中心', level:'Level 3', status:'现有', access:'有线', criticality:'高', count:'2', planCount:'3', addressing:'固定地址', countSource:'设备台账', protocol:'OPC UA / 工业驱动', traffic:'高频状态采集', note:'双网卡接入监控操作区' },{ name:'HIST-01', type:'历史数据库', system:'历史库系统', location:'总装车间与信息中心', level:'Level 3', status:'新建', access:'有线', criticality:'中', count:'1', planCount:'2', addressing:'固定地址', countSource:'设计图纸', protocol:'SQL', traffic:'趋势与告警数据存储', note:'用于趋势、报表与追溯' },{ name:'ENG-01', type:'工程师站', system:'维护系统', location:'总装车间与信息中心', level:'Level 3', status:'现有', access:'有线', criticality:'高', count:'4', planCount:'6', addressing:'固定地址', countSource:'设备台账', protocol:'远程维护 / HTTPS', traffic:'按需维护流量', note:'第三方维护与调试使用' },{ name:'PLC-01', type:'PLC', system:'产线控制系统', location:'总装车间与信息中心', level:'Level 1', status:'现有', access:'有线', criticality:'高', count:'24', planCount:'32', addressing:'固定地址', countSource:'设备台账', protocol:'Profinet / Modbus TCP', traffic:'实时控制报文', note:'总装主线 PLC' },{ name:'HMI-01', type:'HMI', system:'产线控制系统', location:'总装车间与信息中心', level:'Level 1', status:'现有', access:'有线', criticality:'中', count:'18', planCount:'24', addressing:'固定地址', countSource:'设备台账', protocol:'Profinet / 工业以太网', traffic:'人机交互与状态显示', note:'线边操作终端' }],
          secScenarioRecords:[{ name:'IT/OT 跨网访问', type:'跨区访问', scope:'MES-01 / SCADA-01', remote:'受控', external:'无', note:'MES 需访问生产状态，禁止直接下探到 PLC' },{ name:'第三方维护终端接入', type:'远程维护', scope:'ENG-01', remote:'按需', external:'第三方集成商', note:'维护过程需审计并限时开放' }],
          secConsequenceRecords:[{ name:'PLC-01', type:'停产', impact:'产线停机', severity:'高', recovery:'需人工恢复与重启确认', note:'控制链路中断会直接影响产能' }],
          secExposureRecords:[{ name:'ENG-01', type:'远程访问', source:'VPN远程维护 / MES 到 SCADA 跨区访问 / 第三方集成商维护 / 按需', control:'堡垒机 + 白名单 + 审计', risk:'高', note:'需要堡垒机与白名单策略' }],
          secBaselineRecords:[{ type:'边界访问控制', object:'MES-01', status:'现网可互通', evidence:'当前缺少边界设备审计记录', gap:'缺少区域边界与访问白名单', note:'需补齐审计与最小权限' }],
          topologyRecords:[{ object:'白色家电工厂主干网络', type:'混合型', backbone:'信息中心双核心汇聚到车间汇聚', access:'车间交换机星型接入控制与监控对象', scope:'信息中心至总装车间主干', basis:'适配现网主干并兼顾改造连续性', tech:'标准工业以太网主干 + 工业防火墙边界控制', note:'主干保持集中汇聚，控制侧局部独立接入' },{ object:'监控操作区至基础控制区控制网络', type:'星型', backbone:'监控操作区汇聚交换机下联控制交换节点', access:'PLC、HMI 和工程师站按控制单元星型接入', scope:'总装车间控制域', basis:'控制对象固定、维护路径需清晰、广播域需可控', tech:'标准工业以太网控制接入 + 边界白名单', note:'控制对象不采用环网扩散，优先保证排障与边界控制清晰' }],
          secLimitRecords:[{ name:'控制区访问限制', type:'访问限制', object:'PLC-01', required:'是', note:'不允许来自信息处理区的直达访问；仅允许监控操作区受控访问' }],
          secKeyRecords:[{ name:'工业防火墙边界', type:'设备', reason:'信息处理区 ↔ 监控操作区边界隔离', focus:'白名单 / 日志审计 / 会话限制', priority:'高', note:'边界设备需双机部署' }],
          envRecords:[{ topic:'电磁环境', interference:'无明显干扰', install:'常规屏蔽布线', distance:'主干走桥架', medium:'铜缆 + 光纤', power:'常规供电', wireless:'不建议', note:'普通工业现场' },{ topic:'机房条件', interference:'环境稳定', install:'核心与安全设备集中上架', distance:'信息中心机房内部', medium:'机房内标准布线', power:'UPS 供电', wireless:'不涉及', note:'信息中心恒温机房' },{ topic:'运维环境', interference:'维护终端存在第三方接入场景', install:'维护口集中在监控操作区', distance:'维护路径经边界设备转发', medium:'有线为主', power:'标准机柜供电', wireless:'默认关闭', note:'需满足审计与授权窗口要求' }],
          constraintRecords:[{ name:'现网改造窗口', type:'停机窗口', required:'是', scope:'仅周末停线窗口可切换', existing:'现有 10.10.x 地址规则需继承', ops:'按阶段切换', acceptance:'切换记录与联调通过', outage:'单次窗口 4 小时', owner:'业主IT / 集成商', note:'切换需分阶段实施' },{ name:'第三方系统', type:'第三方接口', required:'是', scope:'MES 接口地址不可变更', existing:'现有 SCADA 命名规则保留', ops:'需第三方配合联调', acceptance:'兼容现有上位系统配置', outage:'接口切换需预约', owner:'MES厂商 / 集成商', note:'需兼容现有上位系统配置' },{ name:'运维协同边界', type:'运维协同', required:'是', scope:'第三方维护、业主IT与自动化团队职责需明确', existing:'维护台账与审批流程沿用现网制度', ops:'维护前审批、维护后留痕', acceptance:'审计记录、回退方案与变更单齐全', outage:'维护原则上不影响生产主线连续运行', owner:'业主IT / 自动化团队 / 第三方集成商', note:'需明确谁提供点表、谁执行联调、谁确认投运' }],
          principleRecords:[{ category:'区域划分思路', main:'优先按风险边界', scope:'总装车间与信息中心', basis:'MES 与控制侧分区', desc:'信息系统、监控操作与控制层严格分区', note:'先划清信息处理区、监控操作区与控制区' },{ category:'通道控制思路', main:'优先按业务单元', scope:'总装车间与信息中心', basis:'仅开放 MES、SCADA 与历史库必要流量', desc:'跨区访问全部通过工业防火墙白名单', note:'所有放行流量需形成白名单' },{ category:'地址分段思路', main:'优先按运维责任', scope:'总装车间与信息中心', basis:'信息区、监控区、控制区独立网段', desc:'控制面保留更大扩容余量', note:'地址分段需兼顾现网继承与三年扩容' }],
          zoneRecords:[{ name:'信息处理区', type:'信息处理区', object:'MES-01', main:'业务单元', support:'历史库与管理终端', legacy:'尽量保留', level:'中', boundaryRole:'内部区域', scope:'总装车间与信息中心', note:'承载 MES、历史库与信息中心业务服务器' },{ name:'监控操作区', type:'监控操作区', object:'SCADA-01', main:'业务单元', support:'工程师站', legacy:'尽量保留', level:'高', boundaryRole:'关键边界区域', scope:'总装车间与信息中心', note:'承载 SCADA 与运维终端' },{ name:'基础控制区', type:'基础控制区', object:'PLC-01', main:'风险边界', support:'远程 IO 与 HMI', legacy:'尽量保留', level:'高', boundaryRole:'内部区域', scope:'总装车间与信息中心', note:'承载 PLC 与产线控制设备' }],
          conduitRecords:[{ source:'信息处理区', target:'监控操作区', scene:'MES下发工单', purpose:'数据采集', direction:'双向', medium:'有线', control:'经边界设备开放', delay:'秒级', criticality:'中', note:'仅开放工单、报表与状态同步所需端口' },{ source:'监控操作区', target:'基础控制区', scene:'SCADA采集PLC', purpose:'控制', direction:'受限双向', medium:'有线', control:'受控开放', delay:'毫秒级', criticality:'高', note:'控制与采集报文分级限流' },{ source:'监控操作区', target:'信息处理区', scene:'历史库汇总', purpose:'数据采集', direction:'单向', medium:'有线', control:'受控开放', delay:'普通', criticality:'中', note:'趋势与报表数据单向上传历史库' }],
          interconnectRecords:[{ source:'信息处理区', target:'监控操作区', structure:'经工业防火墙互联', boundary:'工业防火墙', dmz:'否', direct:'仅受控直连', control:'白名单', note:'建议双机热备' },{ source:'监控操作区', target:'基础控制区', structure:'经三层网关与 ACL 互联', boundary:'汇聚三层交换机', dmz:'否', direct:'禁止其他区域直接互通', control:'ACL + 工业协议端口控制', note:'仅开放 SCADA 与工程维护所需端口' }],
          layerRecords:[{ object:'厂区主干网络', mode:'二三层混合', structure:'核心 / 汇聚 / 接入', scope:'信息中心到车间', policy:'跨层访问经网关控制', note:'上层三层，控制侧二层' }],
          performanceRecords:[{ object:'SCADA-01', service:'PLC 到 SCADA', delay:'毫秒级', bandwidth:'千兆', risk:'中', note:'控制报文优先级高于历史数据同步' },{ object:'MES-01', service:'MES 到 SCADA', delay:'秒级', bandwidth:'千兆', risk:'低', note:'工单与报表业务可批量传输' }],
          stabilityRecords:[{ object:'监控操作区网络', risk:'广播扩散', impact:'单车间', control:'划分广播域', maintain:'变更窗口', note:'监控终端单独 VLAN' },{ object:'基础控制区', risk:'误接入造成扰动', impact:'单产线', control:'端口绑定与白名单', maintain:'停线窗口', note:'控制网口禁止办公终端接入' }],
          redundancyRecords:[{ object:'SCADA-01', type:'双上联', structure:'双上联到汇聚', required:'是', switch:'秒级恢复', note:'关键监控站双链路冗余' },{ object:'工业防火墙-01', type:'设备冗余', structure:'双机热备', required:'是', switch:'秒级恢复', note:'边界设备不能单点' }],
          segRecords:[{ zone:'信息处理区', type:'管理网段', id:'VLAN 110 / 10.10.110.0/24', mode:'固定+动态', usage:'MES、历史库与管理终端', count:'40', objectType:'服务器、终端', capacityBasis:'按服务器与管理终端统计', fixed:'MES-01 / HIST-01', gateway:'10.10.110.1', gatewayNode:'核心三层交换机', reserve:'20%', expand:'按 3 年扩容', note:'保留对 ERP / AD 扩展地址' },{ zone:'监控操作区', type:'监控网段', id:'VLAN 120 / 10.10.120.0/24', mode:'固定地址', usage:'SCADA监控与工程维护', count:'30', objectType:'SCADA、工程师站', capacityBasis:'按监控站点和维护终端统计', fixed:'SCADA-01 / ENG-01', gateway:'10.10.120.1', gatewayNode:'汇聚三层交换机', reserve:'20%', expand:'按监控点位扩容', note:'与控制区 ACL 隔离' },{ zone:'基础控制区', type:'控制网段', id:'VLAN 130 / 10.10.130.0/24', mode:'固定地址', usage:'PLC 控制通信', count:'48', objectType:'PLC、远程 IO、HMI', capacityBasis:'按产线控制节点统计', fixed:'PLC-01', gateway:'10.10.130.1', gatewayNode:'控制区三层网关', reserve:'30%', expand:'按新增工位与设备扩容', note:'控制面广播域独立' }],
          accessRecords:[{ object:'PLC-01', type:'有线', scope:'总装车间与信息中心', limit:'低时延', reason:'控制层固定接入', note:'百兆工业以太网接入' },{ object:'ENG-01', type:'有线', scope:'总装车间与信息中心', limit:'仅维护窗口开放', reason:'工程维护与故障诊断', note:'通过监控操作区受控接入' }],
          techSelectionRecords:[{ name:'MES 主干承载技术', category:'有线承载技术', technology:'标准工业以太网', scopeType:'区域', scopeTarget:'信息处理区', scopeNote:'承载 MES、历史库与信息中心业务服务器之间的主干通信', goal:'满足上层业务协同、现网继承与扩容需求', reason:'现网已有工业以太网主干，改造阶段优先继承主干结构', alternative:'光纤', alternativeReason:'当前主干已包含光纤段，承载技术核心仍为以太网体系', constraint:'主干保持核心汇聚结构，不在本阶段引入全新承载体系', confirmStatus:'业主已确认', note:'结合现网地址规则和主干链路保留策略实施' },{ name:'信息处理区与监控操作区边界控制', category:'边界访问技术', technology:'工业防火墙', scopeType:'通道', scopeTarget:'信息处理区 → 监控操作区', scopeNote:'用于 MES、历史库与监控区之间的受控互联', goal:'满足跨区访问白名单、审计与会话控制要求', reason:'业务存在必要跨区互联，但不允许形成无边界直通', alternative:'VPN', alternativeReason:'该场景为厂内跨区互联，不以远程隧道为主', constraint:'边界设备需双机部署，并纳入审计与变更控制', confirmStatus:'业主已确认', note:'边界策略以白名单和最小开放为原则' },{ name:'监控操作区到基础控制区控制承载', category:'实时/确定性技术', technology:'标准工业以太网', scopeType:'区域', scopeTarget:'基础控制区', scopeNote:'用于 PLC 与 SCADA 之间的受限控制与状态采集', goal:'满足毫秒级控制采集与现场维护可控需求', reason:'当前控制节拍与对象规模下，标准工业以太网足以支撑实时控制采集', alternative:'TSN', alternativeReason:'当前尚未形成需要更高确定性统一时钟体系的必要性', constraint:'控制链路与维护链路需逻辑分离，控制口禁止办公侧接入', confirmStatus:'方案建议', note:'若未来引入更多协同控制单元，可再评估更高确定性方案' },{ name:'监控区时间同步策略', category:'时间同步技术', technology:'NTP', scopeType:'区域', scopeTarget:'监控操作区', scopeNote:'用于 SCADA、历史库与工程师站之间的时间统一', goal:'满足告警、趋势和追溯数据时间一致性要求', reason:'当前项目主要需求为监控、追溯和审计一致性，NTP 已满足要求', alternative:'PTP', alternativeReason:'当前场景不以高精度运动控制为核心，不强制引入 PTP', constraint:'时间源应统一部署在监控操作区或信息处理区受控节点', confirmStatus:'方案建议', note:'若未来增加高精度协同控制，再评估 PTP 体系' }],
          selectionRecords:[{ object:'SCADA-01', demand:'千兆上联 / 三层汇聚', capability:'三层转发 / ACL', result:'工业三层交换机', reason:'满足监控区汇聚与隔离需求', note:'支持环网与 QoS' },{ object:'工业防火墙-01', demand:'区域边界控制 / 白名单', capability:'工业协议识别 / NAT / VPN', result:'工业防火墙', reason:'实现信息处理区与监控操作区边界隔离', note:'支持只读审计日志' },{ object:'核心交换机-01', demand:'核心汇聚与地址网关能力', capability:'三层路由 / VLAN 网关 / 冗余', result:'工业核心交换机', reason:'承载信息处理区与主干互联', note:'需支持现网地址继承与扩容' }],
          deploymentRecords:[{ object:'SCADA-01', location:'总装车间与信息中心', install:'机柜', cabling:'光纤主干 + 网线支线', requirement:'维护方便', note:'部署于车间控制室机柜' },{ object:'工业防火墙-01', location:'总装车间与信息中心', install:'机柜', cabling:'双上联光纤', requirement:'位于信息中心与车间边界', note:'与核心交换机邻接部署' },{ object:'核心交换机-01', location:'总装车间与信息中心', install:'机柜', cabling:'主干光纤 + 信息中心配线', requirement:'承载现网主干与 VLAN 网关', note:'建议部署于信息中心核心机柜' }],
          linkRecords:[{ source:'MES-01', target:'核心交换机-01', scene:'MES下发工单', type:'电口', role:'接入链路', redundant:'否', sourceLocation:'总装车间与信息中心', targetLocation:'总装车间与信息中心', medium:'千兆电口', note:'服务器接入核心区' },{ source:'HIST-01', target:'核心交换机-01', scene:'历史库汇总', type:'电口', role:'接入链路', redundant:'否', sourceLocation:'总装车间与信息中心', targetLocation:'总装车间与信息中心', medium:'千兆电口', note:'历史库接入信息处理区' },{ source:'SCADA-01', target:'汇聚交换机-01', scene:'SCADA采集PLC', type:'电口', role:'接入链路', redundant:'是', sourceLocation:'总装车间与信息中心', targetLocation:'总装车间与信息中心', medium:'千兆电口', note:'双上联到监控汇聚' },{ source:'ENG-01', target:'汇聚交换机-01', scene:'SCADA采集PLC', type:'电口', role:'管理链路', redundant:'否', sourceLocation:'总装车间与信息中心', targetLocation:'总装车间与信息中心', medium:'千兆电口', note:'维护站通过监控区接入' },{ source:'PLC-01', target:'接入交换机-01', scene:'SCADA采集PLC', type:'电口', role:'控制链路', redundant:'否', sourceLocation:'总装车间与信息中心', targetLocation:'总装车间与信息中心', medium:'百兆电口', note:'主控制链路' }]
        },
        fmcs: {
          projectRecords:[{ name:'半导体工厂FMCS统一监控网络建设项目', customer:'某半导体制造企业', industry:'电子半导体', scope:'单厂区', goal:'新建', delivery:'应用概要 / 设计概要 / 网络拓扑 / IP 规划 / 部署建议 / 实施切换建议', owner:'公用工程负责人', confirmStatus:'业主已确认' }],
          overviewRecords:[{ name:'动力站与洁净厂房', space:'1 个厂区 / 动力站 / 洁净厂房 / 中央机房', distribution:'跨楼栋', cross:'跨车间', scale:'大型（6 个子系统、120+ 点位、16 台网络设备）', objectCount:'约 220 台现场与网络对象', keyCount:'PLC 36 / 服务器 4 / 网络设备 16 / 监控终端 12', growth:'未来 3 年扩容约 25%', source:'设计图纸', type:'单厂区', phase:'首期', category:'跨楼栋', existingNetwork:'部分子系统控制网络已投运', inheritance:'保留既有子系统控制网与命名习惯', note:'动力站、洁净厂房与中央机房之间采用环形光纤主干' }],
          sceneRecords:[{ name:'FMCS汇聚监控', mode:'多区域协同', source:'子系统PLC-01', target:'FMCS-Server', purpose:'生产数据', medium:'有线', continuity:'高', interface:'子系统采集接口', protocol:'Modbus TCP / OPC UA', traffic:'周期采集与状态上送', priority:'首期必须', note:'公用工程子系统状态需统一上传 FMCS' },{ name:'报警联动', mode:'多区域协同', source:'FMCS-Server', target:'BAS-01', purpose:'生产数据', medium:'有线', continuity:'中', interface:'北向告警接口', protocol:'OPC UA / HTTPS', traffic:'告警事件与状态同步', priority:'首期建议', note:'关键告警需同步至楼宇与安环平台' },{ name:'工程维护', mode:'多区域协同', source:'ENG-FMCS-01', target:'子系统PLC-01', purpose:'控制', medium:'有线', continuity:'中', interface:'维护调试接口', protocol:'厂商私有协议 / HTTPS', traffic:'按需维护与诊断流量', priority:'待业主确认', note:'维护期间由授权工程站进行参数下发与诊断' }],
          assetRecords:[{ name:'FMCS-Server', type:'服务器', system:'FMCS', location:'动力站与洁净厂房', level:'Level 3', status:'新建', access:'有线', criticality:'高', count:'2', planCount:'3', addressing:'固定地址', countSource:'设计图纸', protocol:'HTTPS / OPC UA / SQL', traffic:'监控汇聚、告警处理与北向转发', note:'部署在中央机房虚拟化集群' },{ name:'HIST-FMCS-01', type:'历史数据库', system:'FMCS历史库', location:'动力站与洁净厂房', level:'Level 3', status:'新建', access:'有线', criticality:'中', count:'1', planCount:'2', addressing:'固定地址', countSource:'设计图纸', protocol:'SQL', traffic:'趋势、报警与能耗数据入库', note:'存储趋势、报警与能耗数据' },{ name:'ENG-FMCS-01', type:'工程师站', system:'FMCS维护平台', location:'动力站与洁净厂房', level:'Level 3', status:'新建', access:'有线', criticality:'高', count:'3', planCount:'4', addressing:'固定地址', countSource:'现场调研', protocol:'厂商维护协议 / HTTPS', traffic:'按需维护与诊断流量', note:'维护工作站，受控开放' },{ name:'子系统PLC-01', type:'PLC', system:'公用工程控制系统', location:'动力站与洁净厂房', level:'Level 1', status:'现有', access:'有线', criticality:'高', count:'36', planCount:'48', addressing:'固定地址', countSource:'设备台账', protocol:'Modbus TCP / BACnet / 厂商协议', traffic:'状态采集与控制联动', note:'冷机、纯水、废气等子系统控制器代表点' },{ name:'BAS-01', type:'服务器', system:'楼宇系统', location:'动力站与洁净厂房', level:'Level 4', status:'现有', access:'有线', criticality:'中', count:'1', planCount:'1', addressing:'固定地址', countSource:'设备台账', protocol:'OPC UA / HTTPS', traffic:'告警与汇总信息同步', note:'仅接收告警与汇总信息' }],
          secScenarioRecords:[{ name:'多子系统集中监控带来的横向扩散风险', type:'跨区访问', scope:'FMCS-Server / 子系统PLC-01', remote:'受控', external:'无', note:'需限制不同公用工程系统之间横向访问' },{ name:'工程维护权限滥用', type:'远程维护', scope:'ENG-FMCS-01', remote:'按需', external:'第三方服务商', note:'维护站只能在授权窗口访问指定 PLC' }],
          secConsequenceRecords:[{ name:'子系统PLC-01', type:'停产', impact:'公用工程波动影响洁净生产', severity:'高', recovery:'需联动排查并恢复稳定供给', note:'误操作可导致动力站与洁净厂房联动异常' }],
          secExposureRecords:[{ name:'ENG-FMCS-01', type:'远程访问', source:'堡垒机远程维护 / FMCS 与 BAS 跨系统同步 / 系统集成商维护 / 月度按需', control:'双因素认证 + 会话留痕 + 审批', risk:'高', note:'远程维护需双因素认证，维护会话须留痕并经业主审批' }],
          secBaselineRecords:[{ type:'平台安全基线', object:'FMCS-Server', status:'拟新建统一平台', evidence:'平台与边界能力尚在方案阶段', gap:'边界设备、审计与 VLAN 规划待补齐', note:'需同步考虑厂务运维需求' }],
          secLimitRecords:[{ name:'子系统控制访问限制', type:'访问限制', object:'子系统PLC-01', required:'是', note:'禁止来自楼宇和办公网络的直达访问；控制器只允许 FMCS 监控区受控访问；维护站经堡垒与白名单跳转' }],
          secKeyRecords:[{ name:'FMCS边界网关', type:'设备', reason:'监控操作区 ↔ 基础控制区关键边界', focus:'ACL / 工业协议白名单 / 日志审计', priority:'高', note:'各子系统统一接入监控区边界' }],
          envRecords:[{ topic:'部署环境', interference:'动力站高温高湿、洁净区布线规范严格', install:'现场设备选工业级并分区布线', distance:'动力站与中央机房跨楼栋', medium:'光纤主干 + 网线支线', power:'机房双路供电', wireless:'不建议', note:'动力站机柜需加强散热' },{ topic:'链路条件', interference:'环境稳定', install:'核心与汇聚采用光纤冗余', distance:'楼栋间已有光纤主干', medium:'光纤主干', power:'常规供电', wireless:'不涉及', note:'统一走弱电桥架' },{ topic:'运维环境', interference:'第三方维护与多子系统联调场景频繁', install:'维护接入统一经堡垒机与监控区入口', distance:'维护路径经 FMCS 监控区转发', medium:'有线为主', power:'标准机柜供电', wireless:'默认关闭', note:'需满足审批、留痕与回退要求' }],
          constraintRecords:[{ name:'利旧要求', type:'现网继承', required:'是', scope:'子系统 PLC 地址与协议接口需保留', existing:'既有 Modbus TCP / BACnet 接口继承', ops:'按子系统逐步接入', acceptance:'既有厂务运行不受影响', outage:'单子系统切换不超过 2 小时', owner:'业主公用工程团队 / 集成商', note:'改造期不得影响现有厂务运行' },{ name:'实施窗口', type:'停机窗口', required:'是', scope:'只能分系统逐步切换', existing:'每次切换最长 2 小时', ops:'需先完成离线联调与旁路验证', acceptance:'切换记录和联调记录齐全', outage:'每次切换最长 2 小时', owner:'业主公用工程团队 / 集成商', note:'需先完成离线联调与旁路验证' }],
          principleRecords:[{ category:'区域划分思路', main:'混合判断', scope:'动力站与洁净厂房', basis:'按功能域与风险边界划分监控区、控制区、外部接口区', desc:'FMCS 平台、控制器与对外接口分区建设', note:'' },{ category:'通道控制思路', main:'优先按业务单元', scope:'动力站与洁净厂房', basis:'子系统监控、告警同步、维护访问各走独立通道', desc:'跨区访问基于用途白名单控制', note:'' },{ category:'地址分段思路', main:'优先按运维责任', scope:'动力站与洁净厂房', basis:'不同子系统、平台区、维护区独立分段', desc:'便于运维、审计与扩容', note:'' }],
          zoneRecords:[{ name:'FMCS监控区', type:'监控操作区', object:'FMCS-Server', main:'业务单元', support:'历史库 / 工程师站', legacy:'可与现网并行建设', level:'高', boundaryRole:'关键边界区域', scope:'动力站与洁净厂房', note:'承载 FMCS 服务、历史库与工程维护站' },{ name:'公用工程控制区', type:'基础控制区', object:'子系统PLC-01', main:'风险边界', support:'远程 IO / 控制柜', legacy:'子系统控制器利旧', level:'高', boundaryRole:'内部区域', scope:'动力站与洁净厂房', note:'承载动力站与洁净厂房控制器' },{ name:'外部接口区', type:'信息处理区', object:'BAS-01', main:'业务单元', support:'上层管理系统', legacy:'既有楼宇系统接口保留', level:'中', boundaryRole:'外部接口边界', scope:'动力站与洁净厂房', note:'承载 BAS、能耗与报表接口' }],
          conduitRecords:[{ source:'公用工程控制区', target:'FMCS监控区', scene:'FMCS汇聚监控', purpose:'数据采集', direction:'双向', medium:'有线', control:'受控开放', delay:'毫秒级', criticality:'高', note:'控制器到 FMCS 仅开放采集与必要控制端口' },{ source:'FMCS监控区', target:'外部接口区', scene:'报警联动', purpose:'数据采集', direction:'单向', medium:'有线', control:'经边界设备开放', delay:'普通', criticality:'中', note:'告警与报表数据单向同步' },{ source:'FMCS监控区', target:'公用工程控制区', scene:'工程维护', purpose:'控制', direction:'受限双向', medium:'有线', control:'受控开放', delay:'普通', criticality:'中', note:'维护访问经堡垒与授权窗口控制' }],
          interconnectRecords:[{ source:'公用工程控制区', target:'FMCS监控区', structure:'经汇聚三层网关互联', boundary:'工业三层交换机', dmz:'否', direct:'禁止跨子系统横向直通', control:'ACL + 工业协议白名单', note:'各子系统在控制区内部再细分 VLAN' },{ source:'FMCS监控区', target:'外部接口区', structure:'经工业防火墙互联', boundary:'工业防火墙', dmz:'是', direct:'通过 DMZ / 代理服务转发', control:'白名单 + 日志审计', note:'对上层系统仅开放报表与告警接口' }],
          topologyRecords:[{ object:'FMCS监控主干网络', type:'混合型', backbone:'中央机房双核心汇聚至各公用工程站房', access:'各子系统控制器与监控终端通过站房交换节点接入', scope:'动力站与洁净厂房', basis:'多站房、多系统汇聚，主干与站房边界需清晰', tech:'光纤主干 + 工业防火墙边界控制', note:'各站房保持相对独立，统一回到监控中心' },{ object:'站房到监控中心上联结构', type:'星型', backbone:'各站房汇聚节点通过光纤主干上联 FMCS 监控中心', access:'站房内部对象不直接跨站房互联', scope:'各站房至中央机房', basis:'跨站房距离长、维护责任分离、避免横向无序互联', tech:'光纤主干 + 边界白名单 + 必要时 NAT 转换', note:'所有站房通信统一上联监控中心，不允许站房之间直接横向互通' }],
          layerRecords:[{ object:'FMCS主干网络', mode:'二三层混合', structure:'核心 / 汇聚 / 接入', scope:'中央机房到各动力站点', policy:'平台区三层、控制区二层隔离、跨区走汇聚网关', note:'楼栋间环形光纤，站点内星型接入' }],
          performanceRecords:[{ object:'FMCS-Server', service:'多子系统采集', delay:'毫秒级', bandwidth:'千兆', risk:'中', note:'关键控制点需保证毫秒级采集' },{ object:'BAS-01', service:'报警联动', delay:'普通', bandwidth:'百兆', risk:'低', note:'报表与告警可批量同步' }],
          stabilityRecords:[{ object:'公用工程控制区', risk:'子系统间广播干扰', impact:'多站点', control:'按子系统细分 VLAN', maintain:'分系统维护窗口', note:'不同动力子系统间禁止二层互通' },{ object:'FMCS监控区', risk:'平台集中导致故障面扩大', impact:'全厂', control:'双机热备与快照备份', maintain:'夜间维护窗口', note:'平台故障需快速切换' }],
          redundancyRecords:[{ object:'核心交换机-01', type:'设备冗余', structure:'双核心堆叠', required:'是', switch:'秒级恢复', note:'中央机房双核心' },{ object:'FMCS-Server', type:'服务器冗余', structure:'虚拟化 HA', required:'是', switch:'分钟级恢复', note:'关键服务双机热备' },{ object:'接入交换机-01', type:'链路冗余', structure:'双上联环网', required:'是', switch:'秒级恢复', note:'站点侧光纤双上联' }],
          segRecords:[{ zone:'FMCS监控区', type:'监控平台网段', id:'VLAN 210 / 10.20.210.0/24', mode:'固定地址', usage:'FMCS、历史库、维护站', count:'48', objectType:'服务器、工程站', capacityBasis:'按平台与维护终端数量统计', fixed:'FMCS-Server / HIST-FMCS-01 / ENG-FMCS-01', gateway:'10.20.210.1', gatewayNode:'核心三层交换机', reserve:'30%', expand:'按新增子系统与运维终端扩容', note:'平台区统一地址段' },{ zone:'公用工程控制区', type:'控制网段', id:'VLAN 220 / 10.20.220.0/23', mode:'固定地址', usage:'各子系统 PLC 与远程 IO', count:'120', objectType:'PLC、控制柜、远程 IO', capacityBasis:'按 6 个子系统控制点统计', fixed:'子系统PLC-01', gateway:'10.20.220.1', gatewayNode:'汇聚三层交换机', reserve:'40%', expand:'按新增工艺站点扩容', note:'可再细分子系统子网' },{ zone:'外部接口区', type:'接口网段', id:'VLAN 230 / 10.20.230.0/24', mode:'固定地址', usage:'BAS / 报表 / 告警接口', count:'20', objectType:'接口服务器、网关', capacityBasis:'按外部接口点位统计', fixed:'BAS-01', gateway:'10.20.230.1', gatewayNode:'工业防火墙内侧网关', reserve:'20%', expand:'按上层系统接口增加扩容', note:'通过 DMZ 受控开放' }],
          accessRecords:[{ object:'子系统PLC-01', type:'有线', scope:'动力站与洁净厂房', limit:'稳定优先', reason:'固定监控点', note:'百兆工业接入' },{ object:'ENG-FMCS-01', type:'有线', scope:'动力站与洁净厂房', limit:'仅授权窗口接入', reason:'工程维护与调试', note:'经堡垒机和监控区接入' }],
          techSelectionRecords:[{ name:'FMCS主干承载技术', category:'有线承载技术', technology:'光纤', scopeType:'通道', scopeTarget:'监控操作区 → 信息处理区', scopeNote:'用于中央控制室到各站点汇聚主干', goal:'满足站点分散部署下的稳定主干承载', reason:'动力站、洁净厂房与中央控制室之间距离较长，光纤主干更稳妥', alternative:'标准工业以太网', alternativeReason:'长距离主干链路更适合光纤而非电口主承载', constraint:'网络设计需明确主干与站点汇聚关系，工程设计需按光纤主干组织布线', confirmStatus:'业主已确认', note:'主干链路建议双路径组织' },{ name:'FMCS运维访问控制', category:'边界访问技术', technology:'堡垒机', scopeType:'对象', scopeTarget:'堡垒机 / 维护审计平台', scopeNote:'统一承接第三方维护访问', goal:'满足统一维护入口和会话审计要求', reason:'FMCS 多系统联调和第三方维护场景复杂，需集中纳管', alternative:'VPN', alternativeReason:'仅使用 VPN 无法完整覆盖审批与审计诉求', constraint:'工程设计需保留统一运维入口，远程维护不得绕过审计平台', confirmStatus:'业主已确认', note:'与工业防火墙协同使用' },{ name:'FMCS边界控制', category:'边界访问技术', technology:'工业防火墙', scopeType:'通道', scopeTarget:'接口区 → 监控操作区', scopeNote:'用于对接 BAS 与上层系统的受控开放', goal:'满足跨系统受控访问与边界审计', reason:'FMCS 需要与其他平台交互，但不应形成隐式互通', alternative:'VPN', alternativeReason:'VPN 不适合作为区域边界主控制设备', constraint:'网络拓扑需明确边界位置，工程设计需落实白名单和日志策略', confirmStatus:'业主已确认', note:'建议与 DMZ 规划同步考虑' },{ name:'重复地址互通转换', category:'边界访问技术', technology:'NAT', scopeType:'通道', scopeTarget:'公用工程控制区 → FMCS监控区', scopeNote:'用于处理不同子系统控制器使用重复地址但需统一接入 FMCS 的场景', goal:'满足重复 IP 子系统受控互通与地址隔离需求', reason:'公用工程子系统经常存在厂商默认地址重复，直接互通会产生冲突', alternative:'工业防火墙', alternativeReason:'工业防火墙可提供边界控制，但重复地址转换仍需 NAT 能力配合', constraint:'NAT 映射关系需纳入 IP 规划和运维台账，禁止现场临时口头约定', confirmStatus:'方案建议', note:'适用于多套 skid、成套设备或第三方子系统重复地址汇聚接入场景' }],
          selectionRecords:[{ object:'核心交换机-01', demand:'三层 / 千兆 / 高可靠', capability:'双上联 / ACL / 工业等级', result:'工业核心交换机', reason:'满足 FMCS 汇聚与隔离要求', note:'支持双核心堆叠' },{ object:'工业防火墙-01', demand:'DMZ / 边界控制 / 审计', capability:'白名单 / 日志 / NAT', result:'工业防火墙', reason:'对接 BAS 与上层系统需受控开放', note:'支持 DMZ 接口' },{ object:'接入交换机-01', demand:'工业级 / 光纤双上联', capability:'环网 / 工业防护', result:'工业接入交换机', reason:'满足站点现场接入与冗余需求', note:'支持站点侧环网' },{ object:'堡垒机 / 维护审计平台', demand:'统一维护入口与会话审计', capability:'审批 / 留痕 / 双因素认证', result:'运维审计平台', reason:'第三方维护与多系统联调需统一纳管', note:'维护访问统一由平台转发' }],
          deploymentRecords:[{ object:'FMCS-Server', location:'动力站与洁净厂房', install:'机柜', cabling:'光纤主干', requirement:'集中运维', note:'部署于中央机房虚拟化平台' },{ object:'工业防火墙-01', location:'动力站与洁净厂房', install:'机柜', cabling:'双上联光纤', requirement:'位于监控区与接口区边界', note:'与核心交换机同柜部署' },{ object:'接入交换机-01', location:'动力站与洁净厂房', install:'壁挂机柜', cabling:'现场屏蔽双绞线 + 光纤上联', requirement:'靠近各公用工程控制柜', note:'动力站与洁净区分散部署' }],
          linkRecords:[{ source:'子系统PLC-01', target:'接入交换机-01', scene:'FMCS汇聚监控', type:'电口', role:'接入链路', redundant:'否', sourceLocation:'动力站与洁净厂房', targetLocation:'动力站与洁净厂房', medium:'百兆电口', note:'子系统控制器接入' },{ source:'接入交换机-01', target:'汇聚交换机-01', scene:'FMCS汇聚监控', type:'光口', role:'骨干链路', redundant:'是', sourceLocation:'动力站与洁净厂房', targetLocation:'动力站与洁净厂房', medium:'千兆光纤', note:'双上联回汇聚' },{ source:'汇聚交换机-01', target:'核心交换机-01', scene:'FMCS汇聚监控', type:'光口', role:'骨干链路', redundant:'是', sourceLocation:'动力站与洁净厂房', targetLocation:'动力站与洁净厂房', medium:'万兆光纤', note:'机房汇聚到核心' },{ source:'FMCS-Server', target:'核心交换机-01', scene:'报警联动', type:'电口', role:'接入链路', redundant:'是', sourceLocation:'动力站与洁净厂房', targetLocation:'动力站与洁净厂房', medium:'千兆电口', note:'平台服务器双网口' },{ source:'ENG-FMCS-01', target:'核心交换机-01', scene:'工程维护', type:'电口', role:'管理链路', redundant:'否', sourceLocation:'动力站与洁净厂房', targetLocation:'动力站与洁净厂房', medium:'千兆电口', note:'维护站管理接入' },{ source:'汇聚交换机-01', target:'FMCS-Server', scene:'多站房监控汇聚', type:'光口', role:'骨干链路', redundant:'是', sourceLocation:'动力站与洁净厂房', targetLocation:'中央机房', medium:'千兆光纤', note:'站房汇聚数据统一回传至 FMCS 监控中心' }]
        },
        field: {
          projectRecords:[{ name:'现场设备控制网络项目', customer:'某装备制造客户', industry:'离散制造', scope:'单车间', goal:'新建', delivery:'应用概要 / 设计概要 / 网络拓扑 / IP 规划 / 现场实施说明 / 地址标识建议', owner:'自动化负责人', confirmStatus:'业主已确认' }],
          overviewRecords:[{ name:'焊装产线现场', space:'1 个车间 / 1 条产线', distribution:'集中部署', cross:'无', scale:'小型（12 个控制点、4 个操作位、3 面控制柜）', objectCount:'约 35 台现场与网络对象', keyCount:'PLC 2 / HMI 4 / 接入交换机 3 / 工程师终端 1', growth:'未来 3 年扩容约 20%', source:'现场盘点', existingNetwork:'新建独立控制网络', inheritance:'沿用现有 PLC / HMI 命名规则', type:'单车间', phase:'一次到位', category:'集中部署', note:'控制柜沿产线分布，线体长度约 80 米' }],
          sceneRecords:[{ name:'PLC与HMI交互', mode:'单线独立', source:'HMI-01', target:'PLC-01', purpose:'控制', medium:'有线', continuity:'高', traffic:'参数下发、状态显示与报警确认', interface:'HMI控制接口', protocol:'Profinet / 厂商协议', priority:'首期必须', note:'HMI 负责参数下发、状态显示与报警确认' },{ name:'维护笔记本接入', mode:'单线独立', source:'ENG-LAP-01', target:'PLC-01', purpose:'控制', medium:'有线', continuity:'中', traffic:'按需调试与诊断', interface:'维护调试口', protocol:'厂商维护协议', priority:'待业主确认', note:'仅在调试与故障处理窗口接入' }],
          assetRecords:[{ name:'PLC-01', type:'PLC', system:'现场控制系统', location:'焊装产线现场', level:'Level 1', status:'现有', access:'有线', criticality:'高', count:'2', planCount:'3', addressing:'固定地址', countSource:'现场盘点', protocol:'Profinet', traffic:'实时控制报文', note:'焊装主线控制 PLC' },{ name:'HMI-01', type:'HMI', system:'现场控制系统', location:'焊装产线现场', level:'Level 2', status:'现有', access:'有线', criticality:'中', count:'4', planCount:'6', addressing:'固定地址', countSource:'现场盘点', protocol:'HMI专用协议', traffic:'操作与告警交互', note:'焊装工位线边操作面板' },{ name:'接入交换机-01', type:'交换机', system:'现场设备网络', location:'焊装产线现场', level:'Level 2', status:'新增', access:'有线', criticality:'高', count:'3', planCount:'4', addressing:'固定地址', countSource:'设计图纸', protocol:'交换 / VLAN', traffic:'控制与维护流量汇聚', note:'焊装产线工业导轨交换机' },{ name:'ENG-LAP-01', type:'工程师站', system:'维护终端', location:'焊装产线现场', level:'Level 2', status:'现有', access:'有线', criticality:'中', count:'1', planCount:'2', addressing:'固定地址', countSource:'现场调研', protocol:'维护协议 / HTTPS', traffic:'按需维护流量', note:'焊装产线维护笔记本经授权后接入' }],
          secScenarioRecords:[{ name:'维护终端误接入控制网', type:'本地维护', scope:'ENG-LAP-01', remote:'本地', external:'设备厂家', note:'需限制维护口与授权时间' },{ name:'现场误插办公终端', type:'误接入', scope:'接入交换机-01', remote:'无', external:'无', note:'需端口标识和端口绑定' }],
          secConsequenceRecords:[{ name:'PLC-01', type:'停产', impact:'单产线停机', severity:'高', recovery:'需现场恢复与重新联机', note:'控制网异常会造成装配节拍中断' }],
          secExposureRecords:[{ name:'ENG-LAP-01', type:'本地访问', source:'本地维护 / 无跨区访问 / 设备厂家现场维护 / 按需', control:'授权窗口 + 台账登记', risk:'中', note:'维护口平时关闭' }],
          secBaselineRecords:[{ type:'网络隔离基线', object:'现场控制网', status:'新建独立网络', evidence:'当前维护口与地址策略未完全明确', gap:'缺少维护端口和地址规划定义', note:'需在原型中补齐维护接入逻辑' }],
          secLimitRecords:[{ name:'控制网接入限制', type:'访问限制', object:'PLC-01', required:'是', note:'禁止任何办公终端直接接入；控制网络只服务现场设备与授权维护；维护终端接入后需登记' }],
          secKeyRecords:[{ name:'维护接入口', type:'设备', reason:'ENG-LAP-01 ↔ PLC-01 关键受控点', focus:'授权窗口 / 端口启停 / 台账登记', priority:'中', note:'调试完成后立即关闭' }],
          envRecords:[{ topic:'现场环境', interference:'布线距离短、但需防油污与振动', install:'采用工业交换机与屏蔽双绞线', distance:'产线长度约 80 米', medium:'屏蔽双绞线', power:'控制柜供电', wireless:'不建议', note:'控制柜附近需走线槽' },{ topic:'维护环境', interference:'维护口存在误插风险', install:'维护口加标签并独立管理', distance:'维护笔记本仅在控制柜附近接入', medium:'维护跳线', power:'临时维护供电', wireless:'默认关闭', note:'维护结束后需立即断开' }],
          constraintRecords:[{ name:'现场实施', type:'停机窗口', required:'是', scope:'只能在夜班停机 2 小时内切换', existing:'控制柜布局既定不可调整', ops:'维护窗口内实施', acceptance:'现场调试记录与回退确认齐全', outage:'单次不超过 2 小时', owner:'自动化负责人 / 设备厂家', note:'设备安装位置需贴近控制柜' },{ name:'地址规划', type:'地址规划', required:'是', scope:'维护口与控制口需分离', existing:'产线设备命名沿用 PLC-01 / HMI-01', ops:'地址分配需纳入运维台账', acceptance:'地址表与现场标识一致', outage:'地址切换需现场确认', owner:'自动化负责人', note:'便于后续运维台账管理' }],
          principleRecords:[{ category:'区域划分思路', main:'优先按风险边界', scope:'焊装产线现场', basis:'控制网与维护接入分开控制', desc:'控制区内部保持简单，减少不必要互联', note:'维护口与控制口需物理或逻辑区分' },{ category:'网络分层思路', main:'优先按物理区域', scope:'焊装产线现场', basis:'单产线、单交换机接入', desc:'采用二层扁平结构，降低复杂度', note:'优先减少现场排障复杂度' },{ category:'地址分段思路', main:'优先按运维责任', scope:'焊装产线现场', basis:'控制设备固定地址、维护口单独管理', desc:'便于现场排障和后续扩展', note:'地址命名和标签需与控制柜一致' }],
          zoneRecords:[{ name:'现场控制区', type:'基础控制区', object:'PLC-01', main:'风险边界', support:'HMI 与维护终端', legacy:'尽量保留', level:'高', boundaryRole:'内部区域', scope:'焊装产线现场', note:'单产线控制对象归属同一区域' }],
          conduitRecords:[{ source:'现场控制区', target:'现场控制区', scene:'PLC与HMI交互', purpose:'控制', direction:'受限双向', medium:'有线', control:'受控开放', delay:'毫秒级', criticality:'高', note:'PLC 与 HMI 采用固定地址通信' },{ source:'现场控制区', target:'现场控制区', scene:'维护笔记本接入', purpose:'控制', direction:'受限双向', medium:'有线', control:'受控开放', delay:'普通', criticality:'中', note:'维护端口仅在授权时开放' }],
          interconnectRecords:[{ source:'现场控制区', target:'现场控制区', structure:'交换机内部转发', boundary:'无独立边界设备', dmz:'否', direct:'允许同区内部受控互通', control:'端口隔离 + 维护口启停', note:'单产线内部保持简单结构' }],
          topologyRecords:[{ object:'焊装产线控制网络', type:'星型', backbone:'单控制柜交换节点集中接入线边控制对象', access:'PLC、HMI 与维护口按控制域星型接入', scope:'焊装产线现场', basis:'单产线、距离较短、优先简化现场排障', tech:'标准工业以太网控制网络 + 受控维护口', note:'这里定义的是现场控制域的总体接入结构，不描述设备具体安装位置' }],
          layerRecords:[{ object:'焊装产线现场设备网络', mode:'二层', structure:'接入', scope:'单产线', policy:'二层直通，维护口受控启用', note:'结构简单，优先稳定性与可维护性' }],
          performanceRecords:[{ object:'PLC-01', service:'控制', delay:'毫秒级', bandwidth:'百兆', risk:'低', note:'控制报文量小但对时延敏感' },{ object:'ENG-LAP-01', service:'维护诊断', delay:'普通', bandwidth:'百兆', risk:'中', note:'维护流量不大，但不能影响控制链路稳定性' }],
          stabilityRecords:[{ object:'现场控制区', risk:'误操作', impact:'单产线', control:'本地隔离', maintain:'停机窗口', note:'维护口默认关闭' },{ object:'接入交换机-01', risk:'单点故障', impact:'单产线', control:'备件预留', maintain:'快速更换', note:'现场准备同型号备机' },{ object:'维护接入口', risk:'误插办公终端或长期未断开', impact:'单产线', control:'授权窗口 + 端口启停 + 台账登记', maintain:'维护结束立即复位', note:'维护接入需有人值守并留痕' }],
          redundancyRecords:[{ object:'接入交换机-01', type:'链路冗余', structure:'单上联', required:'否', switch:'故障后人工快速更换', note:'单产线场景不做冗余，采用快速更换策略' }],
          segRecords:[{ zone:'现场控制区', type:'控制网段', id:'VLAN 310 / 192.168.31.0/24', mode:'固定地址为主', usage:'PLC、HMI 与控制对象通信', count:'12', objectType:'PLC、HMI、控制对象', capacityBasis:'按现场控制设备数量统计', fixed:'PLC-01 / HMI-01', gateway:'192.168.31.1', gatewayNode:'接入交换机-01', reserve:'20%', expand:'按产线扩展预留', note:'控制对象独立网段' },{ zone:'现场维护接入区', type:'维护网段', id:'VLAN 311 / 192.168.31.128/27', mode:'动态+固定保留', usage:'维护笔记本与受控维护口通信', count:'8', objectType:'维护终端、调试笔记本', capacityBasis:'按维护窗口同时在线终端数量估算', fixed:'ENG-LAP-01 / 审计终端', gateway:'192.168.31.129', gatewayNode:'接入交换机-01', reserve:'20%', expand:'按维护终端增长预留', note:'默认关闭，仅在授权窗口启用' }],
          accessRecords:[{ object:'PLC-01', type:'有线', scope:'焊装产线现场', limit:'低时延', reason:'控制对象固定接入', note:'百兆电口接入' },{ object:'ENG-LAP-01', type:'有线', scope:'焊装产线现场', limit:'仅授权窗口接入', reason:'调试与故障处理', note:'维护口独立标识' }],
          techSelectionRecords:[{ name:'焊装产线控制主承载', category:'有线承载技术', technology:'标准工业以太网', scopeType:'区域', scopeTarget:'现场控制区', scopeNote:'用于 PLC、HMI 与接入交换机之间的现场控制通信', goal:'满足产线控制与线边操作的稳定通信需求', reason:'单产线距离较短、对象固定、工业以太网成熟易维护', alternative:'TSN', alternativeReason:'当前控制节拍和对象规模尚不足以支撑更复杂体系', constraint:'网络设计保持简单二层结构，工程设计中控制口与维护口需分离', confirmStatus:'业主已确认', note:'后续扩展可再评估更高确定性方案' },{ name:'焊装产线维护接入控制', category:'边界访问技术', technology:'工业防火墙', scopeType:'场景', scopeTarget:'维护笔记本接入', scopeNote:'用于维护接入场景的受控开放', goal:'满足现场维护接入受控和最小化影响', reason:'维护终端不应直接长期接入控制网，需要受控授权', alternative:'VPN', alternativeReason:'该场景以本地维护为主，不依赖远程通道', constraint:'维护口默认关闭，仅在授权窗口启用，并纳入台账管理', confirmStatus:'方案建议', note:'后续若引入远程维护再评估 VPN 或堡垒机' },{ name:'产线到车间汇聚上联承载', category:'有线承载技术', technology:'标准工业以太网', scopeType:'通道', scopeTarget:'现场控制区 → 车间监控区', scopeNote:'用于现场控制域向上汇聚到车间监控或维护边界', goal:'满足产线状态上送与维护边界受控接入', reason:'现场控制域需要向上汇聚但不应直接暴露给更高层', alternative:'光纤', alternativeReason:'当前单产线距离较短，上联仍以以太网结构为主', constraint:'上联口与维护口分离，现场控制区不得被上层直接无边界访问', confirmStatus:'方案建议', note:'可在车间级汇聚处设置受控边界节点' }],
          selectionRecords:[{ object:'接入交换机-01', demand:'工业级 / 百兆接入 / 千兆上联', capability:'工业防护 / DIN导轨 / VLAN', result:'工业接入交换机', reason:'满足现场安装与控制网络需求', note:'支持端口隔离与风暴抑制' },{ object:'维护接入口', demand:'端口隔离 / 标签标识 / 启停管理', capability:'端口启停 / VLAN / 台账对应', result:'受控维护口', reason:'维护终端需与控制链路分开管理', note:'维护口默认关闭，仅在授权窗口启用' }],
          deploymentRecords:[{ object:'接入交换机-01', location:'焊装产线现场', install:'DIN 导轨', cabling:'网线支线', requirement:'靠近控制柜', note:'安装在中部控制柜' },{ object:'ENG-LAP-01', location:'焊装产线现场', install:'临时接入', cabling:'维护跳线', requirement:'仅在维护窗口使用', note:'仅在维护窗口经审批后接入' },{ object:'维护接入口', location:'焊装产线现场', install:'控制柜面板或机柜内', cabling:'短跳线 + 标签标识', requirement:'与 PLC 正式控制口分离', note:'建议单独挂牌并纳入点检' }],
          linkRecords:[{ source:'PLC-01', target:'接入交换机-01', scene:'PLC与HMI交互', type:'电口', role:'接入链路', redundant:'否', sourceLocation:'焊装产线现场', targetLocation:'焊装产线现场', medium:'百兆电口', note:'PLC 主控制链路' },{ source:'HMI-01', target:'接入交换机-01', scene:'PLC与HMI交互', type:'电口', role:'接入链路', redundant:'否', sourceLocation:'焊装产线现场', targetLocation:'焊装产线现场', medium:'百兆电口', note:'HMI 线边操作链路' },{ source:'ENG-LAP-01', target:'接入交换机-01', scene:'维护笔记本接入', type:'电口', role:'管理链路', redundant:'否', sourceLocation:'焊装产线现场', targetLocation:'焊装产线现场', medium:'百兆电口', note:'维护窗口期间临时启用的授权链路' },{ source:'接入交换机-01', target:'车间汇聚交换机-01', scene:'产线状态上送', type:'电口', role:'上联链路', redundant:'否', sourceLocation:'焊装产线现场', targetLocation:'焊装车间', medium:'千兆电口', note:'现场控制域向车间级汇聚的上联链路' }]
        }
      };
      function applyCaseData(data) {
        const assign = (name, value) => { eval(name).splice(0, eval(name).length, ...JSON.parse(JSON.stringify(value || []))); };
        assign('projectRecords', data.projectRecords); assign('overviewRecords', data.overviewRecords); assign('sceneRecords', data.sceneRecords); assign('assetRecords', data.assetRecords); assign('secScenarioRecords', data.secScenarioRecords || [{ name:'待定义场景', type:'本地生产', scope:'', remote:'无', external:'无', note:'' }]); assign('secConsequenceRecords', data.secConsequenceRecords || [{ name:'待定义对象', type:'停产', impact:'', severity:'中', recovery:'', note:'' }]); assign('secExposureRecords', data.secExposureRecords || [{ name:'待定义暴露对象', type:'远程访问', source:'', control:'', risk:'中', note:'' }]); assign('secBaselineRecords', data.secBaselineRecords || [{ type:'身份认证', object:'', status:'未知', evidence:'', gap:'', note:'' }]); assign('secLimitRecords', data.secLimitRecords || [{ name:'待定义约束', type:'停机窗口', object:'', required:'是', note:'' }]); assign('secKeyRecords', data.secKeyRecords || [{ name:'', type:'设备', reason:'', focus:'', priority:'中', note:'' }]); assign('envRecords', data.envRecords || [{ topic:'', interference:'无明显干扰', install:'', distance:'10-100m', medium:'无特殊限制', power:'', wireless:'', note:'' }]); assign('constraintRecords', data.constraintRecords || [{ name:'待定义约束', type:'预算', required:'是', scope:'', existing:'', note:'' }]); assign('principleRecords', data.principleRecords || [{ category:'区域划分思路', main:'优先按风险边界', scope:'', basis:'', desc:'', note:'' }]); assign('zoneRecords', data.zoneRecords); assign('conduitRecords', data.conduitRecords); assign('interconnectRecords', data.interconnectRecords); assign('topologyRecords', data.topologyRecords || [cloneRecord(defaultRecords.topology)]); assign('layerRecords', data.layerRecords); assign('performanceRecords', data.performanceRecords); assign('stabilityRecords', data.stabilityRecords); assign('redundancyRecords', data.redundancyRecords); assign('segRecords', data.segRecords); assign('accessRecords', data.accessRecords); assign('selectionRecords', data.selectionRecords); assign('deploymentRecords', data.deploymentRecords); assign('linkRecords', data.linkRecords); assign('techSelectionRecords', data.techSelectionRecords || [cloneRecord(defaultRecords.techSelection)]); 
        activeProjectIndex=activeOverviewIndex=activeSceneIndex=activeAssetIndex=activeSecScenarioIndex=activeSecConsequenceIndex=activeSecExposureIndex=activeSecBaselineIndex=activeSecLimitIndex=activeSecKeyIndex=activeEnvIndex=activeConstraintIndex=activePrincipleIndex=activeZoneIndex=activeConduitIndex=activeInterconnectIndex=activeLayerIndex=activePerformanceIndex=activeStabilityIndex=activeRedundancyIndex=activeSegIndex=activeAccessIndex=activeSelectionIndex=activeDeploymentIndex=activeLinkIndex=0;
        renderProjectSummary(); bindProjectActions(); loadProjectRecord(0);
        renderOverviewSummary(); bindOverviewActions(); loadOverviewRecord(0);
        renderSceneSummary(); bindSceneActions(); loadSceneRecord(0);
        renderAssetSummary(); bindAssetActions(); loadAssetRecord(0);
        secScenarioApi.render(); secScenarioApi.bind(); secScenarioApi.load(0);
        secConsequenceApi.render(); secConsequenceApi.bind(); secConsequenceApi.load(0);
        secExposureApi.render(); secExposureApi.bind(); secExposureApi.load(0);
        secBaselineApi.render(); secBaselineApi.bind(); secBaselineApi.load(0);
        secLimitApi.render(); secLimitApi.bind(); secLimitApi.load(0);
        secKeyApi.render(); secKeyApi.bind(); secKeyApi.load(0);
        renderEnvSummary(); bindEnvActions(); loadEnvRecord(0);
        renderConstraintSummary(); bindConstraintActions(); loadConstraintRecord(0);
        renderPrincipleSummary(); bindPrincipleActions(); loadPrincipleRecord(0);
        renderZoneSummary(); bindZoneActions(); loadZoneRecord(0);
        renderConduitSummary(); bindConduitActions(); loadConduitRecord(0);
        renderInterconnectSummary(); bindInterconnectActions(); loadInterconnectRecord(0);
        renderTopologySummary(); bindTopologyActions(); loadTopologyRecord(0);
        renderLayerSummary(); bindLayerActions(); loadLayerRecord(0);
        renderPerformanceSummary(); bindPerformanceActions(); loadPerformanceRecord(0);
        renderStabilitySummary(); bindStabilityActions(); loadStabilityRecord(0);
        renderRedundancySummary(); bindRedundancyActions(); loadRedundancyRecord(0);
        renderSegSummary(); bindSegActions(); loadSegRecord(0);
        renderAccessSummary(); bindAccessActions(); loadAccessRecord(0);
        renderSelectionSummary(); bindSelectionActions(); loadSelectionRecord(0);
        renderTechSelectionSummary(); bindTechSelectionActions(); loadTechSelectionRecord(0);
        renderDeploymentSummary(); bindDeploymentActions(); loadDeploymentRecord(0);
        renderLinkSummary(); bindLinkActions(); loadLinkRecord(0);
        refreshLinkedSelects();
        refreshAllDerivedViews();
      }

      function useCaseAsTemplate(caseKey, data) {
        applyCaseData(data);
        const project = projectRecords[0] || {};
        if (project && project.name) project.name = `${project.name}-模板副本`;
        renderProjectSummary(); bindProjectActions(); loadProjectRecord(0);
        refreshAllDerivedViews();
        syncProjectStorageName();
        setProjectStorageStatus(`已基于 ${caseKey} 模板创建当前项目，可继续修改后另存。`);
      }

      function confirmAndApplyCase(caseKey, data, mode = 'load') {
        const actionText = mode === 'template' ? '作为新项目模板' : '加载案例数据';
        const confirmed = window.confirm(`确认${actionText}：${caseKey}？`);
        if (!confirmed) return;
        if (mode === 'template') {
          useCaseAsTemplate(caseKey, data);
          window.alert(`已完成：${caseKey} 已作为新项目模板载入。`);
          return;
        }
        applyCaseData(data);
        syncProjectStorageName();
        setProjectStorageStatus(`已加载案例：${caseKey}。可继续检查各页面和成果输出。`);
        window.alert(`已完成：${caseKey} 案例数据已载入。`);
      }

      document.getElementById('load-case-mes')?.addEventListener('click',()=>confirmAndApplyCase('白色家电 / MES系统', caseLibrary.mes, 'load'));
      document.getElementById('load-case-fmcs')?.addEventListener('click',()=>confirmAndApplyCase('半导体工厂 / FMCS系统', caseLibrary.fmcs, 'load'));
      document.getElementById('load-case-field')?.addEventListener('click',()=>confirmAndApplyCase('汽车焊装产线 / 现场设备网络', caseLibrary.field, 'load'));
      document.getElementById('use-case-mes')?.addEventListener('click',()=>confirmAndApplyCase('白色家电 / MES系统', caseLibrary.mes, 'template'));
      document.getElementById('use-case-fmcs')?.addEventListener('click',()=>confirmAndApplyCase('半导体工厂 / FMCS系统', caseLibrary.fmcs, 'template'));
      document.getElementById('use-case-field')?.addEventListener('click',()=>confirmAndApplyCase('汽车焊装产线 / 现场设备网络', caseLibrary.field, 'template'));
      document.getElementById('download-app-md')?.addEventListener('click', () => downloadMarkdown('应用概要.md', buildAppMarkdown(), 'download-app-status'));
      document.getElementById('download-design-md')?.addEventListener('click', () => downloadMarkdown('设计概要.md', buildDesignMarkdown(), 'download-design-status'));
      document.getElementById('download-ip-md')?.addEventListener('click', () => downloadMarkdown('IP规划.md', buildIpMarkdown(), 'download-ip-status'));

      const segFixedHelper = document.getElementById('seg-fixed-helper');
      const segFixedAddBtn = document.getElementById('seg-fixed-add-btn');
      if (segFixedAddBtn) segFixedAddBtn.onclick = () => {
        const helperValue = segFixedHelper ? segFixedHelper.value : '';
        const fixedField = document.getElementById('seg-field-fixed');
        if (!helperValue || !fixedField) return;
        const existing = fixedField.value.split('/').map((item) => item.trim()).filter(Boolean);
        if (!existing.includes(helperValue)) existing.push(helperValue);
        fixedField.value = existing.join(' / ');
        if (typeof activeSegIndex !== 'undefined' && segRecords[activeSegIndex]) segRecords[activeSegIndex].fixed = fixedField.value;
        renderSegSummary(); bindSegActions();
      };

      function validValue(value) {
        const text = String(value || '').trim();
        return text !== '' && !text.startsWith('待定义');
      }
      function firstValidText(records, key) {
        const record = (records || []).find((item) => validValue(item[key]));
        return record ? String(record[key]).trim() : '';
      }
      function joinValid(records, formatter) {
        return (records || []).map(formatter).filter((item) => item && String(item).trim() !== '').join('；');
      }
      function cleanJoinText(value, fallback = '待补充') {
        const text = String(value || '').replace(/；；+/g, '；').replace(/^；|；$/g, '').trim();
        return text || fallback;
      }
      function formalValue(value, fallback = '待补充') {
        return validValue(value) ? String(value).trim() : fallback;
      }
      function formalJoined(records, formatter, fallback = '待补充') {
        const text = joinValid(records, formatter);
        return text || fallback;
      }
      function formatFormalList(items, fallback = '待补充') {
        const normalized = (items || []).map((item) => String(item || '').trim()).filter(Boolean);
        return normalized.length ? normalized.map((item) => `- ${item}`).join('\n') : `- ${fallback}`;
      }



      function markdownToHtml(markdown) {
        const lines = String(markdown || '').split('\n');
        const html = [];
        let inList = false;
        for (const rawLine of lines) {
          const line = rawLine.trim();
          if (!line) {
            if (inList) {
              html.push('</ul>');
              inList = false;
            }
            continue;
          }
          if (line.startsWith('### ')) {
            if (inList) { html.push('</ul>'); inList = false; }
            html.push(`<h3>${line.slice(4)}</h3>`);
          } else if (line.startsWith('## ')) {
            if (inList) { html.push('</ul>'); inList = false; }
            html.push(`<h2>${line.slice(3)}</h2>`);
          } else if (line.startsWith('# ')) {
            if (inList) { html.push('</ul>'); inList = false; }
            html.push(`<h1>${line.slice(2)}</h1>`);
          } else if (line.startsWith('- ')) {
            if (!inList) {
              html.push('<ul>');
              inList = true;
            }
            html.push(`<li>${line.slice(2)}</li>`);
          } else {
            if (inList) {
              html.push('</ul>');
              inList = false;
            }
            html.push(`<p>${line}</p>`);
          }
        }
        if (inList) html.push('</ul>');
        return html.join('');
      }
      function setDownloadStatus(targetId, message) {
        const node = document.getElementById(targetId);
        if (node) node.textContent = message;
      }

      function downloadMarkdown(filename, content, statusId) {
        const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        setDownloadStatus(statusId, `已开始下载：${filename}`);
        setTimeout(() => { URL.revokeObjectURL(url); link.remove(); }, 100);
      }

      function renderIpTablePreview() {
        const target = document.getElementById('output-ip-preview');
        if (!target) return;
        const hasMeaningfulSeg = segRecords.some((r) => ['zone','id','gateway','gatewayNode','fixed','usage','count','reserve','expand','note'].some((key) => validValue(r[key])));
        const previewSegs = hasMeaningfulSeg ? segRecords.filter((r) => ['zone','id','gateway','gatewayNode','fixed','usage','count','reserve','expand','note'].some((key) => validValue(r[key]))) : [
          {
            zone: '控制区',
            id: 'VLAN 130 / 192.168.130.0/24',
            gateway: '192.168.130.1',
            gatewayNode: '控制区三层交换机',
            fixed: 'PLC / HMI / 工程师站',
            mode: '固定地址',
            usage: '控制通信与设备管理',
            count: '48',
            reserve: '20%',
            expand: '按产线工位扩容',
            note: '关键控制对象独立网段'
          },
          {
            zone: '信息处理区',
            id: 'VLAN 110 / 192.168.110.0/24',
            gateway: '192.168.110.1',
            gatewayNode: '核心三层交换机',
            fixed: 'MES / 历史库 / 管理终端',
            mode: '固定+动态',
            usage: '应用服务与管理访问',
            count: '40',
            reserve: '20%',
            expand: '按服务器与终端数量扩容',
            note: '与控制区通过边界设备隔离'
          }
        ];
        const layerText = formalValue(joinValid(layerRecords, (item) => validValue(item.structure) ? item.structure : ''), '核心 / 汇聚 / 接入');
        const rows = previewSegs.map((r) => {
          const idText = r.id || '';
          const parts = idText.split('/');
          const vlanText = parts[0] ? parts[0].trim() : '待确认';
          const subnetText = parts.length > 1 ? parts.slice(1).join('/').trim() : '待确认';
          const dynamicText = validValue(r.mode) ? (r.mode.includes('固定') ? '固定地址为主，动态地址按接入终端和维护终端预留' : r.mode) : '待确认';
          const rangeText = subnetText || '待确认';
          const basisText = `${r.objectType ? '对象类型:' + r.objectType + ' / ' : ''}${r.capacityBasis ? '容量依据:' + r.capacityBasis : ''}` || '待确认';
          const accessText = joinValid(conduitRecords, (item) => validValue(item.control) && item.source === r.zone ? (item.target || '') + ':' + item.control : '') || (r.zone === '控制区' ? '仅允许受控访问' : '经边界设备受控开放');
          return '<tr>' +
            '<td>' + formalValue(r.zone) + '</td>' +
            '<td>' + layerText + '</td>' +
            '<td>' + vlanText + '</td>' +
            '<td>' + subnetText + '</td>' +
            '<td>' + formalValue(r.gateway) + '</td>' +
            '<td>' + formalValue(r.gatewayNode) + '</td>' +
            '<td>' + rangeText + '</td>' +
            '<td>' + formalValue(r.fixed) + '</td>' +
            '<td>' + dynamicText + '</td>' +
            '<td>' + formalValue(r.usage) + '</td>' +
            '<td>' + formalValue(r.count) + '</td>' +
            '<td>' + formalValue(r.reserve) + '</td>' +
            '<td>' + formalValue(r.expand) + '</td>' +
            '<td>' + basisText + '</td>' +
            '<td>' + accessText + '</td>' +
            '<td>' + formalValue(r.note) + '</td>' +
            '</tr>';
        }).join('');
        const natText = formalJoined(techSelectionRecords, (r) => validValue(r.technology) && r.technology === 'NAT' ? `${r.scopeTarget || r.name || ''}${r.goal ? ' / 目标:' + r.goal : ''}${r.constraint ? ' / 约束:' + r.constraint : ''}` : '', '当前未定义 NAT 或地址转换关系');
        const pendingItems = [
          joinValid(segRecords, (r) => !validValue(r.id) ? `${r.zone || '未命名区域'}缺少 VLAN / 子网标识` : ''),
          joinValid(segRecords, (r) => !validValue(r.gateway) ? `${r.zone || '未命名区域'}缺少网关地址` : ''),
          joinValid(segRecords, (r) => !validValue(r.count) ? `${r.zone || '未命名区域'}缺少容量数量依据` : ''),
          joinValid(constraintRecords, (r) => validValue(r.name) && !validValue(r.existing) ? `${r.name} 尚未明确现网继承规则` : '')
        ].filter(Boolean).join('；');
        target.innerHTML = '<div class="doc-preview"><h2>IP规划表</h2><p>以下表格根据当前地址分段结果自动整理，可直接用于实施讨论、方案交底与交付整理。</p><div class="table-wrap"><table><thead><tr><th>区域名称</th><th>网络层级</th><th>VLAN</th><th>子网 / 掩码</th><th>网关地址</th><th>网关位置</th><th>地址范围</th><th>固定地址对象</th><th>动态地址策略</th><th>地址用途</th><th>预计数量</th><th>预留</th><th>扩展依据</th><th>容量依据</th><th>访问控制要求</th><th>备注</th></tr></thead><tbody>' + rows + '</tbody></table></div><h3>规划说明</h3><p>规划结果优先依据区域边界、对象类型、运维边界和未来扩容要求进行分段；对于尚未补齐的网关、容量或继承规则，建议在实施前完成最终确认。</p><h3>NAT / 地址转换关系</h3><p>' + natText + '</p><h3>待确认项</h3><p>' + (pendingItems || '当前关键地址规划字段已满足表格输出要求。') + '</p></div>';
      }

      function renderDocPreviews() {
        const appPreview = document.getElementById('output-app-preview');
        const designPreview = document.getElementById('output-design-preview');
        if (appPreview) appPreview.innerHTML = markdownToHtml(buildAppMarkdown());
        if (designPreview) designPreview.innerHTML = markdownToHtml(buildDesignMarkdown());
      }

      function renderOutputTrace() {
        const setText = (id, value) => {
          const node = document.getElementById(id);
          if (node) node.textContent = value;
        };
        setText('output-app-trace', `主要来源：项目目标、范围界定、业务流程、设备归属、安全需求、环境条件、实施约束。当前引用重点：${joinValid(projectRecords, (r) => validValue(r.name) ? r.name : '') || '未定义项目'}；${joinValid(sceneRecords, (r) => validValue(r.name) ? r.name : '') || '未定义业务场景'}。`);
        setText('output-design-trace', `主要来源：设计原则、架构划分、技术选择、网络设计、工程设计。当前引用重点：${joinValid(principleRecords, (r) => validValue(r.main) ? r.main : '') || '未定义设计原则'}；${joinValid(zoneRecords, (r) => validValue(r.name) ? r.name : '') || '未定义区域结果'}；${joinValid(techSelectionRecords, (r) => validValue(r.technology) ? `${r.scopeTarget || '未绑定对象'} / ${r.technology}` : '') || '未定义技术选择'}；${joinValid(segRecords, (r) => validValue(r.id) ? r.id : '') || '未定义地址分段'}。`);
        setText('output-topo-trace', `主要来源：架构划分、技术选择、拓扑设计、网络分层、冗余设计与工程落地信息。当前引用重点：${joinValid(topologyRecords, (r) => validValue(r.object) ? r.object : '') || '未定义拓扑对象'}；${joinValid(zoneRecords, (r) => validValue(r.name) ? r.name : '') || '未定义区域'}；${joinValid(linkRecords, (r) => validValue(r.source) || validValue(r.target) ? `${r.source || ''}→${r.target || ''}` : '') || '未定义链路'}。`);
        setText('output-ip-trace', `主要来源：区域划分、地址分段、设计原则、接入限制、实施约束。当前引用重点：${joinValid(segRecords, (r) => validValue(r.zone) ? `${r.zone || ''}/${r.id || ''}` : '') || '未定义分段'}；${joinValid(constraintRecords, (r) => validValue(r.name) ? `${r.name || ''}${r.scope ? ' / ' + r.scope : ''}` : '') || '未定义实施约束'}。`);
      }

      function getGapChecks() {
        return [
          { key: 'project.name', label: '项目名称', outputs: ['应用概要', '设计概要', '网络拓扑', 'IP规划'], page: '1. 项目目标', ok: validValue(firstValidText(projectRecords, 'name')), note: '项目级输出标题与背景依赖该字段。' },
          { key: 'project.customer', label: '客户名称', outputs: ['应用概要', '设计概要'], page: '1. 项目目标', ok: validValue(firstValidText(projectRecords, 'customer')), note: '客户信息影响项目背景与交付表达。' },
          { key: 'overview.name', label: '范围界定', outputs: ['应用概要', '网络拓扑', 'IP规划'], page: '2. 范围界定', ok: validValue(firstValidText(overviewRecords, 'name')), note: '用于描述建设范围和拓扑覆盖边界。' },
          { key: 'scene.name', label: '业务场景', outputs: ['应用概要', '设计概要', '网络拓扑'], page: '3. 业务流程', ok: validValue(firstValidText(sceneRecords, 'name')), note: '业务场景是设计推导的核心输入。' },
          { key: 'asset.name', label: '关键对象', outputs: ['应用概要', '设计概要', '网络拓扑', 'IP规划'], page: '4. 设备归属', ok: validValue(firstValidText(assetRecords, 'name')), note: '对象池缺失会导致设计和输出都变空。' },
          { key: 'security.scenario', label: '安全场景', outputs: ['应用概要', '设计概要'], page: '05. 安全需求', ok: validValue(firstValidText(secScenarioRecords, 'name')), note: '安全背景和设计依据会明显不完整。' },
          { key: 'env.topic', label: '环境条件', outputs: ['应用概要', '设计概要'], page: '6. 环境条件', ok: validValue(firstValidText(envRecords, 'topic')), note: '环境条件影响设计合理性说明。' },
          { key: 'constraint.name', label: '实施约束', outputs: ['应用概要', '设计概要', 'IP规划'], page: '7. 实施约束', ok: validValue(firstValidText(constraintRecords, 'name')), note: '实施与地址规划通常需要引用约束条件。' },
          { key: 'principle.main', label: '设计原则', outputs: ['设计概要', 'IP规划', '网络拓扑'], page: '8. 设计原则', ok: validValue(firstValidText(principleRecords, 'main')), note: '没有设计原则会削弱设计结论的解释性。' },
          { key: 'zone.name', label: '区域划分结果', outputs: ['设计概要', '网络拓扑', 'IP规划'], page: '09.1 区域划分', ok: validValue(firstValidText(zoneRecords, 'name')), note: 'Zone 是架构划分与地址规划的基础。' },
          { key: 'conduit.source', label: '通道划分结果', outputs: ['设计概要', '网络拓扑', 'IP规划'], page: '9.2 通道划分', ok: validValue(firstValidText(conduitRecords, 'source')), note: 'Conduit 用于描述互联与访问控制。' },
          { key: 'layer.structure', label: '网络分层结构', outputs: ['设计概要', '网络拓扑', 'IP规划'], page: '10.1 网络分层', ok: validValue(firstValidText(layerRecords, 'structure')), note: '分层结构决定拓扑与地址规划的表达。' },
          { key: 'seg.id', label: '地址分段结果', outputs: ['设计概要', 'IP规划'], page: '10.5 地址分段', ok: validValue(firstValidText(segRecords, 'id')), note: 'IP 规划依赖 VLAN / 子网 / 网关信息。' },
          { key: 'access.object', label: '接入方式结果', outputs: ['设计概要', '网络拓扑'], page: '12.1 接入方式', ok: validValue(firstValidText(accessRecords, 'object')), note: '工程设计与拓扑工程化表达依赖接入结果。' },
          { key: 'selection.object', label: '设备选型结果', outputs: ['设计概要', '网络拓扑'], page: '12.2 设备选型', ok: validValue(firstValidText(selectionRecords, 'object')), note: '关键设备的图示与说明依赖选型结果。' },
          { key: 'deployment.object', label: '部署设计结果', outputs: ['设计概要', '网络拓扑'], page: '11.3 部署设计', ok: validValue(firstValidText(deploymentRecords, 'object')), note: '部署要求影响工程交付与拓扑表达。' }
        ];
      }
      function renderGapSummary() {
        const target = document.getElementById('gap-summary-body');
        if (!target) return;
        const gaps = getGapChecks().filter((item) => !item.ok);
        if (!gaps.length) {
          target.innerHTML = '<tr><td colspan="4">当前关键字段已满足四类成果输出的最小闭环要求。</td></tr>';
          return;
        }
        target.innerHTML = gaps.map((item) => `<tr><td>${item.label}</td><td>${item.outputs.join(' / ')}</td><td>${item.page}</td><td>${item.note}</td></tr>`).join('');
      }
      function buildCommonOutputContext() {
        return {
          project: projectRecords[0] || {},
          overviewText: joinValid(overviewRecords, (r) => validValue(r.name) || validValue(r.space) ? `${r.name || ''}${r.space ? '，' + r.space : ''}` : ''),
          deploymentText: joinValid(overviewRecords, (r) => validValue(r.distribution) || validValue(r.cross) ? `${r.distribution || ''}${r.cross ? ' / ' + r.cross : ''}` : ''),
          scaleText: joinValid(overviewRecords, (r) => validValue(r.scale) ? r.scale : ''),
          sceneText: joinValid(sceneRecords, (r) => validValue(r.name) ? `${r.name}${r.note ? '：' + r.note : ''}` : ''),
          relationText: joinValid(sceneRecords, (r) => validValue(r.source) || validValue(r.target) ? `${r.source || ''} → ${r.target || ''}${r.purpose ? '（' + r.purpose + '）' : ''}` : ''),
          objectText: joinValid(assetRecords, (r) => validValue(r.name) ? `${r.name}（${r.type || ''}${r.system ? ' / ' + r.system : ''}）` : ''),
          levelText: joinValid(assetRecords, (r) => validValue(r.name) ? `${r.name} -> ${r.level || ''}` : ''),
          securitySummary: joinValid(secScenarioRecords, (r) => validValue(r.name) ? `${r.name}${r.type ? ' / 类型:' + r.type : ''}${r.scope ? ' / 范围:' + r.scope : ''}${r.remote ? ' / 远程:' + r.remote : ''}${r.external ? ' / 外联:' + r.external : ''}${r.note ? ' / ' + r.note : ''}` : ''),
          exposureSummary: joinValid(secExposureRecords, (r) => validValue(r.name) ? `${r.name}${r.type ? ' / 暴露类型:' + r.type : ''}${r.source ? ' / 来源:' + r.source : ''}${r.control ? ' / 现控:' + r.control : ''}${r.risk ? ' / 风险:' + r.risk : ''}${r.note ? ' / ' + r.note : ''}` : ''),
          envSummary: joinValid(envRecords, (r) => validValue(r.topic) ? `${r.topic}${r.interference ? ' / 干扰:' + r.interference : ''}${r.install ? ' / 安装:' + r.install : ''}${r.distance ? ' / 距离:' + r.distance : ''}${r.medium ? ' / 介质:' + r.medium : ''}${r.power ? ' / 供电:' + r.power : ''}${r.wireless ? ' / 无线:' + r.wireless : ''}${r.note ? ' / ' + r.note : ''}` : ''),
          constraintSummary: joinValid(constraintRecords, (r) => validValue(r.name) ? `${r.name}${r.type ? ' / 类型:' + r.type : ''}${r.required ? ' / 必须:' + r.required : ''}${r.scope ? ' / 范围:' + r.scope : ''}${r.existing ? ' / 继承:' + r.existing : ''}${r.ops ? ' / 运维:' + r.ops : ''}${r.acceptance ? ' / 验收:' + r.acceptance : ''}${r.outage ? ' / 窗口:' + r.outage : ''}${r.owner ? ' / 责任方:' + r.owner : ''}${r.note ? ' / 说明:' + r.note : ''}` : ''),
          summaryText: joinValid(projectRecords, (r) => validValue(r.goal) || validValue(r.scope) ? `${r.goal || ''} / ${r.scope || ''}${r.owner ? ' / 业主确认人:' + r.owner : ''}${r.confirmStatus ? ' / 状态:' + r.confirmStatus : ''}` : ''),
          focusText: joinValid(zoneRecords, (r) => validValue(r.name) ? `${r.name}${r.main ? ' / 依据:' + r.main : ''}${r.support ? ' / 支撑:' + r.support : ''}${r.legacy ? ' / 现网处理:' + r.legacy : ''}` : ''),
          systemSummary: joinValid(assetRecords, (r) => validValue(r.system) ? `${r.system}${r.name ? ' / 关键对象:' + r.name : ''}${r.count ? ' / 当前数量:' + r.count : ''}${r.planCount ? ' / 规划数量:' + r.planCount : ''}` : ''),
          keyConstraintList: joinValid(constraintRecords, (r) => validValue(r.name) ? `- ${r.name}${r.scope ? '：' + r.scope : ''}${r.existing ? ' / 继承:' + r.existing : ''}${r.ops ? ' / 运维:' + r.ops : ''}${r.acceptance ? ' / 验收:' + r.acceptance : ''}` : '', '\n')
        };
      }
      function buildAppSectionBackground(ctx) {
        return `## 1. 项目背景与建设目标
项目名称：${formalValue(ctx.project.name)}
客户名称：${formalValue(ctx.project.customer)}
所属行业：${formalValue(ctx.project.industry)}
建设范围：${formalValue(ctx.project.scope)}
建设目标：${formalValue(ctx.project.goal)}
期望交付：${formalValue(ctx.project.delivery)}
项目确认状态：${formalValue(ctx.project.confirmStatus)}

本项目面向 ${formalValue(ctx.project.customer)} 的 ${formalValue(ctx.project.industry)} 场景，建设重点为 ${cleanJoinText([ctx.overviewText, ctx.sceneText].filter(Boolean).join('；'))}。项目目标不是单纯形成网络连接关系，而是在既有业务边界、对象规模、安全要求与实施约束条件下，形成可实施、可扩展、可运维的工业网络规划与设计成果。`;
      }
      function buildAppSectionOverview(ctx) {
        return `## 2. 建设范围与业务概况
范围界定：${formalValue(ctx.overviewText)}
部署特征：${formalValue(ctx.deploymentText)}
规模特征：${formalValue(ctx.scaleText)}
业务场景：${formalValue(ctx.sceneText)}
系统关联：${formalValue(ctx.relationText)}

从项目边界看，本项目覆盖对象包括 ${formalValue(ctx.objectText)}，涉及 ${formalValue(ctx.levelText)}。整体业务具有 ${cleanJoinText([ctx.sceneText, ctx.relationText].filter(Boolean).join('；'))} 的特点，因此后续设计需要同时关注跨层业务协同、对象接入边界、维护路径和扩展余量。`;
      }
      function buildAppSectionAssets(ctx) {
        return `## 3. 关键对象与系统构成
关键对象：${formalValue(ctx.objectText)}
层级分布：${formalValue(ctx.levelText)}
系统构成：${formalValue(ctx.systemSummary)}

从当前调研结果看，项目的关键对象已经覆盖业务系统、监控系统、控制系统、工程维护终端及相关网络对象。后续设计需要围绕这些对象建立清晰的区域归属、连接关系、地址规划和实施边界，避免出现对象接入方式不清、层级归属不明或边界控制缺失的情况。`;
      }
      function buildAppSectionSecurity(ctx) {
        return `## 4. 安全与实施约束
安全需求：${formalValue(ctx.securitySummary)}
暴露面与访问控制：${formalValue(ctx.exposureSummary)}
环境条件：${formalValue(ctx.envSummary)}
实施约束：${formalValue(ctx.constraintSummary)}

本项目的设计边界不仅来自业务需求，也来自安全与实施条件约束。后续设计需确保跨区访问受控、关键对象可审计、环境条件可满足、现网继承关系清晰，同时在停机窗口、第三方协同、扩容预留和维护组织方式上具备可执行性。`;
      }
      function buildAppSectionSummary(ctx) {
        return `## 5. 项目判断与设计关注重点
项目总体判断：${formalValue(ctx.summaryText)}
重点关注事项：${formalValue(ctx.focusText)}
关键约束清单：${formalValue(ctx.keyConstraintList)}

综合当前信息，本项目的设计重点不在单一设备选型，而在于把业务协同关系、区域边界、对象接入、总体网络结构、实施约束和后续扩展要求统一收敛到一套完整方案中，为后续设计概要、网络拓扑和 IP 规划提供一致输入。`;
      }
      function buildAppSectionActions(ctx) {
        const directRequirements = formatFormalList([
          '明确网络总体拓扑、分层关系与区域边界，避免业务路径和结构路径脱节',
          '明确关键对象的接入方式、部署位置、边界控制与维护路径',
          '明确地址分段原则、容量依据、网关位置及扩容预留策略',
          '明确现网继承、实施窗口、第三方协同和上线切换要求'
        ]);
        const nextActions = formatFormalList([
          '完成技术选择与网络设计收敛，形成结构性方案结论',
          '完成工程设计落实，形成对象级接入、选型、部署和连接关系说明',
          '输出设计概要、网络拓扑和 IP 规划成果，并进行一致性校核'
        ]);
        return `## 6. 后续设计要求
后续设计要求：
${directRequirements}

## 7. 建议的下一步工作
建议工作项：
${nextActions}`;
      }
      function buildAppSectionOverview(ctx) {
        return `## 2. 现场与业务概况
范围界定：${formalValue(ctx.overviewText)}
现网基础与继承约束：${formalJoined(overviewRecords, (r) => validValue(r.existingNetwork) || validValue(r.inheritance) ? `${r.name || ''}${r.existingNetwork ? ' / 现网:' + r.existingNetwork : ''}${r.inheritance ? ' / 继承:' + r.inheritance : ''}` : '')}
部署特征：${formalValue(ctx.deploymentText)}
总体规模：${formalValue(ctx.scaleText, '待补充')}${joinValid(overviewRecords, (r) => validValue(r.objectCount) ? ' / 对象总量:' + r.objectCount : '') || ''}${joinValid(overviewRecords, (r) => validValue(r.keyCount) ? ' / 关键设备规模:' + r.keyCount : '') || ''}${joinValid(overviewRecords, (r) => validValue(r.growth) ? ' / 扩容比例:' + r.growth : '') || ''}
实施阶段：${formalJoined(overviewRecords, (r) => validValue(r.phase) ? `${r.name || ''}${r.phase ? ' / ' + r.phase : ''}` : '')}
业务场景：${formalValue(ctx.sceneText)}
关键业务关系：${formalValue(ctx.relationText)}
接口与通信特征：${formalJoined(sceneRecords, (r) => validValue(r.name) && (validValue(r.traffic) || validValue(r.interface) || validValue(r.protocol)) ? `${r.name}${r.interface ? ' / 接口:' + r.interface : ''}${r.protocol ? ' / 协议:' + r.protocol : ''}${r.traffic ? ' / 特征:' + r.traffic : ''}` : '')}`;
      }
      function buildAppSectionAssets(ctx) {
        return `## 3. 系统与对象基础
关键系统与对象：${formalValue(ctx.objectText)}
ISA-95 层级归属：${formalValue(ctx.levelText)}
部署位置：${formalJoined(assetRecords, (r) => validValue(r.name) ? `${r.name} @ ${r.location || ''}` : '')}
对象数量基础：${formalJoined(assetRecords, (r) => validValue(r.name) && (validValue(r.count) || validValue(r.planCount)) ? `${r.name}${r.count ? ' / 当前 ' + r.count : ''}${r.planCount ? ' / 规划 ' + r.planCount : ''}${r.countSource ? ' / 来源 ' + r.countSource : ''}` : '')}
协议与流量特征：${formalJoined(assetRecords, (r) => validValue(r.name) && (validValue(r.protocol) || validValue(r.traffic)) ? `${r.name}${r.protocol ? ' / 协议 ' + r.protocol : ''}${r.traffic ? ' / 特征 ' + r.traffic : ''}` : '')}
系统划分摘要：${formalValue(ctx.systemSummary)}`;
      }
      function buildAppSectionSecurity(ctx) {
        return `## 4. 安全需求与实施背景
安全场景：${formalValue(ctx.securitySummary)}
暴露面与远程接入：${formalValue(ctx.exposureSummary)}
环境条件影响：${formalValue(ctx.envSummary)}
实施约束：${formalValue(ctx.constraintSummary)}
运维与验收边界：${cleanJoinText(formalJoined(constraintRecords, (r) => validValue(r.ops) || validValue(r.acceptance) ? `${r.name || ''}${r.ops ? ' / 运维:' + r.ops : ''}${r.acceptance ? ' / 验收:' + r.acceptance : ''}` : ''))}`;
      }
      function buildAppSectionSummary(ctx) {
        return `## 5. 应用特征总结
项目概括：${formalValue(ctx.summaryText)}
核心业务：${formalJoined(sceneRecords, (r) => validValue(r.name) ? r.name : '')}
设计关注方向：${cleanJoinText(formalValue([ctx.focusText, formalJoined(conduitRecords, (r) => validValue(r.control) ? `${r.source || ''}→${r.target || ''} / ${r.control}${r.direction ? ' / 方向:' + r.direction : ''}${r.medium ? ' / 介质:' + r.medium : ''}` : '')].filter((item) => validValue(item)).join('；')))}`;
      }
      function buildAppSectionActions(ctx) {
        const directRequirements = formatFormalList([
          '区域隔离要求：明确哪些区域必须物理或逻辑隔离，哪些路径可以受控开放',
          '连续性要求：明确哪些业务链路必须保障连续性、冗余性和故障可恢复性',
          '地址要求：明确哪些系统对象需要固定地址、专用网段或独立维护入口',
          '实施条件：明确现网继承规则、停机窗口、运维模式和验收口径是否已满足实施条件'
        ]);
        const nextActions = formatFormalList([
          '区域与通道：明确区域边界与关键通道的受控开放策略',
          '接入与部署：明确关键对象的接入、部署、冗余与维护路径',
          '地址规划：明确地址分段、扩容余量与实施切换方式',
          '约束收敛：收敛关键约束并形成实施前确认清单',
          '后续输出：基于本概要进一步输出设计概要、网络拓扑与 IP 规划成果'
        ]);
        return `## 6. 对后续设计的直接要求
后续设计要求：
${directRequirements}

## 7. 建议的后续工作重点
重点工作：
${nextActions}
关键约束：
${ctx.keyConstraintList || '- 当前关键约束已整理，可直接进入详细设计验证'}`;
      }
      function buildAppMarkdown() {
        const { project, overviewText, deploymentText, scaleText, sceneText, relationText, objectText, levelText, securitySummary, exposureSummary, envSummary, constraintSummary, summaryText, focusText, systemSummary, keyConstraintList } = buildCommonOutputContext();
        const ctx = { project, overviewText, deploymentText, scaleText, sceneText, relationText, objectText, levelText, securitySummary, exposureSummary, envSummary, constraintSummary, summaryText, focusText, systemSummary, keyConstraintList };
        const appText = ['# 客户应用概要', buildAppSectionBackground(ctx), buildAppSectionOverview(ctx), buildAppSectionAssets(ctx), buildAppSectionSecurity(ctx), buildAppSectionSummary(ctx), buildAppSectionActions(ctx)].join('\n\n');
        return appText;
      }

      function updateAppOutput() {
        renderGapSummary();
        renderOutputTrace();
        renderDocPreviews();
      }

      function buildDesignSectionInput(ctx) {
        return `## 1. 设计输入与设计目标
设计对象：${formalValue(ctx.project.customer)} / ${formalValue(ctx.project.industry)}
设计范围：${formalValue(ctx.project.scope)}
建设目标：${formalValue(ctx.project.goal)}
范围界定：${formalJoined(overviewRecords, (r) => validValue(r.name) ? `${r.name}${r.space ? ' / ' + r.space : ''}` : '')}
业务场景：${formalJoined(sceneRecords, (r) => validValue(r.name) ? `${r.name}：${r.source || ''}→${r.target || ''}${r.priority ? ' / 优先级:' + r.priority : ''}` : '')}
关键对象：${formalJoined(assetRecords, (r) => validValue(r.name) ? `${r.name}（${r.type || ''}）` : '')}
安全与实施约束：${cleanJoinText([joinValid(secScenarioRecords, (r) => validValue(r.name) ? `${r.name}${r.type ? ' / ' + r.type : ''}${r.scope ? ' / ' + r.scope : ''}` : ''), joinValid(envRecords, (r) => validValue(r.topic) ? `${r.topic}${r.interference ? ' / ' + r.interference : ''}${r.install ? ' / ' + r.install : ''}` : ''), joinValid(constraintRecords, (r) => validValue(r.name) ? `${r.name}${r.scope ? ' / ' + r.scope : ''}${r.existing ? ' / 继承 ' + r.existing : ''}` : '')].filter(Boolean).join('；'))}
设计原则：${formalJoined(principleRecords, (r) => validValue(r.category) || validValue(r.main) ? `${r.category || ''} / ${r.main || ''}${r.desc ? ' / ' + r.desc : ''}` : '')}

设计目标是在既有业务关系、安全边界、对象规模和实施约束基础上，形成结构清晰、边界明确、可工程落地、可持续扩展的工业网络方案，并为后续网络拓扑和 IP 规划提供一致输入。`;
      }
      function buildDesignSectionSecurity() {
        return `## 2. 架构划分结果
区域划分结果：${formalJoined(zoneRecords, (r) => validValue(r.name) ? `${r.name}（${r.type || ''}）` : '')}
区域划分依据：${formalJoined(zoneRecords, (r) => validValue(r.name) ? `${r.name} / 主依据:${r.main || ''}${r.support ? ' / 支撑因素:' + r.support : ''}${r.boundaryRole ? ' / 边界角色:' + r.boundaryRole : ''}` : '')}
关键通道定义：${formalJoined(conduitRecords, (r) => validValue(r.source) || validValue(r.target) ? `${r.source || ''} → ${r.target || ''}${r.purpose ? ' / 用途:' + r.purpose : ''}${r.control ? ' / 控制:' + r.control : ''}${r.delay ? ' / 时延:' + r.delay : ''}` : '')}
区域互联方式：${formalJoined(interconnectRecords, (r) => validValue(r.structure) || validValue(r.boundary) ? `${r.source || ''}→${r.target || ''} / ${r.structure || ''}${r.boundary ? ' / ' + r.boundary : ''}${r.control ? ' / ' + r.control : ''}` : '', '待补充')}

本阶段的设计目的是先把业务对象、访问方向和边界责任收敛到清晰的区域与通道结构中，使后续网络设计与工程设计建立在明确、可审计、可持续扩展的结构基础上。

架构划分结论：跨区访问应统一收敛到明确边界，关键业务通过受控通道实现互联，边界设备与控制措施应在后续拓扑和工程设计中得到明确体现。`;
      }
      function buildDesignSectionNetwork() {
        return `## 3. 技术选择与网络设计结果
技术选择结果：${formalJoined(techSelectionRecords, (r) => validValue(r.technology) ? `${r.name || ''}${r.scopeTarget ? ' / 目标:' + r.scopeTarget : ''}${r.technology ? ' / 技术:' + r.technology : ''}${r.goal ? ' / 目标:' + r.goal : ''}${r.constraint ? ' / 约束:' + r.constraint : ''}` : '')}
网络总体拓扑：${formalJoined(topologyRecords, (r) => validValue(r.type) ? `${r.object || ''}${r.type ? ' / 拓扑:' + r.type : ''}${r.backbone ? ' / 骨干:' + r.backbone : ''}${r.access ? ' / 接入:' + r.access : ''}${r.tech ? ' / 技术约束:' + r.tech : ''}` : '')}
网络总体结构：${formalJoined(layerRecords, (r) => validValue(r.mode) ? r.mode : '')}
分层与结构结果：${formalJoined(layerRecords, (r) => validValue(r.structure) || validValue(r.scope) ? `${r.structure || ''}${r.scope ? ' / 覆盖:' + r.scope : ''}${r.policy ? ' / 策略:' + r.policy : ''}${r.note ? ' / 说明:' + r.note : ''}` : '')}
性能设计判断：${formalJoined(performanceRecords, (r) => validValue(r.object) ? `${r.object}${r.service ? ' / 业务:' + r.service : ''}${r.delay ? ' / 时延:' + r.delay : ''}${r.bandwidth ? ' / 带宽:' + r.bandwidth : ''}${r.risk ? ' / 风险:' + r.risk : ''}` : '')}
稳定性设计判断：${formalJoined(stabilityRecords, (r) => validValue(r.object) ? `${r.object}${r.risk ? ' / 风险:' + r.risk : ''}${r.control ? ' / 控制:' + r.control : ''}${r.maintain ? ' / 维护:' + r.maintain : ''}` : '')}
冗余设计建议：${formalJoined(redundancyRecords, (r) => validValue(r.object) ? `${r.object}${r.type ? ' / ' + r.type : ''}${r.structure ? ' / ' + r.structure : ''}${r.required ? ' / 必要性:' + r.required : ''}${r.switch ? ' / 切换:' + r.switch : ''}` : '')}
地址与分段策略：${formalJoined(segRecords, (r) => validValue(r.zone) ? `${r.zone}${r.id ? ' / ' + r.id : ''}${r.usage ? ' / ' + r.usage : ''}${r.gateway ? ' / 网关:' + r.gateway : ''}` : '')}

本阶段的设计重点，是把前序需求、安全边界与技术选择转化为网络结构层面的明确方案，包括总体拓扑、层级组织、性能目标、稳定性策略、冗余思路和地址分段原则。网络设计不直接回答具体设备如何安装，而是先回答网络应如何组织、边界应如何体现、扩展应如何预留。

网络设计结论：在架构划分和技术选择约束下，应优先围绕业务边界与控制边界组织拓扑、分层、冗余和地址分段，并形成可供工程设计继续落实的结构性方案。`;
      }
      function buildDesignSectionEngineering() {
        return `## 4. 工程设计结果
对象接入实现：${formalJoined(accessRecords, (r) => validValue(r.object) ? `${r.object}${r.type ? ' / 接入:' + r.type : ''}${r.limit ? ' / 约束:' + r.limit : ''}${r.reason ? ' / 依据:' + r.reason : ''}` : '')}
关键设备落实：${formalJoined(selectionRecords, (r) => validValue(r.object) ? `${r.object}${r.result ? ' / 选型结果:' + r.result : ''}${r.capability ? ' / 关键能力:' + r.capability : ''}${r.reason ? ' / 依据:' + r.reason : ''}` : '')}
部署与施工要求：${formalJoined(deploymentRecords, (r) => validValue(r.object) ? `${r.object}${r.location ? ' @ ' + r.location : ''}${r.install ? ' / 安装:' + r.install : ''}${r.cabling ? ' / 布线:' + r.cabling : ''}${r.requirement ? ' / 要求:' + r.requirement : ''}` : '')}
对象级连接落实：${formalJoined(linkRecords, (r) => validValue(r.source) || validValue(r.target) ? `${r.source || ''}→${r.target || ''}${r.role ? ' / 角色:' + r.role : ''}${r.type ? ' / 类型:' + r.type : ''}${r.medium ? ' / 介质:' + r.medium : ''}${r.redundant ? ' / 冗余:' + r.redundant : ''}` : '')}
工程设计结论：本阶段不再定义网络总体拓扑和总体层级，而是把前序网络结构落到对象接入、设备选型、部署位置和对象级连接关系上，形成可施工、可交付、可运维的实施信息。`;
      }
      function buildDesignSectionConclusion() {
        const deliveryAdvice = formatFormalList([
          '网络拓扑：体现区域边界、关键互联、冗余链路、维护入口和主要部署位置',
          'IP 规划：体现 VLAN / 子网、网关、用途、容量、预留和扩展依据',
          '风险说明：若存在现网继承、停机窗口或第三方接口限制，应单列“实施前提与风险说明”章节'
        ]);
        const pendingItems = formalJoined(constraintRecords, (r) => validValue(r.note) ? `${r.name || '约束项'} / ${r.note}` : '') !== '待补充'
          ? formalJoined(constraintRecords, (r) => validValue(r.note) ? `${r.name || '约束项'} / ${r.note}` : '')
          : formalJoined(secLimitRecords, (r) => validValue(r.name) ? `${r.name}${r.object ? ' / 对象:' + r.object : ''}${r.required ? ' / 必须:' + r.required : ''}${r.note ? ' / ' + r.note : ''}` : '');
        return `## 5. 设计结论与待确认事项
设计结论：${formalValue([formalJoined(principleRecords, (r) => validValue(r.category) || validValue(r.main) ? `${r.category || ''} / ${r.main || ''}${r.desc ? ' / ' + r.desc : ''}` : ''), formalJoined(interconnectRecords, (r) => validValue(r.structure) ? `${r.source || ''}→${r.target || ''} / ${r.structure}` : '')].filter((item) => item && item !== '待补充').join('；'))}
待确认事项：${cleanJoinText(formalValue(pendingItems, '当前未识别需额外确认的关键约束项。'), '当前未识别需额外确认的关键约束项。')}

综合判断，当前方案已经完成从原始需求、结构设计到工程落实的主要收敛。后续交付阶段应重点保证设计概要、网络拓扑、IP 规划和实施说明之间对象一致、边界一致、链路一致、地址一致，避免成果之间互相矛盾。

收敛条件：上述待确认项完成补充后，可进一步形成正式方案正文、网络拓扑说明、IP 规划表和实施切换材料。
交付延伸：建议继续输出网络拓扑、IP 规划表、实施切换计划以及设备清单。

## 6. 交付建议
${deliveryAdvice}`;
      }

      function buildDesignMarkdown() {
        const ctx = buildCommonOutputContext();
        const designText = ['# 设计概要', buildDesignSectionInput(ctx), buildDesignSectionSecurity(), buildDesignSectionNetwork(), buildDesignSectionEngineering(), buildDesignSectionConclusion()].join('\n\n');
        return designText;
      }

      function updateDesignOutput() {
        renderGapSummary();
        renderOutputTrace();
        renderDocPreviews();
        renderIpTablePreview();
      }

      function updateTopoOutput() {
        const target = document.getElementById('output-topo-text');
        if (!target) return;
        const project = projectRecords[0] || {};
        const topoText = `请基于本项目前序调研与设计结果，生成一张正式的工业网络拓扑说明图。输出目标是“可用于方案汇报与设计交底的拓扑图”，而不是说明文字。请严格按照以下要求绘制：

## 1. 绘图目标
- 项目名称：${project.name || ''}
- 建设范围：${project.scope || ''}
- 建设目标：${project.goal || ''}
- 绘图目的：体现本项目的区域边界、网络总体结构、关键对象、关键链路、边界设备、冗余关系、维护入口与对象部署关系。

## 2. 图中必须体现的总体结构
- 网络总体拓扑：${formalJoined(topologyRecords, (r) => validValue(r.type) ? `${r.object || ''}${r.type ? ' / ' + r.type : ''}${r.backbone ? ' / 骨干:' + r.backbone : ''}${r.access ? ' / 接入:' + r.access : ''}` : '')}
- 网络分层：${formalJoined(layerRecords, (r) => validValue(r.mode) ? r.mode : '')}
- 层级结构：${formalJoined(layerRecords, (r) => validValue(r.structure) ? r.structure : '')}
- 结构约束：${formalJoined(techSelectionRecords, (r) => validValue(r.technology) ? `${r.scopeTarget || ''}${r.technology ? ' / ' + r.technology : ''}${r.constraint ? ' / ' + r.constraint : ''}` : '')}

## 3. 图中必须明确绘出的边界与区域
- 区域划分：${formalJoined(zoneRecords, (r) => validValue(r.name) ? `${r.name}（${r.type || ''}）` : '')}
- 区域包含对象：${formalJoined(zoneRecords, (r) => validValue(r.name) || validValue(r.object) ? `${r.name || ''} -> ${r.object || ''}${r.support ? ' / 支撑:' + r.support : ''}` : '')}
- 通道定义：${formalJoined(conduitRecords, (r) => validValue(r.source) || validValue(r.target) ? `${r.source || ''} → ${r.target || ''}${r.purpose ? ' / ' + r.purpose : ''}${r.scene ? ' / 场景:' + r.scene : ''}` : '')}
- 边界设备与边界实现：${formalJoined(interconnectRecords, (r) => validValue(r.boundary) || validValue(r.structure) ? `${r.source || ''}→${r.target || ''}${r.boundary ? ' / 边界设备:' + r.boundary : ''}${r.structure ? ' / 互联:' + r.structure : ''}${r.control ? ' / 控制:' + r.control : ''}` : '')}

## 4. 图中必须明确绘出的关键对象
- 关键对象：${joinValid(assetRecords, (r) => validValue(r.name) ? `${r.name}（${r.type || ''} / ${r.level || ''} / ${r.location || ''}）` : '') || ''}
- 关键设备与选型结果：${joinValid(selectionRecords, (r) => validValue(r.object) ? `${r.object}${r.result ? ' / ' + r.result : ''}${r.capability ? ' / ' + r.capability : ''}` : '') || ''}
- 必须突出表现的安全关注点：${formalJoined(secKeyRecords, (r) => validValue(r.name) ? `${r.name}${r.focus ? ' / ' + r.focus : ''}${r.priority ? ' / 优先级:' + r.priority : ''}` : '')}

## 5. 图中必须明确绘出的关键链路与控制关系
- 对象级连接关系：${joinValid(linkRecords, (r) => validValue(r.source) || validValue(r.target) ? `${r.source || ''} → ${r.target || ''}${r.scene ? ' / ' + r.scene : ''}${r.type ? ' / 类型:' + r.type : ''}${r.role ? ' / 角色:' + r.role : ''}` : '') || ''}
- 冗余与关键控制路径：${joinValid(linkRecords, (r) => validValue(r.role) || validValue(r.redundant) ? `${r.source || ''} → ${r.target || ''}${r.role ? ' / ' + r.role : ''}${r.redundant ? ' / 冗余:' + r.redundant : ''}` : '') || ''}
- 接入方式：${joinValid(accessRecords, (r) => validValue(r.object) ? `${r.object}${r.type ? ' / 接入:' + r.type : ''}${r.limit ? ' / 约束:' + r.limit : ''}` : '') || ''}

## 6. 图中可按逻辑归组表示的内容
- 可归组对象：同一层级、同一区域、同一功能的一般终端或普通接入对象可按逻辑归组表示，但核心交换机、边界设备、服务器、控制器、工程维护终端和关键链路必须单独绘出。
- 部署与位置提示：${joinValid(deploymentRecords, (r) => validValue(r.object) ? `${r.object}${r.location ? ' @ ' + r.location : ''}${r.install ? ' / ' + r.install : ''}` : '') || ''}

## 7. 绘图要求
- 必须画出层级、区域、边界、关键对象、关键链路、边界设备、工业DMZ（如有）、访问方向、冗余关系。
- 必须区分主干、汇聚、接入、控制、管理、维护等不同链路或对象角色。
- 必须体现现网继承、维护入口、第三方接入或特殊受控开放关系。
- 图中所有对象名称、区域名称、链路说明、边界标注、图例和注释均使用简体中文，不要使用英文默认标注。
- 图面风格需适合方案汇报，结构清晰、边界明确、对象命名统一。
- 不要输出解释性长文，不要输出 Markdown 说明，只输出拓扑图本身。`;
        target.value = topoText;
      }

      function buildIpMarkdown() {
        const project = projectRecords[0] || {};
        const ipText = `请基于本项目前序调研与设计结果，生成一份适合方案设计、实施配置和交付存档使用的 IP 地址规划表。请严格依据以下信息输出，并尽量以结构化表格形式呈现：

## 1. 项目背景
- 项目名称：${project.name || ''}
- 建设范围：${project.scope || ''}
- 建设目标：${project.goal || ''}
- 场景特点：${joinValid(overviewRecords, (r) => validValue(r.scale) || validValue(r.note) ? `${r.scale || ''}${r.note ? ' / ' + r.note : ''}` : '') || ''}

## 2. 地址规划范围
- 规划涉及范围：${formalJoined(overviewRecords, (r) => validValue(r.name) ? r.name : '')}；${formalJoined(zoneRecords, (r) => validValue(r.name) ? r.name : '')}；${formalJoined(assetRecords, (r) => validValue(r.name) ? r.name : '')}
- 固定地址对象：${formalJoined(segRecords, (r) => validValue(r.fixed) ? `${r.zone || ''}: ${r.fixed}` : '')}
- 动态地址策略：${formalJoined(segRecords, (r) => validValue(r.mode) ? `${r.zone || ''}: ${r.mode}` : '')}
- 维护与接口预留：${formalJoined(accessRecords, (r) => validValue(r.object) && validValue(r.limit) ? `${r.object} / ${r.limit}` : '')}
- 现网继承与接口边界：${formalJoined(overviewRecords, (r) => validValue(r.inheritance) ? `${r.name || ''} / ${r.inheritance}${r.phase ? ' / 阶段:' + r.phase : ''}` : '')}；${formalJoined(sceneRecords, (r) => validValue(r.interface) ? `${r.name || ''} / ${r.interface}${r.priority ? ' / 优先级:' + r.priority : ''}` : '')}

## 3. 地址与分段依据
- 分层结构：${formalJoined(layerRecords, (r) => validValue(r.structure) ? r.structure : '')}
- 区域划分结果：${formalJoined(zoneRecords, (r) => validValue(r.name) ? r.name : '')}
- VLAN / 子网对应关系：${formalJoined(segRecords, (r) => validValue(r.zone) || validValue(r.id) ? `${r.zone || ''} -> ${r.id || ''}` : '')}
- 分段原则：${formalJoined(principleRecords, (r) => validValue(r.main) ? r.main : '')}
- 继承规则：${formalJoined(constraintRecords, (r) => validValue(r.existing) ? r.existing : '')}
- 地址用途：${formalJoined(segRecords, (r) => validValue(r.usage) ? `${r.zone || ''}: ${r.usage}` : '')}
- 承载数量：${formalJoined(segRecords, (r) => validValue(r.count) ? `${r.zone || ''}: ${r.count}` : '')}
- 固定地址对象：${formalJoined(segRecords, (r) => validValue(r.fixed) ? `${r.zone || ''}: ${r.fixed}` : '')}
- 网关规则：${formalJoined(segRecords, (r) => validValue(r.gatewayNode) || validValue(r.gateway) ? `${r.zone || ''}: ${r.gatewayNode || ''} / ${r.gateway || ''}` : '')}
- 预留与扩展依据：${formalJoined(segRecords, (r) => validValue(r.reserve) || validValue(r.expand) ? `${r.zone || ''}: ${r.reserve || ''} / ${r.expand || ''}${r.note ? ' / ' + r.note : ''}` : '')}
- 安全与运维约束：${formalJoined(conduitRecords, (r) => validValue(r.control) ? `${r.source || ''}→${r.target || ''}: ${r.control}` : '')}；${formalJoined(constraintRecords, (r) => validValue(r.name) ? `${r.name || ''}${r.scope ? ' / ' + r.scope : ''}${r.ops ? ' / 运维:' + r.ops : ''}${r.acceptance ? ' / 验收:' + r.acceptance : ''}` : '')}
- NAT / 地址转换关系：${formalJoined(techSelectionRecords, (r) => validValue(r.technology) && r.technology === 'NAT' ? `${r.scopeTarget || r.name || ''}${r.goal ? ' / 目标:' + r.goal : ''}${r.constraint ? ' / 约束:' + r.constraint : ''}` : '', '当前未定义 NAT 或地址转换关系')}

## 4. 输出格式要求
请优先输出结构化表格，并至少包含以下字段：
- 区域名称
- 网络层级
- VLAN ID
- 子网 / 掩码
- 网关地址
- 网关位置
- 地址范围
- 固定地址对象
- 动态地址范围 / DHCP 策略
- 地址用途
- 预计数量
- 预留说明
- 扩展依据
- 关联安全边界 / 访问控制要求
- NAT / 地址转换关系（如有）
- 备注

## 5. 规划原则
- 地址规划应体现区域隔离、网络层次和业务边界
- 固定地址对象应便于管理、维护和故障定位
- 关键控制对象、监控平台、维护终端、接口服务器应便于区分和审计
- 地址段需考虑后续扩展余量，并避免与既有地址规则冲突
- 若同一区域下还需要进一步拆分子系统或维护子网，应在表中额外列出子分段建议
- 输出结果要便于实施配置、交付归档和后续扩容；如果现有信息不足，请显式指出仍待确认的关键字段

## 6. 额外要求
- 如果某个区域尚未明确 VLAN / 子网 / 网关，请不要虚构，需标记为“待确认”
- 如果固定地址对象、动态地址策略或维护地址未完全明确，请分栏列出并说明依据
- 如果现网继承规则与推荐规划冲突，请显式列出“继承方案”和“推荐方案”两套表达
- 输出结果应优先保证实施可用、交付可读、扩容可追溯`;
        return ipText;
      }

      function updateIpOutput() {
        renderGapSummary();
        renderOutputTrace();
        renderIpTablePreview();
      }


      function useCaseAsTemplate(caseKey, data) {
        applyCaseData(data);
        const project = projectRecords[0] || {};
        if (project && project.name) project.name = `${project.name}-模板副本`;
        renderProjectSummary(); bindProjectActions(); loadProjectRecord(0);
        refreshAllDerivedViews();
        syncProjectStorageName();
        setProjectStorageStatus(`已基于 ${caseKey} 模板创建当前项目，可继续修改后另存。`);
      }

      document.getElementById('load-case-mes')?.addEventListener('click',()=>applyCaseData(caseLibrary.mes));
      document.getElementById('load-case-fmcs')?.addEventListener('click',()=>applyCaseData(caseLibrary.fmcs));
      document.getElementById('load-case-field')?.addEventListener('click',()=>applyCaseData(caseLibrary.field));
      document.getElementById('use-case-mes')?.addEventListener('click',()=>useCaseAsTemplate('白色家电 / MES系统', caseLibrary.mes));
      document.getElementById('use-case-fmcs')?.addEventListener('click',()=>useCaseAsTemplate('半导体工厂 / FMCS系统', caseLibrary.fmcs));
      document.getElementById('use-case-field')?.addEventListener('click',()=>useCaseAsTemplate('汽车焊装产线 / 现场设备网络', caseLibrary.field));

      const PROJECT_STORAGE_KEY = 'isa95_iec62443_saved_projects_v1';
      const projectStorageNameInput = document.getElementById('project-storage-name');
      const projectStorageSelect = document.getElementById('project-storage-select');
      const projectStorageStatus = document.getElementById('project-storage-status');
      const projectImportFile = document.getElementById('project-import-file');

      function setProjectStorageStatus(message) {
        if (projectStorageStatus) projectStorageStatus.textContent = message;
      }
      function buildProjectSnapshot() {
        return {
          projectRecords, overviewRecords, sceneRecords, assetRecords,
          secScenarioRecords, secConsequenceRecords, secExposureRecords, secBaselineRecords, secLimitRecords, secKeyRecords,
          envRecords, constraintRecords, principleRecords, zoneRecords, conduitRecords, interconnectRecords,
          topologyRecords, layerRecords, performanceRecords, stabilityRecords, redundancyRecords, segRecords,
          accessRecords, selectionRecords, techSelectionRecords, deploymentRecords, linkRecords, planningRuleRecords
        };
      }
      function getSavedProjects() {
        try { return JSON.parse(localStorage.getItem(PROJECT_STORAGE_KEY) || '[]'); } catch (error) { return []; }
      }
      function setSavedProjects(items) {
        localStorage.setItem(PROJECT_STORAGE_KEY, JSON.stringify(items));
      }
      function refreshSavedProjectOptions() {
        if (!projectStorageSelect) return;
        const saved = getSavedProjects();
        const options = saved.map((item, index) => `<option value="${index}">${item.name} / ${item.savedAt}</option>`).join('');
        projectStorageSelect.innerHTML = options || '<option value="">暂无已保存项目</option>';
        if (projectStorageNameInput && !projectStorageNameInput.value) {
          projectStorageNameInput.value = (projectRecords[0] && projectRecords[0].name) || '';
        }
      }
      function syncProjectStorageName() {
        if (projectStorageNameInput) projectStorageNameInput.value = (projectRecords[0] && projectRecords[0].name) || '';
      }
      function rerenderAllData() {
        activeProjectIndex=activeOverviewIndex=activeSceneIndex=activeAssetIndex=activeSecScenarioIndex=activeSecConsequenceIndex=activeSecExposureIndex=activeSecBaselineIndex=activeSecLimitIndex=activeSecKeyIndex=activeEnvIndex=activeConstraintIndex=activePrincipleIndex=activeZoneIndex=activeConduitIndex=activeInterconnectIndex=activeLayerIndex=activePerformanceIndex=activeStabilityIndex=activeRedundancyIndex=activeSegIndex=activeAccessIndex=activeSelectionIndex=activeDeploymentIndex=activeLinkIndex=0;
        renderProjectSummary(); bindProjectActions(); loadProjectRecord(0);
        renderOverviewSummary(); bindOverviewActions(); loadOverviewRecord(0);
        renderSceneSummary(); bindSceneActions(); loadSceneRecord(0);
        renderAssetSummary(); bindAssetActions(); loadAssetRecord(0);
        secScenarioApi.render(); secScenarioApi.bind(); secScenarioApi.load(0);
        secConsequenceApi.render(); secConsequenceApi.bind(); secConsequenceApi.load(0);
        secExposureApi.render(); secExposureApi.bind(); secExposureApi.load(0);
        secBaselineApi.render(); secBaselineApi.bind(); secBaselineApi.load(0);
        secLimitApi.render(); secLimitApi.bind(); secLimitApi.load(0);
        secKeyApi.render(); secKeyApi.bind(); secKeyApi.load(0);
        renderEnvSummary(); bindEnvActions(); loadEnvRecord(0);
        renderConstraintSummary(); bindConstraintActions(); loadConstraintRecord(0);
        renderPrincipleSummary(); bindPrincipleActions(); loadPrincipleRecord(0);
        renderZoneSummary(); bindZoneActions(); loadZoneRecord(0);
        renderConduitSummary(); bindConduitActions(); loadConduitRecord(0);
        renderInterconnectSummary(); bindInterconnectActions(); loadInterconnectRecord(0);
        renderTopologySummary(); bindTopologyActions(); loadTopologyRecord(0);
        renderLayerSummary(); bindLayerActions(); loadLayerRecord(0);
        renderPerformanceSummary(); bindPerformanceActions(); loadPerformanceRecord(0);
        renderStabilitySummary(); bindStabilityActions(); loadStabilityRecord(0);
        renderRedundancySummary(); bindRedundancyActions(); loadRedundancyRecord(0);
        renderSegSummary(); bindSegActions(); loadSegRecord(0);
        renderAccessSummary(); bindAccessActions(); loadAccessRecord(0);
        renderSelectionSummary(); bindSelectionActions(); loadSelectionRecord(0);
        renderTechSelectionSummary(); bindTechSelectionActions(); loadTechSelectionRecord(0);
        renderDeploymentSummary(); bindDeploymentActions(); loadDeploymentRecord(0);
        renderLinkSummary(); bindLinkActions(); loadLinkRecord(0);
        refreshLinkedSelects();
        refreshAllDerivedViews();
        syncProjectStorageName(); refreshSavedProjectOptions();
      }
      function applyProjectSnapshot(data) {
        const assign = (name, value) => { eval(name).splice(0, eval(name).length, ...JSON.parse(JSON.stringify(value || []))); };
        assign('projectRecords', data.projectRecords || []);
        assign('overviewRecords', data.overviewRecords || []);
        assign('sceneRecords', data.sceneRecords || []);
        assign('assetRecords', data.assetRecords || []);
        assign('secScenarioRecords', data.secScenarioRecords || []);
        assign('secConsequenceRecords', data.secConsequenceRecords || []);
        assign('secExposureRecords', data.secExposureRecords || []);
        assign('secBaselineRecords', data.secBaselineRecords || []);
        assign('secLimitRecords', data.secLimitRecords || []);
        assign('secKeyRecords', data.secKeyRecords || []);
        assign('envRecords', data.envRecords || []);
        assign('constraintRecords', data.constraintRecords || []);
        assign('principleRecords', data.principleRecords || []);
        assign('zoneRecords', data.zoneRecords || []);
        assign('conduitRecords', data.conduitRecords || []);
        assign('interconnectRecords', data.interconnectRecords || []);
        assign('topologyRecords', data.topologyRecords || [cloneRecord(defaultRecords.topology)]);
        assign('layerRecords', data.layerRecords || []);
        assign('performanceRecords', data.performanceRecords || []);
        assign('stabilityRecords', data.stabilityRecords || []);
        assign('redundancyRecords', data.redundancyRecords || []);
        assign('segRecords', data.segRecords || []);
        assign('accessRecords', data.accessRecords || []);
        assign('selectionRecords', data.selectionRecords || []);
        assign('techSelectionRecords', data.techSelectionRecords || [cloneRecord(defaultRecords.techSelection)]);
        assign('deploymentRecords', data.deploymentRecords || []);
        assign('linkRecords', data.linkRecords || []);
        rerenderAllData();
      }
      document.getElementById('project-save-btn')?.addEventListener('click', () => {
        const saved = getSavedProjects();
        const name = (projectStorageNameInput && projectStorageNameInput.value.trim()) || (projectRecords[0] && projectRecords[0].name) || `未命名项目-${Date.now()}`;
        const snapshot = buildProjectSnapshot();
        const payload = { name, savedAt: new Date().toLocaleString('zh-CN', { hour12: false }), data: snapshot };
        const existingIndex = saved.findIndex((item) => item.name === name);
        if (existingIndex >= 0) saved.splice(existingIndex, 1, payload); else saved.unshift(payload);
        setSavedProjects(saved); refreshSavedProjectOptions(); setProjectStorageStatus(`已保存项目：${name}`);
      });
      document.getElementById('project-load-btn')?.addEventListener('click', () => {
        const saved = getSavedProjects();
        const index = Number(projectStorageSelect && projectStorageSelect.value);
        if (Number.isNaN(index) || !saved[index]) return setProjectStorageStatus('未找到可加载的项目。');
        applyProjectSnapshot(saved[index].data); setProjectStorageStatus(`已加载项目：${saved[index].name}`);
      });
      document.getElementById('project-delete-btn')?.addEventListener('click', () => {
        const saved = getSavedProjects();
        const index = Number(projectStorageSelect && projectStorageSelect.value);
        if (Number.isNaN(index) || !saved[index]) return setProjectStorageStatus('未找到可删除的项目。');
        const removed = saved.splice(index, 1)[0]; setSavedProjects(saved); refreshSavedProjectOptions(); setProjectStorageStatus(`已删除项目：${removed.name}`);
      });
      document.getElementById('project-export-btn')?.addEventListener('click', () => {
        const name = ((projectRecords[0] && projectRecords[0].name) || 'project-data').replace(/[\/:*?"<>|]/g, '-');
        const blob = new Blob([JSON.stringify(buildProjectSnapshot(), null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = `${name}.json`; a.click(); URL.revokeObjectURL(url);
        setProjectStorageStatus(`已导出项目 JSON：${name}.json`);
      });
      document.getElementById('project-import-trigger-btn')?.addEventListener('click', () => projectImportFile && projectImportFile.click());
      projectImportFile?.addEventListener('change', async (event) => {
        const file = event.target.files && event.target.files[0];
        if (!file) return;
        try {
          const text = await file.text();
          applyProjectSnapshot(JSON.parse(text));
          setProjectStorageStatus(`已导入项目 JSON：${file.name}`);
        } catch (error) {
          setProjectStorageStatus(`导入失败：${error.message}`);
        } finally {
          event.target.value = '';
        }
      });
      refreshSavedProjectOptions();
      syncProjectStorageName();
      updateAppOutput();
      updateDesignOutput();
      updateTopoOutput();
      updateIpOutput();
      renderDependencySummary();
      renderGapSummary();
      renderOutputTrace();
      bindInnerTabs();
      document.querySelectorAll('#page-tool-planning-rules .planning-rule-tab').forEach((tab) => { tab.addEventListener('click', (event) => { event.preventDefault(); event.stopPropagation(); activePlanningRuleTab = tab.dataset.tab; document.querySelectorAll('#page-tool-planning-rules .planning-rule-tab').forEach((node) => node.classList.toggle('active', node.dataset.tab === activePlanningRuleTab)); renderPlanningRuleSummary(); bindPlanningRuleActions(); loadVisiblePlanningRule(0); return false; }); });
      renderPlanningRuleSummary(); bindPlanningRuleActions(); loadVisiblePlanningRule(0);
      showPage(window.__pendingInitialPage || 'home');
