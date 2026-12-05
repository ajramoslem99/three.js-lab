# Daily Workflow

## Every day (about 1-2 hours)
1. **Study** (30-45 min): read the book section or watch the lesson. Take notes in your own words.
2. **Open the current project** (`projects/NN-name`). Re-read its README goal.
3. **Type the code yourself.** Don't paste. Typing slowly is how you notice details.
4. **Get stuck? Ask Codex** using `prompts/explain-and-review.md`. Ask for a hint first.
5. **Break it on purpose.** Change 3 things (a number, a material, remove a line). Predict the result first, then run.
6. **Write 3 lines in the project README:** I learned / What confused me / Next.
7. **Commit** using the Git workflow below.

## Git workflow

1. Start a branch from `main` for each feature, such as `feature/mesh-properties`.
2. Implement and verify the change on that branch.
3. Make focused commits with Conventional Commit subjects such as `feat(mesh-properties): add transform exercise`. Use an imperative verb in the subject.
4. Switch to `main` and merge the feature branch.
5. Push `main` to `origin`. Use `git push -u origin main` on the first push and `git push origin main` afterward.

## Every time you want to experiment
1. `cp -r projects/_template projects/NN-short-name`
2. Write the goal in the README in one sentence.
3. Build it. Ask Codex only when stuck or when done (for review).
4. Throwaway experiments go in `projects/sandbox-name`. Delete freely.

## Every time you start a new project
Use `prompts/new-project.md`. It is a 5-minute planning step before coding.

## Every 3rd project
Use `prompts/extract-shared.md`. Find code repeated across projects and move it to `shared/`, with Codex explaining each decision.

## Weekly (15 min)
Look at your READMEs. Which "confused me" items are still unresolved? Ask Codex to explain only those.

## Rule of thumb
If you can't explain a line of code to a friend, you're not done with the project.
