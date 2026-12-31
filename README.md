# HANK · 五花肉 / 算力白肉

**Chengdu AI & FDE practitioner · Edge AI, agents, and lightweight delivery**

I am **HANK**（五花肉）. The WeChat official account is **算力白肉**. These names point to the same person in Chengdu. I build systems that still work after they leave the demo: offline and on-device AI, agent release checks, and small delivery loops a reviewer can re-run.

[Website and contact](https://aichi.food) · [RAYDA-TECH · Chengdu](https://rayda-tech.com/) · [X @HANK_G_](https://x.com/HANK_G_) · [中文](./README.zh-CN.md)

## Proof, not slogans

As of 2026-12-23, **57** agents and skills published on the Tencent WorkBuddy open platform had passed official review, with **12,900+** production calls. Source notes live on [aichi.food](https://aichi.food).

## Selected Work

**I build tools that help people verify what was delivered: a payment ledger, an agent release, or a workflow taught in a workshop.**

| Project | 90-second walkthrough | What is verified |
|---|---|---|
| [**HandoffProof**](https://github.com/HankGuo/handoffproof) | [Open the operator queue](https://github.com/HankGuo/handoffproof/blob/main/examples/desk/screenshots/01-operator-queue.png), then [see the review screen](https://github.com/HankGuo/handoffproof/blob/main/examples/desk/screenshots/02-reviewer-mobile.png). | Browser/CLI/MCP CSV verification plus a self-hosted WeChat Pay vs. ERP desk. Exact-cents comparison, reviewed-version binding, and an offline close-receipt verifier. Not a payment, accounting, or audit system. |
| [**Agent Matrix**](https://github.com/HankGuo/agent-matrix) | [Read the paired-run example](https://github.com/HankGuo/agent-matrix/blob/main/docs/cohort.md). Ask: can a better average still block a release? [Story](https://aichi.food/posts/agent-matrix-story/) | Offline Agent release review with a pinned suite and version-bound OpenTelemetry evidence. Separates pass, regression, and insufficient evidence. Fleet registry remains optional. |
| [**Open Meetup**](https://github.com/HankGuo/open-meetup) | [Follow a workshop trial](https://github.com/HankGuo/open-meetup/blob/main/docs/trial-lab.md) from a failed step to a retest by the same observer. | Single-binary LAN workshop server with commit-before-acknowledgment, repeatable peer trials, and facilitator exports. A completed test journey is not evidence of customer adoption. |

[Reproduce three earlier engineering exercises](./proof/README.md) from pinned commits using synthetic fixtures. Includes a Video Studio storyboard test; these are historical exercises, not current release checks.

### On-device prototypes

| Project | What it demonstrates and where the evidence stops |
|---|---|
| [**Closing Guard**](https://github.com/HankGuo/closing-guard) | Photo checklists and manager review for store closing. A power event can prompt a check; it cannot prove that closing passed. Not a substitute for a human closing check. |
| [**FieldSpark**](https://github.com/HankGuo/FieldSpark-Agent) | Offline field notes, image-based suggestions, and review against a local knowledge pack. [Device notes](https://github.com/HankGuo/FieldSpark-Agent/blob/main/docs/HARDWARE_EVALUATION.md) document both tests and hardware limits; suggestions are not expert identifications. |
| [**ChemPair**](https://github.com/HankGuo/chempair-agent) | An on-device inspection prototype that illustrates capture, recapture, and record export. Device demos are not field validation or a basis for independent safety decisions. |

The Android prototypes build on upstream software; see each repository’s attribution and license. Test and demo results describe the version and conditions reported in that repository, not blanket production readiness.

## More Repositories

- [**Video Studio**](https://github.com/HankGuo/video-studio): local shot versioning, explicit order reconciliation, and FFmpeg delivery. [See source workflow and boundaries](https://github.com/HankGuo/video-studio/blob/main/docs/job-receipt.md). A local test gateway is not a supplier bill; the published installer may lag the source.
- [**一纸成文 · OnePaper**](https://github.com/HankGuo/yizhi-chengwen): offline DOCX formatting, verified batch reissue and explicit review status. AI drafting is optional. The app is proprietary and source-visible; its separate Skill uses MIT.
- [**Colab Avatar Studio**](https://github.com/HankGuo/colab-avatar-studio): talking-head pipeline on Colab GPUs: voice, motion, and lip sync, without a local GPU.
- [**WorkBuddy Exam Practice**](https://github.com/HankGuo/workbuddy-exam-practice): independent practice for workshops; not an official question bank.
- [**berich**](https://github.com/HankGuo/berich): a reference map for researching how solo builders find customers and sell. A listing is not evidence of revenue.
- [**All public repositories**](https://github.com/HankGuo?tab=repositories), including utilities, training material, and archived experiments.

## How I Work

- **Agree on the finish line first.** Define what a user can do, what counts as a pass, and who handles exceptions.
- **Keep rules in code.** Use models for perception and drafting; keep hard constraints and audit records explicit.
- **Show the limits.** Separate a demo, a repeatable test, and a pilot in a real environment.

Previously worked with teams at **GE**, **China Telecom**, and **Full Truck Alliance**. Outside engineering: football player and certified coach.

## Contact

For a workshop, deployment pilot, or engineering collaboration, start at [aichi.food](https://aichi.food). Enterprise delivery is described at [rayda-tech.com](https://rayda-tech.com/). For project feedback, use that repository’s Issues.

[WorkBuddy resources](https://aichi.food/lab/#prod) · [Site index](https://aichi.food/llms.txt) · [X](https://x.com/HANK_G_) · WeChat: 算力白肉

<details>
<summary>WeChat: 算力白肉</summary>

<img src="./assets/wechat_qr.jpg" alt="QR code for the 算力白肉 WeChat account" width="120" />

</details>

Study forks are kept separately at [hank-fork-4study](https://github.com/hank-fork-4study).
