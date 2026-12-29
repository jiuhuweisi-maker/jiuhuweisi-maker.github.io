/**
 * 冒险委托板数据 —— 网站唯一的项目清单。
 *
 * 以后添加项目：复制一个对象，填好字段即可，页面会自动多出一张卡。
 * 规则：
 *   - `url`  / `repo` 必须是真实可访问的地址；没有就留空（省略）。
 *     留空时卡片只展示介绍和状态，不会显示任何可点击的假按钮。
 *   - 不要编造成果、数据或完成状态；状态用 status 里的五种之一。
 *   - `icon` 取自 src/data/icons.ts，`category` 用于委托板筛选。
 *   - `detail` 是可选的「委托档案」：只写仓库 README / 描述里可核对的真实内容，
 *     字段缺失就自动隐藏，不要为了填满而编截图、Demo 或运行数据。
 */

import type { IconName } from './icons';

export type ProjectStatus = 'active' | 'wip' | 'experiment' | 'done' | 'unreleased';
export type ProjectCategory = 'robot' | 'ai' | 'video' | 'network' | 'unreleased';
export type ProjectAccent = 'amber' | 'lavender' | 'cyan' | 'rose' | 'mint';

/** 重点项目的可选档案。全部字段都可省略，缺什么就不显示什么。 */
export interface ProjectDetail {
  /** 档案里实际解决的问题 / 项目在做什么 */
  problem: string;
  /** 真实使用的技术，取自仓库说明 */
  stack?: string[];
  /** 当前开发状态的真实说明 */
  state?: string;
  /** 真实的方向 / 章节清单（例如实验室的九大方向） */
  areas?: string[];
  /** 真实可访问的分项链接（Demo、README、文档等） */
  links?: { label: string; href: string }[];
}

export interface Project {
  id: string;
  name: string;
  en: string;
  description: string;
  tags: string[];
  status: ProjectStatus;
  category: ProjectCategory;
  icon: IconName;
  accent: ProjectAccent;
  /** 特殊皮肤：'forbidden' = 恶魔酒馆禁忌契约（深暗紫黑 + 玫红霓虹） */
  variant?: 'forbidden';
  /** 用本地图片替代像素图标（与 icon 二选一，目前仅特殊皮肤使用） */
  iconImage?: string;
  /** 特殊皮肤的自定义状态牌文案 */
  badgeLabel?: string;
  /** 特殊皮肤的主按钮文案 */
  ctaLabel?: string;
  /** 卡片整体 + 「访问项目」按钮指向的真实地址；没有公开地址时省略 */
  url?: string;
  /** 真实 GitHub 仓库地址；省略则不显示 GitHub 按钮 */
  repo?: string;
  /** 卡片上钉的小纸条备注，可省略 */
  note?: string;
  /** 有真实内容时才填，会在委托板下方生成一张档案卡 */
  detail?: ProjectDetail;
}

export const STATUS_META: Record<ProjectStatus, { label: string; hint: string }> = {
  active: { label: '开发中', hint: '仍在持续更新' },
  wip: { label: '进行中', hint: '持续记录中' },
  experiment: { label: '实验中', hint: '可能会有变动' },
  done: { label: '已完成', hint: '成果可以查看' },
  unreleased: { label: '未公开', hint: '暂无公开链接' },
};

export const CATEGORY_META: { id: ProjectCategory | 'all'; label: string }[] = [
  { id: 'all', label: '全部委托' },
  { id: 'robot', label: 'QQ 机器人' },
  { id: 'ai', label: 'AI 实验室' },
  { id: 'video', label: '影像创作' },
  { id: 'network', label: '网络与站点' },
  { id: 'unreleased', label: '未公开' },
];

