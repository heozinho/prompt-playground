# AGENTS.md — prompt-playground

## Stack
- Next.js + React + TypeScript + Tailwind CSS (`package.json`)

## Commands
- Dev: `npm run dev`
- Build: `npm run build`
- Start: `npm run start`
- Lint: `npm run lint`

## Deploy Target
- Standard Next.js app (no platform deploy config committed yet).

## UI Changes
- Run `$ui-polish` on all UI changes.

## Docs & Verification MCPs
- Use the **Context7 MCP** (`resolve-library-id` / `query-docs`) for up-to-date Next.js, React, and Tailwind CSS docs before guessing APIs.
- Use the **Chrome DevTools MCP** to visually verify UI changes at desktop and mobile viewports (check console errors and horizontal overflow) before shipping.
