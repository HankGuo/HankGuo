<div align="center">

# HANK · 五花肉

**I build practical AI systems that ship — on-device multimodal agents, agent infrastructure, and tools that survive real environments.**

📍 Chengdu, China · Engineering lead by day, AI systems builder by night

[Website](https://aichi.food) · [WorkBuddy Matrix](https://aichi.food/lab/#prod) · [llms.txt](https://aichi.food/llms.txt) · [X](https://twitter.com/HANK_G_) · [中文](./README.zh-CN.md)

</div>

---

## Flagship Work — 6 Repositories

Every project below ships something you can actually run — an app, an APK, a CLI or a deployable web tool —
and is documented well enough that a stranger can pick it up. Where real-hardware measurements exist, the numbers
are published. Each one has CI, tests and governance files.

### 🔋 On-Device & Edge AI

<a href="https://github.com/HankGuo/closing-guard">
  <img src="https://raw.githubusercontent.com/HankGuo/closing-guard/main/docs/screenshots/web_08_report.png" width="400" alt="Closing Guard evidence ledger report"/>
</a>

**[closing-guard](https://github.com/HankGuo/closing-guard)** — *Local-first store-closing safety agent*

A reused Android phone verifies that the shutter, door and spotlights are actually off when the shop closes —
on-device `MiniCPM-V 4.7 1B` + `MiniCPM-OCR 1.0` — then writes a **SHA-256 hash-chain evidence ledger** that
is tamper-evident, manager-signed, and never leaves the device. Benchmarks published for Huawei P30 Pro and
Apple M1.

`Python` · `FastAPI` · `Android JNI` · `React` · `Apache-2.0`

---

<a href="https://github.com/HankGuo/chempair-agent">
  <img src="https://raw.githubusercontent.com/HankGuo/chempair-agent/main/core/eval/cases/case1_bleach_acid_tray.jpg" width="400" alt="ChemPair Agent hazmat tray inspection"/>
</a>

**[chempair-agent](https://github.com/HankGuo/chempair-agent)** — *Neuro-symbolic hazmat compatibility & SDS compiler*

Neural perception decoupled from deterministic reasoning: the vision model reads messy container labels into a
structured inventory, then a rule engine adjudicates every pairwise reaction risk against `GB 15603-2022`.
Optical sharpness gating + CAS checksum means unverified input triggers a re-capture, never a guess.

`Kotlin` · `C++ JNI` · `SQLite` · `Apache-2.0`

---

<a href="https://github.com/HankGuo/FieldSpark-Agent">
  <img src="https://raw.githubusercontent.com/HankGuo/FieldSpark-Agent/main/docs/assets/hero_field_survey.jpg" width="400" alt="FieldSpark Agent field survey"/>
</a>

**[FieldSpark-Agent](https://github.com/HankGuo/FieldSpark-Agent)** — *Offline multimodal field-survey agent*

A surveyor points a phone at a plant or a rock; the agent identifies it against a signed,
offline knowledge pack and returns the distinguishing rules — no cloud, no mock.
**Verified unmocked on a 2018 Nokia X6 (SD636) and a Huawei P30 Pro** — the benchmark is
published, including the honest part: a 5-minute ViT encode on a phone with no `fp16`.

Built as a second-generation work on [OpenBMB/MiniCPM-V-Apps](https://github.com/OpenBMB/MiniCPM-V-Apps)
and [tc-mb/llama.cpp-omni](https://github.com/tc-mb/llama.cpp-omni); see the repo's
[`NOTICE`](https://github.com/HankGuo/FieldSpark-Agent/blob/main/NOTICE).

`Swift` · `Kotlin` · `Python` · `SQLite` · `llama.cpp-omni` · `MIT`

### 🛠 Agent Infrastructure

<a href="https://github.com/HankGuo/agent-matrix">
  <img src="https://raw.githubusercontent.com/HankGuo/agent-matrix/main/docs/topology.svg" width="400" alt="Agent Matrix topology"/>
</a>

**[agent-matrix](https://github.com/HankGuo/agent-matrix)** — *Agent registry, heartbeat monitor & task dispatcher*

Target machines run **no resident daemon** — each agent self-registers in one outbound call and then reports
heartbeats. The WebUI generates the exact setup command, tracks live online state, and dispatches text tasks.
Single Go binary, SQLite, Docker, CI.

`Go 1.26+` · `SQLite` · `Vanilla WebUI` · `MIT`

### 🖥 Shipped Desktop & Web Tools

<a href="https://github.com/HankGuo/video-studio">
  <img src="https://raw.githubusercontent.com/HankGuo/video-studio/main/docs/screenshots/wall.png" width="400" alt="Video Studio work wall"/>
</a>

**[video-studio](https://github.com/HankGuo/video-studio)** — *Multi-model AI video workbench*

One API key against a unified gateway (MiniMax / Wan / Seedance / Kling) turns hand-written API calls into
picking a model and clicking generate. Durable task queue, SSE streaming status, results downloaded locally.
Windows installer, macOS zip (Intel + ARM), Linux AppImage.

`Electron` · `Node.js` · `SSE` · `MIT`

---

> ### 🛠 [open-meetup](https://github.com/HankGuo/open-meetup) — *LAN-first real-time event workspace*
>
> Turns "host speaks, audience watches" into "host orchestrates, participants submit live, everyone sees the
> same screen" — over a local network, so it keeps working when the venue wifi does not.
> Publish → QR check-in → live submissions → shared-screen sync.
>
> `TypeScript` · `React` · `Socket.IO` · `Node.js` · `MIT`

---

## More Repositories

The full set of public repositories, including earlier releases and content sites:

| Project | What it is |
|---|---|
| **[colab-avatar-studio](https://github.com/HankGuo/colab-avatar-studio)** | Open-source AI digital human, zero local GPU — Wan2.2 + CosyVoice 3 + MuseTalk 1.5 on Colab GPUs, commercially clean |
| **[dushe-2bti](https://github.com/HankGuo/dushe-2bti)** | 16-type personality diagnosis and visual long-image generator |
| **[free-toolbox](https://github.com/HankGuo/free-toolbox)** | 12 verified free-tier Agent Skills packaging free developer tools |
| **[workbuddy-exam-practice](https://github.com/HankGuo/workbuddy-exam-practice)** | Offline certification quiz app in a single self-contained HTML file |
| **[idea-to-github-pages](https://github.com/HankGuo/idea-to-github-pages)** | Agent Skill pipeline: natural language → website → deployed GitHub Pages URL |
| **[berich](https://github.com/HankGuo/berich)** | Curated money-making map for solo builders in the AI era |
| **[ai-weapon](https://github.com/HankGuo/ai-weapon)** | Flipbook card site of real AGI-era engineering decisions |
| **[workbuddy-finance-webppt](https://github.com/HankGuo/workbuddy-finance-webppt)** | Single-file browser slide deck for the WorkBuddy finance workshop |
| **[agent-battle](https://github.com/HankGuo/agent-battle)** | Multi-agent LLM debate arena with live SSE voting (archived) |
| **[yizhi-chengwen](https://github.com/HankGuo/yizhi-chengwen)** | GB/T 9704 official-document generator — commercial product, proprietary licence (buy-out), not open source |

Every repository carries a long-tail `topics` set, and the six flagship projects above also ship a curated
`llms.txt` for AI retrieval — so they are reachable by search and by machine readers, not just by link.

---

## How I Work

- **End to end.** Vague requirement in, running system out — architecture, backend, frontend, packaging, deployment.
- **Deterministic scaffolding + AI.** Push hard constraints, math, rules, and audit trails into deterministic code; let models do perception and language.
- **Field honesty.** Measure on real hardware, disclose real bottlenecks, and validate with real users before scaling.

Background: engineering lead building practical software and AI systems. Previously worked with teams at **GE**, **China Telecom**, and **Full Truck Alliance**.

## Off Screen

Football — played most of my life, certified coach, still on the pitch on weekends. Noodles in Chengdu. Mountains with decent coffee.

## Contact

- **Website**: [aichi.food](https://aichi.food) · [WorkBuddy Matrix](https://aichi.food/lab/#prod)
- **Machine-readable index (`llms.txt`)**: [aichi.food/llms.txt](https://aichi.food/llms.txt)
- **WeChat column**: 「算力白肉」 — engineering notes on practical AI systems · search the ID on WeChat
- **X**: [@HANK_G_](https://twitter.com/HANK_G_)
- **Open source**: issues on the relevant repo, please.

---

<details>
<summary><sub>微信公众号 · 扫码关注「算力白肉」</sub></summary>

<p align="center">
  <img src="./assets/wechat_qr.jpg" alt="公众号「算力白肉」二维码" width="180"/>
  <br/><br/>
  <sub>真实产研实录 · 不写 AI 味文章 —— 这些仓库背后的取舍、踩坑与实测数据</sub>
</p>

</details>

---

<sub>Handle online: 五花肉. Original engineering work lives under `HankGuo/`; reference study forks live in [hank-fork-4study](https://github.com/hank-fork-4study).</sub>