export const projects: Project[] = [
  {
    id: 'neon-rain',
    name: 'NEON RAIN · 雨夜一闪',
    en: '4K RHYTHM / THREE.JS',
    description:
      '东京雨夜四轨（D/F/J/K + 上滑重斩）3D 音游：11 首曲库双难度谱面、5 位可切换角色、无遮挡激光灯效、60Hz/120Hz 帧率调节与一键全屏，桌面键盘与手机横屏多指触控均已实测优化。',
    tags: ['Three.js', '4K 音游', '11 首曲库', '60/120Hz'],
    status: 'active',
    category: 'network',
    icon: 'flask',
    accent: 'cyan',
    url: 'https://jiuhuweisi.com/play/neon-rain',
    repo: 'https://github.com/jiuhuweisi-maker/neon-rain',
    note: '在线试玩 · jiuhuweisi.com',
    detail: {
      problem:
        '在纯浏览器里还原爽快跟手的 4K 音游体验：严格 BPM 拍格量化、对称异手双押、16 分交替交互、清脆上滑音效，并针对手机横屏做到低延迟多指触控与全屏防遮挡。',
      stack: ['Three.js', 'Vite', 'Web Audio', 'GLB 懒加载', 'Cloudflare Pages'],
      state: '已完成 11 首曲目（含 AIZO 等）、5 角色、60/120Hz 切换、常驻全屏与安卓真机横屏触控实测，完整试玩托管于 jiuhuweisi.com。',
      links: [
        { label: '在线试玩 (jiuhuweisi.com)', href: 'https://jiuhuweisi.com/play/neon-rain' },
        { label: 'GitHub 源码仓库', href: 'https://github.com/jiuhuweisi-maker/neon-rain' },
        { label: '音乐作者 · 司冯版 (B站)', href: 'https://space.bilibili.com/295034799' },
      ],
    },
  },
  {
    id: 'akina-01-drift',
    name: 'AKINA 01 · 雨夜漂移环线',
    en: 'NIGHT CIRCUIT DRIFT / THREE.JS',
    description:
      '秋名山与赛博涩谷双闭环雨夜 3D 漂移竞速：6 台实车车库与 4 维改装、零卡顿分叉落雷与斑马线奇遇、127 BPM Tokyo Drift 卡拍漂移，支持亲录 1 圈数据作为「车神」AI 同场对决。',
    tags: ['Three.js', '雨夜漂移', '6 车车库', '亲录车神 AI'],
    status: 'done',
    category: 'network',
    icon: 'car',
    accent: 'cyan',
    url: 'https://github.com/jiuhuweisi-maker/akina-01-drift',
    repo: 'https://github.com/jiuhuweisi-maker/akina-01-drift',
    note: '开源仓库 · 在线试玩见 jiuhuweisi.com',
    detail: {
      problem:
        '在纯浏览器里跑出高帧率、手感跟手、有雨夜氛围且可长期刷圈的 3D 漂移环线，支持玩家用自己的实录跑圈直接训练「车神」AI 对手。',
      stack: ['Three.js', 'Vite', 'Web Audio', 'GLB 懒加载', 'Cloudflare Pages'],
      state: '已完成双闭环赛道、6 车改装、亲录车神 AI、4 档分辨率与横屏全屏自适应，在线试玩托管于 jiuhuweisi.com。',
      links: [
        { label: 'GitHub 源码仓库', href: 'https://github.com/jiuhuweisi-maker/akina-01-drift' },
        { label: '在线试玩 (jiuhuweisi.com)', href: 'https://jiuhuweisi.com/play/akina-01-drift' },
      ],
    },
  },
  {
    id: 'pukey-trainer',
    name: 'Bistro Trainer · 恶魔酒馆代打终端',
    en: 'DEMON BAR / FORBIDDEN CONTRACT',
    description:
      '亲爱的，手抖了吗？还是怕被我灌到死呀？不如把杯子交给我吧——实时透视三杯真实度数、全自动算牌核爆、11 条结局路线一条不落。别挣扎了，点进来……是你需要地狱哦♡',
    tags: ['UE4SS', '透视代打', '11 结局', 'Python'],
    status: 'active',
    category: 'ai',
    icon: 'mug',
    accent: 'rose',
    variant: 'forbidden',
    iconImage: '/femme_hell_icon.png',
    badgeLabel: '禁忌契约',
    ctaLabel: '签下契约',
    url: 'https://github.com/jiuhuweisi-maker/pukey-auto-drink',
    repo: 'https://github.com/jiuhuweisi-maker/pukey-auto-drink',
    note: '乖乖坐好，这杯我亲自喂你喝下去。',
  },
  {
    id: 'whale-ring',
    name: '鲸戒 · QQ AI 机器人',
    en: 'WHALE RING / QQ BOT',
    description:
      '拟人化 AI 聊天机器人的主仓库：从固定源码逐文件验指纹后构建完整运行源，包含精确回执、共用日记、按人物与会话检索，以及更新保护。私人记忆、角色与凭据都不入库。',
    tags: ['QQ', 'AI 聊天', 'DSH', '自动化'],
    status: 'active',
    category: 'robot',
    icon: 'whale',
    accent: 'cyan',
    url: 'https://github.com/jiuhuweisi-maker/qq-whale-girl-diary',
    repo: 'https://github.com/jiuhuweisi-maker/qq-whale-girl-diary',
    note: '店里的常驻招牌委托',
  },
  {
    id: 'dafeiyu-astrbot',
    name: '大肥鱼 · AstrBot 全家桶',
    en: 'DAFEIYU / ASTRBOT',
    description:
      'AstrBot + NapCat + 大模型的 QQ 机器人全家桶仓库，收录部署资料与踩坑合集。会看会听会说话的鲸鱼娘原型就藏在这里。',
    tags: ['AstrBot', 'NapCat', 'QQ Bot'],
    status: 'done',
    category: 'robot',
    icon: 'bot',
    accent: 'lavender',
    url: 'https://github.com/jiuhuweisi-maker/dafeiyu-astrbot',
    repo: 'https://github.com/jiuhuweisi-maker/dafeiyu-astrbot',
  },
  {
    id: 'dsh-prompt-kit',
    name: 'DSH Prompt Kit',
    en: 'PROMPT KIT',
    description:
      '给 AI Agent 用的结构化提示词模板：把「做个视频」拆成数据契约、视觉规格、渲染管线和验收清单，让想法能被稳定复现。',
    tags: ['Prompt', 'Agent', '模板'],
    status: 'done',
    category: 'ai',
    icon: 'scroll',
    accent: 'amber',
    url: 'https://github.com/jiuhuweisi-maker/dsh-prompt-kit',
    repo: 'https://github.com/jiuhuweisi-maker/dsh-prompt-kit',
  },
  {
    id: 'ai-automation-lab',
    name: 'AI 自动化实验室',
    en: 'AUTOMATION LAB',
    description:
      '记录我折腾 AI Agent、多模型协作、服务器自动化和各种 AI 创作工具的实验过程。成功的、翻车的，都留一点记录。',
    tags: ['AI Agent', 'Automation', 'Multi-Model'],
    status: 'wip',
    category: 'ai',
    icon: 'flask',
    accent: 'mint',
    url: 'https://github.com/jiuhuweisi-maker/ai-automation-lab',
    repo: 'https://github.com/jiuhuweisi-maker/ai-automation-lab',
    note: '九大方向 · 持续记录中',
    detail: {
      problem:
        '把散落在各个项目里的 AI 实践集中成一份能查证的记录：明确区分「已验证」「进行中」「待整理」，不把「用过」写成「验证过结果」。',
      stack: ['AI Agent 协作', '多模型 API', 'VPS 自动化', 'AI 视频剪辑', '提示词工程'],
      state: '仓库已公开（MIT），九大方向与编号实验持续补充中；这里只引用仓库里真实存在的条目。',
      areas: [
        '01 AI Agent 协作',
        '02 多模型与 API',
        '03 QQ 智能机器人',
        '04 VPS 自动化',
        '05 AI 网站开发',
        '06 AI 视频自动剪辑',
        '07 AI 图像与音乐',
        '08 社交平台自动化',
        '09 AI 工具与工作流',
      ],
      links: [
        { label: '仓库 README', href: 'https://github.com/jiuhuweisi-maker/ai-automation-lab#readme' },
      ],
    },
  },
  {
    id: 'ifish-v5',
    name: 'IFISH V5',
    en: 'AI FILM / CONCEPT',
    description:
      '83 秒 1080p60 概念短片：用 GPT 生成素材，配一套可复现的 2D 动态图形工程。一次把「AI 动画」做成完整片子的尝试。',
    tags: ['AI 动画', 'Motion Graphics', '短片'],
    status: 'done',
    category: 'video',
    icon: 'film',
    accent: 'rose',
    url: 'https://github.com/jiuhuweisi-maker/IFISH-v5',
    repo: 'https://github.com/jiuhuweisi-maker/IFISH-v5',
  },
  {
    id: 'cs2-skin-price-trend',
    name: 'CS2 饰品价格走势视频',
    en: 'CS2 / DATA MOTION',
    description:
      '把 CS2 饰品的真实历史价格做成 90 秒 1080p 动态走势视频：数据抓取、Canvas 渲染、ffmpeg 合成一条龙。',
    tags: ['CS2', '数据可视化', '视频'],
    status: 'done',
    category: 'video',
    icon: 'chart',
    accent: 'amber',
    url: 'https://github.com/jiuhuweisi-maker/cs2-skin-price-trend',
    repo: 'https://github.com/jiuhuweisi-maker/cs2-skin-price-trend',
    detail: {
      problem:
        '把两件 CS2 饰品的真实历史价格做成 90 秒 1080p 走势视频；数据来自 csgoskins.gg 的真实抓取值，仓库明确声明无模拟数据。',
      stack: ['Python', 'Canvas', 'ffmpeg', 'csgoskins.gg'],
      state: '成片 1920×1080 / 30fps / 90s，仓库内另有 skin-reveal 本地交互工作台。',
      links: [
        { label: '查看仓库', href: 'https://github.com/jiuhuweisi-maker/cs2-skin-price-trend' },
      ],
    },
  },
  {
    id: 'stock-price-reveal',
    name: '股票走势视频工作台',
    en: 'STOCK PRICE REVEAL',
    description:
      '本地运行的 A 股、港股、美股历史走势与「收益揭晓」短视频制作台：支持 K 线复盘、横轴时间跨度滑块调节，以及导出 9:16 / 16:9 / 1:1 MP4、PNG 与 CSV。',
    tags: ['股票走势', 'Canvas', 'ffmpeg', 'FastAPI'],
    status: 'done',
    category: 'video',
    icon: 'chart',
    accent: 'mint',
    url: 'https://github.com/jiuhuweisi-maker/stock-price-reveal',
    repo: 'https://github.com/jiuhuweisi-maker/stock-price-reveal',
    note: '下载双击 启动.bat 即用',
    detail: {
      problem:
        '把 A 股、港股、美股历史日线做成可交互复盘与收益揭晓短视频；无需 API Key，下载仓库后双击 启动.bat 即可在本地运行与导出。',
      stack: ['Python / FastAPI', 'Canvas 2D', 'ffmpeg', '东方财富 / 腾讯财经 / Yahoo Finance'],
      state: '独立仓库已公开（MIT）；预览、保存 PNG 与下载 CSV 开箱可用，导出 MP4 需本机 ffmpeg。',
      links: [
        { label: '查看仓库', href: 'https://github.com/jiuhuweisi-maker/stock-price-reveal' },
        { label: '使用文档', href: 'https://github.com/jiuhuweisi-maker/stock-price-reveal#readme' },
      ],
    },
  },
  {
    id: 'tun-postmortem',
    name: 'TUN 代理自环复盘',
    en: 'NETWORK POSTMORTEM',
    description:
      '一次移动端 TUN 客户端超时的完整排查复盘：缺少节点 IP 直连规则造成的自环。文档已脱敏公开，只留方法与结论。',
    tags: ['网络', 'TUN', '复盘'],
    status: 'done',
    category: 'network',
    icon: 'radar',
    accent: 'cyan',
    url: 'https://github.com/jiuhuweisi-maker/proxy-tun-loop-postmortem',
    repo: 'https://github.com/jiuhuweisi-maker/proxy-tun-loop-postmortem',
    detail: {
      problem:
        '同一份订阅、同一个节点，一端正常一端全超时；复盘定位到订阅规则缺少节点自身 IP 的 DIRECT，出站连接被 TUN 二次送回代理形成自环。',
      stack: ['mihomo / Clash.Meta', 'TUN', 'IP-CIDR,DIRECT', '规则顺序'],
      state: '复盘文档已脱敏公开，不含真实 IP、UUID、密钥或订阅令牌，只保留方法与结论。',
      links: [
        { label: '阅读复盘', href: 'https://github.com/jiuhuweisi-maker/proxy-tun-loop-postmortem' },
      ],
    },
  },
  {
    id: 'residential-dual-exit-rules',
    name: '双出口精准家宽分流规则',
    en: 'RESIDENTIAL DUAL-EXIT RULES',
    description:
      '面向住宅家宽 IP + 高并发机房 IP 双出口的精准分流规则集与脱敏模板：将 AI、流媒体、高风控站点与 60 个 IP/纯净度检测站留在住宅家宽，海外 DoH、GitHub 下载与 MATCH 兜底卸荷到机房，彻底解决家宽并发上限打爆拒连。',
    tags: ['Mihomo', 'FlClash', 'Shadowrocket', '家宽分流'],
    status: 'active',
    category: 'network',
    icon: 'portal',
    accent: 'cyan',
    url: 'https://github.com/jiuhuweisi-maker/residential-dual-exit-rules',
    repo: 'https://github.com/jiuhuweisi-maker/residential-dual-exit-rules',
    note: '支持 rule-providers 自动同步',
    detail: {
      problem:
        '商用静态住宅出口通常存在 75–80 并发连接上限，桌面端全量走家宽易触发 SOCKS5 拒连；本项目拆分 8 份模块化规则集与独立可切换「广告拦截」策略组（iPhone 特供默认不拦截），兼顾纯净度与稳定性。',
      stack: ['Mihomo / FlClash', 'Shadowrocket', 'Classical Rule Providers', 'YAML Templates'],
      state: '已脱敏公开（MIT）；提供 8 份远程 rule-providers 规则集与 3 份脱敏开箱模板，通过 mihomo -t 全量校验。',
      links: [
        { label: '查看仓库', href: 'https://github.com/jiuhuweisi-maker/residential-dual-exit-rules' },
        { label: '规则集目录', href: 'https://github.com/jiuhuweisi-maker/residential-dual-exit-rules/tree/main/rules' },
        { label: '配置模板', href: 'https://github.com/jiuhuweisi-maker/residential-dual-exit-rules/tree/main/templates' },
      ],
    },
  },
  {
    id: 'vps-proxy-playbook',
    name: 'VPS 代理搭建与踩坑手册',
    en: 'VPS PROXY PLAYBOOK',
    description:
      '从零搭建与跨 IP 迁移代理栈的完整实践手册：涵盖 s-ui 数据库 BLOB 陷阱、Caddy 2.6 + Let\'s Encrypt 真证书、简洁单分组直连规则，以及 SSH 隧道免密本地管理面板。',
    tags: ['VPS', 's-ui', 'Caddy', 'SSH 隧道'],
    status: 'done',
    category: 'network',
    icon: 'shield',
    accent: 'cyan',
    url: 'https://github.com/jiuhuweisi-maker/vps-proxy-playbook',
    repo: 'https://github.com/jiuhuweisi-maker/vps-proxy-playbook',
    note: '含脱敏面板与规则模板',
    detail: {
      problem:
        '沉淀跨机迁移、客户端自签证书导入失败、TUN 自环、国内 CDN 泄露真实 IP 等真实踩坑与解法，并提供开箱即用的脱敏模板与本地免密管理面板源码。',
      stack: ['s-ui / sing-box', 'Caddy 2.6 / ACME', 'Mihomo 规则', 'Python / SQLite / SSH 隧道'],
      state: '已脱敏公开；含部署迁移、规则避坑、面板设计文档与配置模板，不含任何真实 IP 或凭据。',
      links: [
        { label: '查看仓库', href: 'https://github.com/jiuhuweisi-maker/vps-proxy-playbook' },
        { label: '迁移踩坑', href: 'https://github.com/jiuhuweisi-maker/vps-proxy-playbook/blob/main/docs/01-deploy-and-migration.md' },
        { label: '规则避坑', href: 'https://github.com/jiuhuweisi-maker/vps-proxy-playbook/blob/main/docs/02-pitfalls-and-rules.md' },
      ],
    },
  },
  {
    id: 'flclash-usb-auto-switch',
    name: 'FlClash 手机 USB + 热点无感切换',
    en: 'FLCLASH USB AUTO-SWITCH',
    description:
      'Windows 连接安卓 USB 共享网络与电脑热点/WLAN 时的无感切换工具集：通过 ADB 端口转发与 Mihomo fallback 故障转移组保持 FlClash TUN 常驻不断线，同时修复 TUN MTU、QUIC 与 AI/Copilot 分流阻塞。',
    tags: ['FlClash', 'ADB', 'TUN', 'PowerShell'],
    status: 'active',
    category: 'network',
    icon: 'radar',
    accent: 'cyan',
    url: 'https://github.com/jiuhuweisi-maker/flclash-usb-auto-switch',
    repo: 'https://github.com/jiuhuweisi-maker/flclash-usb-auto-switch',
    note: '插拔 USB 不断流',
    detail: {
      problem:
        '解决安卓 USB RNDIS 共享网络下开电脑端 FlClash 导致 Gemini / Antigravity / Copilot 异常、双层代理卡顿，以及拔插 USB 需反复手关重开代理的痛点。',
      stack: ['PowerShell', 'Python', 'ADB forward', 'Mihomo fallback / TUN'],
      state: '仓库已脱敏公开（MIT），支持开机隐藏后台守护、端到端 SOCKS5 探活自愈与一键切回独立配置。',
      links: [
        { label: '查看仓库', href: 'https://github.com/jiuhuweisi-maker/flclash-usb-auto-switch' },
        { label: '使用文档', href: 'https://github.com/jiuhuweisi-maker/flclash-usb-auto-switch#readme' },
      ],
    },
  },
  {
    id: 'wb-armor',
    name: 'WB Armor 破甲链路',
    en: 'WB ARMOR / CODEX BRIDGE',
      description:
        '基于 Bailan766/wb-armor 的增强 fork：修复 Codex Responses 事件、图片输入、断流与会话落盘，附 Windows 一键配置环境、更新后数据库修复与秒退容错。',
    tags: ['Codex', '反代', 'Responses API', '增强 fork'],
    status: 'active',
    category: 'ai',
    icon: 'shield',
    accent: 'mint',
    url: 'https://github.com/jiuhuweisi-maker/wb-armor',
    repo: 'https://github.com/jiuhuweisi-maker/wb-armor',
    detail: {
      problem:
        '让 Codex 桌面版通过本地桥接使用自定义模型目录，同时修复重启后会话丢失、流式误判 incomplete、图片输入被拦、启动竞态弹窗，以及更新后的只读数据库打不开问题。',
      stack: ['Python', 'Node.js', 'Responses API / SSE', 'PowerShell'],
      state: '相对上游的差异记录在 FORK.md；一键配置环境与 Codex 更新修复脚本已入库并公开。',
      links: [
        { label: '查看仓库', href: 'https://github.com/jiuhuweisi-maker/wb-armor' },
      ],
    },
  },
  {
    id: 'bistros-tavern',
    name: "Bistro's Tavern 本站",
    en: 'THIS VERY TAVERN',
    description:
      '你现在所在的这间小酒馆。Astro + TypeScript 手写像素风静态站，源码公开，托管在 GitHub Pages，用自定义域名访问。',
    tags: ['Astro', 'GitHub Pages', 'TypeScript'],
    status: 'active',
    category: 'network',
    icon: 'mug',
    accent: 'amber',
    url: 'https://github.com/jiuhuweisi-maker/jiuhuweisi-maker.github.io',
    repo: 'https://github.com/jiuhuweisi-maker/jiuhuweisi-maker.github.io',
    note: '你正站在里面',
  },
  {
    id: 'muse-x-lab',
    name: 'Muse & X 运营实验',
    en: 'BROWSER AGENT LAB',
    description:
      '围绕浏览器代理、社交平台运营与 VPS Bridge 的技术实验。这里只记公开、安全的思路，不涉及账号凭据或内部接口；暂未开放仓库。',
    tags: ['浏览器代理', 'X 运营实验', 'VPS Bridge'],
    status: 'unreleased',
    category: 'unreleased',
    icon: 'shield',
    accent: 'lavender',
  },
];
