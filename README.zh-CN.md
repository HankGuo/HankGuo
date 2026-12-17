# HANK · 五花肉

**软件交付与 AI 工程落地 · 成都**

我带软件工程团队，也做实际交付。关注的是系统进现场之后怎么跑：部署、低算力、离线工作和人工复核。工作涉及高校体育科技、软件产品和 AI 实操课。

[个人网站与联系](https://aichi.food) · [English](./README.md)

## 代表项目

**我做的是让交付结果有人能验、有问题能退回、改完能重测的工具。**

| 项目 | 90 秒可以看什么 | 验什么 |
|---|---|---|
| [**HandoffProof · 交付验收与稽核台**](https://github.com/HankGuo/handoffproof) | 先看[经办差异队列](https://github.com/HankGuo/handoffproof/blob/main/desk/screenshots/01-operator-queue.png)，再看[复核界面](https://github.com/HankGuo/handoffproof/blob/main/desk/screenshots/02-reviewer-mobile.png)。 | 零依赖浏览器/CLI/MCP 通用核验（`handoff.yaml` 定点 `BigInt` 规则 + 标准 `in-toto v1` 回执）+ 自托管微信支付/ERP 交易稽核台。截图用模拟数据，不自动付款或记账。 |
| [**Agent Matrix**](https://github.com/HankGuo/agent-matrix) | [看一次配对评测](https://github.com/HankGuo/agent-matrix/blob/main/docs/cohort.md)：平均分涨了，为什么还是不该发版？ | Go 单二进制控制面：离线 OTLP 配对验收、零 LLM 容器 `cron-daemon.sh` 守护、派发频控熔断、A2A Card 与 OTel `/metrics`。 |
| [**Open Meetup**](https://github.com/HankGuo/open-meetup) | [看一次现场试用](https://github.com/HankGuo/open-meetup/blob/main/docs/trial-lab.md)：观察员指出哪步卡住，修好后由同一人重测。 | PocketBase Go 单二进制 + 内嵌 React 的 LAN-first 线下工作坊服务：SQLite 断电恢复、验收工坊、同题再投、可选 BYOK 聚类（无网静默降级）与一键 MD/HTML 共创报告。演示不等于客户采用记录。 |

[复跑三道历史工程题](./proof/README.zh-CN.md)。用固定源码和模拟数据，包含 Video Studio 分镜；不代表当前版本的发布验收。

### 三个端侧原型

| 项目 | 演示内容与验证边界 |
|---|---|
| [**Closing Guard · 打烊**](https://github.com/HankGuo/closing-guard) | 门店打烊拍照核对和管理人员复核。断电事件可以发起提醒，不证明门店已经核对通过，也不替代人工关店检查。 |
| [**FieldSpark · 野巡智脑**](https://github.com/HankGuo/FieldSpark-Agent) | 离线外业记录、图像候选和本地知识包复核。[设备实测说明](https://github.com/HankGuo/FieldSpark-Agent/blob/main/docs/HARDWARE_EVALUATION.md)记录了测试条件和硬件限制；候选不等于专家鉴定。 |
| [**ChemPair · 相容哨兵**](https://github.com/HankGuo/chempair-agent) | 端侧巡检原型，演示拍照、补拍和记录导出。真机演示不等于现场验证，不用于独立作出安全结论。 |

安卓原型基于已有上游项目，归属和许可详见各仓库。演示和测试结果只对应公开记录的版本和条件，不代表已达到生产要求。

## 更多仓库

- [**Video Studio**](https://github.com/HankGuo/video-studio)：[从当前源码使用分镜与剪辑交接](https://github.com/HankGuo/video-studio/blob/main/docs/shot-board.md)，内置无 UI 增量渲染引擎 `core/diff-engine`、可插拔 `VideoProvider`（TokenDance + ComfyUI 远端适配）与 GitHub Actions 三端打包 CI。已发布的 v0.2.1 安装包早于分镜台。
- [**一纸成文**](https://github.com/HankGuo/yizhi-chengwen)：GB/T 9704-2012 可编辑 DOCX 公文排版，内置结构化字段锁红黑对照 Diff 阻断与离线合规审查留痕单。应用为商业专有软件（公开源码仅供安全自查），独立 Skill 使用 MIT 许可。
- [**WorkBuddy Exam Practice**](https://github.com/HankGuo/workbuddy-exam-practice)：工作坊独立练习工具，不是官方题库。
- [**berich**](https://github.com/HankGuo/berich)：给独立开发者做获客和变现研究的案例地图。收录不等于有收入。
- [**全部公开仓库**](https://github.com/HankGuo?tab=repositories)，包括工具、课件和归档实验。

## 我怎么做事

- **先定验收。** 先说清用户要完成什么、怎样算过、异常谁处理。
- **规则留在代码里。** 模型做识别和拟稿，硬约束与审计记录显式保留。
- **说清验证边界。** 演示、可复跑的测试、真实环境试点分开算。

此前曾与 **GE**、**中国电信**、**满帮** 的团队合作。工作之外踢足球，也是持证教练。

## 联系

工作坊、部署试点或工程合作，可以从 [aichi.food](https://aichi.food) 找到我。项目反馈请发对应仓库的 Issues。

[WorkBuddy 资源](https://aichi.food/lab/#prod) · [站点索引](https://aichi.food/llms.txt) · [X](https://twitter.com/HANK_G_) · 微信公众号：算力白肉

<details>
<summary>微信公众号：算力白肉</summary>

<img src="./assets/wechat_qr.jpg" alt="公众号「算力白肉」二维码" width="120" />

</details>

学习用 fork 单独放在 [hank-fork-4study](https://github.com/hank-fork-4study)。
