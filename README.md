## All World Languages Factory v11

Every template can run in all registered world languages with native script, voice route, captions, dubbing, website i18n, RTL, sign language and long-tail ISO BCP47 queue. Docs: docs/ALL_WORLD_LANGUAGES.md.

## Generation Template Factory v10

Text to image, image to video, text to video, HTML HyperFrames, bloodmotion, Bloodshot, NVIDIA nano-code2video, Remotion React, Motion Canvas TypeScript, Manim Python, website templates and multilingual video. Docs: docs/GENERATION_MODES_TEMPLATES.md.

## Brain MCP Layer v9

Graded memory G0-G5. First time brand kit lock, next time no restart. Same daily flow and quality gates. Change only on explicit user command. MCP plugins connect ChatGPT, Claude, Cursor, Windsurf, VS Code, Codex, n8n, DeepAgents and Composio. Docs: docs/BRAIN_MCP_LAYER.md.

## Creator Commercial Factory v8

Single line brief to daily researched, generated, QA audited, version controlled, human approved, published and growth audited video. Connect Instagram, LinkedIn, Canva, YouTube, TikTok and more. Docs: docs/CREATOR_FACTORY.md.

## One-Time Setup Kit v7

Open `/setup` after deploy. Tap auth links step by step, paste keys once, generate owner secrets, push env to Vercel, migrate DB, register owner, run proof film. Start file: `setup/START_HERE.md`.


## Auth DB Proof v6

Real auth: /api/auth/register, /api/auth/login, /api/auth/me, /api/auth/logout.
Database: set DATABASE_URL pooled and DATABASE_URL_UNPOOLED direct, run npm run db:migrate.
Proof film: POST /api/proof/run, score POST /api/proof/score.
Docs: docs/AUTH_DB_PROOF.md. Proof pack: proof/.


# LUXOR9 Lite Cloud

Vercel-ready lightweight cloud video studio for the LUXOR9 brand.

Vercel runs the control plane: dashboard, shot queue, preset library,
QA gate, quota ledger, API routes and worker webhook.
GPU generation runs on free external workers: Kaggle batch notebook,
Hugging Face ZeroGPU hero Space, and manual free flagship plates.
FFmpeg finishing runs on GitHub Actions.

This split is intentional. Vercel is not a GPU renderer.
The job format stays same when you scale to paid GPU later.

## Deploy on Vercel

Option A, GitHub import:
1. Unzip this file.
2. Push contents to a GitHub repository. Repository root must contain package.json.
3. Open Vercel, Add New Project, import repository.
4. Framework preset: Next.js.
5. Root directory: ./ 
6. Deploy. No environment variables required for demo mode.

Option B, Vercel CLI:
```bash
npm install
npm run build
npx vercel
npx vercel --prod
```

## What works immediately

- Premium LUXOR9 dashboard
- Shot queue with status gates
- Auto router by job type
- Camera preset library
- QA score out of 100
- Quota ledger demo
- Timeline JSON export
- API: GET /api/health, GET and POST /api/jobs, POST /api/route
- Webhook: POST /api/webhook/worker

## Connect workers

Kaggle:
- Open workers/kaggle_worker.ipynb in Kaggle.
- Set Accelerator GPU T4 x2 and internet on.
- Install only WanGP or only ComfyUI.
- Render jobs/queue.json approved jobs.
- Download outputs and stop session.
- Do not tunnel Kaggle as a public API endpoint.

Hugging Face ZeroGPU:
- Create Space, SDK Gradio, hardware ZeroGPU.
- Upload workers/hf_space/app.py and requirements.txt.
- Connect Wan 2.2 TI2V-5B pipeline in app.py.
- Add HF_SPACE_URL in Vercel environment variables.

GitHub Actions finish:
- Add approved shots to projects/demo30/shots.
- Add voice and music to projects/demo30/audio.
- Run workflow finish-video from GitHub Actions tab.
- Download final-video artifact.

Manual flagship plates:
- Dialogue closeup: Google Flow or Dreamina.
- Download, rename to shot id, place in shots folder.
- Advance gate in dashboard.

## Environment variables

Copy .env.example values into Vercel Project Settings, Environment Variables.
All optional for demo mode.

```text
WORKER_WEBHOOK_SECRET=
HF_SPACE_URL=
GITHUB_TOKEN=
GITHUB_REPO=
DATABASE_URL=
BLOB_READ_WRITE_TOKEN=
```

## Scale path

Phase 1: Demo queue in browser, manual workers, Actions finish.
Phase 2: Add Neon or Supabase DATABASE_URL, move jobs from seed to database.
Phase 3: Add Vercel Blob or HF private storage for shots and exports.
Phase 4: Add queue service and paid GPU worker. Job JSON does not change.
Phase 5: Multi-brand, client login, approval links, payment gate.

## Folder map

```text
app/                 Next.js dashboard and API routes
lib/engine.js        Presets, router, seed shots, QA, quota
jobs/queue.json      Worker queue example
projects/demo30/     Timeline example
finish/render.py     FFmpeg renderer
workers/             Kaggle notebook and HF Space template
.github/workflows/   FFmpeg finishing workflow
```

## Brand rule

Logo and exact text are added in FFmpeg finish.
Never ask video model to generate final logo spelling.
