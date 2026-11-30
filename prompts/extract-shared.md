# Prompt: Extract shared code (every ~3 projects)

Read `AGENTS.md`.

Look through `projects/` and find code that is **duplicated in 3 or more projects** (renderer setup, resize handling, render loop, GUI setup, loaders...).

1. **Report only first.** List each candidate: where it appears, how much it differs between projects, and whether extracting it is worth it. Recommend at most 3. Explain what NOT to extract and why (code that looks similar but differs for a reason).
2. Wait for my choice.
3. For the chosen one: tell me the function signature you propose and why. Let me write the module in `shared/` myself; you review it.
4. Then show me how to update one project to use it. I update the rest.
5. Remind me to run each affected project to confirm it still works.

Rules: no classes or abstractions unless they remove real duplication. A function with a clear name beats a framework.