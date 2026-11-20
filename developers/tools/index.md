---
order: 3
---

# Development Tools

This section covers the tools we use to build and develop Open Library. Unlike the [Developers Handbook](/developers/index.md), which explains how the application works, these guides focus on the tools, workflows, and configurations that help you write, test, and contribute code.

## Available Tools

- [Docker](/developers/tools/docker.md) - Containerized development environment setup
- [Git Workflow](/developers/tools/git.md) - Version control, branching, and pull request process
- [Git Troubleshooting](/developers/tools/git-troubleshooting.md) - Fixes for rebase conflicts, unrelated commits, and other git problems
- [Pre-Commit](/developers/tools/pre-commit.md) - Local linting and code quality hooks
- [Testing](/developers/tools/testing.md) - Running and writing tests
- [Code Review Bot](/developers/tools/code-review-bot.md) - How `@openlibrary-bot` reviews pull requests and how to respond to it

## Local Development Setup

### Formatters and linters

The project's formatters and linters run as [pre-commit](/developers/tools/pre-commit.md) hooks, so the code is checked every time you commit, whatever editor you use:

| Files                      | Tools                                                           | Settings                          |
| -------------------------- | --------------------------------------------------------------- | --------------------------------- |
| Python                     | [Ruff](https://docs.astral.sh/ruff/) (lint and format) and mypy | `pyproject.toml`                  |
| JavaScript and CSS         | [oxlint and oxfmt](https://oxc.rs/) (lint and format)           | `.oxlintrc.json`, `.oxfmtrc.json` |
| CSS (and CSS in Lit files) | [Stylelint](https://stylelint.io/)                              | `.stylelintrc.json`               |
| Vue                        | ESLint                                                          | `eslint.config.cjs`               |

To fix JavaScript and CSS formatting by hand, run `npm run lint-fix`.

### Visual Studio Code (VS Code) Setup

To see problems while you type, install these extensions from the **Extensions** view (Ctrl+Shift+X or ⌘+Shift+X):

- **Ruff** (`charliermarsh.ruff`) for Python
- **Oxc** (`oxc.oxc-vscode`) for oxlint in JavaScript
- **Stylelint** (`stylelint.vscode-stylelint`) for CSS

Do not set up Prettier for this project. It formats code differently from oxfmt, so the pre-commit hooks would undo its changes.
