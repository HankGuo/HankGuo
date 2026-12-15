# HANK · 五花肉

**软件交付与 AI 工程落地 · 成都**

我带软件工程团队，也做实际交付。关注的是系统进现场之后怎么跑：部署、低算力、离线工作和人工复核。工作涉及高校体育科技、软件产品和 AI 实操课。

[个人网站与联系](https://aichi.food) · [English](./README.md)

## 可以当场验的三个判断

**讨论后，能查出谁改了票？15 秒分镜能交出多少帧？开销增加不到 60%，Agent 就能过关？**

[先猜，再展开答案，或在本地复跑三个项目的代码 →](./proof/README.zh-CN.md)

示例用模拟数据，固定源码版本，直接在 GitHub 阅读不需要安装。

## 重点项目：Open Meetup

工作坊要不要进入下一步？主持人发起进度检查，学员可以答、也可以跳过；主持人只看汇总，导出的 CSV 不含姓名或个人答案。

[![Open Meetup 三张实际运行界面：主持人发起进度检查、学员选择答复、主持人查看汇总并下载 CSV。](./assets/flagship/open-meetup-workshop-preview.webp)](https://github.com/HankGuo/open-meetup/blob/release-readiness/2026-12-15/docs/workshop-pilot.md)

实际在本地运行，使用虚构参与者。**试点范围：**同一局域网、单房间，关房前下载报表。

[工作坊试点指南](https://github.com/HankGuo/open-meetup/blob/release-readiness/2026-12-15/docs/workshop-pilot.md) · [从源码运行](https://github.com/HankGuo/open-meetup/tree/release-readiness/2026-12-15)

## 代表项目

### 先试三个工作流

| 项目 | 可以试什么，有什么边界 |
|---|---|
| [**Open Meetup**](https://github.com/HankGuo/open-meetup) | **线下工作坊。** 先独立投票，讨论后再投，只看整体变化，不追踪个人答案。[在局域网试一次](https://github.com/HankGuo/open-meetup/blob/release-readiness/2026-12-15/docs/peer-instruction.md)。 |
| [**Video Studio**](https://github.com/HankGuo/video-studio) | **视频制作。** 只重拍一镜，其他选片不变。[本地规划分镜和剪辑交接](https://github.com/HankGuo/video-studio/blob/release-readiness/2026-12-15/docs/shot-board.md)；提交模型生成可能计费。 |
| [**Agent Matrix**](https://github.com/HankGuo/agent-matrix) | **Agent 运维。** 拿两份运行记录复核耗时、Token 和错误变化。[离线复跑示例](https://github.com/HankGuo/agent-matrix/blob/release-readiness/2026-12-15/docs/run-diff.md)。 |

<table>
<tr>
<td><img src="./assets/flagship/open-meetup.png" width="220" alt="Open Meetup 在大屏展示工作坊提交记录" /></td>
<td><img src="./assets/flagship/video-studio.png" width="220" alt="Video Studio 的生成任务和操作界面" /></td>
<td><img src="./assets/flagship/agent-matrix.png" width="220" alt="Agent Matrix 的在线状态和任务看板" /></td>
</tr>
</table>

[截图说明](./assets/flagship/README.md)：Open Meetup 和 Agent Matrix 用的是演示数据，不是客户现场。

### 三个端侧原型

| 项目 | 演示内容与验证边界 |
|---|---|
| [**Closing Guard · 打烊**](https://github.com/HankGuo/closing-guard) | 门店打烊拍照核对和管理人员复核。断电事件可以发起提醒，不证明门店已经核对通过，也不替代人工关店检查。 |
| [**FieldSpark · 野巡智脑**](https://github.com/HankGuo/FieldSpark-Agent) | 离线外业记录、图像候选和本地知识包复核。[设备实测说明](https://github.com/HankGuo/FieldSpark-Agent/blob/main/docs/HARDWARE_EVALUATION.md)记录了测试条件和硬件限制；候选不等于专家鉴定。 |
| [**ChemPair · 相容哨兵**](https://github.com/HankGuo/chempair-agent) | 端侧巡检原型，演示拍照、补拍和记录导出。真机演示不等于现场验证，不用于独立作出安全结论。 |

安卓原型基于已有上游项目，归属和许可详见各仓库。演示和测试结果只对应公开记录的版本和条件，不代表已达到生产要求。

## 更多仓库

- [**一纸成文**](https://github.com/HankGuo/yizhi-chengwen)：中文公文排版，导出可编辑 DOCX。应用保留版权，独立 Skill 使用 MIT 许可。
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
