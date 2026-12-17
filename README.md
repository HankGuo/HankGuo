# HANK · 五花肉

**Software delivery and applied AI engineering · Chengdu, China**

I lead software engineering and build systems around real operating constraints: deployment, limited hardware, offline workflows, and human review. My work spans campus sports technology, product development, and hands-on AI workshops.

[Website and contact](https://aichi.food) · [中文](./README.zh-CN.md)

## Selected Work

**I build tools that help people verify what was delivered: a payment ledger, an agent release, or a workflow taught in a workshop.**

| Project | 90-second walkthrough | What is verified |
|---|---|---|
| [**HandoffProof**](https://github.com/HankGuo/handoffproof) | [Open the operator queue](https://github.com/HankGuo/handoffproof/blob/main/desk/screenshots/01-operator-queue.png), then [see the review screen](https://github.com/HankGuo/handoffproof/blob/main/desk/screenshots/02-reviewer-mobile.png). | Browser/CLI/MCP zero-dependency verifier (`handoff.yaml` BigInt rules + `in-toto v1` receipts) alongside a self-hosted WeChat Pay vs. ERP reconciliation desk. Screens use synthetic data; no payments or accounting entries are made. |
| [**Agent Matrix**](https://github.com/HankGuo/agent-matrix) | [Read the paired-run example](https://github.com/HankGuo/agent-matrix/blob/main/docs/cohort.md). Ask: can a better average still block a release? | Single-binary Go control plane with offline paired OTLP cohort review, zero-LLM container `cron-daemon.sh` fallback, dispatch circuit breaker, A2A Card, and OTel `/metrics`. |
| [**Open Meetup**](https://github.com/HankGuo/open-meetup) | [Follow a workshop trial](https://github.com/HankGuo/open-meetup/blob/main/docs/trial-lab.md) from a failed step to a retest by the same observer. | Single-binary PocketBase Go + embedded React LAN-first workshop server with SQLite restart recovery, Field Lab, Peer Instruction, optional BYOK clustering (silent offline fallback), and one-click MD/HTML reports. Demo sessions are not customer adoption. |

[Reproduce three earlier engineering exercises](./proof/README.md) from pinned commits using synthetic fixtures. Includes a Video Studio storyboard test; these are historical exercises, not current release checks.

### On-device prototypes

| Project | What it demonstrates and where the evidence stops |
|---|---|
| [**Closing Guard**](https://github.com/HankGuo/closing-guard) | Photo checklists and manager review for store closing. A power event can prompt a check; it cannot prove that closing passed. Not a substitute for a human closing check. |
| [**FieldSpark**](https://github.com/HankGuo/FieldSpark-Agent) | Offline field notes, image-based suggestions, and review against a local knowledge pack. [Device notes](https://github.com/HankGuo/FieldSpark-Agent/blob/main/docs/HARDWARE_EVALUATION.md) document both tests and hardware limits; suggestions are not expert identifications. |
| [**ChemPair**](https://github.com/HankGuo/chempair-agent) | An on-device inspection prototype that illustrates capture, recapture, and record export. Device demos are not field validation or a basis for independent safety decisions. |

The Android prototypes build on upstream software; see each repository’s attribution and license. Test and demo results describe the version and conditions reported in that repository, not blanket production readiness.

## More Repositories

- [**Video Studio**](https://github.com/HankGuo/video-studio): [plan and hand off a cut from current source](https://github.com/HankGuo/video-studio/blob/main/docs/shot-board.md) with UI-free `core/diff-engine` incremental render planning, pluggable `VideoProvider` adapters (TokenDance + ComfyUI remote API), and GitHub Actions Electron release CI. The published v0.2.1 installer predates the storyboard.
- [**一纸成文 · OnePaper**](https://github.com/HankGuo/yizhi-chengwen): Chinese GB/T 9704-2012 editable DOCX typesetting with structured field-lock Red/Black compliance diff blocking and offline audit reports. The app is proprietary (source-visible for audit only); its separate Skill uses the MIT license.
- [**WorkBuddy Exam Practice**](https://github.com/HankGuo/workbuddy-exam-practice): independent practice for workshops; not an official question bank.
- [**berich**](https://github.com/HankGuo/berich): a reference map for researching how solo builders find customers and sell. A listing is not evidence of revenue.
- [**All public repositories**](https://github.com/HankGuo?tab=repositories), including utilities, training material, and archived experiments.

## How I Work

- **Agree on the finish line first.** Define what a user can do, what counts as a pass, and who handles exceptions.
- **Keep rules in code.** Use models for perception and drafting; keep hard constraints and audit records explicit.
- **Show the limits.** Separate a demo, a repeatable test, and a pilot in a real environment.

Previously worked with teams at **GE**, **China Telecom**, and **Full Truck Alliance**. Outside engineering: football player and certified coach.

## Contact

For a workshop, deployment pilot, or engineering collaboration, start at [aichi.food](https://aichi.food). For project feedback, use that repository’s Issues.

[WorkBuddy resources](https://aichi.food/lab/#prod) · [Site index](https://aichi.food/llms.txt) · [X](https://twitter.com/HANK_G_) · WeChat: 算力白肉

<details>
<summary>WeChat: 算力白肉</summary>

<img src="./assets/wechat_qr.jpg" alt="QR code for the 算力白肉 WeChat account" width="120" />

</details>

Study forks are kept separately at [hank-fork-4study](https://github.com/hank-fork-4study).
