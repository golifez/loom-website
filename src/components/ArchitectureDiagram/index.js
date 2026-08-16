import styles from './styles.module.css';

const clients = [
  {name: 'loom-desktop', cap: '桌面端 · Tauri v2 · React（独立仓库）'},
  {name: 'web-product', cap: 'Web 端 · React'},
  {name: 'CLI · IM 通道', cap: '轻量接入 · 富事件带纯文本降级'},
];

const bands = [
  {
    name: '接入层 · 消息网关',
    color: '#8b5cf6',
    desc: '无状态双向管道：事件下行 · 人的信号上行',
    cards: [
      {name: '认证与租户', cap: '鉴权 · 租户解析 · 限流'},
      {name: '事件落库与定序', cap: '先落库再投递 · 单调序号 · 游标重放'},
      {name: '协议映射与呈现强制', cap: 'AgentEvent 唯一映射点 · 标注注入 · 形态黑名单'},
      {name: '上行信号入口', cap: '审批回执 · 引导注入 · 取消'},
    ],
  },
  {
    name: '编排层',
    color: '#5b6cff',
    desc: '车道分流 · 拓扑选择 · 审批挂起',
    cards: [
      {name: 'Router', cap: '复杂度 × 可分解性双评分'},
      {name: 'Temporal 工作流', cap: '确定性重放 · 长时挂起'},
      {name: '拓扑', cap: 'Direct · Single · DAG · Research / Handoff · Iterate / Debate'},
      {name: '侧轨', cap: '预算管理器 · OPA 策略引擎'},
    ],
  },
  {
    name: '执行层',
    color: '#e5484d',
    desc: '角色权限严格互斥',
    cards: [
      {name: '检索型 Agent', cap: '经数据中介读内部数据 · 禁出网'},
      {name: '执行型 Agent', cap: '可出网 · 不持内部凭证'},
      {name: '代码沙箱', cap: 'gVisor · 默认断网 · 零凭证'},
      {name: '策略代理', cap: '出站流量唯一出口 · 硬计数拦截'},
    ],
  },
  {
    name: '内容层',
    color: '#30a46c',
    desc: '把不确定输入变成确定、可缓存、可引用的产物',
    cards: [
      {name: '格式分流', cap: '按内容性质而非扩展名'},
      {name: 'OCR / ASR', cap: '带位置与时间戳锚点'},
      {name: '结构化切分', cap: '按章节 · 表格 · 幻灯片，保留层级'},
      {name: '分级打标', cap: 'PII · 时效敏感标记在此打准'},
      {name: '解析缓存', cap: '内容哈希 · 新鲜度阈值'},
    ],
  },
  {
    name: '状态层',
    color: '#7c8aa0',
    desc: '上下文按引用传递，不按值传递',
    cards: [
      {name: '会话记忆', cap: 'Redis'},
      {name: '长期记忆', cap: 'pgvector'},
      {name: '制品存储', cap: '版本链 · 派生而非覆盖'},
      {name: '事件存储', cap: '可回放 · 可审计'},
    ],
  },
];

const capability = {
  name: '能力层',
  color: '#0ea5e9',
  desc: '模型、工具、凭证、数据的统一入口 · 真实凭证只在这一层',
  cards: [
    {name: '模型路由器', cap: '档位 × 能力画像 → 有序候选链'},
    {name: '模型网关', cap: 'Bifrost · 失败切换 · 语义缓存'},
    {name: 'MCP 工具服务', cap: '内部数据 · Web · Office · 内容'},
    {name: '凭证中介', cap: '只签发按任务收窄的短期 token'},
    {name: '数据中介', cap: 'SQL 白名单 · 行级权限 · 逐次审计'},
  ],
};

const vendors = [
  {name: '各供应商 API', cap: 'Anthropic · OpenAI · Google …'},
  {name: '私有部署池', cap: 'C3 数据专属 · 空池即拒绝'},
];

