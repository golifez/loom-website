import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import styles from './index.module.css';

const loads = [
  {tag: '秒级', name: '直答', desc: '快车道直接回答，不排队；全局快捷键唤起小窗，问完即走。'},
  {tag: '分钟级', name: '单步深入', desc: '一个 Agent 的长循环，带工具调用与文件处理，每步可见。'},
  {tag: '小时级', name: '并行分解 · 动态调研', desc: '多 Agent 并行拆解、逐轮深入，可中断、可回放、可改方向。'},
  {tag: '对抗式', name: '多方辩论', desc: '指派对立立场在同一事实基座上论证，产出结构化分歧。'},
];

const scenarios = [
  {name: '办公', desc: '合同解析、表格汇总、纪要整理。附件拖进去，OCR 到哪一页都看得见。'},
  {name: '创作', desc: '长文、方案、脚本的起草与迭代。产出物进版本链，每稿可回看、可对比。'},
  {name: '调研', desc: '动态分解的多 Agent 并行检索，时间花在哪，时间线上一眼可见。'},
  {name: '金融分析', desc: '数据过期即错误。采集时点与结论同屏，产出形态受合规策略约束。'},
];

const features = [
  {
    eyebrow: '编排',
    title: '不是堆 Agent，是织结构',
    desc: '六种拓扑各有分工：直答、单步深入、并行分解、动态调研、分阶段交接、多方辩论。任务该用哪一种，路由自动判断；结构长什么样，拓扑画布如实画出。',
    img: 'S2 · 拓扑画布（动态调研分层树）',
  },
  {
    eyebrow: '观测',
    title: '一小时的任务，每一步都看得见',
    desc: '状态条贴顶常驻，没有转圈图标——一小时任务上的 spinner 传达的信息量是零。时间线暴露三类最常出问题的事：并行没真的并行、卡在等待、重试在烧钱。',
    img: 'S3 · 时间线（等待审批区间 + 重试标记）',
  },
  {
    eyebrow: '人机协作',
    title: '任务在跑，你说了算',
    desc: '需要审批的节点会打断工作流置顶等你，不处理就不继续。运行中输入作为引导注入，并明确告知「将在当前步骤完成后生效」。随时可取消，随时可改方向。',
    img: 'S4 · 对话流中的审批打断卡片',
  },
  {
    eyebrow: '制品',
    title: '大块内容不进对话流，进检视面板',
    desc: '报告、表格、PDF 以紧凑卡片留在对话里，点开进多标签检视面板，任意标签可拖成独立窗口。每份制品带版本链，每一稿从哪来、改了什么，查得到。',
    img: 'S5 · 检视面板多标签 + 独立窗口',
  },
  {
    eyebrow: '上手',
    title: '首次启动只需登录',
    desc: '不用填任何 API key——凭证在服务端，桌面端本来就没有东西可配。技能用一个 / 触发，制品用一个 @ 引用；三档选择选的是意图，不是模型型号。',
    img: 'S6 · 输入框的 / 技能列表与档位选择器',
  },
  {
    eyebrow: '技能与工具',
    title: '安装前先看清它能碰什么',
    desc: 'MCP 工具的安装界面不是一个「确认」按钮，而是一张信息卡：要访问哪些域名、需要什么凭证、信任等级带来什么限制，全部直说。',
    img: 'S7 · MCP 工具安装信息卡',
  },
  {
    eyebrow: '自定义编排',
    title: '重复的任务，把结构一次定死',
    desc: '每周一份市场简报、每天一次数据核对——这类任务不必每次让模型现场发挥。把执行结构写成声明式模板，Loom 照着执行，每次结果同样稳定，也不为规划多花一分钱。再挂上定时触发，到点自动跑；要不要执行前先过一道审批，模板里说了算。',
    img: 'S8 · 自定义编排模板 + 定时触发配置',
  },
  {
    eyebrow: '技能优化',
    title: '技能靠实测变好，不靠人反复调',
    desc: '技能是给 Agent 装的「说明书」，写得好不好直接决定表现。优化器在评测集上反复试跑技能，拿失败样本改写说明书，靠实测分数迭代——不动模型、不做微调，改了什么随时能读、能审、能回滚。权限部分对优化器完全不可见，新版本必须过评测门禁才放量。',
    img: 'S9 · 技能优化循环与评测门禁',
  },
];

