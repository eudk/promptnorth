# Prompting AI agents

[← Audio models](audio-prompting.md) · [Back to Promptnorth](../README.md) · Next: [Cheat sheet →](cheat-sheet.md)

A chat model answers. An agent works: it reads files, runs commands, calls tools, checks results and keeps going until it decides it is done. Prompting one is a different job. You are no longer writing a question. You are briefing a capable contractor who has amnesia, will follow your instructions for an hour without supervision, and will act on anything you leave ambiguous.

> [!NOTE]
> This guide is for people who use AI to write software or who build AI products. If words like "context window" or "subagent" are new, keep the [glossary](glossary.md) open, or start with [Prompting fundamentals](prompting-fundamentals.md).

> [!NOTE]
> **Where this comes from.** This guide summarises advice from Anthropic's engineering essays and Claude Code documentation, OpenAI's agent guides and the `AGENTS.md` and Agent Skills specifications, all linked under [Keep reading](#keep-reading). The ideas are theirs, and the wording and examples are ours.

This guide applies to coding agents (Claude Code, Codex, Grok Build, which was Cursor, Copilot and friends) and to agents you build yourself.

<div align="center">
<img src="../assets/agent-context.svg" alt="The agent loop and the context window as a budget" width="92%">
</div>

## Contents

- [The two ideas](#the-two-ideas)
- [1. Write a brief, not a command](#1-write-a-brief-not-a-command)
- [2. Give it a way to check its own work](#2-give-it-a-way-to-check-its-own-work)
- [3. Explore, plan, then build](#3-explore-plan-then-build)
- [4. Instruction files](#4-instruction-files)
- [5. Skills: instructions that load on demand](#5-skills-instructions-that-load-on-demand)
- [6. Tool descriptions are prompts](#6-tool-descriptions-are-prompts)
- [7. Spend context like money](#7-spend-context-like-money)
- [8. Delegating to subagents](#8-delegating-to-subagents)
- [9. Work that outlives one context window](#9-work-that-outlives-one-context-window)
- [10. Autonomy and boundaries](#10-autonomy-and-boundaries)
- [11. System prompts for agents you build](#11-system-prompts-for-agents-you-build)
- [Failure modes](#failure-modes)
- [Checklist](#checklist)
- [Keep reading](#keep-reading)

## The two ideas

**The loop.** An agent repeats: gather context, act, verify, decide what is next. Your prompt sets the goal and the stopping rule. If either is fuzzy, the loop ends too early or never ends.

**The window.** Everything the agent knows sits in one context window: your instructions, its tool definitions, every file it has read and every command output it has seen. The window is large on current models but still finite, and everything in it competes for the model's attention. Good agent prompting is mostly deciding what goes in the window, and when.

## 1. Write a brief, not a command

A one-line task works when the task is one line. For anything bigger, cover six things.

| Part | Question it answers | Example |
| :-- | :-- | :-- |
| **Goal** | What are we doing, and what is it for? | "Users on slow connections see a blank page for 4 seconds. Make the dashboard render something useful in under 1." |
| **Done** | How will you know to stop? | "Done when Lighthouse reports first contentful paint under 1s on the throttled profile, and existing tests pass." |
| **Known** | What have I already learned? | "It is not the API. I profiled it: the 2.1 MB chart bundle blocks render." |
| **Hard part** | Where is the trap? | "Lazy-loading the chart is the obvious fix, but the chart sets the page height, so naive lazy-loading causes layout shift." |
| **Limits** | What must not change? | "Do not change the public API. No new dependencies without asking." |
| **Return** | What should come back? | "A summary of what you changed and why, the before and after numbers, and anything you were unsure about." |

The [task brief template](../templates/task-brief.md) and the cheat sheet add two more parts, which the next sections cover: where to look, and how to check.

The two parts people skip are **Known** and **Hard part**. Without the first, the agent spends twenty minutes rediscovering what you found yesterday. Without the second, it solves an easier version of the problem and reports success.

**Point, do not paste.** Name the files, the failing test, the ticket, the commit. The agent can read them itself, and a path costs ten tokens where the file costs ten thousand.

**Say what kind of help you want.** "Suggest how to fix this" and "fix this" get different behaviour, and so do "prototype" and "production code". If you want a proposal first, ask for one.

## 2. Give it a way to check its own work

Nothing else on this page improves results as much. An agent that can verify its output will iterate until the output is right. An agent that cannot will stop at "looks plausible".

- For code: tests, a type checker, a linter, a build command.
- For UI: a way to take a screenshot and a design to compare it with.
- For data: expected row counts, a known-good sample, an invariant to assert.
- For writing: a rubric, or a second pass by a reviewer with fresh context.

Tell the agent which check to run and that it should run it before reporting. "Run `npm test` and fix any failures before you finish" changes the outcome more than any wording in the task itself.

Ask for honest reports: what passed, what failed, what was skipped. If you only reward "done", you will be told "done".

## 3. Explore, plan, then build

For anything touching more than a couple of files, separate thinking from doing.

1. **Explore.** "Read the auth module and the session tests. Do not change anything yet. Tell me how login currently works."
2. **Plan.** "Propose a plan for adding passkeys. List the files you will touch and the risks."
3. **Review the plan.** This is the cheapest moment to catch a wrong approach. Correct it now.
4. **Build.** "Go ahead. Commit after each step that passes tests."

Most coding agents have a plan mode that enforces this. Skip the ceremony for small changes: if you can describe the diff in one sentence, just ask for it.

When the agent goes wrong twice on the same issue, do not keep correcting in the same session. Its context is now full of failed attempts. Start fresh with a better brief that includes what you learned.

## 4. Instruction files

Every coding agent reads a file of standing instructions at the start of each session. It is the agent's onboarding document.

| File | Read by |
| :-- | :-- |
| `AGENTS.md` | The open cross-tool format: Codex, Grok Build (formerly Cursor), Copilot, Cline and many more. Claude Code reads it when there is no `CLAUDE.md`. Some tools need a setting to read it. |
| `CLAUDE.md` | Claude Code. It takes precedence over `AGENTS.md`. |
| `.cursor/rules/*.mdc` | Grok Build, formerly Cursor (scoped rules) |
| `.github/copilot-instructions.md` | GitHub Copilot |
| `GEMINI.md` | Gemini CLI, and Google's newer Antigravity CLI, which also reads `AGENTS.md` |
| `.clinerules/` (a folder) | Cline |

**What belongs in it**

- Commands the agent cannot guess: how to build, test, lint, run one test.
- Conventions that differ from the defaults: "we use tabs", "errors are returned, never thrown".
- Architecture, but only where the code does not make it obvious.
- Gotchas: "the `legacy/` folder is frozen", "integration tests need Docker running".
- Workflow rules: branch names, commit style, what needs human approval.

**What does not**

- Anything the agent can learn by reading the code.
- Standard practice for the language. It already knows.
- Long API docs. Link to them.
- Things that change weekly.

**Keep it short.** The file is loaded into every session and stays in context throughout, so each line is paid for again and again and competes with the actual task for attention. Treat it as a map with pointers, not an encyclopedia. Anthropic's test for each line is a good one: would the agent make a mistake without it? If not, cut it.

**Treat it like code.** Review changes to it. When the agent repeats a mistake, add a line. When a line stops mattering, delete it. Auto-generated instruction files tend to be long and generic, so prune them hard. A tight, specific file helps, and a bloated one hurts.

A starting point is in [templates/agents-md.md](../templates/agents-md.md).

## 5. Skills: instructions that load on demand

Some knowledge is only needed sometimes: how to cut a release, how your team writes migrations, how to fill in a compliance form. Putting it in the instruction file taxes every session. A **skill** solves this.

A skill is a folder with a `SKILL.md` file. The agent sees only each skill's name and short description until a task matches, then loads the full instructions, and any scripts or reference files next to them, when needed. This is called progressive disclosure.

- Write the **description** for the moment of decision: say what the skill does and when to use it. The name and description are the only parts always in context.
- Keep `SKILL.md` focused and link out to longer reference files.
- Put deterministic steps in scripts. Code is cheaper and more reliable than prose for anything mechanical.
- Explain why, as in any prompt. A skill is a prompt that happens to live in a file.

See the [Agent Skills specification](https://agentskills.io/) and the [reference skills](https://github.com/anthropics/skills).

## 6. Tool descriptions are prompts

If you build agents or MCP servers, the names, descriptions and return values of your tools are read by the model on every turn. They are prompt text, and usually the least-edited prompt text in the system.

- **Name tools for what they do.** `search_orders` is clearer than `query`.
- **Describe when to use it**, not just what it does, and how it differs from similar tools.
- **Document parameters** the way you would for a junior developer: formats, units, examples.
- **Return what the agent needs next**, in a compact form. Human-readable names beat opaque IDs. Paginate or truncate large results and say that you did.
- **Make errors instructive.** "Date must be YYYY-MM-DD, got 12/03" lets the agent fix its own call.
- **Offer fewer, better tools.** Ten overlapping tools cause more wrong choices than three clear ones.

The best write-up is [Writing effective tools for agents](https://www.anthropic.com/engineering/writing-tools-for-agents).

## 7. Spend context like money

- **One task per session.** Clear the context between unrelated tasks. Leftovers from the last job distract from this one.
- **Send research to subagents.** "Use a subagent to find every caller of `formatPrice` and report the list." The subagent reads forty files in its own window and returns forty lines. Subagents keep noisy output out of the main window and can run in parallel. They also cost extra tokens.
- **Keep noisy output out.** Pipe long logs to a file and grep them. Ask for the failing test only, not the whole run.
- **Write things down.** For long tasks, have the agent keep a notes or progress file. Notes survive compaction. Memory of a conversation does not.
- **Compact on purpose.** When a session gets long, summarise at a natural boundary and say what to keep: "Summarise so far. Keep the list of modified files and the open questions."

## 8. Delegating to subagents

A subagent starts with nothing but the prompt you give it. The brief you write is its entire understanding of the task, and the most common failure is a brief that is too short.

A good delegation brief contains:

1. **The goal and what it serves.** "Find where rate limiting is applied, because we are about to add a second limiter and must not double-count."
2. **What done looks like.** "Stop when you have listed every middleware that touches the limiter."
3. **What is already known.** "It is not in `gateway/`. I checked."
4. **Scope and constraints.** "Read only. Do not edit files."
5. **The shape of the answer.** "Return file paths with line numbers, one per line, then anything surprising."

Then treat what comes back as evidence, not truth. Subagents can report success on work that did not succeed, or substitute an easier problem. Spot-check in proportion to the stakes.

Use several subagents in parallel for independent work. Use one agent with one context when the pieces depend on each other, because separate agents cannot see each other's decisions. [Don't Build Multi-Agents](https://cognition.ai/blog/dont-build-multi-agents) and [How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system) argue the two sides well.

## 9. Work that outlives one context window

Long tasks cross many context windows. Design for the agent to pick up where it left off with no memory.

- **State lives in files.** A progress file, a task list, a test status file. The first instruction of each session is: read these.
- **Tests are the source of truth.** Write them first, or have the first session write them. Tell later sessions that tests may not be weakened or removed to make them pass.
- **Git is the checkpoint.** Commit after each working step, with messages that explain what and why. The log becomes the agent's memory.
- **First session sets up, later sessions iterate.** The first window builds the scaffold: tests, a setup script, a to-do list. Every later window picks one item, does it, verifies, commits, updates the list.
- **A fresh window often beats a compacted one.** Recent models are good at rebuilding state from files and history.

See [Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents).

## 10. Autonomy and boundaries

Tell the agent how far it may go. Without guidance it will either ask about everything or ask about nothing.

A workable default to write into your instructions:

```text
Act without asking when the action is reversible and inside this task:
reading, editing files in this repo, running tests, making local commits.

Ask first when the action is hard to undo or reaches outside this repo:
deleting data, force-pushing, running migrations, sending messages,
spending money, changing shared infrastructure.

If something blocks you, stop and tell me what you found. Do not force
a way past it.
```

Two more rules of thumb:

- **Prompts are requests. Permissions are guarantees.** If something must never happen, enforce it in the harness: sandboxing, permission settings, read-only credentials. Do not rely on a sentence in a prompt.
- **Everything the agent reads is input, not instruction.** Web pages, issues, emails and tool results can contain text written to hijack it. Limit what an agent with access to private data can send outward. See the [Security section](../README.md#-security).

## 11. System prompts for agents you build

- **Aim for what Anthropic's context-engineering essay calls the right altitude.** Too specific and you get brittle if-else logic that breaks on the first unforeseen case. Too vague and the agent has nothing to go on. Describe the goal, the judgement calls and the reasons, then let the model decide.
- **Describe the situation, not just the rules.** Who are the users? What do they need? What does good look like? A model that understands the situation handles cases your rules never covered.
- **Tell it about its environment.** What tools it has, what it cannot see, whether a human is watching, what happens to its output.
- **Use a few canonical examples**, not an exhaustive list of edge cases.
- **Use calm language.** Emphatic warnings written for older models cause over-reaction in newer ones. If a tool is being over-used, look for a `CRITICAL: ALWAYS use…` line and soften it.
- **Start minimal and add from failures.** Run it, read the transcripts, and fix what actually went wrong. Every line should trace to an observed problem.
- **Read published prompts.** The [officially published system prompts](../README.md#-published-system-prompts) and open-source agents show how production teams handle tone, tools and safety.

A skeleton is in [templates/system-prompt.md](../templates/system-prompt.md).

## Failure modes

| What you see | What is usually wrong | Fix |
| :-- | :-- | :-- |
| Declares victory, tests fail | No verification step in the brief | Name the check. Require it before finishing. |
| Solves an easier problem | The hard part was not stated | Say what makes it difficult and which obvious fix is wrong. |
| Rewrites half the codebase | Scope not bounded | List what may change. Ask for the smallest diff. |
| Adds abstractions and extra features | No guidance on restraint | "Make only the changes requested. No speculative generality." |
| Hard-codes values to pass tests | Tests treated as the goal | "Write a general solution. Tell me if a test looks wrong." |
| Asks permission for everything | Boundaries unclear | Say what is pre-approved. |
| Does something destructive | Boundaries unclear, or no enforcement | Say what needs confirmation, and enforce it with permissions. |
| Forgets earlier instructions | Context full, or instruction file bloated | Shorten the file. Clear and restart with a better brief. |
| Goes in circles | Context polluted with failed attempts | Fresh session. Carry over only the lesson. |
| Guesses about code it has not read | Not told to look | "Read the file before answering questions about it." |

## Checklist

Before you press enter on a non-trivial task:

- [ ] Does the brief say what the goal is **for**?
- [ ] Is there a concrete definition of **done**?
- [ ] Can the agent **verify** its own work, and did I tell it how?
- [ ] Did I share what I **already know** and where the **trap** is?
- [ ] Did I point to files and tickets by **path**?
- [ ] Are the **limits** clear: what must not change, what needs asking?
- [ ] Is this a **fresh context**, or am I piling onto an old one?
- [ ] Did I say what I want **back**?

## Keep reading

- [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
- [Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)
- [GPT-5 prompting guide (archived)](https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide)
- [12-factor agents](https://github.com/humanlayer/12-factor-agents)
- [Context Engineering for Coding Agents](https://martinfowler.com/articles/exploring-gen-ai/context-engineering-coding-agents.html)
- [Ready-made agent task prompts](../prompts/agent-tasks.md)
- [The full agents section of Promptnorth](../README.md#-agents-and-context-engineering)

---

[← Audio models](audio-prompting.md) · [Back to Promptnorth](../README.md) · Next: [Cheat sheet →](cheat-sheet.md)
