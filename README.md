# CrawlMatrix Console Demo

用于讨论多平台采集、共享订阅、动态调度、Kafka 数据流、多渠道交付、配置中心和 GitLab 自动部署的交互式前端 Demo。

在线演示：<https://vibex-m.github.io/CrawlerMatrix-Demo/>

## 本地运行

```bash
npm install
npm run dev
```

打开 `http://localhost:5173`。

生产构建：

```bash
npm run build
npm run preview
```

## 演示模块

- 运行总览：共享采集收益、链路状态、任务和资源水位。
- 平台与网站：平台自动建表、新闻共享表、网站专用队列与接入向导。
- 用户订阅：默认按用户聚合跨平台订阅，并提供平台筛选、独立到期时间、A/B 共享关系与分渠道交付视图。
- 采集与队列：Scrapy、自研框架、独立脚本及路由覆盖规则。
- Kafka 数据流：原始结果、标准化、订阅匹配、交付命令和状态事件。
- 分发中心：用户 Kafka、FTP/SFTP、光闸终端和独立重试。
- 配置中心：版本化配置、代理策略与敏感凭证引用。
- 自动化部署：GitLab 提交、测试、镜像、灰度部署、切换路由和回滚；支持多节点运行拓扑、Worker 实例扩容和手动添加执行节点。

当前版本是纯前端演示，所有数据和操作均为本地模拟，不会连接真实 Redis、Kafka、GitLab 或数据库。
