import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Activity,
  AirVent,
  Archive,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Boxes,
  Braces,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleDot,
  Clock3,
  CloudCog,
  Code2,
  Database,
  FileCode2,
  Filter,
  GitBranch,
  GitCommit,
  Globe2,
  HardDriveUpload,
  KeyRound,
  Layers3,
  LayoutDashboard,
  ListFilter,
  LoaderCircle,
  LockKeyhole,
  Menu,
  MessageSquareText,
  MoreHorizontal,
  Network,
  PackageCheck,
  PanelLeftClose,
  Pause,
  Play,
  Plus,
  Radio,
  RefreshCcw,
  Rocket,
  Route,
  Search,
  Send,
  ServerCog,
  Settings2,
  ShieldCheck,
  Split,
  Table2,
  TerminalSquare,
  TimerReset,
  UserRound,
  UsersRound,
  Webhook,
  X,
  Zap,
} from 'lucide-react';
import './styles.css';
import './deployment.css';

const navItems = [
  { id: 'overview', label: '运行总览', icon: LayoutDashboard },
  { id: 'platforms', label: '平台与网站', icon: Globe2 },
  { id: 'subscriptions', label: '用户订阅', icon: UsersRound },
  { id: 'routing', label: '采集与队列', icon: Route },
  { id: 'kafka', label: 'Kafka 数据流', icon: Radio },
  { id: 'delivery', label: '分发中心', icon: Send },
  { id: 'config', label: '配置中心', icon: Settings2 },
  { id: 'deploy', label: '自动化部署', icon: Rocket },
];

const pageMeta = {
  overview: ['运行总览', '一眼看清采集、数据流和用户交付状态'],
  platforms: ['平台与网站', '注册平台、自动建表，并为特殊网站指定采集路线'],
  subscriptions: ['用户订阅', '识别交集、共享采集，并按独立有效期和周期调度'],
  routing: ['采集与队列', '统一编排 Scrapy、自研框架和独立脚本'],
  kafka: ['Kafka 数据流', '检查标准事件、标准化处理与订阅匹配'],
  delivery: ['分发中心', '一次采集，多用户、多格式、多终端可靠交付'],
  config: ['配置中心', '版本化管理平台配置、代理策略和凭证引用'],
  deploy: ['自动化部署', '从 GitLab 提交到灰度、切流与回滚'],
};

const basePlatforms = [
  { id: 'weibo', name: '微博', mark: '微', tone: 'red', types: 3, table: 'weibo_*', collector: 'weibo-suite', route: 'crawl.weibo', status: '运行中' },
  { id: 'douyin', name: '抖音', mark: '抖', tone: 'black', types: 3, table: 'douyin_*', collector: 'douyin-suite', route: 'crawl.douyin', status: '运行中' },
  { id: 'xhs', name: '小红书', mark: '红', tone: 'rose', types: 3, table: 'xhs_*', collector: 'xhs-suite', route: 'crawl.xhs', status: '运行中' },
  { id: 'news', name: '新闻网站', mark: '闻', tone: 'amber', types: 2, table: 'news_articles', collector: 'route by site', route: 'crawl.news.*', status: '运行中' },
];

const newsSites = [
  { name: '澎湃新闻', domain: 'thepaper.cn', mode: '通用采集', queue: 'crawl.news.generic', framework: 'Scrapy', health: 99.6 },
  { name: '财新网', domain: 'caixin.com', mode: 'Cookie 专用', queue: 'crawl.news.cookie', framework: '自研框架', health: 97.8 },
  { name: '某地方媒体', domain: 'localnews.example', mode: '签名逆向', queue: 'crawl.news.signature', framework: '独立脚本', health: 96.2 },
  { name: '36氪', domain: '36kr.com', mode: '浏览器渲染', queue: 'crawl.news.browser', framework: 'Playwright', health: 98.9 },
];

const subscriptions = [
  { id: 'SUB-24081', user: 'A 用户', avatar: 'A', platform: '微博', target: '微博 · 用户 123', type: '用户信息', collect: '每 2 小时', delivery: '每 2 小时', channel: 'Kafka', start: '08-01', end: '09-10', status: '即将到期', unit: 'UNIT-0831', color: 'blue' },
  { id: 'SUB-24084', user: 'A 用户', avatar: 'A', platform: '新闻网站', target: '财新网 · 金融频道', type: '文章列表', collect: '每 1 小时', delivery: '每天汇总', channel: 'Kafka', start: '08-08', end: '12-31', status: '有效', unit: 'NEWS-CAIXIN-01', color: 'blue' },
  { id: 'SUB-24085', user: 'A 用户', avatar: 'A', platform: '抖音', target: '抖音 · 品牌账号 789', type: '视频动态', collect: '每 4 小时', delivery: '每 4 小时', channel: 'SFTP', start: '08-20', end: '11-30', status: '有效', unit: 'DY-UNIT-420', color: 'blue' },
  { id: 'SUB-24086', user: 'A 用户', avatar: 'A', platform: '小红书', target: '小红书 · 关键词「轻户外」', type: '笔记搜索', collect: '每天', delivery: '每天 08:00', channel: 'Kafka', start: '08-25', end: '10-15', status: '有效', unit: 'XHS-KEY-018', color: 'blue' },
  { id: 'SUB-24082', user: 'B 用户', avatar: 'B', platform: '微博', target: '微博 · 用户 123', type: '用户信息', collect: '每 1 周', delivery: '每 1 周', channel: 'SFTP', start: '08-14', end: '10-31', status: '有效', unit: 'UNIT-0831', color: 'purple' },
  { id: 'SUB-24083', user: 'B 用户', avatar: 'B', platform: '微博', target: '微博 · 用户 123', type: '用户动态', collect: '每 2 小时', delivery: '每天汇总', channel: '光闸', start: '08-14', end: '10-31', status: '有效', unit: 'UNIT-0832', color: 'purple' },
  { id: 'SUB-24087', user: 'B 用户', avatar: 'B', platform: '新闻网站', target: '澎湃新闻 · 时事频道', type: '文章列表', collect: '每 30 分钟', delivery: '每天汇总', channel: '光闸', start: '08-18', end: '10-31', status: '有效', unit: 'NEWS-PP-021', color: 'purple' },
  { id: 'SUB-24079', user: 'C 用户', avatar: 'C', platform: '新闻网站', target: '新闻 · 人工智能频道', type: '文章列表', collect: '每 30 分钟', delivery: '每天 09:00', channel: 'Kafka', start: '07-01', end: '08-31', status: '今日到期', unit: 'UNIT-0728', color: 'orange' },
  { id: 'SUB-24088', user: 'D 用户', avatar: 'D', platform: '抖音', target: '抖音 · 热门榜单', type: '视频榜单', collect: '每 1 小时', delivery: '每 2 小时', channel: 'Kafka', start: '08-10', end: '12-31', status: '有效', unit: 'DY-RANK-003', color: 'green' },
];

const queueRows = [
  { queue: 'crawl.news.generic', kind: '通用新闻', framework: 'Scrapy', workers: 8, waiting: 126, running: 34, rate: '1,280/min', color: 'green' },
  { queue: 'crawl.news.browser', kind: '浏览器渲染', framework: 'Playwright', workers: 4, waiting: 18, running: 12, rate: '186/min', color: 'blue' },
  { queue: 'crawl.news.cookie', kind: 'Cookie 会话', framework: '自研框架', workers: 3, waiting: 7, running: 8, rate: '94/min', color: 'amber' },
  { queue: 'crawl.news.signature', kind: '签名逆向', framework: '独立脚本', workers: 2, waiting: 3, running: 2, rate: '22/min', color: 'purple' },
];

const events = [
  { id: 'evt_8f231', time: '11:42:08', topic: 'collection.result.raw', key: 'UNIT-0831', type: 'weibo/user_profile', status: '已标准化', size: '2.8 KB', matches: 2 },
  { id: 'evt_8f230', time: '11:42:05', topic: 'collection.result.raw', key: 'NEWS-3281', type: 'news/article', status: '已标准化', size: '18.4 KB', matches: 3 },
  { id: 'evt_8f229', time: '11:41:58', topic: 'delivery.command', key: 'SUB-24081', type: 'kafka/json', status: '已交付', size: '3.1 KB', matches: 1 },
  { id: 'evt_8f228', time: '11:41:51', topic: 'collection.result.raw', key: 'DY-12209', type: 'douyin/video', status: '处理中', size: '6.7 KB', matches: 4 },
  { id: 'evt_8f227', time: '11:41:32', topic: 'delivery.status', key: 'DLV-19028', type: 'sftp/jsonl.gz', status: '重试中', size: '0.8 KB', matches: 1 },
];

