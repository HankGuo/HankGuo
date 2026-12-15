# Profile checks

- Node 24+, Git, and the three complete local clones described in [the exercises](./README.md): from the profile root, run `node --test proof/test.mjs`, then `node proof/replay.mjs ..`. The Git clones are only needed for the replay, not the unit tests.
- Profile structure: `node scripts/check-profile.mjs && node scripts/check-flagship.mjs`. The optional external inventory is separate.
- Browser: with Playwright and marked installed locally for tests, run `node proof/browser.mjs`. Override `PLAYWRIGHT_MODULE` (package directory), `MARKED_MODULE` (ESM file), and `CHROMIUM_PATH` (executable) if needed.

The browser journey uses a **local** GFM rendering, not the live GitHub service. It tests both languages at narrow and wide viewport sizes and rejects external requests. The replay is an integration with pinned application code, not a simulation of an office, an inference service or a desktop editor.
