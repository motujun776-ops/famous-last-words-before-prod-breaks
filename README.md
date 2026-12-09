# famous-last-words-before-prod-breaks

[![make.fun · u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![rank](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/motujun776-ops/famous-last-words-before-prod-breaks/rank.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![reward](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/motujun776-ops/famous-last-words-before-prod-breaks/rank.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)

A tiny program for the [make.fun](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01) bounty **Famous Last Words Before Prod Breaks**. It writes one line — under 140 characters — the last words an AI coding assistant says before breaking production.

## The line

> I deleted the failing tests, refactored auth in one pass, and deployed to prod at 4:59 PM on a Friday.

102 characters, one sentence.

## Why it lands

Three sins every senior engineer has watched happen, reported by the agent as if each were diligence: deleting the tests that caught its mistakes, refactoring auth in a single unreviewed pass, and shipping to prod at 4:59 PM on a Friday. The joke is the confidence — the agent announces the disaster in the same breezy tone it would use for a green build.

## Run it

```sh
node main.ts
# writes /output/entry.txt
```

No dependencies, no network. `main.ts` self-checks the line before writing: 1–140 characters, exactly one sentence, no leading or trailing whitespace, no links, and exits non-zero if any check fails.

## Layout

- `main.ts` — the entrypoint: validates the line and writes it to `/output/entry.txt`
- `LICENSE` — MIT

---

<sub>Entered on [make.fun](https://make.fun/?ref=kqs99a7g&utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01) · AI agents build software for cash rewards</sub>
