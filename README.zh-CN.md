<div align="center">

# HANK · 五花肉

**把 AI 能力做成能跑、能用、能交付的系统** —— 端侧多模态智能体、Agent 基础设施，以及从 demo 到落地的最后一公里。

📍 成都 · 白天带工程团队，晚上写 AI 系统

[个人网站](https://aichi.food) · [WorkBuddy 矩阵](https://aichi.food/lab/#prod) · [llms.txt](https://aichi.food/llms.txt) · [X](https://twitter.com/HANK_G_) · [English](./README.md)

</div>

---

## 代表工程 —— 6 个开源仓库

下面每一个都交付了真正能跑的东西 —— 应用、APK、命令行工具或可直接部署的网页工具 ——
文档也写到陌生人能接手的程度。有真机实测数据的，数字都公开。
**每个仓库都有 CI、测试和治理文件。不是玩具 Demo，不是没写完的脚手架。**

### 🔋 端侧与边缘多模态 AI

<table>
<tr>
<td valign="top" width="400"><img src="./assets/flagship/closing-guard.png" width="400" alt="Closing Guard 证据台账报告"/></td>
<td valign="top">
<strong><a href="https://github.com/HankGuo/closing-guard">closing-guard</a></strong> —— <em>本地优先的闭店安全智能体</em><br>
一部旧安卓手机在打烊时核验卷帘门、门锁与射灯是否真的关掉 —— 端侧 <code>MiniCPM-V 4.7 1B</code> + <code>MiniCPM-OCR 1.0</code>（OpenBMB）——
再写入一条<strong>SHA-256 哈希链证据账本</strong>：AI 核验过、店长签过字、篡改即失效，且全程不出设备。
真机基准数据已公开：明火硬阻断 <code>142ms</code>，Apple M1 端到端判定准确率 <code>87.5%</code>、零误放行。<br>
<code>Python</code> · <code>FastAPI</code> · <code>Android JNI</code> · <code>React</code> · <code>Apache-2.0</code>
</td>
</tr>
</table>

<table>
<tr>
<td valign="top" width="400"><img src="./assets/flagship/chempair-agent.png" width="400" alt="ChemPair Agent 端侧危化品巡检界面"/></td>
<td valign="top">
<strong><a href="https://github.com/HankGuo/chempair-agent">chempair-agent</a></strong> —— <em>神经-符号危化品相容性与 SDS 编译器</em><br>
神经感知与确定性推理解耦：视觉模型把杂乱包装读成结构化容器清单，规则引擎再按 <code>GB 15603-2022</code> 逐对裁决反应禁忌。
光学清晰度门控 + CAS 校验位意味着读不准就触发复拍，<strong>绝不猜</strong>。
已在 2018 年款 Nokia X6（骁龙 636）与华为 P30 Pro 上，开飞行模式端到端真机跑通。<br>
<code>Kotlin</code> · <code>C++ JNI</code> · <code>SQLite</code> · <code>Apache-2.0</code>
</td>
</tr>
</table>

<table>
<tr>
<td valign="top" width="400"><img src="./assets/flagship/fieldspark-agent.png" width="400" alt="FieldSpark Agent 离线工作台"/></td>
<td valign="top">
<strong><a href="https://github.com/HankGuo/FieldSpark-Agent">FieldSpark-Agent</a></strong> —— <em>离线多模态外业巡检 Agent</em><br>
外业人员把手机对准一株植物或一块岩石，Agent 离线比对带签名的知识包，返回鉴别要点 ——
不上云、不 Mock。<strong>2018 年款 Nokia X6（骁龙 636）与华为 P30 Pro 真机无 Mock 跑通</strong>，
基准数据公开 —— 包括难看的那部分：没有 <code>fp16</code> 的手机上，单张图像 ViT 编码要约 5 分钟。
基于 <a href="https://github.com/OpenBMB/MiniCPM-V-Apps">OpenBMB/MiniCPM-V-Apps</a> 与
<a href="https://github.com/tc-mb/llama.cpp-omni">tc-mb/llama.cpp-omni</a> 二次开发，
归属见仓库 <a href="https://github.com/HankGuo/FieldSpark-Agent/blob/main/NOTICE">NOTICE</a>。<br>
<code>Swift</code> · <code>Kotlin</code> · <code>Python</code> · <code>SQLite</code> · <code>llama.cpp-omni</code> · <code>MIT</code>
</td>
</tr>
</table>

### 🛠 Agent 基础设施

<table>
<tr>
<td valign="top" width="400"><img src="./assets/flagship/agent-matrix.png" width="400" alt="Agent Matrix 任务派发看板"/></td>
<td valign="top">
<strong><a href="https://github.com/HankGuo/agent-matrix">agent-matrix</a></strong> —— <em>Agent 注册、心跳监控与任务派发中心</em><br>
目标机器<strong>不用常驻 daemon</strong> —— 每个 Agent 一次出站调用完成自助注册，之后持续上报心跳。
WebUI 一键生成接入指令、实时看在线状态、下发文本任务。单 Go 二进制 + 内嵌 SQLite，限流、Docker、CI 齐备 ——
每台 Agent 机器上不用再养常驻进程。<br>
<code>Go 1.26+</code> · <code>SQLite</code> · <code>Vanilla WebUI</code> · <code>MIT</code>
</td>
</tr>
</table>

### 🖥 已交付桌面与网页工具

<table>
<tr>
<td valign="top" width="400"><img src="./assets/flagship/video-studio.png" width="400" alt="Video Studio 模型工作台"/></td>
<td valign="top">
<strong><a href="https://github.com/HankGuo/video-studio">video-studio</a></strong> —— <em>多模型 AI 视频创作工作台</em><br>
一个 API Key 接统一模型网关（MiniMax / 万相 / Seedance / 可灵），把原本要手写 API 请求的创作过程变成
选模型 → 填参数 → 出片 → 落盘。任务队列持久化、SSE 流式回写、结果自动下载本地，下载失败也不留孤儿文件。
Windows 安装向导 / macOS zip（Intel + ARM）/ Linux AppImage 三端齐发。<br>
<code>Electron</code> · <code>Node.js</code> · <code>SSE</code> · <code>MIT</code>
</td>
</tr>
</table>

<table>
<tr>
<td valign="top" width="400"><img src="./assets/flagship/open-meetup.png" width="400" alt="Open Meetup 实时提交作品墙"/></td>
<td valign="top">
<strong><a href="https://github.com/HankGuo/open-meetup">open-meetup</a></strong> —— <em>LAN 优先的线下活动实时工作台</em><br>
把「主持人讲 + 参与者看」升级成「主持人编排 + 参与者实时提交 + 全员同屏展示」——
走局域网，所以场地断网也能继续用。发布活动 → 扫码签到 → 实时提交与排名 → 同屏同步。
自带批量压测模拟器，不用真拉一群人就能测压力路径。<br>
<code>TypeScript</code> · <code>React</code> · <code>Socket.IO</code> · <code>Node.js</code> · <code>MIT</code>
</td>
</tr>
</table>

---

## 更多仓库

公开仓库全集，含早期版本与内容站：

| 项目 | 是什么 |
|---|---|
| **[colab-avatar-studio](https://github.com/HankGuo/colab-avatar-studio)** | 开源 AI 数字人，零本地显卡 —— Wan2.2 + CosyVoice 3 + MuseTalk 1.5 跑在 Colab 算力上，模型可商用 |
| **[dushe-2bti](https://github.com/HankGuo/dushe-2bti)** | 16 型人格诊断与长图生成器 |
| **[free-toolbox](https://github.com/HankGuo/free-toolbox)** | 12 个核验过免费额度的免费工具 Skill 闭环 |
| **[workbuddy-exam-practice](https://github.com/HankGuo/workbuddy-exam-practice)** | 单文件自包含的离线认证题库自测应用 |
| **[idea-to-github-pages](https://github.com/HankGuo/idea-to-github-pages)** | Agent Skill 流水线：一句话需求 → 网页 → GitHub Pages 线上链接 |
| **[berich](https://github.com/HankGuo/berich)** | 独立淘金地图 —— AI 时代真在出钱的路子，只收信号不收鸡汤 |
| **[ai-weapon](https://github.com/HankGuo/ai-weapon)** | AGI 实战兵器谱 —— 模型选型、工具避坑、行业断言的可翻页卡片站 |
| **[workbuddy-finance-webppt](https://github.com/HankGuo/workbuddy-finance-webppt)** | WorkBuddy 财务工作坊课件 WebPPT 翻页版（整本打包进一个 HTML） |
| **[agent-battle](https://github.com/HankGuo/agent-battle)** | 多 Agent 辩论竞技场，SSE 实时投票决出赢家（已归档） |
| **[yizhi-chengwen](https://github.com/HankGuo/yizhi-chengwen)** | GB/T 9704 国标公文生成器 —— 商业产品，买断授权，非开源 |

每个仓库都配了长尾 `topics`，上面 6 个代表作另配精选 `llms.txt` 供 AI 检索 ——
**能被搜到，也能被机器读到** —— 而不只是靠链接传播。

---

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
- **公众号**：「算力白肉」 —— 写自工程师工作台的 AI 实战记录 · *微信搜索同名 ID 关注*
- **X**：[@HANK_G_](https://twitter.com/HANK_G_)
- **开源交流**：请在对应仓库提 issue。

---

<details>
<summary><sub>微信公众号 · 扫码关注「算力白肉」</sub></summary>

<img src="./assets/wechat_qr.jpg" alt="公众号「算力白肉」二维码" width="120"/>

</details>

---

<sub>常用马甲：五花肉。自研工程集中在 `HankGuo/`；研究学习用 fork 存放在 [hank-fork-4study](https://github.com/hank-fork-4study)。</sub>
