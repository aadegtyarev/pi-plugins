# Pi plugins

Three small extensions for [Pi](https://github.com/earendil-works/pi). Everything runs on your machine: nothing is sent anywhere except what Pi already sends to your model.

| Extension | What it gives you |
|---|---|
| [`pi-ad-hooks`](pi-ad-hooks/README.md) | Add your own standing instructions to every request, or run your own script when something happens in Pi (a tool call, the end of a turn, and so on). |
| [`pi-ad-goal`](pi-ad-goal/README.md) | Give Pi a goal with `/goal <goal>` and let it keep working on its own, step after step, until the goal is done or a limit is reached. |
| [`pi-ad-compact-tools`](pi-ad-compact-tools/README.md) | Draw every built-in tool call as a single line clipped to the terminal width, so long commands stop wrapping across the screen on phones and small panes. |
| [`pi-subagents`](https://www.npmjs.com/package/pi-subagents) | Third-party extension, installed with this package. Lets Pi hand work to helper agents (workers, reviewers). `pi-ad-goal` knows how to wait for them. |

The three first-party extensions are independent of one another.

## Skills

- `goal-workflow` teaches the model how to work toward a goal with the goal extension.
- `sdd-project-workflow` guides specification-driven development and lightweight repository setup. Use `/skill:sdd-project-workflow` or let Pi select it from its description.

## Install

Run:

```sh
pi install git:github.com/aadegtyarev/pi-plugins
```

This installs all three extensions, the `goal-workflow` and `sdd-project-workflow` skills, and a pinned version of `pi-subagents` with its skills and prompts.

If `pi-subagents` is already installed on its own, remove it first, otherwise Pi loads two copies: run `pi list`, find the `npm:pi-subagents@…` entry, and pass that exact source to `pi remove` (for example `pi remove npm:pi-subagents@0.90.0`). The same goes for any separate copy or symlink of the other extensions.

Extensions run with the same permissions as Pi itself, so read the code before you install.

## For contributors

Run `npm install`, then:

- `npm test` — unit tests
- `npm run typecheck` — TypeScript check
- `npm run docs:check` — links and diagrams in the docs

`pi-subagents` updates arrive as Dependabot PRs and merge themselves once CI, including a compatibility test against the new release, passes. After `pi update` brings one in, restart Pi; `/reload` is not enough for pi-subagents.

Contribution rules are in [AGENTS.md](AGENTS.md). Precise behavior guarantees for each extension are in [`docs/contracts/surfaces/`](docs/contracts/surfaces/).
