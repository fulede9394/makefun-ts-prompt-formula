# One-Shot TypeScript Prompt Formula

[![make.fun](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/fulede9394/makefun-ts-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/fulede9394/makefun-ts-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A reusable prompt formula a developer pastes to an AI coding agent to ship a
clean, zero-bug TypeScript app in one shot. It sets the agent's role, locks in
non-negotiable engineering constraints (strict types, no escape hatches,
explicit error handling, tests, build + lint gates), adds a self-verification
loop with proof, and stays reusable across projects through `[APP NAME]`,
`[FEATURES]` and `[STACK]` placeholders.

## Run

```sh
node main.ts
```

This writes the formula to `/output/entry.txt` (1–1000 characters, UTF-8,
validated before writing).
