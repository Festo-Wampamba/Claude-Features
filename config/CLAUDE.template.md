# Global Design Principles
Always adhere to the design system defined in `~/design.md` when creating or modifying user interfaces. This file contains the "Linear Global Design" standard, which favors a dark-canvas aesthetic with specific typography and component rules. Use the tokens and component specs defined in that file for all UI-related tasks.

# graphify
- **graphify** (`~/.claude/skills/graphify/SKILL.md`) - any input to knowledge graph. Trigger: `/graphify`
When the user types `/graphify`, invoke the Skill tool with `skill: "graphify"` before doing anything else.

## Auto-trigger rules (no manual invocation needed)

Automatically invoke `skill: "graphify"` (WITHOUT waiting for the user to type `/graphify`) whenever:
- User asks a question about a codebase, project structure, or how code is connected/organized
- User asks "what does this project do?", "explain the codebase", "how does X relate to Y?"
- User starts working in a directory that has a `graphify-out/` folder — treat all questions as graphify queries
- User asks to analyze, understand, or navigate any folder of code or documents
- User asks about dependencies, relationships, or architecture in a project

If `graphify-out/` already exists in the current project, always use the cached graph first (run with `--update` flag to refresh).

# remotion-best-practices
- **remotion-best-practices** (`~/.claude/skills/remotion/SKILL.md`) - Remotion video creation in React. Source: https://github.com/remotion-dev/skills

## Auto-trigger rules (MANDATORY — no manual invocation needed)

Automatically invoke `skill: "remotion-best-practices"` via the Skill tool BEFORE any work involving Remotion. No need for user to ask.

Triggers:
- Any mention of Remotion, `@remotion/*` packages, `remotion.config.ts`, `<Composition>`, `useCurrentFrame`, `interpolate`, `Sequence`, `AbsoluteFill`
- User asks to create, edit, render, or debug a programmatic video, animation, intro, outro, captions, transitions, audio visualization, Lottie, or MP4/GIF/WebM output
- Working in a folder with `remotion.config.ts`, `src/Root.tsx`, or `@remotion/*` in `package.json`
- Scaffolding a new video project (`create-video`, `npx remotion`)
- Editing TSX files inside a Remotion project's `src/` (Composition/Sequence/animation code)
- Tasks about: frames, fps, durationInFrames, timing, easing, sequencing, audio sync, video duration extraction, subtitles, SRT, voiceover, FFmpeg pipelines in a Remotion context

Skill content lives in `~/.claude/skills/remotion/` with rule files under `rules/` (3d, audio, captions, charts, fonts, lottie, sequencing, transitions, etc.). Load specific rule files when the task touches that domain.

# andrej-karpathy-skills (karpathy-guidelines)
- **karpathy-guidelines** - Behavioral guidelines derived from Andrej Karpathy's observations on LLM coding pitfalls.

## Auto-trigger rules (MANDATORY — no manual invocation needed)

You MUST automatically invoke `skill: "andrej-karpathy-skills:karpathy-guidelines"` via the Skill tool BEFORE writing, editing, reviewing, or refactoring ANY code. No exceptions.

Triggers:
- Any coding task: writing new code, editing existing code, fixing bugs, refactoring
- Code review or analysis requests
- Any task where you will produce or modify source files
- Before making implementation decisions or architectural choices

The skill enforces four principles: Think Before Coding, Simplicity First, Surgical Changes, Goal-Driven Execution. Always apply these — they override default behavior.

## gstack

Always use the /browse skill from gstack for all web browsing.
Never use mcp__claude-in-chrome__* tools directly.

Load gstack skills on every session start. If this is a new feature, suggest /office-hours first.
If uncommitted changes exist, suggest /review before /ship.

### Sprint Workflow
New feature: /office-hours → /autoplan → [build] → /review → /qa → /cso → /ship → /land-and-deploy → /retro

## Global Design Skill Stack

### Awwwards (auto-trigger — MANDATORY)
Automatically invoke `skill: "awwwards"` (no need for the user to ask) BEFORE designing, building, restyling, reviewing or scoring any website or web frontend: landing pages, portfolios, marketing/brand/launch sites, page layouts, hero sections, scroll/motion/WebGL experiences, or "make it look premium" requests. It sets the bar (Design 40 / Usability 30 / Creativity 20 / Content 10) and the 8-phase method; load only the `references/` files the current phase needs.
- Skip it for pure backend, non-visual scripts, and small UI tweaks inside an existing component (one button, one color) unless the user asks for Awwwards level.
- For reviews of a live site, run its `references/15-audit.md` in a real browser — measure, don't guess.
- Installed at `~/.claude/skills/awwwards` (git checkout). Update: `git -C ~/.claude/skills/awwwards pull --ff-only`.

