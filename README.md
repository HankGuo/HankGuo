<div align="center">

# HANK · 五花肉

**I build practical AI systems that ship — on-device multimodal agents, agent infrastructure, and tools that survive real environments.**

📍 Chengdu, China · Engineering lead by day, AI systems builder by night

[Website](https://aichi.food) · [WorkBuddy Matrix](https://aichi.food/lab/#prod) · [llms.txt](https://aichi.food/llms.txt) · [X](https://twitter.com/HANK_G_) · [中文](./README.zh-CN.md)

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

## Flagship Work — 11 Repositories

Every project below ships something you can actually run — an app, an APK, a CLI, a Skill, or a deployable web
tool — and is documented well enough that a stranger can pick it up. Where real-hardware measurements exist, the
numbers are published. No toy demos, no abandoned scaffolds.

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
  <img src="https://raw.githubusercontent.com/HankGuo/FieldSpark-Agent/main/docs/assets/screen_workbench.png" width="400" alt="FieldSpark Agent field survey workbench"/>
</a>

**[FieldSpark-Agent](https://github.com/HankGuo/FieldSpark-Agent)** — *Offline multimodal field-survey agent*

Verified end-to-end on a **2018 Nokia X6 (SD636, 6GB, no dotprod / fp16 / NPU)** with no mocks. If a phone that
old runs on-device multimodal inspection with anti-hallucination refusal, any stronger used device runs it
faster. Ships three industry knowledge packs and an installable APK.

`Kotlin` · `Swift` · `llama.cpp-omni` · `MiniCPM-V` · `MIT`

### 🛠 Agent Infrastructure & Real-Time Systems

<a href="https://github.com/HankGuo/agent-matrix">
  <img src="https://raw.githubusercontent.com/HankGuo/agent-matrix/main/docs/topology.svg" width="400" alt="Agent Matrix topology"/>
</a>

**[agent-matrix](https://github.com/HankGuo/agent-matrix)** — *Agent registry, heartbeat monitor & task dispatcher*

Target machines run **no resident daemon** — each agent self-registers in one outbound call and then reports
heartbeats. The WebUI generates the exact setup command, tracks live online state, and dispatches text tasks.
Single Go binary, SQLite, Docker, CI.

`Go 1.26+` · `SQLite` · `Vanilla WebUI` · `MIT`

---

> ### 🛠 [open-meetup](https://github.com/HankGuo/open-meetup) — *LAN-first real-time event workspace*
>
> Turns "host speaks, audience watches" into "host orchestrates, participants submit live, everyone sees the
> same screen" — over a local network, so it keeps working when the venue wifi does not.
> Publish → QR check-in → live submissions → shared-screen sync.
>
> `TypeScript` · `React` · `Socket.IO` · `Node.js` · `MIT`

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

<a href="https://github.com/HankGuo/yizhi-chengwen">
  <img src="https://raw.githubusercontent.com/HankGuo/yizhi-chengwen/main/docs/screenshots/03-成文预览.png" width="400" alt="一纸成文 document preview"/>
</a>

**[yizhi-chengwen](https://github.com/HankGuo/yizhi-chengwen)** — *GB/T 9704 official document generator*

Ten seconds from a plain request to a compliant Chinese 公文 `.docx`: AI drafts the text, a purpose-built
typesetting engine writes 红头 / 发文字号 / 二号小标宋 / 三号仿宋 / 29pt fixed spacing / 版记三线 / mirrored page
numbers per **`GB/T 9704-2012`**, then a 10-rule compliance self-check runs. Pure frontend, BYOK, ~¥0.01 a
document.

`JavaScript` · `docx` · `Web` · `Proprietary (buy-out licence)`

---

> ### 🖥 [colab-avatar-studio](https://github.com/HankGuo/colab-avatar-studio) — *Open-source AI digital human, zero local GPU*
>
> A commercial-clean HeyGen / D-ID alternative: idle Google Colab L4 & A100 capacity runs **Wan2.2 + CosyVoice 3 +
> MuseTalk 1.5** as a full voice-cloning → animated base plate → lip-sync → auto-subtitle pipeline.
> All models Apache-2.0 / MIT. One cross-agent Skill, installable into Claude Code, Codex, Cursor and more.
>
> `Python 3.9+` · `Wan2.2` · `CosyVoice 3` · `MuseTalk 1.5` · `MIT`

---

<a href="https://github.com/HankGuo/dushe-2bti">
  <img src="https://raw.githubusercontent.com/HankGuo/dushe-2bti/main/docs/images/demo_henren.png" width="400" alt="毒舌2BTI personality report"/>
</a>

**[dushe-2bti](https://github.com/HankGuo/dushe-2bti)** — *16-type personality diagnosis & visual report generator*

A self-designed 16-type coordinate system (not a recolored MBTI template) rendered offline as a shareable long
image — word cloud, six-axis radar, quadrant position, five savage verdicts and the reasoning behind each one.
Runs as a CLI or as a cross-agent Skill.

`Python` · `SVG` · `Agent Skill` · `MIT`

---

> ### 🖥 [free-toolbox](https://github.com/HankGuo/free-toolbox) — *12 verified free-tier Agent Skills*
>
> The 1300+ entries of `free-for-dev` distilled into 12 independent, actually-usable Skills. Every tool's free
> tier, signup requirement and mainland-China reachability was verified one by one on 2026-09-13, and two loops
> were run end-to-end on real machines.
>
> `Skills` · `Markdown` · `MIT`

---

<a href="https://github.com/HankGuo/workbuddy-exam-practice">
  <img src="https://raw.githubusercontent.com/HankGuo/workbuddy-exam-practice/main/wechat-assets/banner.png" width="400" alt="WorkBuddy exam practice"/>
</a>

**[workbuddy-exam-practice](https://github.com/HankGuo/workbuddy-exam-practice)** — *Offline certification quiz app*

133 questions in one self-contained `index.html` — no backend, no dependency, no network request, so it opens
straight in the WeChat in-app browser. Five modes including a timed real-exam simulation, a persistent
wrong-answer book and plain-language concept explanations.

`Vanilla JS` · `Single-File App` · `MIT`

---

## More Repositories

| Project | What it is | Stack |
|---|---|---|
| **[berich](https://github.com/HankGuo/berich)** | Curated money-making map for solo builders in the AI era — only paths that actually pay out | Static Site |
| **[ai-weapon](https://github.com/HankGuo/ai-weapon)** | Flipbook card site of real AGI-era engineering decisions — model choices, tooling pitfalls | Static Site |
| **[idea-to-github-pages](https://github.com/HankGuo/idea-to-github-pages)** | Agent Skill pipeline: natural language → website → deployed GitHub Pages URL | Skill · Python |
| **[workbuddy-finance-webppt](https://github.com/HankGuo/workbuddy-finance-webppt)** | Single-file browser slide deck for the WorkBuddy finance workshop | HTML |
| **[agent-battle](https://github.com/HankGuo/agent-battle)** | Multi-agent LLM debate arena with live SSE voting (archived) | Go · SQLite · Vue |

Each flagship repository above carries a curated `llms.txt` and a long-tail `topics` set, so it is reachable by
search and by AI retrieval — not just by link.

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
- **WeChat column**: 「算力白肉」 — engineering notes on practical AI systems · *scan the QR code above*
- **X**: [@HANK_G_](https://twitter.com/HANK_G_)
- **Open source**: issues on the relevant repo, please.

---

<sub>Handle online: 五花肉. Original engineering work lives under `HankGuo/`; reference study forks live in [hank-fork-4study](https://github.com/hank-fork-4study).</sub>
