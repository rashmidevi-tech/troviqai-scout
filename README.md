# TroviqAI Scout — Intern Case Study

Take-home case study evaluating how you direct a coding assistant, not just whether you use one.

## What you're building
A role-gated panel system for TroviqAI's Scout agent, with a mocked Admin/User role-picker.
- **Admin**: Admin Panel (add users + SendGrid invite email) + Workspace Panel.
- **User**: Workspace Panel only.
- **Workspace Panel**: crawl a company via Firecrawl, generate a summary. Built in 3 gated stages — do not read Stage 2/3 until the prior stage works. Ask your reviewer for the stage briefs.

## Required submissions
1. Design note, committed before your first line of code.
2. Incremental commits as you build (not one final dump).
3. A running prompt log — every prompt, and whether you accepted, rejected, or edited the output, and why.
4. A 5–10 min screen-recorded video walkthrough, including one AI mistake you caught and fixed.

## Ground rules
- Never commit API keys or secrets — use environment variables and .gitignore.
- No squash-merged or rewritten history — keep the real incremental trail.
- Do not discuss the assignment with other candidates.

## Timeline
Assignment sent Saturday evening → submission due Monday evening. Expect ~5–6 hours of work.

Sign up for your own free-tier SendGrid and Firecrawl API keys — do not share keys with other candidates.
