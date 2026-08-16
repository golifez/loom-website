// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docsSidebar: [
    {type: 'doc', id: 'intro', label: '文档总览'},
    {type: 'doc', id: 'architecture', label: '整体架构'},
    {
      type: 'category',
      label: '架构与编排',
      collapsed: true,
      items: [
        'server/architecture',
        'server/frontend',
        'server/topology',
        'server/access',
      ],
    },
    {
      type: 'category',
      label: '安全与策略',
      collapsed: true,
      items: ['server/policy', 'server/execution', 'server/threat-model'],
    },
    {
      type: 'category',
      label: '模型与数据',
      collapsed: true,
      items: [
        'server/model-gateway',
        'server/data-model',
        'server/cost',
        'server/context',
        'server/observability',
      ],
    },
    {
      type: 'category',
      label: '工程化',
      collapsed: true,
      items: [
        'server/server-admin',
        'server/reliability',
        'server/testing',
        'server/deployment',
        'server/roadmap',
        'server/lock',
        'server/templates',
        'server/skill-optimization',
        {
          type: 'category',
          label: '架构决策记录',
          collapsed: true,
          items: [
            'server/adr/declarative-orchestration',
            'server/adr/skill-optimization',
            'server/adr/admin-in-core',
          ],
        },
      ],
    },
  ],
};

export default sidebars;
