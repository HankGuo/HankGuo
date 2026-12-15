# 三道题，现场验

[回到 HANK 主页](../README.zh-CN.md) · [English](./README.md) · [预期结果](./expected.json)

先判断，再展开看证据。三组都是模拟输入，基于**指定提交**复算，不代表默认分支、客户数据或生产表现。

## 1 · 工作坊里，到底是谁改了答案？

讨论前 4 票里 1 票选 A，讨论后 3 票里 2 票选 A。能告诉主持人谁改票了吗？

<details>
<summary>看两轮分母，以及什么时候不显示</summary>

不能。A 的占比从 25% 变为 66.7%，增加 **41.7 个百分点**。两轮参与人数和选择都可能变，系统只比较合计。讨论中不给出分布对比。如果把第二轮换成 A、B 各 1 票，总数只有 2，即使揭晓也不比较。

[主持端揭晓规则](https://github.com/HankGuo/open-meetup/blob/14ee9b28d3839ce39466db801a6a4d26a7b33e70/server/src/peer.ts) · [浏览器计算](https://github.com/HankGuo/open-meetup/blob/14ee9b28d3839ce39466db801a6a4d26a7b33e70/client/src/peer.ts)

</details>

## 2 · 计划 15 秒，剪辑师能收到多少帧？

三镜计划分别为 4、6、5 秒，实际素材时长为 1、1.25、0.9 秒。按每秒 24 帧，时间线会有 360 帧吗？

<details>
<summary>看剪辑时间线，再故意选错一次文件</summary>

不会。逐镜向下取整，**24 + 30 + 21 = 75 帧**。时间线只引用媒体。第二镜传入第一镜的文件名时，系统会报错，不会偷偷用计划时长补齐。这里模拟的是媒体元数据，不是视频渲染，也没核对文件内容。

[时间线生成器](https://github.com/HankGuo/video-studio/blob/617d951206b57792eca76d91e84c8c2f5422e477/renderer/story.js)

</details>

## 3 · 放宽开销要求，Agent 就能过关吗？

同一组示例里，耗时从 3,100 增到 4,800 毫秒，Token 从 1,700 增到 2,650，记录的错误由 0 变 1。把增幅上限从 20% 调到 60%，还要看什么？

<details>
<summary>看两套阈值，再拿基线跟自己比一次</summary>

20% 时三项都需复核，60% 时**新增错误依然触发复核**。拿基线跟自己比，没有一项触发。记录到报错不等于已定位根因，也不能单凭这一条判定任务失败。

[输入样例](https://github.com/HankGuo/agent-matrix/blob/fef4a7339d28aeda153a1dc9239ae0c78bf2b749/test/paired-runs.json) · [比较引擎](https://github.com/HankGuo/agent-matrix/blob/fef4a7339d28aeda153a1dc9239ae0c78bf2b749/web/run-engine.js)

</details>

## 自己复跑三道题

可选，需要 Node 24+ 和 Git。已经把四个完整仓库放在同一目录时跳过克隆。否则，从空目录开始，执行前先检查[复跑脚本](./replay.mjs)和[固定版本的五个文件](./sources.json)。脚本从本机 Git 对象读取文件，逐一校验 SHA-256 后在临时目录加载代码，运行三个项目的实际计算模块，最后比对[预期结果](./expected.json)。不切分支，不需要 npm 安装、模型密钥或在线服务。只执行你信任的代码。

```sh
git clone https://github.com/HankGuo/HankGuo.git
git clone https://github.com/HankGuo/open-meetup.git
git clone https://github.com/HankGuo/video-studio.git
git clone https://github.com/HankGuo/agent-matrix.git
cd HankGuo
node proof/replay.mjs ..
```

退出码 0 输出复算结果，1 表示缺提交、校验异常或复算不一致，2 表示参数不对。仅复算三个决策，不是产品全量测试。主页自身的测试见[操作说明](./TESTING.md)。

[回到主页](../README.zh-CN.md)
