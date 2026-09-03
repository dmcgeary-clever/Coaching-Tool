# Clever Sales Training Module

A practice environment where School Partnerships reps and Sales Engineers rehearse real sales conversations against an AI-simulated customer, get scored on where they're weak, and walk into real calls already briefed.

## What it does

**Role Play Practice Sessions** — 15–20 minute voice/text roleplay against an AI customer persona, scored on a team-specific rubric (Sales Acumen + Product Knowledge for School Partnerships; Technical Depth + Demo & Discovery Execution for Sales Engineers) with one actionable coaching note per session.

**Call Prep Mode** — enter a district's name/state/website and the tool researches the account (web search plus Salesforce, Gong, Starbridge, and Granola), builds a pre-call briefing, then lets the rep rehearse against an AI playing the real contact — reactive only, so the rep stays in the lead just like the real call.

## Status

This is a working prototype built as a Claude artifact (single-file HTML/JS app using the Anthropic API, browser speech APIs, and Claude's artifact storage). It currently:

- Supports two teams (School Partnerships, Sales Engineers) with separate content libraries and rubrics, selected at login
- Keeps individual scores private per rep; only anonymized aggregates roll up to a manager view
- Runs entirely inside Claude.ai — voice, the AI roleplay, storage, and the Salesforce/Gong/Starbridge/Granola research depend on that environment and won't function if opened as a standalone file outside Claude

## Files

- `index.html` — the full application
- `docs/build-prompt.md` — the original build spec used to scope this with Claude

## Editing this further

Because this is a Claude-artifact-dependent app (not a standalone web app with its own backend), the practical way to keep iterating on it is through a Claude.ai conversation rather than a typical local dev/PR workflow — changes to voice, scoring, content libraries, branding, etc. have all been made this way so far. This repo is the source-of-truth snapshot after each round of changes, not a live-editable deployment.