const deliveryRows = [
  { id: 'DLV-19031', user: 'A 用户', payload: '微博用户 123 · 最新快照', channel: 'Kafka', endpoint: 'user-a / social_data', time: '刚刚', status: '成功' },
  { id: 'DLV-19030', user: '华东研究院', payload: 'AI 新闻 · 每日增量包', channel: '光闸', endpoint: 'GW-03 / outbox', time: '1 分钟前', status: '已入闸' },
  { id: 'DLV-19029', user: 'B 用户', payload: '微博用户 123 · 周快照', channel: 'SFTP', endpoint: '/incoming/weibo', time: '4 分钟前', status: '成功' },
  { id: 'DLV-19028', user: '零售分析部', payload: '抖音视频 · 增量', channel: 'Kafka', endpoint: 'retail-kafka / video', time: '8 分钟前', status: '重试中' },
  { id: 'DLV-19027', user: '媒体实验室', payload: '新闻文章 · 关键词过滤', channel: 'SFTP', endpoint: '/daily/news', time: '13 分钟前', status: '成功' },
];

const releases = [
  { name: 'special-news-collector', version: 'v1.3.0', commit: '3ac93f1', branch: 'main', runtime: '自研框架', env: '生产', status: '运行中', replicas: '3/3', time: '18 分钟前' },
  { name: 'weibo-normalizer', version: 'v2.3.1', commit: 'b91a270', branch: 'main', runtime: 'Normalizer', env: '生产', status: '运行中', replicas: '2/2', time: '2 小时前' },
  { name: 'localnews-signature', version: 'v0.8.4-rc1', commit: '78c2a0e', branch: 'feature/sign-v4', runtime: '独立脚本', env: '预发布', status: '待发布', replicas: '1/1', time: '5 分钟前' },
];

function Badge({ children, tone = 'neutral', dot = false }) {
  return <span className={`badge badge-${tone}`}>{dot && <i />} {children}</span>;
}

function IconButton({ children, label, onClick }) {
  return <button className="icon-button" aria-label={label} title={label} onClick={onClick}>{children}</button>;
}

function Modal({ title, subtitle, children, onClose, wide = false }) {
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className={`modal ${wide ? 'modal-wide' : ''}`} onMouseDown={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div><h3>{title}</h3>{subtitle && <p>{subtitle}</p>}</div>
          <IconButton label="关闭" onClick={onClose}><X size={18} /></IconButton>
        </div>
        {children}
      </div>
    </div>
  );
}

function SectionHead({ title, subtitle, action }) {
  return (
    <div className="section-head">
      <div><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>
      {action}
    </div>
  );
}

