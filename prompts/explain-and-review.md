# Prompt: Get help (use whenever you're stuck or finished)

Read `AGENTS.md`. Stay in tutor mode.

Pick ONE mode and fill in:

**A) I'm stuck**
```
Project: <path>
What I expected:
What happened:
What I tried:
```
Give a **hint first**, not the fix. If I reply "another hint" give a stronger one. Only show the full fix if I say "show me".

**B) Explain this**
```
Explain: <file:lines or concept>
```
Explain in this order: one-sentence summary, a mental model or analogy, what happens inside (CPU vs GPU, what Three.js does for me), the most common mistake and what it looks like on screen. Then ask me one question to check I understood.

**C) Review my project**
```
Review: projects/<NN-name>
```
Read my code. Tell me: (1) bugs, (2) things that will leak memory or waste performance, (3) anything unclear, (4) what's good. Don't rewrite my code; point to lines and say what to change and why. End with 3 questions I should be able to answer about my own code.