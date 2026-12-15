# Flagship thumbnails

One 16:9 screenshot per flagship project. The profile uses selected images.
Every file is a **real screenshot of the running product** — no mock-ups, no
generated artwork.

| File | Source | What it shows |
|---|---|---|
| `closing-guard.png` | `HankGuo/closing-guard` · `docs/screenshots/web_08_report.png` | The evidence-ledger web report |
| `chempair-agent.png` | `HankGuo/chempair-agent` · `docs/assets/app_main_screen.png` | The on-device app screen (self-check header) |
| `fieldspark-agent.png` | `HankGuo/FieldSpark-Agent` · `docs/assets/screen_workbench.png` | The offline workbench on a phone |
| `agent-matrix.png` | `HankGuo/agent-matrix` · captured from the local WebUI at `v0.16.0` | Task dispatch dashboard, 3/3 agents online |
| `video-studio.png` | `HankGuo/video-studio` · `docs/screenshots/editor.png` | The model workbench |
| `open-meetup.png` | `HankGuo/open-meetup` · captured from a local live session | The live submission wall with ranked entries |

Crops were taken so every card shares the same 16:9 frame (800×450); the
originals stay untouched in their own repositories.

## Demo data in two captures

`agent-matrix.png` and `open-meetup.png` are captures of locally running
instances, not of a customer session. Both were seeded by a local script so the
screens would not be empty:

- **agent-matrix** — three agents (`build-node-01..03`) were registered against
  a local server and three tasks were created, so the dashboard shows a live
  state instead of the empty-state screen.
- **open-meetup** — a room was created locally, six participants joined through
  the repo's own bulk-join simulator, and three submissions were posted through
  the app's own upload API. The submitted images are screenshots from the
  sibling repositories, and each caption describes exactly what that image is
  (`闭店台账导出预览`, `离线巡检工作台`, `创作台模型参数面板`).

The three participant names and task titles are demo placeholders. No customer
data, no production instance and no fabricated "real" photo is involved.

`open-meetup-workshop-preview.webp` is a separate preview made from three
screens captured in a running local pilot build. Fictional participants joined
as isolated browser sessions. The panels show a host starting a check-in, an
optional participant answer, and the aggregate view with CSV export. The
preview is not a record of a customer workshop.
