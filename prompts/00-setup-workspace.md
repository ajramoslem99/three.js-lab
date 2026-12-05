# Prompt: Set up the workspace (run once)

Read `AGENTS.md` and `ROADMAP.md`.

Set up the simplest possible workspace. One `package.json` at the root, no monorepo packages.

1. Vite + JavaScript, pnpm, `three` and `lil-gui`, plus `@types/three` for editor autocomplete.
2. Configure Vite so that running `pnpm dev` serves every `projects/*/index.html`. Add a `@shared` path alias (resolving to `shared/`) in `vite.config.js` and `jsconfig.json`.
3. Create `projects/_template/` with `index.html`, `main.js` (a **minimal empty file with a comment**, not a full scene), and a `README.md` using the format from `AGENTS.md`.
4. Create an empty `shared/` folder with a `.gitkeep`.
5. Add `.gitignore`.

Do not create anything else. Do not write the code for project 01.

Finally, explain in under 200 words: what each config file does, and why I don't need a monorepo yet.
