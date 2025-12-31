---
description: Perform Git operations (add, commit, release) with team conventions
argument-hint: <add | commit | release | promote> [message]
allowed-tools: Bash(git add:*), Bash(git status:*), Bash(git commit:*), Bash(git diff:*), Bash(git log:*), Bash(git tag:*), Bash(git push:*), Bash(gh release:*)
---

Perform Git operations like "add", "commit", "promote" operation. $ARGUMENTS

## Context

- Current git status: !`git status --short`
- Current branch: !`git branch --show-current`

## Instructions

1. Do not mention AI, Claude, or Bot anywhere in commit messages
2. Never mention "Co-Authored-By: Claude" or any AI attribution
3. Analyze all files that are changed and add a detailed message on what we are committing
4. If significant time was spent on an issue, explain the problem faced and how it was fixed in the commit message
5. If files are added or removed in `.gitignore`, make sure the commit operation handles that scenario
6. Do not use emojis anywhere in commit messages, tags, or releases
7. For releases, use `gh release create` with proper explanation of changes. Release & tag name format should match previous versions. Do not release or push unless explicitly requested
8. Ensure `Co-Authored-By: Claude <noreply@anthropic.com>` is **NOT** mentioned anywhere