const crossCutting = [
  {
    name: '治理与可观测',
    color: '#e8a33d',
    cap: '追踪 · 成本账本 · 审计 · 事件回放',
  },
  {
    name: '人在环',
    color: '#e8a33d',
    cap: '进度可见 · 可打断 · 可签字',
  },
  {
    name: '后台 server-admin',
    color: '#7c8aa0',
    cap: 'server 的管理面，挂在控制面 /api/admin',
  },
];

function Band({band}) {
  return (
    <div className={styles.band} style={{'--band': band.color}}>
      <div className={styles.bandHead}>
        <span className={styles.dot} />
        <span className={styles.bandName}>{band.name}</span>
        <span className={styles.bandDesc}>{band.desc}</span>
      </div>
      <div className={styles.cards}>
        {band.cards.map((c) => (
          <div className={styles.card} key={c.name}>
            <div className={styles.cardName}>{c.name}</div>
            <div className={styles.cardCap}>{c.cap}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Flow({label}) {
  return <div className={styles.flow}>{label ? <span>{label}</span> : null}<span className={styles.arrow}>▼</span></div>;
}

export default function ArchitectureDiagram() {
  const [access, orch, exec, content, state] = bands;
  return (
    <div className={styles.root}>
      <div className={styles.grid}>
        <div className={styles.main}>
          <div className={styles.clients}>
            <div className={styles.badge}>系统边界之外 · 接入方</div>
            <div className={styles.cards}>
              {clients.map((c) => (
                <div className={styles.card} key={c.name}>
                  <div className={styles.cardName}>{c.name}</div>
                  <div className={styles.cardCap}>{c.cap}</div>
                </div>
              ))}
            </div>
          </div>
          <Flow label="事件下行 · 信号上行" />
          <Band band={access} />
          <Flow />
          <Band band={orch} />
          <Flow />
          <Band band={exec} />
          <Flow />
          <Band band={content} />
          <Flow />
          <div className={styles.capRow}>
            <Band band={capability} />
            <div className={styles.vendors}>
              <div className={styles.badge}>模型供应商</div>
              {vendors.map((v) => (
                <div className={styles.card} key={v.name}>
                  <div className={styles.cardName}>{v.name}</div>
                  <div className={styles.cardCap}>{v.cap}</div>
                </div>
              ))}
            </div>
          </div>
          <Flow />
          <Band band={state} />
        </div>
        <div className={styles.cross}>
          <div className={styles.crossTitle}>横切</div>
          {crossCutting.map((c) => (
            <div className={styles.crossCard} key={c.name} style={{'--band': c.color}}>
              <div className={styles.cardName}>{c.name}</div>
              <div className={styles.cardCap}>{c.cap}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const planes = [
  {name: 'control-plane', lang: 'Go', color: '#0ea5e9', cap: '网关 · 编排 · 路由 · 策略 · 凭证 · 数据访问 · 沙箱'},
  {name: 'agent-runtime', lang: 'TypeScript', color: '#e8a33d', cap: 'Agent 循环 · 工具执行 · 上下文组装 · 事件发射'},
  {name: 'content-plane', lang: 'Python', color: '#30a46c', cap: '文件解析 · OCR · ASR · 表格抽取 · 数据分析'},
];

export function LanguagePlanes() {
  return (
    <div className={styles.root}>
      <div className={styles.planes}>
        {planes.map((p) => (
          <div className={styles.plane} key={p.name} style={{'--band': p.color}}>
            <div className={styles.planeHead}>
              <span className={styles.cardName}>{p.name}</span>
              <span className={styles.planeLang}>{p.lang}</span>
            </div>
            <div className={styles.cardCap}>{p.cap}</div>
          </div>
        ))}
      </div>
      <div className={styles.contracts}>
        <span className={styles.cardName}>packages/contracts</span>
        <span className={styles.cardCap}>zod 契约 · 唯一真源 → JSON Schema 生成 Go 结构体 · 前端类型与运行时校验同源</span>
      </div>
    </div>
  );
}
