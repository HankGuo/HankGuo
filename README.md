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

<table>
<tr>
<td valign="top" width="400"><img src="./assets/flagship/closing-guard.png" width="400" alt="Closing Guard evidence ledger report"/></td>
<td valign="top">
<strong><a href="https://github.com/HankGuo/closing-guard">closing-guard</a></strong> — <em>Local-first store-closing safety agent</em><br>
A reused Android phone verifies that the shutter, door and spotlights are actually off when the shop closes — on-device <code>MiniCPM-V 4.7 1B</code> + <code>MiniCPM-OCR 1.0</code> from OpenBMB — then writes a <strong>SHA-256 hash-chain evidence ledger</strong> that is tamper-evident, manager-signed, and never leaves the device. Benchmarks are published: <code>142 ms</code> hard block on an open flame and <code>87.5%</code> verdict accuracy with <code>0</code> false pass.<br>
<code>Python</code> · <code>FastAPI</code> · <code>Android JNI</code> · <code>React</code> · <code>Apache-2.0</code>
</td>
</tr>
</table>

<table>
<tr>
<td valign="top" width="400"><img src="./assets/flagship/chempair-agent.png" width="400" alt="ChemPair Agent on-device hazmat screen"/></td>
<td valign="top">
<strong><a href="https://github.com/HankGuo/chempair-agent">chempair-agent</a></strong> — <em>Neuro-symbolic hazmat compatibility &amp; SDS compiler</em><br>
Neural perception decoupled from deterministic reasoning: the vision model reads messy container labels into a structured inventory, then a rule engine adjudicates every pairwise reaction risk against <code>GB 15603-2022</code>. Optical sharpness gating + CAS checksum means unverified input triggers a re-capture, never a guess. Verified end to end, in airplane mode, on a 2018 Nokia X6 (SD636) and a Huawei P30 Pro.<br>
<code>Kotlin</code> · <code>C++ JNI</code> · <code>SQLite</code> · <code>Apache-2.0</code>
</td>
</tr>
</table>

<table>
<tr>
<td valign="top" width="400"><img src="./assets/flagship/fieldspark-agent.png" width="400" alt="FieldSpark Agent offline workbench"/></td>
<td valign="top">
<strong><a href="https://github.com/HankGuo/FieldSpark-Agent">FieldSpark-Agent</a></strong> — <em>Offline multimodal field-survey agent</em><br>
A surveyor points a phone at a plant or a rock; the agent identifies it against a signed, offline knowledge pack and returns the distinguishing rules — no cloud, no mock. <strong>Verified unmocked on a 2018 Nokia X6 (SD636) and a Huawei P30 Pro</strong>, with the benchmark published, including the honest part: a 5-minute ViT encode on a phone with no <code>fp16</code>. Second-generation work on <a href="https://github.com/OpenBMB/MiniCPM-V-Apps">OpenBMB/MiniCPM-V-Apps</a> and <a href="https://github.com/tc-mb/llama.cpp-omni">tc-mb/llama.cpp-omni</a> — attribution in the repo's <a href="https://github.com/HankGuo/FieldSpark-Agent/blob/main/NOTICE">NOTICE</a>.<br>
<code>Swift</code> · <code>Kotlin</code> · <code>Python</code> · <code>SQLite</code> · <code>llama.cpp-omni</code> · <code>MIT</code>
</td>
</tr>
</table>

### 🛠 Agent Infrastructure

<table>
<tr>
<td valign="top" width="400"><img src="./assets/flagship/agent-matrix.png" width="400" alt="Agent Matrix task dispatch dashboard"/></td>
<td valign="top">
<strong><a href="https://github.com/HankGuo/agent-matrix">agent-matrix</a></strong> — <em>Agent registry, heartbeat monitor &amp; task dispatcher</em><br>
Target machines run <strong>no resident daemon</strong> — each agent self-registers in one outbound call and then reports heartbeats. The WebUI generates the exact setup command, tracks live online state, and dispatches text tasks. One Go binary with embedded SQLite, rate limiting, Docker and CI — nothing to babysit on every agent machine.<br>
<code>Go 1.26+</code> · <code>SQLite</code> · <code>Vanilla WebUI</code> · <code>MIT</code>
</td>
</tr>
</table>

### 🖥 Shipped Desktop & Web Tools

<table>
<tr>
<td valign="top" width="400"><img src="./assets/flagship/video-studio.png" width="400" alt="Video Studio model workbench"/></td>
<td valign="top">
<strong><a href="https://github.com/HankGuo/video-studio">video-studio</a></strong> — <em>Multi-model AI video workbench</em><br>
One API key against a unified gateway (MiniMax / Wan / Seedance / Kling) turns hand-written API calls into picking a model and clicking generate. Durable task queue, SSE streaming status, results downloaded locally, and no orphan files left behind after a failed download. Windows installer, macOS zip (Intel + ARM), Linux AppImage.<br>
<code>Electron</code> · <code>Node.js</code> · <code>SSE</code> · <code>MIT</code>
</td>
</tr>
</table>

<table>
<tr>
<td valign="top" width="400"><img src="./assets/flagship/open-meetup.png" width="400" alt="Open Meetup live submission wall"/></td>
<td valign="top">
<strong><a href="https://github.com/HankGuo/open-meetup">open-meetup</a></strong> — <em>LAN-first real-time event workspace</em><br>
Turns "host speaks, audience watches" into "host orchestrates, participants submit live, everyone sees the same screen" — over a local network, so it keeps working when the venue wifi does not. Publish → QR check-in → live submissions with ranking → shared-screen sync. Shipped with a bulk-join simulator so the load path is testable without a crowd.<br>
<code>TypeScript</code> · <code>React</code> · <code>Socket.IO</code> · <code>Node.js</code> · <code>MIT</code>
</td>
</tr>
</table>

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

<img src="./assets/wechat_qr.jpg" alt="公众号「算力白肉」二维码" width="120"/>

</details>

---

<sub>Handle online: 五花肉. Original engineering work lives under `HankGuo/`; reference study forks live in [hank-fork-4study](https://github.com/hank-fork-4study).</sub>
