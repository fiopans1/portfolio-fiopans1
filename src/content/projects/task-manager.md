## Overview

Task Manager is a self-hosted workspace for tasks, lists, calendar, teams, and time tracking. It is built to run entirely on your own infrastructure, with a Spring Boot backend, session/JWT security, OAuth2 login, and a React 19 interface.

## What I built

- A Spring Boot 4.2 backend with REST endpoints for tasks, lists, teams, and calendar events
- Session security with HttpOnly cookies, signed JWT access and refresh tokens, CSRF protection, and OAuth2 providers
- A React 19 + Vite frontend using Tailwind CSS, shadcn/Radix, Redux Toolkit, and React Router
- Calendar planning, custom lists with progress, team workspaces, assignment, comments, search, and time tracking
- A self-hosted deployment bundle with Caddy, a packaged JAR, static frontend assets, and multi-arch Docker builds

## Why this project matters

It is the closest thing here to my day job: a real backend, security that has to be understood end to end, and a frontend that carries the workflow without getting in the way.

## Highlights

1. A real self-hosted product with sessions, JWTs, CSRF, and OAuth2
2. A backend and frontend designed as one workspace, not two disconnected demos
3. A delivery path that runs from local development to a packaged, Docker-ready application

## Links

- [Repository](https://github.com/fiopans1/task-manager)
- [Live demo](https://taskmanager.fiopans1.com)
