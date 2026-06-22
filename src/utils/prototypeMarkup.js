export function getPrototypeMarkup() {
  return `
    <div class="app-shell">
      <header class="app-header">
        <div class="header-card">
          <h1>工业网络规划与设计系统</h1>
          <p>围绕工业网络规划、IEC 62443 分区分域与工程设计输出组织单页工作流，保持原型既有的阅读顺序、页面结构与成果闭环。</p>
        </div>
      </header>
      <div class="layout">
        <aside class="sidebar">
          <div class="nav-group">
            <div class="nav-title">总览</div>
            <div class="nav-list">
              <div class="nav-item active" data-page="home">首页</div>
            </div>
          </div>
          <div class="nav-group">
            <div class="nav-title">前期输入</div>
            <div class="nav-list">
              <div class="nav-item" data-page="project">01. 项目目标</div>
              <div class="nav-item" data-page="overview">02. 范围界定</div>
              <div class="nav-item" data-page="scene">03. 业务流程</div>
              <div class="nav-item" data-page="assets">04. 设备归属</div>
              <div class="nav-item" data-page="security-req">05. 安全需求</div>
              <div class="nav-item" data-page="env">06. 环境条件</div>
              <div class="nav-item" data-page="constraints">07. 实施约束</div>
            </div>
          </div>
          <div class="nav-group">
            <div class="nav-title">方案设计</div>
            <div class="nav-list">
              <div class="nav-item" data-page="principles">08. 设计原则</div>
              <div class="nav-item" data-page="security-design">09. 架构划分</div>
              <div class="nav-item" data-page="tech-selection">10. 技术选择</div>
              <div class="nav-item" data-page="network-design">11. 网络设计</div>
              <div class="nav-item" data-page="engineering-design">12. 工程设计</div>
            </div>
          </div>
          <div class="nav-group">
            <div class="nav-title">成果输出</div>
            <div class="nav-list">
              <div class="nav-item" data-page="output-app">13. 应用概要</div>
              <div class="nav-item" data-page="output-design-md">14. 设计概要</div>
              <div class="nav-item" data-page="output-topo">15. 网络拓扑</div>
              <div class="nav-item" data-page="output-ip">16. IP 规划</div>
            </div>
          </div>
          <div class="nav-group">
            <div class="nav-title">辅助工具</div>
            <div class="nav-list">
              <div class="nav-item" data-page="tool-cases">案例模板</div>
              <div class="nav-item" data-page="tool-project-data">项目数据</div>
              <div class="nav-item" data-page="tool-delay">链路时延估算</div>
              <div class="nav-item" data-page="tool-performance">性能估算</div>
              <div class="nav-item" data-page="tool-planning-rules">设计规则库</div>
            </div>
          </div>
        </aside>
        <main class="content">
          <div class="page active" id="page-home">
            <section class="page-head">
              <h2>首页</h2>
              <p>新系统骨架已按修正后的重构说明建立，后续将以原型为唯一真源，逐批迁移页面、数据结构、成果输出与规则链路。</p>
            </section>
            <section class="section">
              <div class="doc-preview">
                <h2>当前迁移状态</h2>
                <ul>
                  <li>已建立统一 UI Shell、页面注册表、输出注册表、规则注册表、模板注册表与项目持久化入口。</li>
                  <li>已固定整体布局为：上方系统区，下方工作区；工作区内部为左导航与右内容。</li>
                  <li>已固定原型 CSS 气质：卡片式、浅底色、柔和边框、紧凑留白、朴素控件。</li>
                  <li>下一批将继续迁移真实字段、领域模型、页面 schema 与输出 builder。</li>
                </ul>
              </div>
            </section>
          </div>
          ${createPlaceholderPages()}
        </main>
      </div>
    </div>`;
}

function createPlaceholderPages() {
  const pages = [
    ['project', '01. 项目目标'],
    ['overview', '02. 范围界定'],
    ['scene', '03. 业务流程'],
    ['assets', '04. 设备归属'],
    ['security-req', '05. 安全需求'],
    ['env', '06. 环境条件'],
    ['constraints', '07. 实施约束'],
    ['principles', '08. 设计原则'],
    ['security-design', '09. 架构划分'],
    ['tech-selection', '10. 技术选择'],
    ['network-design', '11. 网络设计'],
    ['engineering-design', '12. 工程设计'],
    ['output-app', '13. 应用概要'],
    ['output-design-md', '14. 设计概要'],
    ['output-topo', '15. 网络拓扑'],
    ['output-ip', '16. IP 规划'],
    ['tool-cases', '案例模板'],
    ['tool-project-data', '项目数据'],
    ['tool-delay', '链路时延估算'],
    ['tool-performance', '性能估算'],
    ['tool-planning-rules', '设计规则库'],
  ];

  return pages.map(([key, title]) => `
    <div class="page" id="page-${key}">
      <section class="page-head">
        <h2>${title}</h2>
        <p>该页面将在后续批次按原型内容逐项迁移，当前先由统一壳层承载。</p>
      </section>
      <section class="section">
        <div class="doc-preview">
          <p>迁移占位：后续将接入页面 schema、字段字典、领域模型、输出与规则能力。</p>
        </div>
      </section>
    </div>
  `).join('');
}
