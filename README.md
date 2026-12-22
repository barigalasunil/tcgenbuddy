<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/brand/logo-dark.svg">
  <img src="assets/brand/logo-light.svg" alt="TCGen-Buddy" height="84">
</picture>

### Requirements in. Tested automation out.

**AI test case generation, Playwright automation and self-healing scripts, in one local-first QA platform.**<br>
Run fully offline with Ollama, or fall back to NVIDIA, OpenRouter, Groq and OpenCode when you want to.

<br>

[![Node](https://img.shields.io/badge/node-20%2B-3B82F6?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Playwright](https://img.shields.io/badge/Playwright-automation-2EAD33?style=flat-square&logo=playwright&logoColor=white)](https://playwright.dev)
[![Ollama](https://img.shields.io/badge/Ollama-local%20LLM-8B5CF6?style=flat-square)](https://ollama.ai)

[**Quick start**](#-quick-start) ·
[**Features**](#-features) ·
[**How it works**](#-how-it-works) ·
[**Usage**](#-usage) ·
[**Project structure**](#-project-structure)

<br>

<img src="assets/brand/social-preview.png" alt="TCGen-Buddy: requirements in, tested automation out" width="860">

</div>

<br>

## ✨ Overview

TCGen-Buddy turns plain-text requirements into structured, enterprise-grade test cases using LLM-driven generation, then helps you manage the full QA lifecycle. It links to Jira stories, exports cases to Excel, CSV and JSON, generates API and Playwright automation, and runs suites against SauceDemo with AI-assisted self-healing when tests break.

Generation runs through a provider orchestrator that prefers local **Ollama** and automatically falls back to **NVIDIA**, **OpenRouter**, **Groq** or **OpenCode**, so work can happen fully offline or use cloud models. A local **Memory Vault** and **traceability and quality scoring** keep generated work connected to its source requirements.

## 🚀 Features

| | Feature | What you get |
|---|---|---|
| 🤖 | **AI test case generation** | `POST /api/generate` builds structured cases from a prompt, with platform-aware prompts (web, mobile, API, automation), test-type rules (functional, negative, boundary and more), JSON validation, requirement chunking for long inputs, and deduplication and renumbering. |
| 🔀 | **Multi-provider AI orchestration** | Provider and model fallback chains, per-provider timeouts, health checks, and an auto mode that tries NVIDIA → OpenRouter → Groq → OpenCode → Ollama in order. |
| 🔗 | **Jira integration** | Story lookup by ID, create issues and defects, AI-generated defect reports, connection test, saving test cases, parent story linking and a webhook endpoint. |
| 🧪 | **Automation dashboard** | Run Smoke, Sanity and Regression suites from the browser with live streaming output, duration tracking and one-click report viewing. |
| 🩹 | **Self-healing engine** | Classifies failures (locator, timing, assertion and more), collects DOM candidates, applies heuristic and AI-assisted patches to locators, waits and assertions, re-runs healed scripts and writes healing reports. |
| 🌐 | **API testing workspace** | Import from a Swagger URL, OpenAPI file, cURL, raw endpoint, Postman or Jira story. Generate cases for Rest Assured, Playwright API or Newman, then run and export. |
| 📝 | **Playwright script generation** | Turns generated test cases into Playwright spec code. |
| 🗃️ | **Test Data Manager** | Curated SauceDemo users, products and checkout data with launch and copy actions. |
| 🧭 | **Traceability and quality scoring** | Links cases to requirements and Jira stories, and scores test case quality (RAGAS-style metrics when retrieval context is available). |
| 🧠 | **Memory Vault** | A local learning store for Jira stories, generated cases, defects, automation summaries and self-healing events, reused in later prompts. |
| 📤 | **Export** | Excel, CSV and JSON through SheetJS. |

## 📸 Screenshots

| Test case workspace | Automation Hub |
| --- | --- |
| ![Workspace](docs/assets/screens/01-workspace.png) | ![Automation Hub](docs/assets/screens/03-automation-hub.png) |
| **Defect Studio** | **reporting-labs report** |
| ![Defect Studio](docs/assets/screens/04-defect-studio.png) | ![reporting-labs report](docs/assets/screens/12-report-reporting-labs.png) |

More on the [project site](https://barigalasunil.github.io/tcgenbuddy/#screens).

## 🧭 How it works

```mermaid
flowchart LR
    A[Requirement<br/>or Jira story ID] --> B[Provider orchestrator<br/>Ollama first, cloud fallback]
    B --> C[Structured test cases]
    C --> D[Export<br/>Excel · CSV · JSON]
    C --> E[Playwright / API scripts]
    E --> F[Run suites<br/>Smoke · Sanity · Regression]
    F --> G[Reports<br/>Playwright HTML · Allure]
    F -. failure .-> H[Self-healing engine]
    H -. healed script, re-run .-> F
    H --> M[(Memory Vault)]
    C --> M
    F -. defect .-> J[Jira via Defect Studio]
```

## ⚡ Quick start

**Prerequisites**

- **Node.js 20+** and npm
- At least one AI provider:
  - **Ollama** (free, fully local): install from [ollama.ai](https://ollama.ai) and pull a model, or
  - a cloud API key for NVIDIA, OpenRouter, Groq or OpenCode
- Playwright browsers, for the automation features
- Java, for full Allure report generation

```bash
# 1. Install dependencies
npm install

# 2. Install Playwright browsers
npm run playwright:install

# 3. Configure providers
cp .env.local.example .env.local

# 4. Run the app
npm run dev
```

Open **http://localhost:3000**.

### Environment variables

Fill in only the providers you use (see `.env.local.example`):

```bash
# Cloud providers (optional)
NVIDIA_API_KEY=...
OPENROUTER_API_KEY=...
GROQ_API_KEY=...
OPENCODE_API_KEY=...

# Local Ollama (optional, enables fully offline generation)
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=
OLLAMA_KEEP_ALIVE=10m
OLLAMA_CHUNK_TIMEOUT_MS=45000

# Jira (optional)
JIRA_BASE_URL=https://your-domain.atlassian.net
JIRA_EMAIL=you@company.com
JIRA_API_TOKEN=...
JIRA_PROJECT_KEY=TCGB
```

Jira credentials can also be entered in the UI, where they are kept in browser `localStorage`. The `.env` values are the server-side default. Never commit `.env.local`.

> **Privacy:** Ollama generation stays on your machine. If you enable a cloud provider, prompts are sent to that provider's API.

## 🧪 Run the automation suites

```bash
npm run test:automation                # all suites
npm run test:automation:smoke          # smoke only
npm run test:automation:sanity         # sanity only
npm run test:automation:regression     # regression only
```

Suites are data-driven from the CSVs in `automation/data` and target `https://www.saucedemo.com` (override with `SAUCEDEMO_BASE_URL`). Reports are written to `public/automation-reports/<run-id>/`. You can also run everything from the dashboard at `/dashboard`.

## 📖 Usage

1. **Generate test cases.** Enter a requirement such as `TCGB-123` (a Jira story ID is resolved to story details automatically) or a plain prompt, pick a provider and model, and generate. Export the results or convert them into a Playwright script.
2. **Generate from a spec.** In the API testing workspace, paste a Swagger URL, upload an OpenAPI file, or drop in a cURL or Postman request.
3. **Run automation.** Open `/dashboard`, run Smoke, Sanity or Regression with live streaming, then open the Playwright and Allure reports. If a test fails, the self-healing engine tries to fix locators, waits and assertions, and records the outcome in a healing report and the Memory Vault.
4. **File defects.** Send failing scenarios to Jira from the Defect Studio, with AI-generated descriptions and parent-story linking.

## 🗂️ Project structure

```text
TCGen-Buddy/
├── app/
│   ├── page.tsx                  # Main workspace (test case generator)
│   ├── loading.tsx               # Animated brand loader
│   ├── dashboard/                # Automation dashboard
│   ├── test-data/                # SauceDemo test data manager
│   ├── api-testing/              # API testing workspace
│   └── api/                      # Route handlers
│       ├── generate/             # Test case generation
│       ├── automation/           # run + generate (Playwright)
│       ├── api-testing/          # run, generate, parse-swagger, debug
│       ├── jira/                 # create-issue, generate-defect, webhook, ...
│       ├── models/               # AI model listing
│       └── health/               # Health check
├── src/
│   ├── modules/                  # testcase-generator, api-testing, script-generator,
│   │                             #   traceability, memory-vault, defect-studio
│   ├── orchestrators/            # testcase / jira / execution / automation
│   ├── services/
│   │   ├── ai/                   # provider-orchestrator + providers, prompt-builder
│   │   ├── jira/  export/  memory-vault/  quality/  traceability/
│   └── prompts/                  # system, platform, test-type, automation prompts
├── automation/
│   ├── playwright.config.ts
│   ├── pages/  fixtures/  data/  tests/  agents/
│   └── reports/                  # playwright-html, allure, healing, logs
├── components/ui/                # shadcn-style UI + animated BrandLoader
├── public/assets/logo/           # logos and icons used by the app
├── assets/brand/                 # brand kit: logo, loader, favicon, social preview
├── docs/                         # GitHub Pages landing page
└── scripts/                      # maintenance scripts
```

## 🛠️ Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run test:automation*` | Run Playwright suites |
| `npm run playwright:install` | Install Playwright browsers |

## 🎨 Brand kit

| Asset | Path |
|---|---|
| Logo mark | [`assets/brand/logo-mark.svg`](assets/brand/logo-mark.svg) |
| Wordmark, light and dark backgrounds | [`logo-light.svg`](assets/brand/logo-light.svg) · [`logo-dark.svg`](assets/brand/logo-dark.svg) |
| Animated loader | [`assets/brand/logo-loader.svg`](assets/brand/logo-loader.svg) |
| Favicons | [`favicon.svg`](assets/brand/favicon.svg) · [`favicon.ico`](assets/brand/favicon.ico) |
| Social preview (1280×640) | [`assets/brand/social-preview.png`](assets/brand/social-preview.png) |

Use the animated logo for loading states:

```tsx
import { BrandLoader } from "@/components/ui/brand-loader";

<BrandLoader size={120} label="Generating test cases…" />
<BrandLoader fullScreen label="Starting TCGen-Buddy…" />
```

## ⚠️ Good to know

- The automation layer is purpose-built around SauceDemo and uses `data-test` selectors for that site.
- Allure report generation needs a local Java runtime.
- This is built for local, single-user use. It is not containerized or published to npm.

## 🙏 Built with

[Next.js](https://nextjs.org) · [React](https://react.dev) · [Playwright](https://playwright.dev) · [Ollama](https://ollama.ai) · [Tailwind CSS](https://tailwindcss.com) · [Radix UI](https://www.radix-ui.com) · [Framer Motion](https://www.framer.com/motion/) · [SheetJS](https://sheetjs.com)

<div align="center">

<br>

<img src="assets/brand/logo-mark.svg" alt="" width="36">

**Made for QA teams who would rather ship than maintain scripts.**

</div>
