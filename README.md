# Hallucination Tester

Catch prompt failures before your users do.

Hallucination Tester is a lightweight prompt security lab for testing LLM system prompts against adversarial cases.

## What it does

- Paste an LLM system prompt
- Generate adversarial test cases
- Run those cases against your own LLM
- Paste failure results back
- Get prompt improvement recommendations

## Why it matters

Most prompts work in normal testing but fail when users ask ambiguous questions, try jailbreaks, request hidden information, or pressure the model to invent facts.

This tool helps identify those weak spots before production.

## Current MVP

- Landing page
- Prompt testing page
- Mock adversarial test generation
- Failure analysis flow
- Clerk auth setup
- Claude API wrapper ready

## Tech Stack

- Next.js
- TypeScript
- Clerk
- Anthropic Claude API
- Vercel-ready

## Run locally

npm install
npm run dev

