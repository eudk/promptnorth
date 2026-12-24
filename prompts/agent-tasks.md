# 🤖 Agent tasks

[← Coding](coding.md) · [Prompt library](README.md) · Next: [Creative →](creative.md)

Prompts for **coding agents** such as Claude Code, Codex, Grok Build (formerly Cursor) and Copilot, which read and edit your project and run commands on their own. Each one follows the brief format from [Prompting AI agents](../guides/agent-prompting.md): a goal, a finish line, and a way to check.

Replace everything in `{curly braces}`. Point to real files by path.

## 1. Explore before touching anything

```text
Read {area of the codebase} and explain how {feature} works today. Don't
change any files. I want: the main files involved, the flow from
{entry point} to {end result}, and anything surprising or fragile.
Keep it under one page.
```

## 2. Plan a change

```text
I want to {change}. The reason: {why}. Don't write code yet.

Read the relevant code, then give me a plan: which files you'd change,
in what order, what could break, and how you'd test it. If there are
two reasonable approaches, describe both and recommend one.
```

## 3. Fix a bug properly

```text
Bug: {what goes wrong}, seen when {how to reproduce}. Expected:
{correct behaviour}. I suspect {your theory, if any}, and I've ruled
out {what you checked}.

First write a test that reproduces the bug and confirm it fails. Then
find the root cause and fix it. Don't hide the symptom with a retry or
a special case. Done when the new test and the existing tests pass with
{test command}. Report the root cause in two sentences.
```

## 4. Add a feature

```text
Add {feature}. It should {behaviour, with an example}. Follow the
patterns already used in {similar existing file}.

Limits: don't change {what must stay}, and ask before adding a
dependency. Write tests for the main path and for {edge cases}.

Done when {test command} and {lint command} pass. Tell me what you
changed, and anything you weren't sure about.
```

## 5. Write tests for existing code

```text
Write tests for {file or module}. Cover the normal behaviour, the edge
cases, and error handling. Use the testing style already in {existing
test file}.

Test what the code is supposed to do, not just what it currently does.
If you find behaviour that looks like a bug, don't write a test that
locks it in. List it for me. Don't change the code under test.
```

## 6. Refactor safely

```text
Refactor {file or module} to {goal: split it up, remove duplication,
simplify}. Behaviour must not change.

Run {test command} before you start and confirm it passes. Work in
small steps and run the tests after each. If a test fails, undo that
step and try another way. Don't modify tests to make them pass.
```

## 7. Review a change with fresh eyes

```text
Review the changes on this branch compared with {main branch}. Look for
bugs that would cause wrong behaviour, missed edge cases, and anything
that doesn't match how the rest of the codebase does things.

For each finding, give the file and line, what goes wrong, and an
input that triggers it. Only report things you've confirmed by reading
the code. Don't fix anything. Skip style.
```

## 8. Find out why the build is failing

```text
{test or build command} is failing. Work out why. Read the full output,
find the first real error, and trace it to its cause. Tell me what's
wrong and propose a fix before you change anything. If the cause is in
the test and not the code, say so.
```

## 9. Write the instruction file

```text
Create an AGENTS.md for this repository. Read the code, the scripts and
any existing docs first.

Include only what an agent couldn't work out quickly by itself: the
commands to build, test and lint, conventions that differ from the
language's defaults, and gotchas. Keep it under 60 lines. Leave out
anything generic. List anything you couldn't determine so I can fill
it in.
```

## 10. Upgrade a dependency

```text
Upgrade {dependency} from {old version} to {new version}. Read the
changelog or migration guide for breaking changes first and list the
ones that affect this codebase.

Then make the changes. Done when {test command} passes and the app
starts with {run command}. If something can't be migrated cleanly,
stop and tell me. Don't work around it.
```

---

[← Coding](coding.md) · [Prompt library](README.md) · Next: [Creative →](creative.md)
