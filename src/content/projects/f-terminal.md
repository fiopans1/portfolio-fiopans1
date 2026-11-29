## Overview

F-Terminal is a native, cross-platform terminal written in Rust. It uses a real PTY, a VT parser, GPU rendering, and native UI for Git work, code review, and coding agents—without Electron or a web runtime.

## What I built

- A real PTY on Unix and ConPTY on Windows, with full VT support
- GPU rendering with wgpu, glyphon, and cosmic-text
- A sidebar with sessions, panes, splits, a file explorer, and a collapsible workspace
- Literal scrollback search, link handling, and autocomplete for history, commands, paths, and Git branches
- A built-in editor with TextMate highlighting
- A Git manager, per-terminal Git footer, and a dedicated Code Review window
- Agent Mode for supervising Claude Code, Codex, OpenCode, and Junie
- Shell profiles for macOS, Linux, and Windows, including WSL

## Why this project matters

It is the lowest-level project here: a real PTY, a VT parser, GPU rendering, and native workflows for Git and coding agents. It is also where I work closest to the edge between systems code and product design.

## Highlights

1. Native Rust and GPU rendering with no web runtime
2. A complete terminal workflow: PTY, splits, search, editor, Git, and review
3. Agent Mode that keeps coding agents visible and controllable from the terminal

## Links

- [Repository](https://github.com/fiopans1/F-Terminal)
