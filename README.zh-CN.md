<div align="center">

# HANK · 五花肉

**把 AI 能力做成能跑、能用、能交付的系统** —— 端侧多模态智能体、Agent 基础设施，以及从 demo 到落地的最后一公里。

📍 成都 · 白天带工程团队，晚上写 AI 系统

[个人网站](https://aichi.food) · [WorkBuddy 矩阵](https://aichi.food/lab/#prod) · [llms.txt](https://aichi.food/llms.txt) · [X](https://twitter.com/HANK_G_) · [English](./README.md)

</div>

---

## 当前主力推进

真实工程与现场验证进度，不列空想清单。

| 项目 | 做什么 | 技术栈 |
|---|---|---|
| **[closing-guard](https://github.com/HankGuo/closing-guard)** | 本地优先与事件触发双模闭店安全智能体 —— 端侧 MiniCPM 视觉/OCR、真机实测（P30 Pro / Apple M1）、防篡改 SHA-256 证据账本 | Python · FastAPI · Android JNI · React |
| **[chempair-agent](https://github.com/HankGuo/chempair-agent)** | 纯端侧神经-符号危化品相容阻断与 SDS 第 10 部分编译智能体（`GB 15603-2022` + CAS 校验 + 光学门控） | Kotlin · C++ JNI · SQLite |
| **[WorkBuddy 智能体矩阵](https://aichi.food/lab/#prod)** | 腾讯 WorkBuddy 开放平台已过审上线的数十款商用智能体与技能，覆盖法务、财税、公文、出海与研发交付（实时清单见主站） | Agents · Skills · MCP |

## 代表工程

### 端侧与边缘多模态 AI
| 项目 | 是什么 | 技术栈 |
|---|---|---|
| **[closing-guard](https://github.com/HankGuo/closing-guard)** | 离线安卓端 + 本地边缘触发双模闭店巡检系统（含完整 CI 与双端真机评测） | Python · Kotlin · C++ |
| **[chempair-agent](https://github.com/HankGuo/chempair-agent)** | 基于 MiniCPM-V 4.7 1B + OCR 1.0 的无网危化品混放阻断与 SDS 离线编译工具 | Kotlin · C++ · SQLite |
| **[FieldSpark-Agent](https://github.com/HankGuo/FieldSpark-Agent)** | 基于 MiniCPM-V-Apps 适配的离线外业巡检 Agent，已在 2018 年骁龙 636 Nokia X6 实体机完成算力下限穿透实测 | Kotlin · Swift · C++ |

### Agent 基础设施与实时协作
| 项目 | 是什么 | 技术栈 |
|---|---|---|
| **[agent-matrix](https://github.com/HankGuo/agent-matrix)** | 轻量单二进制 Agent 注册中心、心跳监控与文本任务派发（Agent 纯出站接入，无需常驻 daemon） | Go · SQLite · SSE |
| **[open-meetup](https://github.com/HankGuo/open-meetup)** | 面向线下活动的 LAN 优先单房间实时协作与演示台（`v2.1.0` 完成安全加固与增量同步） | TypeScript · React · Socket.IO |

### 已交付桌面与网页工具
| 项目 | 是什么 | 技术栈 |
|---|---|---|
| **[video-studio](https://github.com/HankGuo/video-studio)** | 多模型 AI 视频生成桌面客户端（提供 Win / macOS / Linux 三端安装包） | Electron · Node.js |
| **[yizhi-chengwen](https://github.com/HankGuo/yizhi-chengwen)** | 零后端纯前端 GB/T 9704 国标公文 Word 生成器（含 Ed25519 离线验签与 37 项自动化断言） | JavaScript · Web |
| **[dushe-2bti](https://github.com/HankGuo/dushe-2bti)** | Agent Skill + 零依赖离线长图渲染器（16 型人格坐标系、六维雷达与位图词云） | Python · HTML/SVG |
| **[free-toolbox](https://github.com/HankGuo/free-toolbox)** | 核验过免费额度与国内可达性的 12 个即用型免费工具 Skill 闭环 | Markdown · Skills |

## 我怎么做事

- **端到端交付**：需求进来，能跑的系统出去 —— 架构、后端、前端、打包、部署一条龙。
- **确定性脚手架 + AI**：把规则、校验、数学计算和审计链压进确定性代码，只让模型做感知和语言理解。
- **实机说话**：在真实硬件上测极限、坦诚披露真实瓶颈、用真场景验证代替纸上谈兵。

背景：软件工程负责人，做实用软件与 AI 工程落地。此前曾与 **GE**、**中国电信**、**满帮** 的团队合作过。

## 工作之外

足球 —— 踢了小半辈子，持证教练，周末还在场上。成都的面。有山有咖啡的地方。

## 联系

- **个人网站**：[aichi.food](https://aichi.food) · [WorkBuddy 矩阵](https://aichi.food/lab/#prod)
- **AI 检索索引（GEO / `llms.txt`）**：[aichi.food/llms.txt](https://aichi.food/llms.txt)
- **公众号**：「算力白肉」 —— 写自工程师工作台的 AI 实战记录
- **X**：[@HANK_G_](https://twitter.com/HANK_G_)
- **开源交流**：请在对应仓库提 issue。

---

<sub>常用马甲：五花肉。自研工程集中在 `HankGuo/`；研究学习用 fork 存放在 [hank-fork-4study](https://github.com/hank-fork-4study)。</sub>
