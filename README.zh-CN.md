<div align="center">

# HANK · 五花肉

**把 AI 能力做成能跑、能用、能交付的系统** —— 端侧多模态智能体、Agent 基础设施，以及从 demo 到落地的最后一公里。

📍 成都 · 白天带工程团队，晚上写 AI 系统

[个人网站](https://aichi.food) · [WorkBuddy 矩阵](https://aichi.food/lab/#prod) · [llms.txt](https://aichi.food/llms.txt) · [X](https://twitter.com/HANK_G_) · [English](./README.md)

</div>

---

## 📮 公众号「算力白肉」

<p align="center">
  <img src="./assets/wechat_qr.jpg" alt="公众号「算力白肉」二维码" width="180"/>
  <br/><br/>
  <b>真实产研实录 · 不写 AI 味文章</b><br/>
  <sub>这些仓库背后的取舍、踩坑与实测数据，都写在这里 · 微信扫一扫关注</sub>
</p>

---

## 代表工程 —— 11 个开源仓库

下面每一个都交付了真正能跑的东西 —— 应用、APK、命令行工具、Skill，还是可直接部署的网页工具 ——
文档也写到陌生人能接手的程度。有真机实测数据的，数字都公开。
**不是玩具 Demo，不是没写完的脚手架。**

### 🔋 端侧与边缘多模态 AI

<a href="https://github.com/HankGuo/closing-guard">
  <img src="https://raw.githubusercontent.com/HankGuo/closing-guard/main/docs/screenshots/web_08_report.png" width="400" alt="Closing Guard 证据台账报告"/>
</a>

**[closing-guard](https://github.com/HankGuo/closing-guard)** —— *本地优先的闭店安全智能体*

一部旧安卓手机在打烊时核验卷帘门、门锁与射灯是否真的关掉 —— 端侧 `MiniCPM-V 4.7 1B` + `MiniCPM-OCR 1.0` ——
再写入一条**SHA-256 哈希链证据账本**：AI 核验过、店长签过字、篡改即失效，且全程不出设备。
华为 P30 Pro 与 Apple M1 真机基准数据已公开。

`Python` · `FastAPI` · `Android JNI` · `React` · `Apache-2.0`

---

<a href="https://github.com/HankGuo/chempair-agent">
  <img src="https://raw.githubusercontent.com/HankGuo/chempair-agent/main/core/eval/cases/case1_bleach_acid_tray.jpg" width="400" alt="ChemPair Agent 危化品托盘巡检"/>
</a>

**[chempair-agent](https://github.com/HankGuo/chempair-agent)** —— *神经-符号危化品相容性与 SDS 编译器*

神经感知与确定性推理解耦：视觉模型把杂乱包装读成结构化容器清单，规则引擎再按 `GB 15603-2022` 逐对裁决
反应禁忌。光学清晰度门控 + CAS 校验位意味着读不准就触发复拍，**绝不猜**。

`Kotlin` · `C++ JNI` · `SQLite` · `Apache-2.0`

---

<a href="https://github.com/HankGuo/FieldSpark-Agent">
  <img src="https://raw.githubusercontent.com/HankGuo/FieldSpark-Agent/main/docs/assets/screen_workbench.png" width="400" alt="FieldSpark Agent 野外巡检工作台"/>
</a>

**[FieldSpark-Agent](https://github.com/HankGuo/FieldSpark-Agent)** —— *离线多模态外业巡检 Agent*

在 **2018 年款 Nokia X6（骁龙 636 / 6GB / 无 dotprod / 无 fp16 / 无 NPU）** 上真机全链路跑通，**零 Mock**。
连八年前的旧手机都能零崩溃完成端侧多模态巡检与防幻觉拒答，更强的闲置设备只会更快更稳。
内置三大行业知识包，直接提供可安装 APK。

`Kotlin` · `Swift` · `llama.cpp-omni` · `MiniCPM-V` · `MIT`

### 🛠 Agent 基础设施与实时协作

<a href="https://github.com/HankGuo/agent-matrix">
  <img src="https://raw.githubusercontent.com/HankGuo/agent-matrix/main/docs/topology.svg" width="400" alt="Agent Matrix 拓扑"/>
</a>

**[agent-matrix](https://github.com/HankGuo/agent-matrix)** —— *Agent 注册、心跳监控与任务派发中心*

目标机器**不用常驻 daemon** —— 每个 Agent 一次出站调用完成自助注册，之后持续上报心跳。
WebUI 一键生成接入指令、实时看在线状态、下发文本任务。单 Go 二进制、SQLite、Docker、CI 齐备。

`Go 1.26+` · `SQLite` · `Vanilla WebUI` · `MIT`

---

> ### 🛠 [open-meetup](https://github.com/HankGuo/open-meetup) —— *LAN 优先的线下活动实时工作台*
>
> 把「主持人讲 + 参与者看」升级成「主持人编排 + 参与者实时提交 + 全员同屏展示」——
> 走局域网，所以场地断网也能继续用。发布活动 → 扫码签到 → 实时提交 → 同屏同步。
>
> `TypeScript` · `React` · `Socket.IO` · `Node.js` · `MIT`

### 🖥 已交付桌面与网页工具

<a href="https://github.com/HankGuo/video-studio">
  <img src="https://raw.githubusercontent.com/HankGuo/video-studio/main/docs/screenshots/wall.png" width="400" alt="Video Studio 作品墙"/>
</a>

**[video-studio](https://github.com/HankGuo/video-studio)** —— *多模型 AI 视频创作工作台*

一个 API Key 接统一模型网关（MiniMax / 万相 / Seedance / 可灵），把原本要手写 API 请求的创作过程变成
选模型 → 填参数 → 出片 → 落盘。任务队列持久化、SSE 流式回写、结果自动下载本地。
Windows 安装向导 / macOS zip（Intel + ARM）/ Linux AppImage 三端齐发。

`Electron` · `Node.js` · `SSE` · `MIT`

---

<a href="https://github.com/HankGuo/yizhi-chengwen">
  <img src="https://raw.githubusercontent.com/HankGuo/yizhi-chengwen/main/docs/screenshots/03-成文预览.png" width="400" alt="一纸成文成文预览"/>
</a>

**[yizhi-chengwen](https://github.com/HankGuo/yizhi-chengwen)** —— *GB/T 9704 国标公文生成器*

十秒从一句话需求到可直接使用的标准公文 `.docx`：AI 拟稿，自研排版引擎按 **`GB/T 9704-2012`** 写入
红头 / 发文字号 / 二号小标宋标题 / 三号仿宋正文 / 29 磅固定行距 / 版记三线 / 单双页码外侧，
再用 10 条规则自动质检。纯前端免安装，BYOK 自带接口，一篇成本约一分钱。

`JavaScript` · `docx` · `Web` · `买断制商业授权`

---

> ### 🖥 [colab-avatar-studio](https://github.com/HankGuo/colab-avatar-studio) —— *开源 AI 数字人，零本地显卡*
>
> HeyGen / D-ID 的可商用开源替代：闲置的 Google Colab L4 & A100 算力跑 **Wan2.2 + CosyVoice 3 +
> MuseTalk 1.5**，组成「声音克隆 → 动态底片 → 唇形同步 → 自动字幕」全自动流水线。
> 模型全 Apache-2.0 / MIT，一个跨 Agent Skill，装进 Claude Code / Codex / Cursor 即可用。
>
> `Python 3.9+` · `Wan2.2` · `CosyVoice 3` · `MuseTalk 1.5` · `MIT`

---

<a href="https://github.com/HankGuo/dushe-2bti">
  <img src="https://raw.githubusercontent.com/HankGuo/dushe-2bti/main/docs/images/demo_henren.png" width="400" alt="毒舌2BTI 人格诊断长图"/>
</a>

**[dushe-2bti](https://github.com/HankGuo/dushe-2bti)** —— *16 型人格诊断与长图生成器*

自创 16 型人格坐标系（不是换色版 MBTI），离线渲染成可直接发朋友圈的长图 ——
词云、六维雷达、象限定位、五刀毒舌，以及每条结论的真实判定依据。
命令行或跨 Agent Skill 两种入口。

`Python` · `SVG` · `Agent Skill` · `MIT`

---

> ### 🖥 [free-toolbox](https://github.com/HankGuo/free-toolbox) —— *12 个核验过的免费工具 Skill 闭环*
>
> 把 `free-for-dev` 的 1300+ 条目筛成 12 个互相独立、拿来即用的 Skill。
> 免费额度、注册要求、国内网络可达性于 2026-09-13 逐个核验，其中两个闭环做了真机全链路实测。
>
> `Skills` · `Markdown` · `MIT`

---

<a href="https://github.com/HankGuo/workbuddy-exam-practice">
  <img src="https://raw.githubusercontent.com/HankGuo/workbuddy-exam-practice/main/wechat-assets/banner.png" width="400" alt="WorkBuddy 讲师认证题库自测"/>
</a>

**[workbuddy-exam-practice](https://github.com/HankGuo/workbuddy-exam-practice)** —— *离线认证题库自测应用*

133 道题打包进单个自包含 `index.html` —— 无后端、无依赖、无网络请求，微信内置浏览器直接打开。
五大模式：背题、真实答题（计时判分 + 连对统计）、错题本、概念白话、备考要点。

`Vanilla JS` · `单文件应用` · `MIT`

---

## 更多仓库

| 项目 | 是什么 | 技术栈 |
|---|---|---|
| **[berich](https://github.com/HankGuo/berich)** | 独立淘金地图 —— AI 时代真在出钱的路子，只收信号不收鸡汤 | 静态站 |
| **[ai-weapon](https://github.com/HankGuo/ai-weapon)** | AGI 实战兵器谱 —— 模型选型、工具避坑、行业断言的可翻页卡片站 | 静态站 |
| **[idea-to-github-pages](https://github.com/HankGuo/idea-to-github-pages)** | Agent Skill 流水线：一句话需求 → 网页 → GitHub Pages 线上链接 | Skill · Python |
| **[workbuddy-finance-webppt](https://github.com/HankGuo/workbuddy-finance-webppt)** | WorkBuddy 财务工作坊课件 WebPPT 翻页版（整本打包进一个 HTML） | HTML |
| **[agent-battle](https://github.com/HankGuo/agent-battle)** | 多 Agent 辩论竞技场，SSE 实时投票决出赢家（已归档） | Go · SQLite · Vue |

上面每个代表作都配了精选 `llms.txt` 与长尾 `topics`，**能被搜到，也能被 AI 检索到** —— 而不只是靠链接传播。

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
- **公众号**：「算力白肉」 —— 写自工程师工作台的 AI 实战记录 · *扫上方二维码关注*
- **X**：[@HANK_G_](https://twitter.com/HANK_G_)
- **开源交流**：请在对应仓库提 issue。

---

<sub>常用马甲：五花肉。自研工程集中在 `HankGuo/`；研究学习用 fork 存放在 [hank-fork-4study](https://github.com/hank-fork-4study)。</sub>
