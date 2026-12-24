# 🧰 Meta: prompts about prompts

[← Video](video.md) · [Prompt library](README.md)

Use the AI to write, fix and test your prompts. Replace everything in `{curly braces}`.

## 1. Improve my prompt

```text
Here's a prompt I wrote. Improve it. Keep my intent. Add any context a
capable stranger would need, make the task and the output format
explicit, and remove anything vague.

Show the improved prompt in a code block. Then list what you changed
and why, and any question you'd need me to answer to make it better
still.

{paste your prompt}
```

## 2. Interview me, then write the prompt

**Use when** you know what you want but can't put it into words.

```text
I want to write a prompt that gets an AI to {goal}. Interview me first.
Ask one question at a time about the audience, the purpose, what good
output looks like, examples I like, and things to avoid. Stop when you
have enough. Then write the prompt.
```

## 3. Work out why it failed

```text
I gave an AI this prompt and got this output. The output is wrong
because {what's wrong}. Explain what in my prompt caused that, and
rewrite the prompt to fix it. Change as little as possible.

My prompt:
{paste}

The output:
{paste}
```

## 4. Write my custom instructions

```text
Help me write custom instructions for my AI assistant. Ask me about:
my job and what I use AI for, what I already know well, how I like
answers (length, tone, format), and what annoys me in AI replies.

Then write the instructions in under 200 words, in plain sentences,
with a reason attached to each preference.
```

## 5. Turn a chat prompt into a system prompt

```text
I keep using the prompt below. Turn it into a reusable system prompt
for an assistant that does this job every time. Describe the role, the
users, what good output looks like, the format, and how to handle
unclear requests. Give reasons with the rules. Mark with {braces} the
parts that change each time.

{paste prompt}
```

## 6. Generate test cases

```text
Here's a prompt I'm going to use many times. Write 15 test inputs for
it: five typical, five tricky edge cases, and five that try to break
it (empty, very long, off-topic, contradictory, in another language).
For each, say what a good response would look like.

{paste prompt}
```

## 7. Write a rubric

```text
I need to judge whether outputs from this prompt are good. Write a
rubric of four to six pass-or-fail checks. Each check must be specific
enough that two people would agree on the verdict. Give an example of
a pass and a fail for each.

{paste prompt and one good output}
```

## 8. Shorten a bloated prompt

```text
This prompt has grown too long. Cut it down. Remove repetition,
instructions the model would follow anyway, and shouting. Merge rules
that say the same thing. Keep every instruction that would change the
output. Show the shorter version, and list anything you removed that
I might want back.

{paste prompt}
```

## 9. Write an image prompt from an idea

```text
Turn my idea into a prompt for an image model that understands full
sentences. Write one paragraph covering, in order: what the image is
for, the subject in concrete detail, the setting, the composition and
framing, the light source and direction, the style and palette, and
any text or format constraints. Use specific visual facts, and avoid
vague words such as "stunning" or "beautiful".

My idea: {describe it loosely}
```

## 10. Write a video prompt from an idea

```text
Turn my idea into prompts for a video model. One prompt per shot, each
a single paragraph of 60 to 90 words in present tense, covering in
order: shot size and one camera movement, the subject in concrete
detail, one clear action, the setting, the lighting and look, and the
sound. Keep the character description word-for-word identical across
shots.

My idea: {what happens}
Character: {who}
Number of shots: {n}
```

---

[← Video](video.md) · [Prompt library](README.md)
