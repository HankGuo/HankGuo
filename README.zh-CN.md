# HANK · 五花肉 / 算力白肉

**成都 AI 与 FDE 实践者 · 端侧智能、Agent 工程与轻量交付**

我是 **HANK**（五花肉），公众号 **算力白肉**。在成都做 AI 落地与 FDE：到现场，把模型接进真实约束，并对可复核的结果负责。主做轻量交付；更重的交付只在匹配的项目里承接。

[个人网站与联系](https://aichi.food) · [RAYDA-TECH · 睿达技术 · 成都](https://rayda-tech.com/) · [X @HANK_G_](https://x.com/HANK_G_) · [English](./README.md)

## 可核对的结果

截至 2026-12-23，腾讯 WorkBuddy 开放平台上架并通过官方审核的智能体与技能共 **57** 款，累计真实生产调用 **12,900+** 次。来源说明见 [aichi.food](https://aichi.food)。

## 代表项目

**我做的是让交付结果有人能验、有问题能退回、改完能重测的工具。**

| 项目 | 90 秒可以看什么 | 验什么 |
|---|---|---|
| [**HandoffProof · 交付验收与稽核台**](https://github.com/HankGuo/handoffproof) | 先看[经办差异队列](https://github.com/HankGuo/handoffproof/blob/main/examples/desk/screenshots/01-operator-queue.png)，再看[复核界面](https://github.com/HankGuo/handoffproof/blob/main/examples/desk/screenshots/02-reviewer-mobile.png)。 | 浏览器/CLI/MCP 验收加微信交易稽核台。整数分精确比对、复核版本绑定、日结回执可离线验算；不代替银行对账、记账或财务审计。 |
| [**Agent Matrix**](https://github.com/HankGuo/agent-matrix) | [看一次配对评测](https://github.com/HankGuo/agent-matrix/blob/main/docs/cohort.md)：平均分涨了，为什么还是不该发版？[项目说明](https://aichi.food/posts/agent-matrix-story/) | 离线 Agent 发布门禁：锁定用例及评测证据，分开通过、退化和证据不足。注册和派单仍是可选用途。 |
| [**Open Meetup**](https://github.com/HankGuo/open-meetup) | [看一次现场试用](https://github.com/HankGuo/open-meetup/blob/main/docs/trial-lab.md)：观察员指出哪步卡住，修好后由同一人重测。 | 单二进制局域网工作坊：先确认落盘再回成功，支持同伴试做、复验与讲师导出。实测链路不等于客户采用。 |

[复跑三道历史工程题](./proof/README.zh-CN.md)。用固定源码和模拟数据，包含 Video Studio 分镜；不代表当前版本的发布验收。

### 三个端侧原型

| 项目 | 演示内容与验证边界 |
|---|---|
| [**Closing Guard · 打烊**](https://github.com/HankGuo/closing-guard) | 门店打烊拍照核对和管理人员复核。断电事件可以发起提醒，不证明门店已经核对通过，也不替代人工关店检查。 |
| [**FieldSpark · 野巡智脑**](https://github.com/HankGuo/FieldSpark-Agent) | 离线外业记录、图像候选和本地知识包复核。[设备实测说明](https://github.com/HankGuo/FieldSpark-Agent/blob/main/docs/HARDWARE_EVALUATION.md)记录了测试条件和硬件限制；候选不等于专家鉴定。 |
| [**ChemPair · 相容哨兵**](https://github.com/HankGuo/chempair-agent) | 端侧巡检原型，演示拍照、补拍和记录导出。真机演示不等于现场验证，不用于独立作出安全结论。 |

安卓原型基于已有上游项目，归属和许可详见各仓库。演示和测试结果只对应公开记录的版本和条件，不代表已达到生产要求。

## 更多仓库

- [**Video Studio**](https://github.com/HankGuo/video-studio)：本地分镜版本、订单异常核对和 FFmpeg 交付。[查看订单凭据与边界](https://github.com/HankGuo/video-studio/blob/main/docs/job-receipt.md)。测试网关不等于真实扣费核验，安装包版本与主分支分开说明。
- [**一纸成文**](https://github.com/HankGuo/yizhi-chengwen)：离线 DOCX 排版、带来源校验的批量补发、明确区分未审和审查通过；AI 拟稿可选。应用商业专有、公开源码供查看，独立 Skill 为 MIT。
- [**Colab Avatar Studio**](https://github.com/HankGuo/colab-avatar-studio)：在 Colab GPU 上跑通数字人口播：声音、动作和唇形同步，不需要本地显卡。
- [**WorkBuddy Exam Practice**](https://github.com/HankGuo/workbuddy-exam-practice)：工作坊独立练习工具，不是官方题库。
- [**berich**](https://github.com/HankGuo/berich)：给独立开发者做获客和变现研究的案例地图。收录不等于有收入。
- [**全部公开仓库**](https://github.com/HankGuo?tab=repositories)，包括工具、课件和归档实验。

## 我怎么做事

- **先定验收。** 先说清用户要完成什么、怎样算过、异常谁处理。
- **规则留在代码里。** 模型做识别和拟稿，硬约束与审计记录显式保留。
- **说清验证边界。** 演示、可复跑的测试、真实环境试点分开算。

此前曾与 **GE**、**中国电信**、**满帮** 的团队合作。工作之外踢足球，也是持证教练。

## 联系

工作坊、部署试点或工程合作，可以从 [aichi.food](https://aichi.food) 找到我。企业交付见 [rayda-tech.com](https://rayda-tech.com/)。项目反馈请发对应仓库的 Issues。

[WorkBuddy 资源](https://aichi.food/lab/#prod) · [站点索引](https://aichi.food/llms.txt) · [X](https://x.com/HANK_G_) · 微信公众号：算力白肉

<details>
<summary>微信公众号：算力白肉</summary>

<img src="./assets/wechat_qr.jpg" alt="公众号「算力白肉」二维码" width="120" />

</details>

学习用 fork 单独放在 [hank-fork-4study](https://github.com/hank-fork-4study)。