const faqs = [
  {q: '需要自己配置模型 API key 吗？', a: '不需要。凭证在服务端统一管理，首次启动登录即可用。'},
  {q: '和普通聊天助手有什么区别？', a: '聊天助手回答消息，Loom 交付任务。一个任务可以跑一小时、派生十几个子 Agent、中途等你审批，全程每一步可见。'},
  {q: '任务跑一小时，我能离开吗？', a: '可以。任务在服务端继续，托盘与系统通知会在完成、需要审批或降级时叫你回来。待审批的通知不能关。'},
  {q: '为什么用量显示「额度」而不是 token？', a: 'token 数对决策没有价值。额度分解按阶段、子 Agent、工具调用、模型档次四个维度算给你看，重试开销单独成行。'},
  {q: '支持哪些平台？', a: 'macOS 与 Windows。签名、公证、自动更新，桌面端的发布标准一样不少。'},
];

function SectionHeading({eyebrow, title, lead}) {
  return (
    <div className={styles.sectionHeading}>
      {eyebrow && <div className={styles.eyebrow}>{eyebrow}</div>}
      <h2 className={styles.sectionTitle}>{title}</h2>
      {lead && <p className={styles.sectionLead}>{lead}</p>}
    </div>
  );
}

function HomepageHero() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={styles.hero}>
      <div className="container">
        <div className={styles.heroGrid}>
          <div>
            <div className={styles.eyebrow}>LOOM · 多 Agent 工作台</div>
            <h1 className={styles.heroTitle}>单根线很脆，<br /><span className={styles.gradientText}>织在一起才承重。</span></h1>
            <p className={styles.heroLead}>
              Loom 把多个 Agent 的并行工作织成一份可靠的交付。从一个问题的秒级直答，
              到一小时的深度调研与多方辩论，一个桌面端全部承接。
            </p>
            <div className={styles.heroButtons}>
              <Link className="button button--primary button--lg" to="#download">下载 macOS 版</Link>
              <Link className="button button--outline button--lg" to="#download">下载 Windows 版</Link>
            </div>
            <p className={styles.heroNote}>首次启动只需登录，无需配置任何 API key</p>
          </div>
          <div className={styles.heroVisual}>
            <div className={styles.phImg}>
              <span>S1 · 桌面端主窗口全貌（暗色四栏 · 调研任务运行中）</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description="Loom 把多个 Agent 的并行工作织成一份可靠的交付。">
      <HomepageHero />
      <main>
        {/* 四档负载 */}
        <section id="loads" className={styles.section}>
          <div className="container">
            <SectionHeading
              eyebrow="从秒级到小时级"
              title="从一个问题，到一次调研"
              lead="不同重量的任务，走不同的车道。Loom 判断该用多重的编排——你也可以随时插手。"
            />
            <div className={styles.cardGrid}>
              {loads.map((l) => (
                <div className={styles.card} key={l.name}>
                  <div className={styles.cardTag}>{l.tag}</div>
                  <h3 className={styles.cardTitle}>{l.name}</h3>
                  <p className={styles.cardDesc}>{l.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 四个场景 */}
        <section id="scenarios" className={clsx(styles.section, styles.sectionAlt)}>
          <div className="container">
            <SectionHeading
              eyebrow="应用场景"
              title="一套系统，四种差别很大的负载"
            />
            <div className={styles.cardGrid}>
              {scenarios.map((s) => (
                <div className={styles.card} key={s.name}>
                  <h3 className={styles.cardTitle}>{s.name}</h3>
                  <p className={styles.cardDesc}>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 功能深潜：图文交替 */}
        <section className={styles.section}>
          <div className="container">
            <SectionHeading eyebrow="核心能力" title="织进去的八件事" />
            <div className={styles.featureList}>
              {features.map((f, i) => (
                <div className={clsx(styles.featureRow, i % 2 === 1 && styles.featureRowReverse)} key={f.title}>
                  <div className={styles.featureCopy}>
                    <div className={styles.eyebrow}>{f.eyebrow}</div>
                    <h3 className={styles.featureTitle}>{f.title}</h3>
                    <p className={styles.featureDesc}>{f.desc}</p>
                  </div>
                  <div className={styles.featureVisual}>
                    <div className={styles.phImg}><span>{f.img}</span></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className={styles.section}>
          <div className="container">
            <SectionHeading eyebrow="FAQ" title="常见问题" />
            <div className={styles.faqList}>
              {faqs.map((f) => (
                <details className={styles.faqItem} key={f.q}>
                  <summary className={styles.faqQ}>{f.q}</summary>
                  <p className={styles.faqA}>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 下载 CTA */}
        <section id="download" className={clsx(styles.section, styles.downloadBand)}>
          <div className="container" style={{textAlign: 'center'}}>
            <h2 className={clsx(styles.sectionTitle, styles.gradientText)}>把下一次调研，交给一整队 Agent</h2>
            <div className={styles.heroButtons} style={{justifyContent: 'center'}}>
              <Link className="button button--primary button--lg" to="#">下载 macOS 版</Link>
              <Link className="button button--outline button--lg" to="#">下载 Windows 版</Link>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
