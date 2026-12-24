# Start here: prompting from zero

[← Back to Promptnorth](../README.md) · Next: [Which AI should I use? →](choosing-a-tool.md)

**For people who have never thought about how to talk to an AI.** No jargon, no setup, about ten minutes. By the end you will know how to write a prompt that gets a useful answer.

## Contents

- [What you are actually talking to](#what-you-are-actually-talking-to)
- [What a prompt is](#what-a-prompt-is)
- [The three-part recipe](#the-three-part-recipe)
- [Try it now](#try-it-now)
- [The second message matters more than the first](#the-second-message-matters-more-than-the-first)
- [Seven things nobody tells beginners](#seven-things-nobody-tells-beginners)
- [What AI gets wrong](#what-ai-gets-wrong)
- [Words you will hear](#words-you-will-hear)
- [Where to go next](#where-to-go-next)

## What you are actually talking to

An AI chat assistant such as ChatGPT, Claude or Gemini is a program that has read an enormous amount of text and learned to write a sensible reply to whatever you type.

Three facts explain almost everything about how to use one:

1. **It knows a lot about the world and nothing about you.** It has read more than any person could. It has no idea who you are, what you are working on, or what you meant but did not say.
2. **It only sees what is in the conversation.** If something is not on the screen, the AI does not have it. It cannot read your mind, your files or yesterday's chat unless you put them in front of it.
3. **It always answers.** Give it a vague question and it will not complain. It will guess what you meant and answer that. The guess is usually the most average possible answer.

So when an answer is bland or off-target, the cause is usually missing information, not a broken AI.

## What a prompt is

A **prompt** is the message you send. That is all. "Prompting" is the skill of writing that message so the AI has what it needs.

<div align="center">
<img src="../assets/first-prompt.svg" alt="The same request written two ways: a three-word prompt, and the same request with the situation, the task and the shape added" width="92%">
</div>

## The three-part recipe

Before you send a message, check that it answers three questions.

| Part | The question | Example |
| :-- | :-- | :-- |
| **1. The situation** | Who am I, who is this for, and why do I need it? | `I'm a nurse writing to patients' families, most of whom are worried and not medical.` |
| **2. The task** | What is the one thing I want done? | `Explain what a "care plan review" is and what will happen at the meeting.` |
| **3. The shape** | How long, what tone, what format? | `A short friendly email, under 150 words, no medical jargon.` |

Put together:

```text
I'm a nurse writing to patients' families, most of whom are worried and
not medical. Explain what a "care plan review" is and what will happen
at the meeting. Make it a short friendly email, under 150 words, with
no medical jargon.
```

You do not need special words, capital letters or a template. Write the way you would explain the job to a capable stranger.

**A fill-in-the-blanks version** for when you are stuck:

```text
I am ______ and I need this for ______.
Please ______.
Make it ______ (length), ______ (tone), as ______ (format).
```

## Try it now

Open any AI chat app. Send the weak version, then the strong version, and compare.

**Exercise 1: something to read**

| Weak | Strong |
| :-- | :-- |
| `recommend a book` | `I loved "The Martian" and "Project Hail Mary" because they are funny and the science feels real. I didn't like "Dune": too slow. Recommend three novels I probably haven't heard of, with one sentence each on why I'd like it.` |

**Exercise 2: something to cook**

| Weak | Strong |
| :-- | :-- |
| `dinner ideas` | `I have chicken thighs, rice, a tin of tomatoes, onions and frozen peas. I'm cooking for two tired adults and want to be eating in 30 minutes with one pan. Give me two options with steps.` |

**Exercise 3: something to understand**

| Weak | Strong |
| :-- | :-- |
| `explain inflation` | `Explain inflation to me. I'm an adult with no economics background and I want to understand why my rent goes up. Use one everyday example, keep it under 200 words, then ask me one question to check I understood.` |

Notice what happened: you did not learn a trick. You gave it more to work with.

## The second message matters more than the first

You do not need a perfect first prompt. A conversation is the tool. Treat the first answer as a draft and steer.

| You want | Say |
| :-- | :-- |
| Less | `Shorter. Half the length.` |
| A different voice | `More casual, like a text to a friend.` |
| A fix | `The second point is wrong: we close at 5, not 6. Fix that and keep the rest.` |
| More options | `Give me three more, each quite different from these.` |
| To understand | `Why did you choose that? Explain your reasoning.` |
| A better version | `What would make this better? Then do it.` |

Be direct. You cannot hurt its feelings, and "this isn't right, here is what's wrong" gets a better result than starting over.

## Seven things nobody tells beginners

1. **You can paste things in.** An email you received, a contract, your draft, an error message, a photo of a letter. "Here it is, help me with it" works far better than describing it.
2. **You can ask it to ask you.** `Before you answer, ask me any questions you need.` If you remember one sentence from this page, make it this one.
3. **You can ask for options.** `Give me five different versions.` Picking from a list is easier than describing what you want.
4. **You can give it an example.** `Write it like this one:` followed by something you like.
5. **You can tell it who is reading.** "For my boss", "for a ten-year-old", "for someone who already knows the basics" changes everything.
6. **Start a new chat for a new topic.** Old conversation clutters its attention. A fresh chat gives a fresh start.
7. **You can ask it to improve your prompt.** `Here's what I asked and what I got. How should I have asked?`

## What AI gets wrong

Use it with your eyes open.

- **It makes things up.** It can state false facts, invent quotes and cite sources that do not exist, all in a confident voice. Check anything that matters: names, numbers, dates, legal and medical claims.
- **It may not know recent events.** Its knowledge stops at some point in the past unless the app can search the web. If freshness matters, ask it to search, or check yourself.
- **It tends to agree with you.** Ask "is my plan good?" and you will usually hear yes. Ask "what are the three biggest problems with my plan?" to get a useful answer.
- **It is not a professional.** It can help you understand a medical result or a contract. It does not replace a doctor or a lawyer for decisions that matter.
- **What you type may be stored.** Do not paste passwords, card numbers or other people's private information. Check your app's privacy settings if you work with sensitive material.

## Words you will hear

| Word | Plain meaning |
| :-- | :-- |
| **Prompt** | The message you send to the AI. |
| **Model** | The AI "brain" behind an app. One app can offer several. |
| **LLM** | Large language model. The kind of AI that reads and writes text. |
| **Chatbot / assistant** | An app for talking to a model: ChatGPT, Claude, Gemini, Copilot. |
| **Hallucination** | When the AI states something false as if it were true. |
| **Context** | Everything the AI can see right now: your messages, its replies, any files you added. |
| **System prompt** | Hidden instructions an app gives the AI before you say anything. |
| **Agent** | An AI that does not just answer but takes actions: runs code, searches, edits files, over many steps. |
| **Token** | A chunk of text, roughly three-quarters of a word. Limits and prices are counted in tokens. |

The full list is in the [glossary](glossary.md).

## Where to go next

| If you want to… | Go to |
| :-- | :-- |
| Pick an app to use | [Which AI should I use?](choosing-a-tool.md) |
| Copy ready-made prompts | [The prompt library](../prompts/README.md) |
| Keep one page open while you work | [The cheat sheet](cheat-sheet.md) |
| Understand why these habits work | [Prompting fundamentals](prompting-fundamentals.md) |
| Make pictures | [Prompting image models](image-prompting.md) |
| Make video | [Prompting video models](video-prompting.md) |
| Look up a word | [Glossary](glossary.md) |

---

[← Back to Promptnorth](../README.md) · Next: [Which AI should I use? →](choosing-a-tool.md)