function Sparkline({ bars = [38, 55, 47, 70, 61, 78, 84, 72, 91, 86, 95, 88], tone = 'green' }) {
  return <div className={`sparkline spark-${tone}`}>{bars.map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>;
}

function StatCard({ icon: Icon, label, value, delta, note, tone, bars }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon stat-${tone}`}><Icon size={20} /></div>
      <div className="stat-copy"><span>{label}</span><strong>{value}</strong><small><b>{delta}</b> {note}</small></div>
      <Sparkline tone={tone} bars={bars} />
    </div>
  );
}

function Overview({ goTo }) {
  return (
    <div className="page-stack">
      <div className="stats-grid">
        <StatCard icon={UsersRound} label="有效订阅" value="1,284" delta="↑ 8.2%" note="较上周" tone="blue" />
        <StatCard icon={Split} label="共享采集单元" value="742" delta="节省 42%" note="重复请求" tone="green" bars={[45,49,53,57,62,64,69,72,76,81,86,91]} />
        <StatCard icon={Activity} label="采集成功率" value="98.74%" delta="↑ 0.31%" note="过去 24h" tone="amber" bars={[91,89,93,94,92,96,95,97,96,98,97,99]} />
        <StatCard icon={Send} label="今日已交付" value="48.6万" delta="99.2%" note="终端送达" tone="purple" bars={[42,64,51,73,69,81,78,93,86,82,94,91]} />
      </div>

      <div className="grid-main-side">
        <section className="card flow-card">
          <SectionHead title="实时业务链路" subtitle="从用户需求到最终交付，每一步都可追踪" action={<button className="text-button" onClick={() => goTo('kafka')}>查看数据流 <ArrowRight size={15}/></button>} />
          <div className="flow-canvas">
            <FlowNode icon={UsersRound} label="用户订阅" value="1,284" tone="blue" />
            <FlowArrow label="合并去重" />
            <FlowNode icon={TimerReset} label="共享调度" value="742 单元" tone="green" />
            <FlowArrow label="Redis" />
            <FlowNode icon={Code2} label="采集集群" value="64 Workers" tone="amber" />
            <FlowArrow label="Kafka" active />
            <FlowNode icon={Braces} label="标准化" value="7,428/s" tone="purple" />
            <FlowArrow label="订阅匹配" />
            <FlowNode icon={Send} label="多渠道交付" value="3,912/s" tone="rose" />
          </div>
          <div className="flow-foot">
            <span><i className="pulse-dot" /> 链路运行正常</span>
            <span>端到端 P95 <b>1.8s</b></span>
            <span>积压 <b>154</b></span>
            <span>最近刷新 4 秒前</span>
          </div>
        </section>

        <section className="card attention-card">
          <SectionHead title="需要关注" subtitle="系统已自动归类" />
          <div className="attention-list">
            <Attention tone="red" icon={Clock3} title="3 个订阅今日到期" text="到期后将停止生成新采集任务" action="查看" onClick={() => goTo('subscriptions')} />
            <Attention tone="amber" icon={Route} title="财新网队列延迟升高" text="Cookie 队列 P95 等待 42 秒" action="调整" onClick={() => goTo('routing')} />
            <Attention tone="blue" icon={Rocket} title="1 个版本等待发布" text="localnews-signature v0.8.4-rc1" action="发布" onClick={() => goTo('deploy')} />
          </div>
        </section>
      </div>

      <div className="grid-main-side lower-grid">
        <section className="card">
          <SectionHead title="实时执行" subtitle="最近进入系统的采集任务" action={<div className="live-label"><i/> LIVE</div>} />
          <div className="table-wrap">
            <table>
              <thead><tr><th>执行 ID</th><th>目标</th><th>采集器</th><th>队列</th><th>耗时</th><th>状态</th></tr></thead>
              <tbody>
                <ExecRow id="EXEC-93821" target="微博 · 用户 123" collector="weibo-profile v2.3" queue="crawl.weibo" duration="1.2s" status="成功" />
                <ExecRow id="EXEC-93820" target="澎湃 · 时事频道" collector="generic-news v4.8" queue="news.generic" duration="2.8s" status="成功" />
                <ExecRow id="EXEC-93819" target="财新 · 金融频道" collector="caixin-cookie v1.3" queue="news.cookie" duration="6.4s" status="运行中" />
                <ExecRow id="EXEC-93818" target="抖音 · 用户 9821" collector="douyin-user v3.1" queue="crawl.douyin" duration="3.1s" status="成功" />
              </tbody>
            </table>
          </div>
        </section>

        <section className="card capacity-card">
          <SectionHead title="资源水位" subtitle="生产环境" />
          <RingMeter value={68} label="Worker 使用率" />
          <div className="capacity-rows">
            <Capacity label="Redis 队列" value="24%" width={24} tone="green" />
            <Capacity label="Kafka Lag" value="31%" width={31} tone="blue" />
            <Capacity label="代理池" value="76%" width={76} tone="amber" />
          </div>
        </section>
      </div>
    </div>
  );
}

function FlowNode({ icon: Icon, label, value, tone }) {
  return <div className="flow-node"><div className={`flow-icon flow-${tone}`}><Icon size={22}/></div><span>{label}</span><b>{value}</b></div>;
}

function FlowArrow({ label, active }) {
  return <div className={`flow-arrow ${active ? 'active' : ''}`}><span>{label}</span><div><i/><i/><i/></div><ArrowRight size={17}/></div>;
}

function Attention({ icon: Icon, tone, title, text, action, onClick }) {
  return <div className="attention-item"><div className={`attention-icon attention-${tone}`}><Icon size={17}/></div><div><b>{title}</b><span>{text}</span></div><button onClick={onClick}>{action}</button></div>;
}

function ExecRow({ id, target, collector, queue, duration, status }) {
  return <tr><td><b className="mono">{id}</b></td><td>{target}</td><td>{collector}</td><td><span className="queue-chip">{queue}</span></td><td>{duration}</td><td><Badge tone={status === '成功' ? 'green' : 'blue'} dot>{status}</Badge></td></tr>;
}

function RingMeter({ value, label }) {
  return <div className="ring-wrap"><div className="ring" style={{ '--value': `${value * 3.6}deg` }}><div><strong>{value}%</strong><span>{label}</span></div></div><div className="ring-note"><b>64</b><span>运行中 Worker</span><small>可用容量充足</small></div></div>;
}

function Capacity({ label, value, width, tone }) {
  return <div className="capacity-row"><div><span>{label}</span><b>{value}</b></div><div className="progress"><i className={`progress-${tone}`} style={{ width: `${width}%` }}/></div></div>;
}

function Platforms({ toast }) {
  const [platforms, setPlatforms] = useState(basePlatforms);
  const [tab, setTab] = useState('platform');
  const [modal, setModal] = useState(false);
  const [step, setStep] = useState(1);
  const [selected, setSelected] = useState('news');
  const [name, setName] = useState('知乎');

  const finish = () => {
    if (!platforms.some((p) => p.id === 'zhihu')) setPlatforms([...platforms, { id: 'zhihu', name, mark: '知', tone: 'blue', types: 2, table: 'zhihu_*', collector: 'zhihu-suite', route: 'crawl.zhihu', status: '初始化中' }]);
    setModal(false); setStep(1); toast('平台初始化任务已创建，正在自动建表');
  };

  return (
    <div className="page-stack">
      <div className="toolbar-card card">
        <div className="segmented"><button className={tab === 'platform' ? 'active' : ''} onClick={() => setTab('platform')}>平台注册表</button><button className={tab === 'site' ? 'active' : ''} onClick={() => setTab('site')}>新闻网站</button><button className={tab === 'schema' ? 'active' : ''} onClick={() => setTab('schema')}>存储 Schema</button></div>
        <div className="toolbar-actions"><div className="search-box"><Search size={16}/><input placeholder="搜索平台、网站或域名"/></div><button className="primary-button" onClick={() => setModal(true)}><Plus size={16}/> 接入新平台</button></div>
      </div>

      {tab === 'platform' && <>
        <div className="platform-grid">
          {platforms.map((p) => <button key={p.id} className={`platform-card card ${selected === p.id ? 'selected' : ''}`} onClick={() => setSelected(p.id)}>
            <div className="platform-top"><div className={`platform-mark mark-${p.tone}`}>{p.mark}</div><Badge tone={p.status === '运行中' ? 'green' : 'amber'} dot>{p.status}</Badge></div>
            <h3>{p.name}</h3><p>{p.types} 个资源类型 · {p.collector}</p>
            <div className="platform-lines"><span><Table2 size={14}/>{p.table}</span><span><Route size={14}/>{p.route}</span></div>
          </button>)}
        </div>
        <section className="card detail-card">
          <SectionHead title={`${platforms.find((p) => p.id === selected)?.name || '平台'} · 接入详情`} subtitle="配置、存储与任务路由由平台服务统一维护" action={<button className="secondary-button"><Settings2 size={15}/> 编辑配置</button>} />
          <div className="detail-columns">
            <DetailGroup title="资源与存储" icon={Database} items={selected === 'news' ? [['article','news_articles'],['channel','news_channels']] : [['user_profile',`${selected}_users`],['content',`${selected}_posts`],['comment',`${selected}_comments`]]} />
            <DetailGroup title="采集策略" icon={Code2} items={selected === 'news' ? [['默认采集器','generic-news v4.8'],['默认队列','crawl.news.generic'],['特殊路由','3 条覆盖规则']] : [['采集器',`${selected}-suite`],['运行类型','Scrapy Worker'],['队列',`crawl.${selected}`]]} />
            <DetailGroup title="基础能力" icon={ShieldCheck} items={[['代理策略','residential-cn'],['认证策略', selected === 'news' ? '按网站覆盖' : `${selected}-account-pool`],['配置版本','v18 · 生产']]} />
          </div>
        </section>
      </>}

      {tab === 'site' && <section className="card">
        <SectionHead title="新闻网站路由" subtitle="新闻共用数据表，采集方式可以按网站覆盖" action={<button className="secondary-button"><Plus size={15}/> 添加网站</button>} />
        <div className="table-wrap"><table><thead><tr><th>网站</th><th>采集模式</th><th>指定队列</th><th>执行框架</th><th>近 24h 健康度</th><th></th></tr></thead><tbody>
          {newsSites.map((s) => <tr key={s.domain}><td><div className="site-cell"><div>{s.name.slice(0,1)}</div><span><b>{s.name}</b><small>{s.domain}</small></span></div></td><td><Badge tone={s.mode === '通用采集' ? 'green' : s.mode.includes('逆向') ? 'purple' : 'amber'}>{s.mode}</Badge></td><td><span className="queue-chip">{s.queue}</span></td><td>{s.framework}</td><td><div className="health-cell"><div className="progress"><i className="progress-green" style={{width:`${s.health}%`}}/></div><b>{s.health}%</b></div></td><td><MoreHorizontal size={18}/></td></tr>)}
        </tbody></table></div>
      </section>}

      {tab === 'schema' && <SchemaPanel />}

      {modal && <Modal title="接入新平台" subtitle="平台服务将自动初始化表、配置作用域、队列和发布绑定" onClose={() => {setModal(false);setStep(1)}} wide>
        <div className="stepper"><Step n={1} label="基础信息" active={step >= 1}/><i/><Step n={2} label="资源与存储" active={step >= 2}/><i/><Step n={3} label="采集路由" active={step >= 3}/><i/><Step n={4} label="确认创建" active={step >= 4}/></div>
        <div className="modal-body wizard-body">
          {step === 1 && <div className="form-grid"><Field label="平台名称"><input value={name} onChange={(e)=>setName(e.target.value)}/></Field><Field label="平台编码"><input defaultValue="zhihu"/></Field><Field label="平台类别"><select defaultValue="social"><option value="social">社交媒体</option><option>新闻资讯</option><option>视频平台</option></select></Field><Field label="所属环境"><select><option>生产环境</option><option>预发布环境</option></select></Field></div>}
          {step === 2 && <><div className="choice-row"><Choice title="平台独立表" text="按资源类型自动创建专属表" active/><Choice title="新闻共享表" text="写入 news_articles，并使用 site_id 隔离"/></div><div className="resource-list"><ResourceRow name="user_profile" table="zhihu_users"/><ResourceRow name="content" table="zhihu_posts"/><button className="add-row"><Plus size={15}/> 添加资源类型</button></div></>}
          {step === 3 && <div className="form-grid"><Field label="运行类型"><select><option>Scrapy Worker</option><option>自研框架</option><option>独立脚本</option></select></Field><Field label="采集器"><input defaultValue="zhihu-suite"/></Field><Field label="目标队列"><input defaultValue="crawl.zhihu"/></Field><Field label="部署来源"><select><option>GitLab Container Registry</option></select></Field><Field label="代理策略"><select><option>residential-cn</option><option>datacenter-default</option></select></Field><Field label="认证策略"><select><option>zhihu-account-pool</option><option>无认证</option></select></Field></div>}
          {step === 4 && <div className="provision-preview"><div className="preview-icon"><CloudCog size={30}/></div><h3>将创建 8 项平台资源</h3><p>2 张业务表、1 个配置作用域、1 条 Redis Stream、1 个采集器绑定、代理与认证策略，以及基础监控。</p><div className="preview-code">platform/zhihu/prod <span>·</span> migration social-platform-v2</div></div>}
        </div>
        <div className="modal-actions"><button className="secondary-button" onClick={() => step === 1 ? setModal(false) : setStep(step-1)}>{step === 1 ? '取消' : '上一步'}</button><button className="primary-button" onClick={() => step < 4 ? setStep(step+1) : finish()}>{step < 4 ? <>继续 <ArrowRight size={15}/></> : <><Play size={15}/> 开始初始化</>}</button></div>
      </Modal>}
    </div>
  );
}

function DetailGroup({ title, icon: Icon, items }) {
  return <div className="detail-group"><h4><Icon size={16}/>{title}</h4>{items.map(([a,b])=><div key={a}><span>{a}</span><b>{b}</b></div>)}</div>;
}
function Step({ n, label, active }) { return <div className={active ? 'active' : ''}><b>{active ? <Check size={14}/> : n}</b><span>{label}</span></div> }
function Field({ label, children }) { return <label className="field"><span>{label}</span>{children}</label> }
function Choice({ title, text, active }) { return <button className={`choice ${active ? 'active' : ''}`}><div>{active && <Check size={16}/>}</div><span><b>{title}</b><small>{text}</small></span></button> }
function ResourceRow({ name, table }) { return <div className="resource-row"><span>{name}</span><ArrowRight size={15}/><b>{table}</b><Badge tone="green">将自动创建</Badge></div> }

function SchemaPanel() {
  return <div className="grid-main-side"><section className="card schema-card"><SectionHead title="存储模板" subtitle="由 GitLab 中的版本化迁移脚本管理"/><div className="schema-list"><SchemaItem icon={UsersRound} name="social-platform-v2" files="users / posts / comments" version="v2.4"/><SchemaItem icon={MessageSquareText} name="news-platform-v1" files="news_articles / news_channels" version="v1.8"/><SchemaItem icon={Archive} name="video-platform-v1" files="users / videos / comments" version="v1.3"/></div></section><section className="card code-card"><SectionHead title="迁移预览" subtitle="social-platform-v2 · V003"/><pre>{`CREATE TABLE {{platform}}_posts (\n  id BIGINT PRIMARY KEY,\n  target_key VARCHAR(180),\n  payload JSON NOT NULL,\n  collected_at DATETIME(3),\n  UNIQUE KEY uk_target (target_key)\n);`}</pre><div className="code-foot"><GitBranch size={14}/> crawler-schema / main <span>·</span> <GitCommit size={14}/> 91d7ab2</div></section></div>
}
function SchemaItem({icon:Icon,name,files,version}) { return <button><div><Icon size={18}/></div><span><b>{name}</b><small>{files}</small></span><Badge tone="blue">{version}</Badge><ChevronRight size={17}/></button> }

function Subscriptions({ toast }) {
  const [mode, setMode] = useState('user');
  const [selectedUser, setSelectedUser] = useState('A 用户');
  const [platformFilter, setPlatformFilter] = useState('全部平台');
  const [modal, setModal] = useState(false);
  const userProfiles = [
    { name: 'A 用户', org: '品牌洞察组', color: 'blue', endpoint: 'Kafka / SFTP' },
    { name: 'B 用户', org: '舆情分析组', color: 'purple', endpoint: 'SFTP / 光闸' },
    { name: 'C 用户', org: '行业研究中心', color: 'orange', endpoint: 'Kafka' },
    { name: 'D 用户', org: '短视频运营组', color: 'green', endpoint: 'Kafka' },
  ];
  const profile = userProfiles.find((u) => u.name === selectedUser);
  const userSubs = subscriptions.filter((s) => s.user === selectedUser);
  const userPlatforms = [...new Set(userSubs.map((s) => s.platform))];
  const visibleUserSubs = platformFilter === '全部平台' ? userSubs : userSubs.filter((s) => s.platform === platformFilter);
  const expiring = userSubs.filter((s) => s.status.includes('到期')).length;
  const channels = [...new Set(userSubs.map((s) => s.channel))];

  return <div className="page-stack">
    <div className="toolbar-card card subscription-toolbar">
      <div className="segmented"><button className={mode === 'user' ? 'active' : ''} onClick={() => setMode('user')}>按用户管理</button><button className={mode === 'shared' ? 'active' : ''} onClick={() => setMode('shared')}>共享关系</button><button className={mode === 'all' ? 'active' : ''} onClick={() => setMode('all')}>全部订阅</button></div>
      <div className="toolbar-actions"><div className="search-box"><Search size={16}/><input placeholder="搜索用户、平台或目标"/></div><button className="secondary-button"><UserRound size={15}/> 用户管理</button><button className="primary-button" onClick={() => setModal(true)}><Plus size={15}/> 新建订阅</button></div>
    </div>

    {mode === 'user' && <div className="user-subscription-layout">
      <aside className="card user-directory">
        <div className="directory-head"><div><b>订阅用户</b><span>{userProfiles.length} 个用户</span></div><button><Filter size={15}/></button></div>
        <div className="directory-search"><Search size={14}/><input placeholder="搜索用户"/></div>
        <div className="directory-list">{userProfiles.map((u) => {
          const rows = subscriptions.filter((s) => s.user === u.name);
          const platforms = [...new Set(rows.map((s) => s.platform))];
          const due = rows.some((s) => s.status.includes('到期'));
          return <button key={u.name} className={selectedUser === u.name ? 'active' : ''} onClick={() => {setSelectedUser(u.name);setPlatformFilter('全部平台')}}>
            <div className={`avatar avatar-${u.color}`}>{u.name[0]}</div><span><b>{u.name}</b><small>{u.org}</small><em>{platforms.join(' · ')}</em></span><div><strong>{rows.length}</strong><small>订阅</small>{due && <i/>}</div>
          </button>})}</div>
        <div className="directory-foot"><UsersRound size={15}/><span>386 组跨用户采集交集已由系统自动合并</span></div>
      </aside>

      <main className="page-stack user-subscription-main">
        <section className="card user-portfolio-head">
          <div className="user-identity"><div className={`avatar avatar-${profile.color}`}>{selectedUser[0]}</div><div><div><h2>{selectedUser}</h2><Badge tone="green" dot>服务中</Badge></div><p>{profile.org} · 最近操作 12 分钟前</p></div></div>
          <div className="portfolio-stats"><div><span>有效订阅</span><b>{userSubs.length}</b></div><div><span>涉及平台</span><b>{userPlatforms.length}</b></div><div><span>交付终端</span><b>{channels.length}</b></div><div><span>即将到期</span><b className={expiring ? 'warn' : ''}>{expiring}</b></div></div>
          <div className="portfolio-actions"><button className="secondary-button" onClick={() => toast(`${selectedUser} 的交付配置已加载`)}><Settings2 size={15}/> 用户配置</button><button className="primary-button" onClick={() => setModal(true)}><Plus size={15}/> 为该用户添加订阅</button></div>
        </section>

        <section className="card user-subscription-card">
          <SectionHead title={`${selectedUser}的订阅组合`} subtitle={`跨 ${userPlatforms.length} 个平台统一管理采集周期、有效期和交付方式`} action={<div className="platform-filter"><button className={platformFilter === '全部平台' ? 'active' : ''} onClick={() => setPlatformFilter('全部平台')}>全部平台 <b>{userSubs.length}</b></button>{userPlatforms.map((p) => <button key={p} className={platformFilter === p ? 'active' : ''} onClick={() => setPlatformFilter(p)}>{p} <b>{userSubs.filter((s) => s.platform === p).length}</b></button>)}</div>} />
          <div className="user-subscription-list">{visibleUserSubs.map((s) => <UserSubscriptionRow key={s.id} subscription={s} onAction={() => toast(`${s.id} 的订阅详情已打开`)} />)}</div>
        </section>

        <div className="user-subscription-bottom">
          <section className="card endpoint-summary"><SectionHead title="交付终端" subtitle="该用户订阅可复用已验证终端" action={<button className="text-button">管理终端 <ArrowRight size={14}/></button>}/><div className="endpoint-summary-list">{channels.map((channel, i) => <div key={channel}><div className={`endpoint-mini endpoint-mini-${i === 0 ? 'blue' : i === 1 ? 'green' : 'amber'}`}>{channel === 'Kafka' ? <Radio size={16}/> : channel === '光闸' ? <AirVent size={16}/> : <HardDriveUpload size={16}/>}</div><span><b>{channel}</b><small>{channel === 'Kafka' ? 'user-a / collection-data' : channel === 'SFTP' ? '/incoming/social' : 'GW-03 / outbox'}</small></span><Badge tone="green" dot>正常</Badge></div>)}</div></section>
          <section className="card expiry-summary"><SectionHead title="有效期提醒" subtitle="到期后只停止该用户需求，不影响其他用户"/><div className="expiry-callout"><Clock3 size={19}/><div><b>{expiring ? `${expiring} 个订阅将在 14 天内到期` : '近期没有订阅到期'}</b><span>{expiring ? '微博 · 用户 123 将于 09-10 停止' : '所有订阅有效期均大于 30 天'}</span></div></div><div className="expiry-line"><span>最近到期</span><b>{expiring ? '09-10' : userSubs[0]?.end}</b><i/><span>最晚到期</span><b>{userSubs.map((s)=>s.end).sort().at(-1)}</b></div></section>
        </div>
      </main>
    </div>}

    {mode === 'shared' && <>
      <div className="insight-banner"><div className="insight-icon"><Split size={22}/></div><div><b>发现 386 组订阅存在采集交集</b><span>通过共享采集单元，今天预计减少 31.8 万次重复请求</span></div><button onClick={() => toast('交集分析报告已生成')}>导出分析 <ArrowRight size={15}/></button></div>
      <section className="card overlap-card">
      <SectionHead title="共享采集示例" subtitle="微博用户 123 · 用户信息" action={<Badge tone="green" dot>UNIT-0831 运行中</Badge>} />
      <div className="overlap-visual">
        <div className="subscriber-node blue"><div>A</div><span><b>A 用户</b><small>2 小时 · 至 09-10</small></span></div>
        <div className="merge-lines"><i/><i/></div>
        <div className="unit-node"><div className="unit-orbit"><Database size={24}/></div><span><b>共享采集单元</b><small>当前每 2 小时执行</small></span><Badge tone="green">节省 50%</Badge></div>
        <ArrowRight className="unit-arrow" size={22}/>
        <div className="result-node"><KafkaMark/><span><b>采集一次</b><small>结果进入 Kafka</small></span></div>
        <div className="fan-lines"><i/><i/></div>
        <div className="delivery-pair"><span><b>A</b> 每 2 小时 → Kafka</span><span><b>B</b> 每周快照 → SFTP</span></div>
        <div className="subscriber-node purple"><div>B</div><span><b>B 用户</b><small>1 周 · 至 10-31</small></span></div>
      </div>
      <div className="timeline-card"><div className="timeline-labels"><span>08-01</span><b>今天 08-31</b><span>09-10 · A 到期</span><span>10-31 · B 到期</span></div><div className="timeline-track"><i className="line-a"/><i className="line-b"/><b/><em/></div><p>09-10 后自动降为 B 的每周采集；10-31 后单元进入 IDLE，不再下发任务。</p></div>
      </section>
    </>}

    {mode === 'all' && <section className="card">
      <SectionHead title="全部订阅" subtitle="跨用户、跨平台的运营与审计视图" action={<div className="button-row"><button className="secondary-button"><ListFilter size={15}/> 筛选</button><button className="primary-button" onClick={()=>setModal(true)}><Plus size={15}/> 新建订阅</button></div>} />
      <div className="table-wrap"><table><thead><tr><th>订阅 / 用户</th><th>平台与采集目标</th><th>采集周期</th><th>交付周期</th><th>有效窗口</th><th>共享单元</th><th>状态</th></tr></thead><tbody>{subscriptions.map(s=><tr key={s.id}><td><div className="user-cell"><div className={`avatar avatar-${s.color}`}>{s.avatar}</div><span><b>{s.user}</b><small>{s.id}</small></span></div></td><td><b>{s.target}</b><small className="block-muted">{s.type}</small></td><td>{s.collect}</td><td>{s.delivery} <Badge tone="neutral">{s.channel}</Badge></td><td><b>{s.start} → {s.end}</b></td><td><span className="queue-chip">{s.unit}</span></td><td><Badge tone={s.status==='有效'?'green':'amber'} dot>{s.status}</Badge></td></tr>)}</tbody></table></div>
    </section>}

    {modal && <Modal title={`为${selectedUser}新建采集订阅`} subtitle="选择平台和采集目标，系统会自动查找可复用的采集单元" onClose={()=>setModal(false)} wide><div className="modal-body"><div className="form-grid"><Field label="用户"><select value={selectedUser} onChange={(e)=>setSelectedUser(e.target.value)}>{userProfiles.map((u)=><option key={u.name}>{u.name}</option>)}</select></Field><Field label="平台"><select><option>微博</option><option>新闻网站</option><option>抖音</option><option>小红书</option></select></Field><Field label="资源类型"><select><option>用户信息</option><option>用户动态</option><option>文章列表</option><option>视频动态</option></select></Field><Field label="目标 ID / URL"><input defaultValue="123"/></Field><Field label="开始时间"><input type="date" defaultValue="2026-09-01"/></Field><Field label="结束时间"><input type="date" defaultValue="2026-12-31"/></Field><Field label="采集周期"><select><option>每 2 小时</option><option>每天</option><option>每周</option></select></Field><Field label="交付方式"><select><option>Kafka · 用户默认终端</option><option>SFTP · 用户默认终端</option><option>光闸 · 用户默认终端</option></select></Field></div><div className="reuse-box"><CheckCircle2 size={20}/><div><b>可复用 UNIT-0831</b><span>已有相同的微博用户信息采集单元，无需创建新任务。</span></div><Badge tone="green">预计节省 50%</Badge></div></div><div className="modal-actions"><button className="secondary-button" onClick={()=>setModal(false)}>取消</button><button className="primary-button" onClick={()=>{setModal(false);toast(`已为${selectedUser}创建订阅并绑定共享采集单元`)}}><Check size={15}/> 创建订阅</button></div></Modal>}
  </div>
}

function UserSubscriptionRow({ subscription: s, onAction }) {
  const marks = { '微博': ['微','red'], '新闻网站': ['闻','amber'], '抖音': ['抖','black'], '小红书': ['红','rose'] };
  const [mark, tone] = marks[s.platform] || ['采','blue'];
  return <div className="user-subscription-row">
    <div className={`platform-mark mark-${tone}`}>{mark}</div>
    <div className="subscription-target"><div><Badge tone="neutral">{s.platform}</Badge><b>{s.target.replace(`${s.platform} · `,'')}</b></div><span>{s.type} · <span className="mono">{s.id}</span></span></div>
    <div className="subscription-cycle"><span>采集</span><b>{s.collect}</b></div>
    <div className="subscription-cycle"><span>交付</span><b>{s.delivery}</b><small>{s.channel}</small></div>
    <div className="subscription-window"><span>有效期</span><b>{s.start} → {s.end}</b><small className={s.status === '有效' ? '' : 'warn'}>{s.status}</small></div>
    <div className="subscription-unit"><span>共享单元</span><code>{s.unit}</code></div>
    <button className="subscription-more" onClick={onAction}><MoreHorizontal size={17}/></button>
  </div>
}

function KafkaMark(){return <div className="kafka-mark"><span/><span/><span/><span/><span/></div>}

function Routing({ toast }) {
  const [selected, setSelected] = useState(0);
  const [modal, setModal] = useState(false);
  return <div className="page-stack">
    <div className="stats-grid compact-stats">
      <MiniStat icon={Network} value="12" label="活跃队列" note="全部健康" tone="green"/>
      <MiniStat icon={Code2} value="9" label="采集器" note="4 种运行时" tone="blue"/>
      <MiniStat icon={Boxes} value="64" label="Worker" note="峰值使用 68%" tone="purple"/>
      <MiniStat icon={Clock3} value="1.4s" label="平均排队" note="P95 6.2s" tone="amber"/>
    </div>
    <section className="card queue-board">
      <SectionHead title="任务队列" subtitle="按采集能力分组，特殊网站可以覆盖默认路由" action={<button className="secondary-button" onClick={()=>toast('队列指标已刷新')}><RefreshCcw size={15}/> 刷新</button>}/>
      <div className="queue-grid">{queueRows.map((q,i)=><button key={q.queue} className={`queue-card ${selected===i?'selected':''}`} onClick={()=>setSelected(i)}><div className="queue-head"><div className={`queue-icon q-${q.color}`}><Boxes size={18}/></div><MoreHorizontal size={17}/></div><b>{q.kind}</b><span className="mono">{q.queue}</span><div className="queue-metrics"><div><small>等待</small><strong>{q.waiting}</strong></div><div><small>执行中</small><strong>{q.running}</strong></div><div><small>吞吐</small><strong>{q.rate}</strong></div></div><div className="worker-line"><span>{q.framework} · {q.workers} Workers</span><Badge tone="green" dot>健康</Badge></div></button>)}</div>
    </section>
    <div className="grid-main-side route-lower">
      <section className="card">
        <SectionHead title="路由规则" subtitle="越具体的规则拥有越高优先级" action={<button className="primary-button" onClick={()=>setModal(true)}><Plus size={15}/> 新建覆盖规则</button>}/>
        <div className="route-rule-list"><RouteRule priority="01" title="localnews.example · article" subtitle="签名逆向 · 独立脚本" queue="crawl.news.signature" tone="purple"/><RouteRule priority="02" title="caixin.com · 全部资源" subtitle="Cookie 会话 · 自研框架" queue="crawl.news.cookie" tone="amber"/><RouteRule priority="03" title="news · 平台默认" subtitle="通用采集 · Scrapy" queue="crawl.news.generic" tone="green"/></div>
      </section>
      <section className="card worker-detail">
        <SectionHead title="执行器详情" subtitle={queueRows[selected].queue}/><div className={`big-runtime runtime-${queueRows[selected].color}`}><TerminalSquare size={25}/><div><b>{queueRows[selected].framework}</b><span>{queueRows[selected].workers} 个实例 · 自动伸缩</span></div></div><DetailLine label="采集器版本" value={selected===0?'generic-news v4.8.2':'collector v1.3.0'}/><DetailLine label="代理策略" value={selected===0?'datacenter-default':'residential-cn'}/><DetailLine label="配置版本" value="production / v18"/><DetailLine label="输出 Topic" value="collection.result.raw"/><button className="full-button">查看实时日志 <ArrowUpRight size={15}/></button>
      </section>
    </div>
    {modal && <Modal title="新建网站路由覆盖" subtitle="指定网站将绕过平台默认采集队列" onClose={()=>setModal(false)}><div className="modal-body form-stack"><Field label="新闻网站"><select><option>localnews.example</option><option>caixin.com</option></select></Field><Field label="资源类型"><select><option>全部资源</option><option>article</option><option>channel</option></select></Field><Field label="采集器"><select><option>localnews-signature v0.8.4</option><option>special-news v1.3</option></select></Field><Field label="指定队列"><select><option>crawl.news.signature</option><option>crawl.news.cookie</option><option>crawl.news.browser</option></select></Field></div><div className="modal-actions"><button className="secondary-button" onClick={()=>setModal(false)}>取消</button><button className="primary-button" onClick={()=>{setModal(false);toast('路由规则已创建，新任务将进入指定队列')}}><Route size={15}/> 保存并生效</button></div></Modal>}
  </div>
}
function MiniStat({icon:Icon,value,label,note,tone}){return <div className="mini-stat card"><div className={`stat-icon stat-${tone}`}><Icon size={19}/></div><div><strong>{value}</strong><span>{label}</span></div><small>{note}</small></div>}
function RouteRule({priority,title,subtitle,queue,tone}){return <div className="route-rule"><b>{priority}</b><div className={`route-dot route-${tone}`}><Route size={17}/></div><span><strong>{title}</strong><small>{subtitle}</small></span><ArrowRight size={16}/><span className="queue-chip">{queue}</span><MoreHorizontal size={17}/></div>}
function DetailLine({label,value}){return <div className="detail-line"><span>{label}</span><b>{value}</b></div>}

function KafkaFlow({ toast }) {
  const [selected, setSelected] = useState(events[0]);
  const [paused, setPaused] = useState(false);
  return <div className="page-stack">
    <section className="card kafka-pipeline">
      <SectionHead title="实时事件管道" subtitle="采集结果与用户交付彻底解耦" action={<button className="secondary-button" onClick={()=>setPaused(!paused)}>{paused?<><Play size={15}/>继续</>:<><Pause size={15}/>暂停</>}</button>}/>
      <div className="topic-flow"><TopicNode icon={HardDriveUpload} name="collection.result.raw" metric="7,428 msg/s" tone="amber"/><StreamLine label="Normalizer"/><TopicNode icon={Braces} name="result.normalized" metric="7,392 msg/s" tone="purple"/><StreamLine label="订阅匹配"/><TopicNode icon={Split} name="delivery.command" metric="3,912 msg/s" tone="blue"/><StreamLine label="Adapter"/><TopicNode icon={CheckCircle2} name="delivery.status" metric="3,881 msg/s" tone="green"/></div>
    </section>
    <div className="event-layout">
      <section className="card event-list-card"><SectionHead title="事件流" subtitle={paused?'事件流已暂停':'正在实时接收'} action={<div className={`live-label ${paused?'paused':''}`}><i/> {paused?'PAUSED':'LIVE'}</div>}/><div className="event-list">{events.map(e=><button key={e.id} className={selected.id===e.id?'selected':''} onClick={()=>setSelected(e)}><span className="event-time">{e.time}</span><div><b>{e.type}</b><small>{e.topic}</small></div><Badge tone={e.status==='已交付'||e.status==='已标准化'?'green':e.status==='重试中'?'amber':'blue'}>{e.status}</Badge><ChevronRight size={16}/></button>)}</div></section>
      <section className="card event-inspector"><SectionHead title="事件检查器" subtitle={selected.id} action={<button className="text-button" onClick={()=>toast('事件 JSON 已复制')}>复制 JSON</button>}/><div className="event-meta"><div><span>消息 Key</span><b>{selected.key}</b></div><div><span>消息大小</span><b>{selected.size}</b></div><div><span>匹配订阅</span><b>{selected.matches} 个</b></div></div><pre>{JSON.stringify({schema_version:'1.0',event_id:selected.id,collection_unit_id:selected.key,platform:selected.type.split('/')[0],resource_type:selected.type.split('/')[1],scheduled_at:'2026-08-31T11:42:00Z',collector:{id:'weibo-profile',version:'2.3.1'},data:{target_key:'user_id=123',nickname:'example',followers_count:128409}},null,2)}</pre></section>
      <section className="card match-card"><SectionHead title="订阅匹配" subtitle="本条结果的用户路由"/><div className="match-result"><div className="match-source"><Database size={20}/><span><b>{selected.key}</b><small>共享结果</small></span></div><div className="match-branch"><i/><i/></div><MatchUser letter="A" user="A 用户" status="立即交付" mode="Kafka · JSON" tone="blue"/><MatchUser letter="B" user="B 用户" status="更新待交付快照" mode="SFTP · 周期未到" tone="purple"/></div><div className="match-rule"><Filter size={15}/><span>有效期、资源类型和过滤条件均已校验</span><CheckCircle2 size={16}/></div></section>
    </div>
  </div>
}
function TopicNode({icon:Icon,name,metric,tone}){return <div className="topic-node"><div className={`topic-icon topic-${tone}`}><Icon size={20}/></div><span><b>{name}</b><small>{metric}</small></span><Badge tone="green" dot>健康</Badge></div>}
function StreamLine({label}){return <div className="stream-line"><span>{label}</span><div><i/><i/><i/><i/></div><ArrowRight size={18}/></div>}
function MatchUser({letter,user,status,mode,tone}){return <div className="match-user"><div className={`avatar avatar-${tone}`}>{letter}</div><span><b>{user}</b><small>{mode}</small></span><Badge tone={status.includes('立即')?'green':'neutral'}>{status}</Badge></div>}

function Delivery({ toast }) {
  const [retrying, setRetrying] = useState(false);
  return <div className="page-stack">
    <div className="endpoint-grid"><Endpoint icon={Radio} title="用户 Kafka" count="28 个终端" metric="2,840/s" tone="blue"/><Endpoint icon={HardDriveUpload} title="FTP / SFTP" count="16 个终端" metric="682 文件/日" tone="green"/><Endpoint icon={AirVent} title="光闸服务" count="4 个终端" metric="126 文件/日" tone="amber"/><button className="endpoint-add"><Plus size={22}/><b>添加交付终端</b><span>Kafka、SFTP 或光闸</span></button></div>
    <div className="grid-main-side delivery-middle"><section className="card"><SectionHead title="今日交付趋势" subtitle="按渠道统计的成功交付量" action={<div className="legend"><span className="l-blue">Kafka</span><span className="l-green">SFTP</span><span className="l-amber">光闸</span></div>}/><DeliveryChart/></section><section className="card delivery-health"><SectionHead title="交付健康度" subtitle="过去 24 小时"/><div className="health-big"><strong>99.2%</strong><Badge tone="green">SLA 正常</Badge></div><Capacity label="Kafka" value="99.8%" width={99.8} tone="blue"/><Capacity label="SFTP" value="98.6%" width={98.6} tone="green"/><Capacity label="光闸" value="97.9%" width={97.9} tone="amber"/></section></div>
    <section className="card"><SectionHead title="最近交付任务" subtitle="每个用户、每个终端拥有独立的状态和重试记录" action={<button className="secondary-button"><ListFilter size={15}/> 筛选</button>}/><div className="table-wrap"><table><thead><tr><th>任务 ID</th><th>用户</th><th>交付内容</th><th>渠道</th><th>目标终端</th><th>时间</th><th>状态</th><th></th></tr></thead><tbody>{deliveryRows.map(d=><tr key={d.id}><td><b className="mono">{d.id}</b></td><td>{d.user}</td><td>{d.payload}</td><td><ChannelBadge channel={d.channel}/></td><td>{d.endpoint}</td><td>{d.time}</td><td><Badge tone={d.status==='成功'?'green':d.status==='已入闸'?'blue':'amber'} dot>{retrying&&d.id==='DLV-19028'?'重试已提交':d.status}</Badge></td><td>{d.status==='重试中'?<button className="row-action" onClick={()=>{setRetrying(true);toast('交付重试已提交')}}><RefreshCcw size={14}/> 重试</button>:<MoreHorizontal size={17}/>}</td></tr>)}</tbody></table></div></section>
  </div>
}
function Endpoint({icon:Icon,title,count,metric,tone}){return <div className="endpoint-card card"><div className={`endpoint-icon endpoint-${tone}`}><Icon size={20}/></div><div><b>{title}</b><span>{count}</span></div><strong>{metric}</strong><Badge tone="green" dot>正常</Badge></div>}
function ChannelBadge({channel}){const icon=channel==='Kafka'?<Radio size={13}/>:channel==='光闸'?<AirVent size={13}/>:<HardDriveUpload size={13}/>;return <span className="channel-badge">{icon}{channel}</span>}
function DeliveryChart(){const lines=[[42,48,45,52,61,58,70,68,74,82,79,88],[20,28,25,32,29,36,43,39,46,53,50,58],[8,12,10,16,14,19,17,23,20,27,24,31]];return <div className="chart"><div className="chart-grid">{[0,1,2,3].map(i=><i key={i}/>)}</div><svg viewBox="0 0 660 180" preserveAspectRatio="none">{lines.map((l,i)=><polyline key={i} className={`chart-line line-${i}`} points={l.map((v,j)=>`${j*60},${170-v*1.65}`).join(' ')}/>)}</svg><div className="chart-labels"><span>00:00</span><span>04:00</span><span>08:00</span><span>12:00</span><span>16:00</span><span>现在</span></div></div>}

function ConfigCenter({ toast }) {
  const [scope,setScope]=useState('weibo');
  const [showSecret,setShowSecret]=useState(false);
  const [modal,setModal]=useState(false);
  const scopes=[['global','全局配置','12 项'],['weibo','微博 / 生产','28 项'],['news','新闻平台 / 生产','34 项'],['caixin','财新网 / 专用','9 项'],['delivery','交付服务','18 项']];
  return <div className="config-layout">
    <aside className="card config-tree"><div className="tree-head"><b>配置作用域</b><button><Plus size={15}/></button></div><div className="tree-search"><Search size={14}/><input placeholder="搜索配置"/></div>{scopes.map(([id,name,count])=><button key={id} className={scope===id?'active':''} onClick={()=>setScope(id)}><div><Settings2 size={16}/><span><b>{name}</b><small>{count}</small></span></div><ChevronRight size={15}/></button>)}</aside>
    <main className="page-stack config-main"><section className="card config-header"><div><div className="crumb">配置中心 <ChevronRight size={13}/> {scopes.find(s=>s[0]===scope)?.[1]}</div><h2>{scopes.find(s=>s[0]===scope)?.[1]}</h2><p>当前生效版本 v18 · 更新于今天 10:24</p></div><div className="button-row"><button className="secondary-button"><Clock3 size={15}/> 版本历史</button><button className="primary-button" onClick={()=>setModal(true)}><Plus size={15}/> 新增配置</button></div></section>
      <section className="card"><SectionHead title="运行参数" subtitle="配置通过 Config Service 下发，Worker 本地缓存"/><div className="config-list"><ConfigRow group="collector" name="request_timeout" value="30s" desc="单次采集请求超时"/><ConfigRow group="collector" name="max_concurrency" value="20" desc="单个 Worker 最大并发"/><ConfigRow group="retry" name="max_attempts" value="3" desc="网络错误最大重试次数"/><ConfigRow group="proxy" name="policy_ref" value="proxy://weibo/residential-cn" desc="代理策略引用"/></div></section>
      <section className="card"><SectionHead title="凭证引用" subtitle="数据库只保存引用，敏感值经过权限校验后动态读取" action={<Badge tone="green"><ShieldCheck size={13}/> 已加密</Badge>}/><div className="secret-row"><div className="secret-icon"><KeyRound size={18}/></div><span><b>auth://weibo/account-pool-a</b><small>微博 Cookie 账号池 · revision 22</small></span><code>{showSecret?'demo-key-29fa••••9cd1':'••••••••••••••••••••••••'}</code><button className="secondary-button" onClick={()=>setShowSecret(!showSecret)}>{showSecret?'隐藏':'临时查看'}</button></div></section>
    </main>
    {modal&&<Modal title="新增配置项" subtitle="保存后将生成不可变的新版本" onClose={()=>setModal(false)}><div className="modal-body form-stack"><Field label="配置键"><input defaultValue="collector.page_limit"/></Field><Field label="配置值"><input defaultValue="50"/></Field><Field label="类型"><select><option>整数</option><option>字符串</option><option>布尔值</option></select></Field><Field label="变更说明"><textarea defaultValue="调整默认分页大小"/></Field></div><div className="modal-actions"><button className="secondary-button" onClick={()=>setModal(false)}>取消</button><button className="primary-button" onClick={()=>{setModal(false);toast('配置 v19 已创建并开始灰度下发')}}><Check size={15}/> 保存为 v19</button></div></Modal>}
  </div>
}
function ConfigRow({group,name,value,desc}){return <div className="config-row"><Badge tone="neutral">{group}</Badge><span><b>{name}</b><small>{desc}</small></span><code>{value}</code><button><MoreHorizontal size={17}/></button></div>}

function DeployCenter({ toast }) {
  const [deploying,setDeploying]=useState(false);
  const [progress,setProgress]=useState(0);
  const [modal,setModal]=useState(false);
  const [scaleModal,setScaleModal]=useState(false);
  const [scaleMode,setScaleMode]=useState('worker');
  const [nodeCount,setNodeCount]=useState(4);
  const [workerReplicas,setWorkerReplicas]=useState(8);
  const [desired,setDesired]=useState(10);
  const [scaling,setScaling]=useState(false);
  const [scaleProgress,setScaleProgress]=useState(0);
  useEffect(()=>{if(!deploying)return; const t=setInterval(()=>setProgress(p=>Math.min(p+10,100)),320);return()=>clearInterval(t)},[deploying]);
  useEffect(()=>{if(deploying&&progress>=100){setDeploying(false);toast('v0.8.4 已灰度发布，路由切换成功')}},[deploying,progress,toast]);
  useEffect(()=>{if(!scaling)return; const t=setInterval(()=>setScaleProgress(p=>Math.min(p+10,100)),260);return()=>clearInterval(t)},[scaling]);
  useEffect(()=>{if(scaling&&scaleProgress>=100){if(scaleMode==='node')setNodeCount(desired);else setWorkerReplicas(desired);setScaling(false);toast(scaleMode==='node'?`生产集群已扩容至 ${desired} 个节点`:`generic-news 已扩容至 ${desired} 个实例`)}},[scaling,scaleProgress,scaleMode,desired,toast]);
  const start=()=>{setModal(false);setProgress(0);setDeploying(true)};
  const openScale=(mode)=>{setScaleMode(mode);setDesired(mode==='node'?nodeCount+1:workerReplicas+2);setScaleModal(true)};
  const applyScale=()=>{setScaleModal(false);setScaleProgress(0);setScaling(true)};
  return <div className="page-stack">
    <div className="gitlab-banner"><div className="gitlab-logo"><GitBranch size={23}/></div><div><b>GitLab 已连接</b><span>crawler-group · Webhook 和 Container Registry 工作正常</span></div><Badge tone="green" dot>连接正常</Badge><button className="secondary-button">管理连接</button></div>
    <section className="card pipeline-card"><SectionHead title={deploying?'正在发布 localnews-signature v0.8.4':'最近一次发布流水线'} subtitle={deploying?'预发布 → 生产 · 灰度 20%':'special-news-collector v1.3.0 · 3ac93f1'} action={<Badge tone={deploying?'blue':'green'} dot>{deploying?`${progress}%`:'发布成功'}</Badge>}/><div className="pipeline-flow"><PipelineStep icon={GitCommit} label="代码提交" note="3ac93f1" status="done"/><PipelineLink done/><PipelineStep icon={PackageCheck} label="测试与扫描" note="42 项通过" status="done"/><PipelineLink done={progress>=30||!deploying}/><PipelineStep icon={Boxes} label="构建镜像" note="sha256:a83f" status={deploying&&progress<50?'active':'done'}/><PipelineLink done={progress>=60||!deploying}/><PipelineStep icon={CloudCog} label="部署实例" note="3 / 3 Ready" status={deploying&&progress<80?'active':'done'}/><PipelineLink done={progress>=90||!deploying}/><PipelineStep icon={Route} label="切换路由" note="revision 13" status={deploying?'pending':'done'}/></div>{deploying&&<div className="deploy-progress"><i style={{width:`${progress}%`}}/><span>{progress<30?'运行契约测试':progress<60?'推送镜像并部署新 Worker':progress<90?'执行冒烟采集任务':'原子切换任务路由'}</span></div>}</section>
    <section className="card"><SectionHead title="采集器版本" subtitle="提交、镜像、配置和运行环境全程可追踪" action={<button className="primary-button" onClick={()=>setModal(true)}><Rocket size={15}/> 发布新版本</button>}/><div className="release-list">{releases.map(r=><div className="release-row" key={r.name}><div className={`release-icon ${r.status==='待发布'?'pending':''}`}><FileCode2 size={19}/></div><div className="release-name"><b>{r.name}</b><span>{r.runtime}</span></div><div><Badge tone={r.status==='待发布'?'amber':'blue'}>{r.version}</Badge></div><div className="commit-cell"><GitCommit size={14}/><span><b>{r.commit}</b><small>{r.branch}</small></span></div><div><span className="muted-label">环境</span><b>{r.env}</b></div><div><span className="muted-label">实例</span><b>{r.replicas}</b></div><div><Badge tone={r.status==='待发布'?'amber':'green'} dot>{r.status}</Badge><small className="release-time">{r.time}</small></div><button className="row-action" onClick={()=>r.status==='待发布'?setModal(true):toast(`${r.name} 详情已加载`)}>{r.status==='待发布'?'发布':'详情'} <ChevronRight size={14}/></button></div>)}</div></section>
    <section className="card multi-node-card">
      <SectionHead title="生产集群 · 多节点运行拓扑" subtitle="采集器实例跨节点均衡部署，支持手动扩 Worker 或增加执行节点" action={<div className="button-row"><button className="secondary-button" onClick={()=>openScale('worker')}><Boxes size={15}/> 扩容 Worker</button><button className="primary-button" onClick={()=>openScale('node')}><Plus size={15}/> 添加节点</button></div>}/>
      <div className="cluster-overview"><ClusterMetric label="执行节点" value={nodeCount} note="全部 Ready"/><ClusterMetric label="Worker 实例" value={61+(workerReplicas-8)} note={`容量 ${nodeCount*20}`}/><ClusterMetric label="可用区" value="3" note="跨区容灾"/><ClusterMetric label="调度策略" value="均衡" note="反亲和优先"/></div>
      <div className="node-topology">{Array.from({length:nodeCount},(_,i)=><NodeCard key={i} index={i} fresh={i>=4}/>)}</div>
      <div className="placement-table"><div className="placement-head"><span>采集器</span><span>运行实例</span><span>节点分布</span><span>队列</span><span>状态</span></div><PlacementRow name="generic-news" replicas={workerReplicas} nodes={Math.min(nodeCount,4)} queue="crawl.news.generic"/><PlacementRow name="special-news" replicas={3} nodes={Math.min(nodeCount,3)} queue="crawl.news.cookie"/><PlacementRow name="weibo-suite" replicas={6} nodes={Math.min(nodeCount,4)} queue="crawl.weibo"/></div>
      {scaling&&<div className="scale-progress"><LoaderCircle className="spin" size={16}/><span>{scaleMode==='node'?'正在初始化新节点并加入生产集群':'正在跨节点创建 Worker 实例'}</span><div><i style={{width:`${scaleProgress}%`}}/></div><b>{scaleProgress}%</b></div>}
    </section>
    <div className="deploy-bottom"><section className="card"><SectionHead title="部署目标" subtitle="隔离运行，资源和权限由模板约束" action={<button className="text-button" onClick={()=>openScale('node')}>容量管理 <ArrowRight size={14}/></button>}/><div className="target-grid"><DeployTarget name="生产集群" meta={`cn-east-1 · Kubernetes · ${nodeCount} 节点`} workers={`${61+(workerReplicas-8)}/${nodeCount*20} Workers`} health="健康" onScale={()=>openScale('worker')}/><DeployTarget name="预发布集群" meta="cn-east-1 · Kubernetes · 2 节点" workers="6/12 Workers" health="健康"/><DeployTarget name="脚本沙箱" meta="isolated-runner · Docker · 1 节点" workers="3/16 Jobs" health="健康"/></div></section><section className="card safety-card"><SectionHead title="发布保护" subtitle="生产环境默认开启"/><Safety icon={ShieldCheck} title="协议契约测试"/><Safety icon={Split} title="20% 灰度流量"/><Safety icon={RefreshCcw} title="一键版本回滚"/><Safety icon={Network} title="跨节点反亲和"/></section></div>
    {modal&&<Modal title="发布 localnews-signature v0.8.4" subtitle="镜像已由 GitLab CI 构建并通过契约测试" onClose={()=>setModal(false)} wide><div className="modal-body"><div className="release-summary"><div className="release-artifact"><Boxes size={23}/><span><b>registry/crawlers/localnews-signature</b><small>sha256:04b9a7c2…e281 · 218 MB</small></span><Badge tone="green"><Check size={13}/> 已验证</Badge></div><div className="form-grid"><Field label="目标环境"><select><option>生产环境</option><option>预发布环境</option></select></Field><Field label="发布策略"><select><option>灰度发布 · 20%</option><option>蓝绿发布</option><option>全量发布</option></select></Field><Field label="绑定队列"><input defaultValue="crawl.news.signature"/></Field><Field label="配置版本"><select><option>production / v18</option></select></Field></div><div className="deploy-checks"><span><CheckCircle2/>42 项测试通过</span><span><CheckCircle2/>无高危漏洞</span><span><CheckCircle2/>回滚版本 v0.8.3 就绪</span></div></div></div><div className="modal-actions"><button className="secondary-button" onClick={()=>setModal(false)}>取消</button><button className="primary-button" onClick={start}><Rocket size={15}/> 开始灰度发布</button></div></Modal>}
    {scaleModal&&<Modal title="手动扩容生产集群" subtitle="扩容操作会先通过健康检查，再逐步加入现有任务流量" onClose={()=>setScaleModal(false)} wide><div className="scale-tabs"><button className={scaleMode==='worker'?'active':''} onClick={()=>{setScaleMode('worker');setDesired(workerReplicas+2)}}><Boxes size={16}/><span><b>扩 Worker 实例</b><small>提高指定采集器并发</small></span></button><button className={scaleMode==='node'?'active':''} onClick={()=>{setScaleMode('node');setDesired(nodeCount+1)}}><ServerCog size={16}/><span><b>添加执行节点</b><small>提高集群总容量</small></span></button></div><div className="modal-body scale-modal-body">{scaleMode==='worker'?<div className="form-grid"><Field label="目标采集器"><select><option>generic-news</option><option>special-news</option><option>weibo-suite</option></select></Field><Field label="部署集群"><select><option>生产集群 · cn-east-1</option></select></Field><Field label="扩容策略"><select><option>跨节点均衡分布</option><option>指定节点标签</option></select></Field><Field label="生效方式"><select><option>立即生效</option><option>定时生效</option></select></Field></div>:<div className="form-grid"><Field label="节点模板"><select><option>crawler-standard · 8C16G</option><option>crawler-browser · 16C32G</option></select></Field><Field label="目标可用区"><select><option>自动均衡可用区</option><option>cn-east-1a</option><option>cn-east-1b</option></select></Field><Field label="节点标签"><input defaultValue="workload=crawler"/></Field><Field label="允许队列"><select><option>全部采集队列</option><option>仅 Browser 队列</option></select></Field></div>}<div className="scale-counter"><div><span>{scaleMode==='worker'?'当前实例':'当前节点'}</span><b>{scaleMode==='worker'?workerReplicas:nodeCount}</b></div><ArrowRight size={21}/><div className="desired-count"><span>{scaleMode==='worker'?'目标实例':'目标节点'}</span><div><button aria-label="减少数量" onClick={()=>setDesired(Math.max((scaleMode==='worker'?workerReplicas:nodeCount)+1,desired-1))}>−</button><b>{desired}</b><button aria-label="增加数量" onClick={()=>setDesired(desired+1)}>+</button></div></div><div className="capacity-impact"><Zap size={17}/><span><b>预计容量 +{scaleMode==='worker'?(desired-workerReplicas)*160:(desired-nodeCount)*20*160}/min</b><small>{scaleMode==='worker'?'约 45 秒完成，无需停止现有实例':'约 2 分钟完成，节点 Ready 后自动接收任务'}</small></span></div></div><div className="scale-notice"><ShieldCheck size={17}/><span>系统会执行镜像预热、健康检查和跨节点均衡；失败时自动回退，不影响正在运行的任务。</span></div></div><div className="modal-actions"><button className="secondary-button" onClick={()=>setScaleModal(false)}>取消</button><button className="primary-button" onClick={applyScale}><ArrowUpRight size={15}/> 确认扩容至 {desired}</button></div></Modal>}
  </div>
}
function PipelineStep({icon:Icon,label,note,status}){return <div className={`pipeline-step ${status}`}><div>{status==='done'?<Check size={18}/>:status==='active'?<LoaderCircle className="spin" size={18}/>:<Icon size={18}/>}</div><span><b>{label}</b><small>{note}</small></span></div>}
function PipelineLink({done}){return <div className={`pipeline-link ${done?'done':''}`}><i/></div>}
function ClusterMetric({label,value,note}){return <div><span>{label}</span><b>{value}</b><small>{note}</small></div>}
function NodeCard({index,fresh}){const zones=['1a','1b','1c'];const used=[16,14,17,14,0,0];return <div className={`node-card ${fresh?'fresh':''}`}><div className="node-card-head"><ServerCog size={16}/><b>crawler-node-{String(index+1).padStart(2,'0')}</b><Badge tone={fresh?'blue':'green'} dot>{fresh?'新节点':'Ready'}</Badge></div><div className="node-load"><span>Worker {used[index]??0}/20</span><b>{zones[index%3]}</b></div><div className="progress"><i className={fresh?'progress-blue':'progress-green'} style={{width:`${((used[index]??0)/20)*100}%`}}/></div><div className="node-tags"><span>zone-{zones[index%3]}</span><span>{index===2?'browser':'general'}</span></div></div>}
function PlacementRow({name,replicas,nodes,queue}){return <div className="placement-row"><b>{name}</b><span>{replicas} 实例</span><span className="node-dots">{Array.from({length:nodes},(_,i)=><i key={i}/>)}</span><code>{queue}</code><Badge tone="green" dot>均衡</Badge></div>}
function DeployTarget({name,meta,workers,health,onScale}){return <div className="deploy-target"><div><ServerCog size={18}/></div><span><b>{name}</b><small>{meta}</small></span><b>{workers}</b><Badge tone="green" dot>{health}</Badge>{onScale&&<button className="row-action" onClick={onScale}>扩容 <ArrowUpRight size={13}/></button>}</div>}
function Safety({icon:Icon,title}){return <div className="safety-row"><Icon size={17}/><span>{title}</span><Badge tone="green">已开启</Badge></div>}

function App() {
  const [page, setPage] = useState('overview');
  const [collapsed, setCollapsed] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const toast = React.useCallback((msg) => { setToastMsg(msg); window.clearTimeout(window.__cmToast); window.__cmToast = window.setTimeout(() => setToastMsg(''), 2800); }, []);
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'auto' }); }, [page]);
  const [title, subtitle] = pageMeta[page];
  const content = useMemo(() => ({
    overview: <Overview goTo={setPage}/>,
    platforms: <Platforms toast={toast}/>,
    subscriptions: <Subscriptions toast={toast}/>,
    routing: <Routing toast={toast}/>,
    kafka: <KafkaFlow toast={toast}/>,
    delivery: <Delivery toast={toast}/>,
    config: <ConfigCenter toast={toast}/>,
    deploy: <DeployCenter toast={toast}/>,
  })[page], [page, toast]);

  return (
    <div className={`app-shell ${collapsed ? 'nav-collapsed' : ''}`}>
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark"><span/><span/><span/><span/></div><div><strong>CrawlMatrix</strong><small>采集业务控制台</small></div></div>
        <nav>{navItems.map(({id,label,icon:Icon}) => <button key={id} className={page===id?'active':''} onClick={()=>setPage(id)} title={collapsed?label:''}><Icon size={18}/><span>{label}</span>{id==='subscriptions'&&<em>3</em>}{id==='deploy'&&<i/>}</button>)}</nav>
        <div className="sidebar-bottom"><div className="system-health"><div className="health-orb"><Activity size={16}/></div><div><b>系统运行正常</b><span>全部服务在线</span></div></div><button className="collapse-button" onClick={()=>setCollapsed(!collapsed)}><PanelLeftClose size={17}/><span>收起导航</span></button></div>
      </aside>
      <main className="main-area">
        <header className="topbar"><div className="mobile-brand"><Menu size={20}/></div><div className="page-title"><h1>{title}</h1><p>{subtitle}</p></div><div className="top-actions"><div className="env-select"><span>环境</span><b><i/>生产环境</b><ChevronDown size={14}/></div><IconButton label="全局搜索"><Search size={18}/></IconButton><div className="notification"><IconButton label="通知"><Bell size={18}/></IconButton><i>3</i></div><div className="profile"><div>管</div><span><b>管理员</b><small>平台工程组</small></span><ChevronDown size={14}/></div></div></header>
        <div className="page-content">{content}</div>
      </main>
      {toastMsg && <div className="toast"><CheckCircle2 size={18}/><span>{toastMsg}</span></div>}
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
