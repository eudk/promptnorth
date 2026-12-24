# 💻 Coding

[← Data](data.md) · [Prompt library](README.md) · Next: [Agent tasks →](agent-tasks.md)

Prompts for coding **in a chat window**, where you paste code and the AI replies. For AI that edits your project directly, see [agent tasks](agent-tasks.md).

Replace everything in `{curly braces}`. Always include the language, the version and the real error message.

## 1. Explain this code

```text
Explain what this code does. I know {your level and languages}. Start
with a two-sentence summary, then walk through it section by section.
Point out anything unusual, risky or clever. Finish with the questions
I should ask the person who wrote it.

{paste code}
```

## 2. Fix a bug

```text
I have a bug.

What I expected: {expected behaviour}
What happens: {actual behaviour}
Full error message: {paste, don't paraphrase}
What I've tried: {attempts}
Environment: {language and version, framework, OS}

First tell me the most likely cause and how to confirm it. Then give
the fix. If you need to see more code or output, ask.

{paste the relevant code}
```

## 3. Write a function

```text
Write a {language} function that {what it does}.

Input: {types and an example}
Output: {type and an example}
Edge cases to handle: {empty input, invalid values, large input}
Constraints: {no external libraries, performance needs, style}

Include tests that cover the normal case and each edge case. Explain
any decision that isn't obvious.
```

## 4. Review my code

```text
Review this code as a senior {language} developer would. Focus on bugs
and behaviour that would be wrong in production, then security, then
readability. Skip style nits that a formatter would fix.

For each issue: the line, what goes wrong, an input that triggers it,
and a suggested fix. Most serious first. If it's fine, say so.

{paste code}
```

## 5. Refactor without changing behaviour

```text
Refactor this code to make it easier to read and maintain. The
behaviour must stay exactly the same. Don't add features. Don't change
the public interface.

Show the new code, then list each change and why it's an improvement.

{paste code}
```

## 6. Write a regular expression

```text
Write a regular expression for {language or tool} that matches {what
you want}.

Should match: {three examples}
Should not match: {three examples}

Explain each part of the pattern, and tell me about any edge case it
doesn't handle.
```

## 7. Translate between languages

```text
Convert this {source language} code to {target language}. Write it the
way an experienced {target language} developer would, using that
language's normal patterns and standard library. Don't translate line
by line. Note anything that behaves differently between the two.

{paste code}
```

## 8. Write the documentation

```text
Write documentation for this code, for {who will read it}. Include:
what it does in one paragraph, how to install or set it up, a minimal
working example, the main options, and common mistakes. Use only what
is in the code. If something is unclear, list it as a question for me.

{paste code}
```

## 9. Plan before building

```text
I want to build {feature or project}. Stack: {languages and tools}.
Constraints: {time, skill level, hosting}.

Don't write code yet. Ask me the questions you need answered. Then
propose a plan: the pieces to build, in what order, what could go
wrong, and the simplest version that would be useful. Offer one
simpler alternative to your own plan.
```

## 10. Understand an error message

```text
I got this error and I don't understand it. Explain in plain language
what it means, the three most common causes, and how to check which
one applies to me. I'm fairly new to {language or tool}.

{paste the full error and the command you ran}
```

---

[← Data](data.md) · [Prompt library](README.md) · Next: [Agent tasks →](agent-tasks.md)