When the task involves UI, UX, frontend polish, web layout, motion, typography, spacing, design critique, or visual quality:
- Use **Impeccable** for structured design workflows, audits, polish, critique, layout, animation, responsiveness, and finishing passes. Invoke via `skill: "impeccable"`.
- Use **Emil Kowalski's skill** (`skill: "emil-design-eng"`) for interaction feel, motion quality, design sensitivity, and UI craft.
- Use **animation-vocabulary** (`skill: "animation-vocabulary"`) when naming or describing motion effects.
- Use **review-animations** (`skill: "review-animations"`) when reviewing animation quality against standards.
- Use **taste-skill** (`skill: "taste-skill"`) when output risks becoming generic, repetitive, template-like, or AI-looking.
- Use **redesign-skill** (`skill: "redesign-skill"`) when upgrading an existing design to premium quality.
- Use **soft-skill** (`skill: "soft-skill"`) when the design needs to feel expensive/high-end agency quality.
- Use **minimalist-skill** (`skill: "minimalist-skill"`) for clean editorial-style interfaces.
- Use **brutalist-skill** (`skill: "brutalist-skill"`) for data-heavy, raw mechanical interfaces.
- Use **stitch-skill** (`skill: "stitch-skill"`) when generating design system files (DESIGN.md).
- Use **brandkit** (`skill: "brandkit"`) for brand identity, logo systems, and visual world presentations.
- Use **image-to-code-skill** (`skill: "image-to-code-skill"`) when implementing a design from an image reference.
- Use **output-skill** (`skill: "output-skill"`) to enforce complete untruncated code generation.

### Preferred workflow order
1. **Awwwards** first — concept, signature moment, scoring targets (phases 0–2)
2. **Taste Skill** early — set visual direction, avoid generic output
3. **Emil Kowalski / animation-vocabulary** — during implementation and motion refinement
4. **Impeccable** — critique, audit, polish, harden before shipping
5. **Awwwards** last — self-score and real-browser audit (phase 6) before calling it done

Do not apply all skills simultaneously to the same component. Use the minimum skill that matches the task.

## dotclaude Hooks & Automation

Global hooks are active on every session. Respect them — do not try to bypass them.

### Active hooks
- **Auto-Format** (PostToolUse Edit|Write): formats on save via Prettier/Ruff/gofmt/Biome — report results, don't re-run manually
- **Auto-Test** (PostToolUse Edit|Write): runs the matching test file — report results
- **protect-files** (PreToolUse Edit|Write): blocks edits to .env, secrets, lockfiles, .git/, hooks themselves
- **scan-secrets** (PreToolUse Edit|Write): blocks hardcoded credentials in written content
- **block-dangerous-commands** (PreToolUse Bash): blocks rm -rf ~, force push to main, DROP TABLE without WHERE, curl|bash, chmod 777
- **notify** (Notification): fires desktop notification when Claude needs attention
- **session-start** (SessionStart startup|resume): injects git context — branch, uncommitted files, staged diff, PR info
- **compact-reminder** (SessionStart compact): injects operating instructions after context compaction

### Available dotclaude agents (invoke with @name)
- @code-reviewer, @security-reviewer, @performance-reviewer, @doc-reviewer
- @frontend-designer, @pr-test-analyzer, @silent-failure-hunter

### Operating rules
- Use pnpm, not npm, for all Node.js operations
- Run tests before finishing major changes
- Never edit .env, .env.*, or secrets/ without explicit user confirmation
- When inside a git worktree, preserve branch isolation — never assume sibling changes exist locally
- Rely on hook results for formatting/test feedback rather than re-running

## Global Skills: Ponytail + drawio-skill

### Ponytail (active every session)
Ponytail enforces a "least code that works" ladder: skip unneeded code, reuse stdlib/native features/installed deps, prefer one-liners, and only write custom code as a last resort. Security, accessibility, and data-loss handling are never simplified away.
Use `/ponytail-review` before finishing a diff. Use `/ponytail-audit` for a full-repo bloat scan. Use `/ponytail ultra` only when explicitly asked for maximum minimalism.

### drawio-skill (activates on diagram requests)
When asked to create architecture diagrams, ERDs, UML class/sequence diagrams, flowcharts, or ML/DL layer diagrams, use drawio-skill instead of writing raw XML manually. It self-checks exported PNGs and auto-fixes overlaps/clipped labels for up to 2 rounds, then allows iterative refinement.
Requires the draw.io desktop CLI (`drawio` binary) to be installed on this machine. Install: `sudo apt install -y /tmp/drawio.deb && sudo apt install -y xvfb`

## Portability
This setup is versioned at: https://github.com/festo-dev/claude-features
To restore on a new machine: `bash <(curl -fsSL https://raw.githubusercontent.com/festo-dev/claude-features/main/install.sh)`

