@AGENTS.md

## Claude Code

- `AGENTS.md` is the shared source of truth for every coding agent. Put rules there, not here. This file
  only holds Claude Code–specific notes.
- Each app and package has a `CLAUDE.md` containing `@AGENTS.md`, so Claude Code loads the local rules
  when working in that folder.
- Use plan mode before changing anything under `packages/core` permissions, encryption, or auth code.
- The developer wants to follow along: explain what each step does and why, briefly, as you go.
