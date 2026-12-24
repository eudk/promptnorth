# Which AI should I use?

[← Start here](start-here.md) · [Back to Promptnorth](../README.md) · Next: [Prompting fundamentals →](prompting-fundamentals.md)

There are hundreds of AI products and most of them are wrappers: a different screen on top of the same handful of models. You do not need to try them all. This page explains the six kinds, names the well-known ones in each, and helps you pick one to start with.

<div align="center">
<img src="../assets/landscape.svg" alt="Six kinds of AI you can prompt: chat assistants, coding agents, research tools, image generators, video generators, voice and music" width="92%">
</div>

> [!NOTE]
> Products and versions change monthly. This page describes kinds of tools and links to their makers. For current rankings, check a live leaderboard such as [Artificial Analysis](https://artificialanalysis.ai/).

## Contents

- [The short answer](#the-short-answer)
- [Chat assistants](#chat-assistants)
- [Coding agents](#coding-agents)
- [Research tools](#research-tools)
- [Image generators](#image-generators)
- [Video generators](#video-generators)
- [Voice and music](#voice-and-music)
- [Chat versus agent](#chat-versus-agent)
- [Fast models and thinking models](#fast-models-and-thinking-models)
- [How to compare two tools](#how-to-compare-two-tools)

## The short answer

If you are new: **pick any one of the big chat assistants and use it every day for two weeks.** The skill of prompting transfers between all of them. Which one you start with matters far less than getting practice.

| I want to… | Kind of tool | Start with the guide |
| :-- | :-- | :-- |
| Ask questions, write, plan, learn | Chat assistant | [Start here](start-here.md) |
| Build or change software | Coding agent | [Prompting AI agents](agent-prompting.md) |
| Get a sourced report on a topic | Research tool | [Research prompts](../prompts/research.md) |
| Make a picture | Image generator | [Prompting image models](image-prompting.md) |
| Make a video clip | Video generator | [Prompting video models](video-prompting.md) |
| Make speech, music or sound | Audio tool | [Prompting audio models](audio-prompting.md) |

## Chat assistants

The general-purpose tool. You type, it replies. Most can also read files and images, search the web, and generate pictures.

| Assistant | Maker | Notes |
| :-- | :-- | :-- |
| [ChatGPT](https://chatgpt.com/) | OpenAI | The most widely used. Broad feature set. |
| [Claude](https://claude.ai/) | Anthropic | Known for writing, analysis and coding. |
| [Gemini](https://gemini.google.com/) | Google | Tied into Google's apps and search. |
| [Copilot](https://support.microsoft.com/en-us/topic/learn-about-copilot-prompts-f6c3b467-f07c-4db1-ae54-ffac96184dd5) | Microsoft | Built into Windows and Microsoft 365. |
| [Perplexity](https://www.perplexity.ai/) | Perplexity | Search-first: every answer comes with sources. |

**Running one on your own computer.** If privacy matters or you like to tinker, you can run open models locally with [Ollama](https://github.com/ollama/ollama) or [LM Studio](https://lmstudio.ai/). They are free to run locally and work offline once a model is downloaded. They are also less capable than the big hosted models unless you have a powerful machine.

**Features worth switching on** in whichever assistant you use:

- **Custom instructions.** Tell it once who you are and how you like answers. See [ChatGPT custom instructions](https://help.openai.com/en/articles/8096356-custom-instructions-for-chatgpt) for the idea. Other assistants have the same feature under similar names.
- **Projects or notebooks.** A folder that keeps related chats and files together, so you do not re-explain your situation each time.
- **Web search.** For anything recent or anything you need sources for.
- **File upload.** Paste or attach the real thing and skip describing it.

## Coding agents

These work inside a software project. They read your files, make changes, run commands and check the results, over many steps.

| Agent | Maker | Where it runs |
| :-- | :-- | :-- |
| [Claude Code](https://code.claude.com/docs/en/overview) | Anthropic | Terminal, desktop, web and editors |
| [Codex](https://github.com/openai/codex) | OpenAI | Terminal, desktop app, web and editors |
| [Grok Build](https://cursor.com/) (formerly Cursor) | SpaceX | Its own code editor, plus terminal and cloud agents |
| [GitHub Copilot](https://github.com/features/copilot) | GitHub | Editors, GitHub.com and the terminal |
| [Gemini CLI](https://github.com/google-gemini/gemini-cli) | Google | Terminal, open source. Now kept for enterprise accounts: Google moved individual users to its Antigravity CLI in June 2026. |
| [opencode](https://github.com/anomalyco/opencode) | Open source | Terminal, works with many models |
| [Aider](https://github.com/Aider-AI/aider) | Open source | Terminal, works with many models |

Prompting a coding agent is a different skill from prompting a chat assistant. Read [Prompting AI agents](agent-prompting.md) before you start.

**Not a programmer?** You can still build small tools with these. Describe what you want in plain words, ask the agent to explain what it is doing, and ask it to test its own work. Start with something tiny.

A coding agent runs real commands on your computer and can change or delete files. Try it in an empty folder first, read what it asks permission to do, and keep it away from folders that hold anything you cannot replace.

## Research tools

For questions that would take you an hour of searching and reading.

| Tool | What it does |
| :-- | :-- |
| **Deep research modes** in ChatGPT, Gemini and Perplexity, and Research in Claude | Spend several minutes or more searching and reading, then write a report with sources. |
| [Gemini Notebook](https://notebook.google/) (formerly NotebookLM) | Answers questions from documents you upload, and only those documents. |
| [Elicit](https://elicit.com/) | Searches academic papers and extracts data from them. |

The prompting skill here is **scoping the question**: what you want to know, what you already know, what kind of sources you trust, and how you want the answer laid out. See the [research prompts](../prompts/research.md).

Always open a few of the cited sources. Research tools can misread a page or cite something that does not say what they claim.

## Image generators

| Family | Maker | Good at |
| :-- | :-- | :-- |
| GPT Image | OpenAI (inside ChatGPT) | Following instructions, text in images, edits by conversation |
| Nano Banana | Google (inside Gemini) | Editing photos, blending images, consistent subjects |
| [Midjourney](https://www.midjourney.com/) | Midjourney | Striking, stylised images |
| FLUX | Black Forest Labs | Photorealism. Some versions have open weights you can run on your own computer. |
| [Ideogram](https://ideogram.ai/) | Ideogram | Posters, logos and anything with lettering |
| Stable Diffusion | Stability AI and community | Free, local, endlessly customisable |

**Easiest way to start:** ask the chat assistant you already use to make an image. Both ChatGPT and Gemini have image generation built in.

Guide: [Prompting image models](image-prompting.md).

## Video generators

| Family | Maker | Good at |
| :-- | :-- | :-- |
| Veo | Google | Clips with matching dialogue and sound |
| Gen-4.5 | [Runway](https://runway.com/) | Control and consistent characters |
| Kling | Kuaishou | Realistic motion |
| Seedance | ByteDance | Multi-shot sequences |
| Ray | Luma | Natural-language direction and keyframes |
| Wan, LTX, HunyuanVideo | Open source | Free to run locally with a strong graphics card |

Aggregator sites such as [Higgsfield](https://higgsfield.ai/) and [Krea](https://www.krea.ai/) put several models behind one interface, which is a convenient way to compare. Google's [Flow](https://flow.google.com/) is a studio for Google's own models.

Video is the most expensive medium to experiment in. Read the guide first: [Prompting video models](video-prompting.md).

## Voice and music

| Tool | Makes |
| :-- | :-- |
| [ElevenLabs](https://elevenlabs.io/docs/overview/capabilities/text-to-speech/best-practices) | Realistic speech, sound effects, music |
| [Suno](https://suno.com/) | Full songs with vocals from a description |
| [Udio](https://www.udio.com/) | Full songs with vocals from a description |
| [Stable Audio](https://stableaudio.com/guide) | Instrumental music and sound design |

Guide: [Prompting audio models](audio-prompting.md).

## Chat versus agent

| | Chat assistant | Agent |
| :-- | :-- | :-- |
| **Does** | Replies to your message | Works through a task over many steps |
| **Can touch** | The conversation | Files, code, websites, other apps |
| **You stay** | In the loop every turn | Out of the loop until it reports back |
| **Prompt like** | A question or a request | A job brief with a finish line |
| **Risk** | A wrong answer | A wrong action |

The line is blurring: chat assistants now have agent modes. The rule of thumb still holds. The more the AI can do without asking you, the more your prompt needs to say about the goal, the limits and how it should check its work.

## Fast models and thinking models

Most apps let you choose between models.

- **Small, fast models** answer instantly and cost little. Good for simple questions, rewriting and summaries.
- **Large models** are smarter and slower. Good for analysis, hard writing and code.
- **Thinking or reasoning modes** let the model work through a problem before answering. Use them for maths, logic, planning and anything where the first answer you got was wrong.

If an answer disappoints, try the same prompt on the strongest model before you rewrite the prompt.

## How to compare two tools

1. Pick three real tasks you actually do.
2. Write one good prompt for each, using the [three-part recipe](start-here.md#the-three-part-recipe).
3. Send the identical prompt to both tools.
4. Compare the results side by side.

Ten minutes of this tells you more than any review. And if the results are close, pick the one you enjoy using.

---

[← Start here](start-here.md) · [Back to Promptnorth](../README.md) · Next: [Prompting fundamentals →](prompting-fundamentals.md)
