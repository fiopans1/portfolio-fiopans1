## Overview

Sandbox AI is a multi-provider LLM workspace. It puts OpenAI, Anthropic, and Google AI Studio behind one FastAPI backend, with streamed responses, persistent conversations, and per-user configuration.

## What I built

- A FastAPI + SQLite backend with provider, conversation, chat, auth, and settings routes
- HttpOnly session cookies, CSRF protection, encrypted per-user API keys, and token refresh handling
- Streaming SSE responses and persisted conversation history
- Per-user provider, model, system prompt, and sampling settings
- A React 19 + Vite client with a focused chat workspace and a model/provider selector

## Why this project matters

It is where I put several providers behind one backend contract and kept the model differences visible to the user.

## Highlights

1. One provider abstraction for OpenAI, Anthropic, and Google AI Studio
2. Secure per-user configuration without exposing API keys in the client
3. A backend that handles streaming and persistence while the UI stays focused

## Links

- [Repository](https://github.com/fiopans1/sandbox-ai)
