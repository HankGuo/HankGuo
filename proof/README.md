# Three decisions you can check

[Back to HANK](../README.md) · [中文](./README.zh-CN.md) · [Expected output](./expected.json)

One small decision from each project. Pick your answer before expanding the evidence. All inputs are synthetic. These examples use **pinned source**, not claims about the default branches or live customers.

## 1 · A workshop changed its mind. Who switched?

A gets 1 of 4 votes before discussion, 2 of 3 afterwards. Can you tell the facilitator which participant switched?

<details>
<summary>Reveal the two counts and what stays hidden</summary>

No. A goes from 25% to 66.7%, a **+41.7 percentage point** shift. Both the denominator and the choices could have changed. Only round totals are compared. While discussion is open there is no comparison. Try reducing the second vote to 1 for A and 1 for B: with only two votes the entire comparison is withheld, even after reveal.

[Host reveal rule](https://github.com/HankGuo/open-meetup/blob/14ee9b28d3839ce39466db801a6a4d26a7b33e70/server/src/peer.ts) · [Client calculation](https://github.com/HankGuo/open-meetup/blob/14ee9b28d3839ce39466db801a6a4d26a7b33e70/client/src/peer.ts)

</details>

## 2 · The plan says 15 seconds. What will the editor receive?

Three planned shots of 4, 6 and 5 seconds have measured durations of 1, 1.25 and 0.9 seconds. At 24 fps, should the editor expect 360 frames?

<details>
<summary>Reveal the cut and the deliberately wrong pick</summary>

No. Each clip is rounded down separately: **24 + 30 + 21 = 75 frames**, not 360. The timeline references external media. Replacing the middle file with a different shot’s filename causes an error; it does not silently fall back to the plan. These are simulated metadata values, not a render or a check of file contents.

[Timeline builder](https://github.com/HankGuo/video-studio/blob/617d951206b57792eca76d91e84c8c2f5422e477/renderer/story.js)

</details>

## 3 · Would a looser performance budget clear this agent run?

The same fixture goes from 3,100 to 4,800 milliseconds, 1,700 to 2,650 tokens and 0 to 1 recorded errors. Raise the allowed increase from 20% to 60%. What still needs review?

<details>
<summary>Reveal both thresholds and a negative control</summary>

At 20%, all three indicators trigger. At 60%, **the new error still triggers**. Replaying the baseline against itself gives no flags. An observed error is neither a diagnosis nor proof the whole job failed.

[Trace fixture](https://github.com/HankGuo/agent-matrix/blob/fef4a7339d28aeda153a1dc9239ae0c78bf2b749/test/paired-runs.json) · [Comparison engine](https://github.com/HankGuo/agent-matrix/blob/fef4a7339d28aeda153a1dc9239ae0c78bf2b749/web/run-engine.js)

</details>

## Replay the three decisions

Optional: use Node 24+ and Git. If you already have the four full clones side by side, skip cloning. Otherwise use an empty directory and inspect the [runner](./replay.mjs) and [five pinned files](./sources.json) before executing. The runner reads only those files from local Git objects, checks each SHA-256 before loading code in a temporary directory, runs the three project engines, and compares results with [expected.json](./expected.json). It does not check out branches or require npm, model keys or live services. Run only code you trust.

```sh
git clone https://github.com/HankGuo/HankGuo.git
git clone https://github.com/HankGuo/open-meetup.git
git clone https://github.com/HankGuo/video-studio.git
git clone https://github.com/HankGuo/agent-matrix.git
cd HankGuo
node proof/replay.mjs ..
```

Exit 0 prints the verified result. Exit 1 means a missing pin, unexpected digest or failed comparison. Exit 2 indicates usage. This narrow replay does not test the full products. To check this profile itself, see [tests](./TESTING.md).

[Back to profile](../README.md)