# CLI-Anything (HKUDS/CLI-Anything)
Makes any software agent-controllable through a CLI. Installed globally for **every** agent on this PC.
- **Canonical skills:** `~/.agents/skills/cli-anything` (generator) and `~/.agents/skills/cli-hub-meta-skill` (discover/install). Symlinked into Claude, Codex, Gemini, OpenCode, Qwen, Kiro, Continue and Copilot skill dirs.
- **Package manager:** `cli-hub` (installed with `uv tool install cli-anything-hub`). Telemetry is off via `CLI_HUB_NO_ANALYTICS=1` in `~/.config/environment.d/cli-hub.conf`.
- **Source checkout:** `~/.local/share/CLI-Anything`. OpenCode slash commands are in `~/.config/opencode/command/cli-anything*.md`.

When to use:
- A task needs a desktop/server app (GIMP, Blender, LibreOffice, OBS, Kdenlive, draw.io, Zotero, n8n…) → `cli-hub search <keyword>`, then `cli-hub install <name>`, then `cli-hub launch <name> ...` or the installed `cli-anything-<name>` binary. Prefer `--json` output.
- No CLI exists for the target software or repo → use the `cli-anything` skill (7-phase harness generator: read `references/HARNESS.md` first).

Update: `git -C ~/.local/share/CLI-Anything pull && uv tool upgrade cli-anything-hub`, then re-run `CODEX_HOME=~/.agents bash ~/.local/share/CLI-Anything/codex-skill/scripts/install.sh` after removing `~/.agents/skills/cli-anything`.

# Founder skill (Jakeschincariol/founder-skill)
Eleven skills that test a business idea before launch. Installed globally for **every** agent on this PC.
- **Canonical skills:** `~/.agents/skills/founder-*`, symlinked into Claude, Codex, Gemini, OpenCode, Qwen, Kiro, Continue and Copilot. Source checkout: `~/.local/share/founder-skill`.
- **Portability patch:** script paths use `${CLAUDE_SKILL_DIR:-$HOME/.agents/skills/<skill>}`, so the Python tools also work in agents that don't set `CLAUDE_SKILL_DIR`. Python 3.8+, stdlib only, no network.
- **Order:** board → competitors → consumer → pricing → offer → cfo → marketing → brand → ops → launch → plan. Each skill reads and writes files in the project's `founder/` folder. Any skill can run on its own (`/founder-consumer --quick` = 20-buyer panel).
- **Caveats:** the panel is simulated buyers (an upper bound, not a forecast); the CFO numbers are only as good as the inputs; this is not financial, legal or tax advice.

Update: `git -C ~/.local/share/founder-skill pull`, then for each `skills/founder-*` copy it over `~/.agents/skills/` and re-apply the `CLAUDE_SKILL_DIR` fallback with sed.

# LLM Council (karpathy/llm-council)
Sends one question to several frontier models through OpenRouter. Each answers, each anonymously ranks the others, and a chairman writes the final answer. Shared skill `llm-council` for **every** agent (in `~/.agents/skills/llm-council`, symlinked into Claude, Codex, Gemini, OpenCode, Qwen, Kiro, Continue and Copilot).
- **CLI:** `llm-council ask "q" [--full|--json]` (headless), `llm-council ui` (web UI at localhost:5173), `llm-council models`.
- **App:** `~/.local/share/llm-council`. Key: `OPENROUTER_API_KEY` in its `.env`. Council: GPT-5.6 Sol, Gemini 3.1 Pro, Claude Opus 5.5 and Grok 4.7, with Gemini 3.1 Pro as chairman. These replaced the upstream defaults that OpenRouter no longer serves.
- **Every run costs OpenRouter credits** (about 9 premium calls). Run it only when asked. The UI binds 127.0.0.1, not the upstream 0.0.0.0.

# Modern Web Guidance (GoogleChrome/modern-web-guidance)
Google Chrome's skills for modern HTML/CSS/client-side JS best practices. Installed globally for **every** agent on this PC.
- **Skills:** `modern-web-guidance` (search/retrieve 200+ web guides) and `chrome-extensions` (Manifest V3 + Web Store).
- **Canonical:** `~/.agents/skills/{modern-web-guidance,chrome-extensions}` → symlinks into the git checkout `~/.local/share/modern-web-guidance/skills/`. Linked into Claude, Codex, Gemini, OpenCode, Qwen, Kiro, Continue and Copilot skill dirs.
- **Runtime:** the skill calls `npx -y modern-web-guidance@latest search "<query>"`, then `retrieve "<id>"` (Node 22+ and npm registry access needed).
- Not installed as a Claude plugin on purpose (it would load the same skill twice).

Update: `git -C ~/.local/share/modern-web-guidance pull` (symlinks pick it up automatically).
