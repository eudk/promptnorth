<div align="center">

<img src="assets/banner.svg" alt="Promptnorth: find your bearings in AI prompting" width="100%">

# Promptnorth

**Learn to talk to AI, whether it is your first prompt or your thousandth.**<br>
Plain-English guides, 125 copy-paste prompts, and a hand-picked map of the best resources for chat assistants, coding agents, image, video and audio models.

[![Awesome](https://awesome.re/badge.svg)](https://awesome.re)
[![Links checked](https://img.shields.io/badge/links-checked%20Dec%202026-5eead4?style=flat-square)](scripts/check-links.mjs)
[![Guides](https://img.shields.io/badge/guides-9-38bdf8?style=flat-square)](#-guides-in-this-repo)
[![Prompts](https://img.shields.io/badge/prompts-125-818cf8?style=flat-square)](prompts/README.md)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-f472b6?style=flat-square)](CONTRIBUTING.md)
[![License: CC0](https://img.shields.io/badge/license-CC0-fbbf24?style=flat-square)](LICENSE)

</div>

## 🚪 Pick a door

You do not need to read this whole page. Pick the door that sounds like you.

<p align="center">
  <a href="guides/start-here.md"><img src="assets/door-new.svg" width="31%" alt="Door 1: I'm new to AI. Go from zero in ten minutes."></a>
  &nbsp;
  <a href="guides/prompting-fundamentals.md"><img src="assets/door-better.svg" width="31%" alt="Door 2: I use AI already. Learn the habits, grab the prompts."></a>
  &nbsp;
  <a href="guides/agent-prompting.md"><img src="assets/door-build.svg" width="31%" alt="Door 3: I build with AI. Skip straight to the deep end."></a>
</p>

| | If this is you | Do these three things |
| :-: | :-- | :-- |
| 🟢 | **"I've barely used AI."** | 1. Read [Start here](guides/start-here.md) (10 min). 2. Pick an app with [Which AI should I use?](guides/choosing-a-tool.md) 3. Try five prompts from the [prompt library](prompts/README.md). |
| 🟡 | **"I use it, but the answers are meh."** | 1. Read [Prompting fundamentals](guides/prompting-fundamentals.md) (15 min). 2. Keep the [cheat sheet](guides/cheat-sheet.md) open. 3. Read the official guide for your assistant in [Foundations](#-foundations). |
| 🔴 | **"I write code or build AI products."** | 1. Read [Prompting AI agents](guides/agent-prompting.md) (25 min). 2. Work through [Essential reading](#essential-reading). 3. Set up [evaluation](#evaluation-and-testing). |

## 💬 What is a prompt?

A **prompt** is the message you send to an AI. That is the whole definition.

The AI knows a great deal about the world and nothing about you. It can only work with what is in your message, so a vague message gets a vague answer. Prompting well means giving it what a smart stranger would need to do the job: your situation, the task, and the shape you want the answer in.

<div align="center">
<img src="assets/first-prompt.svg" alt="The same request written two ways. A three-word prompt gets a generic answer. Adding the situation, the task and the shape gets a useful one." width="92%">
</div>

**Six words you will see on this page**

| Word | Plain meaning |
| :-- | :-- |
| **Prompt** | The message you send to an AI. |
| **Model** | The AI "brain" inside an app. ChatGPT, Claude and Gemini are apps; each runs on models. |
| **LLM** | Large language model: the kind of AI that reads and writes text. |
| **System prompt** | Hidden instructions an app gives the AI before you type anything. |
| **Agent** | An AI that takes actions over many steps (edits files, runs code, searches) instead of only replying. |
| **Context** | Everything the AI can see right now: your messages, its replies, any files you attached. |

Every other term is in the [glossary](guides/glossary.md).

## 🧭 How this page is organised

Four parts, easiest first. Each section opens with a plain-English note on what it is and the best link to click first.

| Part | What is in it | Level |
| :-- | :-- | :-: |
| **Our own material** | [Guides](#-guides-in-this-repo) · [Prompt library](#-the-prompt-library) · [Templates](templates/) | 🟢 |
| **[1 · Learn](#-new-to-ai)** | [New to AI](#-new-to-ai) · [Foundations](#-foundations) · [Techniques](#-techniques) · [Courses](#-courses-and-videos) · [Books](#-books) | 🟢 🟡 |
| **[2 · Borrow](#-prompt-libraries)** | [Prompt libraries](#-prompt-libraries) · [Published system prompts](#-published-system-prompts) | 🟢 🟡 |
| **[3 · Create](#-image-prompting)** | [Image](#-image-prompting) · [Video](#-video-prompting) · [Audio, music and voice](#-audio-music-and-voice) | 🟢 🟡 |
| **[4 · Build](#-agents-and-context-engineering)** | [Agents](#-agents-and-context-engineering) · [Tools](#-tools) · [Security](#-security) · [Papers](#-papers-and-surveys) | 🔴 |
| **Keep up** | [Stay current](#-stay-current) · [Related lists](#-related-awesome-lists) | 🟡 |

**Levels:** 🟢 no experience needed · 🟡 you have used AI a bit · 🔴 for people who code or build products

<details>
<summary><b>Full table of contents</b></summary>

- [📘 Guides in this repo](#-guides-in-this-repo)
- [🧰 The prompt library](#-the-prompt-library)
- [⭐ Start with these ten](#-start-with-these-ten)

**Part 1 · Learn**

- [🌱 New to AI](#-new-to-ai)
- [🧱 Foundations](#-foundations)
  - [Official guides from model makers](#official-guides-from-model-makers)
  - [Community guides and handbooks](#community-guides-and-handbooks)
  - [Essays worth your time](#essays-worth-your-time)
- [🧪 Techniques](#-techniques)
- [🎓 Courses and videos](#-courses-and-videos)
- [📖 Books](#-books)

**Part 2 · Borrow**

- [📚 Prompt libraries](#-prompt-libraries)
- [🔬 Published system prompts](#-published-system-prompts)

**Part 3 · Create**

- [📸 Image prompting](#-image-prompting)
  - [Official image guides](#official-image-guides)
  - [Image prompt collections](#image-prompt-collections)
  - [Image tools and galleries](#image-tools-and-galleries)
- [🎬 Video prompting](#-video-prompting)
  - [Official video guides](#official-video-guides)
  - [Open-weight video models](#open-weight-video-models)
  - [Video collections and references](#video-collections-and-references)
- [🎵 Audio, music and voice](#-audio-music-and-voice)
  - [Official audio guides](#official-audio-guides)
  - [Music and voice apps](#music-and-voice-apps)
  - [Open audio models](#open-audio-models)

**Part 4 · Build**

- [🤖 Agents and context engineering](#-agents-and-context-engineering)
  - [Essential reading](#essential-reading)
  - [Instruction files and rules](#instruction-files-and-rules)
  - [Skills, subagents and plugins](#skills-subagents-and-plugins)
  - [Spec-driven and structured workflows](#spec-driven-and-structured-workflows)
  - [Context engineering collections](#context-engineering-collections)
  - [Coding with AI: field notes](#coding-with-ai-field-notes)
  - [Frameworks and protocols](#frameworks-and-protocols)
- [🔧 Tools](#-tools)
  - [Prompt optimisation](#prompt-optimisation)
  - [Evaluation and testing](#evaluation-and-testing)
  - [Prompt management and observability](#prompt-management-and-observability)
  - [Structured output and prompt programming](#structured-output-and-prompt-programming)
  - [Context packing](#context-packing)
  - [Retrieval (RAG)](#retrieval-rag)
  - [Run models locally](#run-models-locally)
  - [Gateways and playgrounds](#gateways-and-playgrounds)
- [🔒 Security](#-security)
- [📄 Papers and surveys](#-papers-and-surveys)
- [📰 Stay current](#-stay-current)
- [🔗 Related awesome lists](#-related-awesome-lists)

</details>

---

## 📘 Guides in this repo

> **In plain words:** nine short guides that turn the model makers' own documentation into plain English. Start at the top and stop whenever you have what you need.

| | Guide | What you get | Level | Time |
| :-: | :-- | :-- | :-: | :-: |
| 1 | [**Start here**](guides/start-here.md) | What AI is, what a prompt is, and a three-part recipe that works straight away. | 🟢 | 10 min |
| 2 | [**Which AI should I use?**](guides/choosing-a-tool.md) | The six kinds of AI tools, the well-known ones in each, and how to choose. | 🟢 | 10 min |
| 3 | [**Prompting fundamentals**](guides/prompting-fundamentals.md) | The eight habits behind every good prompt, a before-and-after, and a debugging table. | 🟡 | 15 min |
| 4 | [**Prompting image models**](guides/image-prompting.md) | Briefing a picture: composition, light, text in images, edits and references. | 🟢 🟡 | 15 min |
| 5 | [**Prompting video models**](guides/video-prompting.md) | The six-beat shot formula, camera words, sound, and a model-by-model cheat sheet. | 🟡 | 20 min |
| 6 | [**Prompting audio models**](guides/audio-prompting.md) | Speech, music, sound effects and voice agents. | 🟡 | 12 min |
| 7 | [**Prompting AI agents**](guides/agent-prompting.md) | Briefs, instruction files, tools, delegation, long-running work and safety limits. | 🔴 | 25 min |
| 8 | [**The cheat sheet**](guides/cheat-sheet.md) | One page: the recipe, twelve power sentences, follow-up moves and a fix-it table. | 🟢 | 3 min |
| 9 | [**Glossary**](guides/glossary.md) | Every term in Promptnorth in plain English. | 🟢 | Look-up |

The notes on specific models and tools in these guides were checked against each maker's own documentation in December 2026. Models change fast, so each note links to its source. The general advice draws on the guides published by Anthropic, OpenAI and Google, which are credited and linked in each guide.

Also: [**Templates**](templates/) for system prompts, `AGENTS.md`, task briefs, shot lists, image briefs and eval rubrics.

## 🧰 The prompt library

> **In plain words:** 125 prompts written for Promptnorth that you can copy, fill in and send. They work in any chat assistant.
>
> **Best first click:** [Everyday life](prompts/everyday.md) if you are new, [Meta](prompts/meta.md) if you want the AI to write prompts for you.

| | Category | Prompts for | Count |
| :-: | :-- | :-- | :-: |
| 🏠 | [**Everyday life**](prompts/everyday.md) | Letters, decisions, trips, meals, money, awkward messages | 10 |
| ✍️ | [**Writing**](prompts/writing.md) | Editing, emails, summaries, headlines, tone | 11 |
| 🎓 | [**Learning**](prompts/learning.md) | Explanations, tutoring, quizzes, study plans, languages | 10 |
| 💼 | [**Work**](prompts/work.md) | Meetings, updates, feedback, job hunting, presentations | 12 |
| 🔎 | [**Research**](prompts/research.md) | Scoping questions, reading papers, checking claims | 10 |
| 📊 | [**Data**](prompts/data.md) | Spreadsheets, formulas, charts, SQL, interpreting numbers | 9 |
| 💻 | [**Coding**](prompts/coding.md) | Explaining, debugging, reviewing and writing code in a chat | 10 |
| 🤖 | [**Agent tasks**](prompts/agent-tasks.md) | Briefs for coding agents that work on their own | 10 |
| 🎨 | [**Creative**](prompts/creative.md) | Brainstorms, names, stories, games, critique | 10 |
| 🖼️ | [**Image**](prompts/image.md) | Ready image prompts by type, plus edits | 12 |
| 🎬 | [**Video**](prompts/video.md) | Ready video prompts by shot type | 11 |
| 🧰 | [**Meta**](prompts/meta.md) | Prompts that write, fix and test other prompts | 10 |

**Three to try right now**

```text
Before you answer, ask me any questions you need to do this well.
```

```text
Here is my plan. Don't encourage me. Tell me the three biggest problems with it.
```

```text
Explain this to me like I'm new to it, with one everyday example, then ask me a question to check I understood.
```

## ⭐ Start with these ten

> **In plain words:** if you only open ten outside links from this page, open these. The first three need no experience, and the last four are for people who build things.

| | Resource | Why it is here | Level |
| :-: | :-- | :-- | :-: |
| 1 | [Large Language Models explained briefly](https://www.youtube.com/watch?v=LPZh9BOjkQs) | Eight animated minutes on what these models are. Watch this before anything else. | 🟢 |
| 2 | [Learn Prompting: beginner's guide](https://learnprompting.org/docs/basics/introduction) | A free course that assumes you know nothing. | 🟢 |
| 3 | [prompts.chat](https://github.com/f/prompts.chat) | The original and largest community prompt collection. | 🟢 |
| 4 | [Prompt Engineering Guide](https://github.com/dair-ai/Prompt-Engineering-Guide) | The most complete free handbook on techniques, with papers and notebooks. | 🟡 |
| 5 | [Anthropic: prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) | The most detailed guide from a model maker. Most of it applies to any model. | 🟡 |
| 6 | [OpenAI Cookbook](https://github.com/openai/openai-cookbook) | Home of OpenAI's model-by-model prompting guides and worked examples. | 🟡 |
| 7 | [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) | The essay that defined the common agent patterns. | 🔴 |
| 8 | [12-factor agents](https://github.com/humanlayer/12-factor-agents) | Engineering principles for agents that survive production. | 🔴 |
| 9 | [promptfoo](https://github.com/promptfoo/promptfoo) | Test prompts the way you test code, with assertions and side-by-side comparisons. | 🔴 |
| 10 | [The lethal trifecta](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/) | The clearest short explanation of why agents that read untrusted content are risky. | 🔴 |

---

<!-- part:1 Learn -->
<div align="center">
<img src="assets/part-1.svg" alt="Part 1 of 4: Learn" width="100%">
</div>

## 🌱 New to AI

> **In plain words:** explanations of what AI is and how to talk to it, for people with no technical background. Nothing here needs code.
>
> **Best first click:** our own [Start here](guides/start-here.md) guide, then the 8-minute [3Blue1Brown video](https://www.youtube.com/watch?v=LPZh9BOjkQs).

**Learn to prompt**

- [Start here: prompting from zero](guides/start-here.md) - Promptnorth's ten-minute beginner guide, with exercises.
- [Learn Prompting: beginner's guide](https://learnprompting.org/docs/basics/introduction) - A free, friendly course that assumes nothing.
- [Prompt engineering best practices for ChatGPT](https://help.openai.com/en/articles/10032626-prompt-engineering-best-practices-for-chatgpt) - OpenAI's short help-centre article for everyday users.
- [Get started writing prompts in Microsoft Copilot](https://support.microsoft.com/en-us/topic/learn-about-copilot-prompts-f6c3b467-f07c-4db1-ae54-ffac96184dd5) - Microsoft's goal, context, expectations, source recipe.
- [Gemini for Workspace prompting guide](https://workspace.google.com/learning/content/gemini-prompt-guide) - Google's guide for office work: persona, task, context, format.
- [Effective Prompts for AI: The Essentials](https://mitsloanedtech.mit.edu/ai/basics/effective-prompts/) - MIT Sloan's plain-language primer.
- [Claude Academy tutorials](https://claude.com/resources/tutorials) - Short walkthroughs of everyday tasks.
- [OpenAI Academy](https://academy.openai.com/) - Free beginner sessions and how-to videos.

**Understand what AI is**

- [Large Language Models explained briefly](https://www.youtube.com/watch?v=LPZh9BOjkQs) - 3Blue1Brown's eight-minute animated explanation. The best place to start.
- [Large language models, explained with a minimum of math and jargon](https://www.understandingai.org/p/large-language-models-explained-with) - A long, clear article for curious non-experts.
- [Generative AI exists because of the transformer](https://ig.ft.com/generative-ai/) - The Financial Times' interactive visual explainer.
- [Intro to Large Language Models](https://www.youtube.com/watch?v=zjkBMFhNj_g) - Andrej Karpathy's one-hour talk for a general audience.
- [LLM Visualization](https://bbycroft.net/llm) - Watch a tiny language model work, step by step, in 3D.
- [Transformer Explainer](https://poloclub.github.io/transformer-explainer/) - Type a sentence and see how a model predicts the next word.
- [OpenAI tokenizer](https://platform.openai.com/tokenizer) - Paste text and see how a model chops it into tokens.

**Free beginner courses**

- [AI Fluency: Framework and Foundations](https://anthropic.skilljar.com/ai-fluency-framework-foundations) - Anthropic's course on working with AI well: delegation, description, discernment, diligence.
- [Generative AI for Everyone](https://www.deeplearning.ai/courses/generative-ai-for-everyone/) - Andrew Ng's non-technical course on what generative AI can and cannot do.
- [Google AI Essentials](https://www.coursera.org/learn/google-ai-essentials) - Practical AI skills for work, no experience required.
- [Elements of AI](https://www.elementsofai.com/) - The University of Helsinki's free introduction to AI for non-experts.
- [Google: learn AI skills](https://ai.google/learn-ai-skills/) - Google's hub of beginner courses and tools.

## 🧱 Foundations

> **In plain words:** the main guides to writing prompts for chat models, from the companies that make them and from the community. 🟢 🟡
>
> **Best first click:** our [Prompting fundamentals](guides/prompting-fundamentals.md), then the official guide for whichever assistant you use.

<div align="center">
<img src="assets/prompt-anatomy.svg" alt="Anatomy of a prompt: context and role, reference material, the task, constraints with reasons, examples, output format" width="92%">
</div>

### Official guides from model makers

The people who train the model know how it likes to be asked. Read the guide for the model you use before reading anything else.

**Anthropic (Claude)**

- [Prompt engineering overview](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview) - Entry point to the Claude prompting docs, including when prompting is the wrong fix.
- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) - The living reference: clarity, examples, XML tags, thinking and agentic work.
- [Interactive prompt engineering tutorial](https://github.com/anthropics/prompt-eng-interactive-tutorial) - Nine chapters with exercises and an answer key. Unmaintained and written for Claude 3, but the lessons hold.
- [Anthropic courses](https://github.com/anthropics/courses) - Free notebooks on API basics, prompting, prompt evaluations and tool use. Archived in September 2026.
- [Claude cookbooks](https://github.com/anthropics/claude-cookbooks) - Runnable recipes for retrieval, tools, agents and evaluation.
- [Best practices for prompt engineering](https://claude.com/blog/best-practices-for-prompt-engineering) - A plain-language summary of the docs.
- [Published system prompts](https://platform.claude.com/docs/en/release-notes/system-prompts) - One published version of the core system prompt behind the Claude apps for each model, with dates.

**OpenAI (GPT)**

- [Prompt engineering guide](https://developers.openai.com/api/docs/guides/prompt-engineering) - Core strategies and message roles for the API.
- [GPT-5 prompting guide](https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide) - Agentic eagerness, tool preambles and instruction following for reasoning models. Archived.
- [GPT-5.2 prompting guide](https://developers.openai.com/cookbook/examples/gpt-5/gpt-5-2_prompting_guide) - Updates to the GPT-5 guidance for later releases. Archived.
- [GPT-4.1 prompting guide](https://developers.openai.com/cookbook/examples/gpt4-1_prompting_guide) - Archived, but still the clearest write-up of literal instruction following and agent reminders.
- [Codex prompting guide](https://developers.openai.com/cookbook/examples/gpt-5/codex_prompting_guide) - Prompting for agentic coding: autonomy, tool use and long tasks.
- [Reasoning best practices](https://developers.openai.com/api/docs/guides/reasoning-best-practices) - How prompting a reasoning model differs from prompting a chat model.
- [OpenAI Cookbook](https://github.com/openai/openai-cookbook) - Source for the model-specific guides above, plus hundreds of examples.
- [Model Spec](https://model-spec.openai.com/) - How the models are meant to weigh system, developer and user instructions.

**Google (Gemini)**

- [Prompt design strategies](https://aistudio.google.com/docs/prompting-strategies) - The Gemini API guide to instructions, examples and structure.
- [Prompt Engineering whitepaper](https://www.kaggle.com/whitepaper-prompt-engineering) - Lee Boonstra's 60-page overview of techniques and sampling settings.
- [Introduction to prompt design](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/learn/prompts/introduction-prompt-design) - Google Cloud's version: the parts of a prompt, with simple examples.
- [Gemini cookbook](https://github.com/google-gemini/cookbook) - Notebooks and quickstarts for the Gemini API.

**Everyone else**

- [Meta: prompting Llama](https://dev.meta.ai/llama/docs/how-to-guides/prompting/) - Prompting techniques for the Llama family.
- [Mistral: prompting capabilities](https://docs.mistral.ai/guides/prompting_capabilities/) - Classification, summarisation, personalisation and evaluation examples.
- [Cohere: crafting effective prompts](https://docs.cohere.com/docs/crafting-effective-prompts) - Compact and practical, including grounding with documents and citations.
- [Microsoft: prompt engineering techniques](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/prompt-engineering) - Azure's take, including grounding and priming.
- [AWS: prompt engineering concepts](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html) - Bedrock guidance that spans several model families.
- [GitHub Copilot: prompt engineering](https://docs.github.com/en/copilot/concepts/prompting/prompt-engineering) - Short advice for prompting inside an editor.
- [Perplexity: prompt guide](https://docs.perplexity.ai/guides/prompt-guide) - How prompting changes when the model searches the web first.
- [Hugging Face: prompt engineering](https://huggingface.co/docs/transformers/tasks/prompting) - Prompting open models through Transformers, with chat templates.

### Community guides and handbooks

- [Prompt Engineering Guide](https://www.promptingguide.ai/) - DAIR.AI's site: techniques, model notes, agents and a paper index. ([repo](https://github.com/dair-ai/Prompt-Engineering-Guide))
- [Learn Prompting](https://learnprompting.org/docs/introduction) - A free course from beginner to advanced. ([repo](https://github.com/trigaten/Learn_Prompting))
- [Brex prompt engineering guide](https://github.com/brexhq/prompt-engineering) - Tips and tricks from a team running LLMs in production.
- [Prompt Engineering techniques](https://github.com/NirDiamant/Prompt_Engineering) - Twenty-plus techniques as runnable notebooks.
- [Generative AI for Beginners](https://github.com/microsoft/generative-ai-for-beginners) - Microsoft's 21-lesson course, with two lessons on prompting.
- [Awesome Prompt Engineering](https://github.com/promptslab/Awesome-Prompt-Engineering) - Papers, tools, courses and communities.
- [The Prompt Report site](https://trigaten.github.io/Prompt_Survey_Site/) - Companion site to the largest survey of prompting techniques.
- [What We Learned from a Year of Building with LLMs](https://applied-llms.org/) - Tactical, operational and strategic lessons from six practitioners.
- [LangGPT](https://github.com/langgptai/LangGPT) - A framework for writing structured, reusable prompts.

### Essays worth your time

- [Prompt Engineering](https://lilianweng.github.io/posts/2023-03-15-prompt-engineering/) - Lilian Weng's dense survey of the research.
- [Prompting Fundamentals and How to Apply Them Effectively](https://eugeneyan.com/writing/prompting/) - Eugene Yan on structure, prefill and what he learned shipping.
- [Fuck You, Show Me The Prompt](https://hamel.dev/blog/posts/prompt/) - Hamel Husain on why you must read what your framework sends.
- [Simon Willison on prompt engineering](https://simonwillison.net/tags/prompt-engineering/) - A running log of experiments and techniques.
- [One Useful Thing](https://www.oneusefulthing.org/) - Ethan Mollick's research-backed writing on working with AI.
- [Prompt library from More Useful Things](https://www.moreusefulthings.com/prompts) - Mollick's classroom and work prompts, free to reuse.

## 🧪 Techniques

> **In plain words:** named methods for getting better answers, each with the research paper that introduced it. Skip this until the basics feel easy. 🟡
>
> **Best first click:** the three that matter most in practice are few-shot, prompt chaining and RAG.

<div align="center">
<img src="assets/escalation-ladder.svg" alt="The escalation ladder: say it clearly, add context, show examples, let it think, split the task, add tools, run an agent" width="92%">
</div>

The ones that have lasted, with the paper that introduced each.

| Technique | In one line | Reach for it when | Source |
| :-- | :-- | :-- | :-- |
| **Zero-shot** | Just ask, clearly. | Always first. | n/a |
| **Few-shot** | Show a handful of input and output pairs. | Format or tone is hard to describe. | [Brown et al.](https://arxiv.org/abs/2005.14165) |
| **Chain of thought** | Have the model reason before answering. | Multi-step logic or maths, on models without built-in reasoning. | [Wei et al.](https://arxiv.org/abs/2201.11903) |
| **Zero-shot CoT** | "Think step by step." | You want reasoning without writing examples. | [Kojima et al.](https://arxiv.org/abs/2205.11916) |
| **Self-consistency** | Sample several answers, take the majority. | Accuracy matters more than cost. | [Wang et al.](https://arxiv.org/abs/2203.11171) |
| **Prompt chaining** | Split the job into steps, each its own prompt. | One prompt is juggling too many goals. | [Wu et al.](https://arxiv.org/abs/2110.01691) |
| **Least-to-most** | Solve easier sub-problems first, then build up. | Problems harder than your examples. | [Zhou et al.](https://arxiv.org/abs/2205.10625) |
| **Step-back** | Ask for the general principle first. | Questions that hinge on a concept. | [Zheng et al.](https://arxiv.org/abs/2310.06117) |
| **Generated knowledge** | Have the model write relevant facts, then use them. | Commonsense questions with no retrieval. | [Liu et al.](https://arxiv.org/abs/2110.08387) |
| **RAG** | Retrieve documents and put them in the prompt. | Answers must come from your data. | [Lewis et al.](https://arxiv.org/abs/2005.11401) |
| **HyDE** | Write a fake answer, search with it. | Queries are short and documents are long. | [Gao et al.](https://arxiv.org/abs/2212.10496) |
| **ReAct** | Interleave reasoning with tool calls. | The basis of every agent loop. | [Yao et al.](https://arxiv.org/abs/2210.03629) |
| **Program-aided** | Write code to compute the answer. | Arithmetic, dates, data wrangling. | [Gao et al.](https://arxiv.org/abs/2211.10435) |
| **Tree of thoughts** | Explore and score several reasoning branches. | Search and planning puzzles. | [Yao et al.](https://arxiv.org/abs/2305.10601) |
| **Self-refine** | Draft, critique, revise. | Writing and code quality. | [Madaan et al.](https://arxiv.org/abs/2303.17651) |
| **Reflexion** | Learn from failed attempts through written reflections. | Agents that retry tasks. | [Shinn et al.](https://arxiv.org/abs/2303.11366) |
| **Chain of verification** | Draft, write check questions, answer them, revise. | Reducing made-up facts. | [Dhuliawala et al.](https://arxiv.org/abs/2309.11495) |
| **Chain of density** | Rewrite a summary repeatedly, adding entities each pass. | Dense summaries. | [Adams et al.](https://arxiv.org/abs/2309.04269) |
| **Many-shot** | Hundreds of examples in a long context window. | You have labelled data and room for it. | [Agarwal et al.](https://arxiv.org/abs/2404.11018) |
| **Automatic optimisation** | Let a model search for a better prompt. | You have a metric and a test set. | [Khattab et al.](https://arxiv.org/abs/2310.03714) |

> [!NOTE]
> Models with built-in reasoning already think before answering. Telling them to "think step by step" adds little. Give them a clear goal and room to work, as the [fundamentals guide](guides/prompting-fundamentals.md#6-give-it-room-to-think) explains.

## 🎓 Courses and videos

> **In plain words:** structured lessons, free unless the provider says otherwise. Absolute beginners should start in [New to AI](#-new-to-ai). 🟡
>
> **Best first click:** [Anthropic Academy](https://anthropic.skilljar.com/) or the 90-minute DeepLearning.AI course.

- [Anthropic Academy](https://anthropic.skilljar.com/) - Free courses on Claude, prompting, MCP and agents.
- [ChatGPT Prompt Engineering for Developers](https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/) - The classic 90-minute course from DeepLearning.AI and OpenAI.
- [Google Prompting Essentials](https://www.coursera.org/specializations/prompting-essentials-google) - A short course for non-engineers.
- [Prompt Engineering for ChatGPT](https://www.coursera.org/learn/prompt-engineering) - Vanderbilt's popular Coursera course on prompt patterns.
- [Learn Prompting](https://learnprompting.org/) - Free and paid courses, plus the HackAPrompt competitions.
- [5-Day Gen AI Intensive](https://www.kaggle.com/learn-guide/5-day-genai) - Google and Kaggle's self-paced course with whitepapers.
- [Hugging Face Agents Course](https://huggingface.co/learn/agents-course) - Build agents from scratch, free with certificate.
- [AI Agents for Beginners](https://github.com/microsoft/ai-agents-for-beginners) - Microsoft's free lesson series, with code.
- [Prompting 101](https://www.youtube.com/watch?v=ysPbXH0LpIE) - Anthropic's team builds up a real prompt step by step.
- [Prompting for Agents](https://www.youtube.com/watch?v=XSZP9GhhuAc) - The follow-up talk on how agent prompts differ.
- [AI prompt engineering: a deep dive](https://www.youtube.com/watch?v=T9aRN5JkmL8) - Anthropic's prompt engineers discuss how they actually work.
- [LLM Course](https://github.com/mlabonne/llm-course) - A roadmap with notebooks for going deep on how LLMs work.
- [Deep Dive into LLMs like ChatGPT](https://www.youtube.com/watch?v=7xTGNNLPyMI) - Karpathy on what the model is, so prompting stops feeling like magic.
- [How I use LLMs](https://www.youtube.com/watch?v=EWvNQjAaOHw) - Karpathy's practical follow-up.

## 📖 Books

> **In plain words:** for when you want the whole picture from one author instead of fifty browser tabs.
>
> **Best first click:** *Co-Intelligence* if you are not technical, *Prompt Engineering for LLMs* if you are.

- [Co-Intelligence](https://www.penguinrandomhouse.com/books/741805/co-intelligence-by-ethan-mollick/) - Ethan Mollick on living and working with AI. Non-technical and practical. 🟢
- [Prompt Engineering for LLMs](https://www.oreilly.com/library/view/prompt-engineering-for/9781098156145/) - Berryman and Ziegler, who worked on GitHub Copilot, on building prompts for applications. 🔴
- [Prompt Engineering for Generative AI](https://www.oreilly.com/library/view/prompt-engineering-for/9781098153427/) - Phoenix and Taylor's principles for text and image models, with code. 🟡
- [AI Engineering](https://www.oreilly.com/library/view/ai-engineering/9781098166298/) - Chip Huyen on building real applications: evaluation, prompting, RAG, agents. 🔴
- [Hands-On Large Language Models](https://www.oreilly.com/library/view/hands-on-large-language/9781098150952/) - Alammar and Grootendorst's heavily illustrated guide to how LLMs work and how to use them. 🟡
- [LLMs from Scratch](https://github.com/rasbt/LLMs-from-scratch) - The code for Sebastian Raschka's book: build a small GPT yourself. 🔴

---

<!-- part:2 Borrow -->
<div align="center">
<img src="assets/part-2.svg" alt="Part 2 of 4: Borrow" width="100%">
</div>

## 📚 Prompt libraries

> **In plain words:** collections of prompts other people have written, to copy and adapt. A prompt that fits your situation beats a famous one that does not, so always fill in your own details. 🟢
>
> **Best first click:** Promptnorth's own [prompt library](prompts/README.md), then [prompts.chat](https://github.com/f/prompts.chat).

**General purpose**

- [prompts.chat](https://github.com/f/prompts.chat) - Formerly Awesome ChatGPT Prompts. Huge, searchable, model-agnostic.
- [Fabric](https://github.com/danielmiessler/fabric) - Hundreds of task-focused "patterns" plus a CLI to pipe text through them.
- [awesome-prompts](https://github.com/ai-boost/awesome-prompts) - Prompts from top-rated GPTs, plus prompt and context engineering material.
- [LLM Prompt Library](https://github.com/abilzerian/LLM-Prompt-Library) - Organised by domain: programming, finance, legal, medical, writing.
- [Awesome GPT Prompt Engineering](https://github.com/snwfdhmp/awesome-gpt-prompt-engineering) - Roadmap, prompts and tools in one list.
- [Awesome Claude Prompts](https://github.com/langgptai/awesome-claude-prompts) - Prompt collection aimed at Claude.
- [LangChain Hub](https://smith.langchain.com/hub) - Versioned prompts shared by the LangChain community.
- [Claude use cases](https://claude.com/resources/use-cases) - Worked examples of everyday tasks, each with the prompt used.

**Education and tutoring**

- [Mr. Ranedeer AI Tutor](https://github.com/JushBJJ/Mr.-Ranedeer-AI-Tutor) - A famous example of a long, configurable tutor prompt.
- [Prompts for Education](https://github.com/microsoft/prompts-for-edu) - Microsoft's prompts for students, teachers and administrators.
- [Wharton prompt library](https://gail.wharton.upenn.edu/prompt-library/) - Tested prompts for teaching and learning from Wharton's Generative AI Labs.
- [AI for Education prompt library](https://www.aiforeducation.io/prompt-library) - Ready prompts for lesson planning, feedback and admin.
- [Teaching with AI](https://openai.com/index/teaching-with-ai/) - OpenAI's guide for educators, with example prompts.

**In other languages**

- [ChatGPT Shortcut](https://github.com/rockbenben/ChatGPT-Shortcut) - Multilingual prompt browser with tagging and search.
- [wonderful-prompts](https://github.com/langgptai/wonderful-prompts) - Curated Chinese prompts with usage notes.

**Marketplaces and hubs**

- [FlowGPT](https://flowgpt.com/) - Community hub for sharing and remixing prompts.
- [PromptHero](https://prompthero.com/) - Searchable prompts for image and text models.

## 🔬 Published system prompts

> **In plain words:** a system prompt is the hidden set of instructions a company gives its AI product. A few companies publish theirs, and reading them is the fastest way to see how professionals write long prompts. 🟡
>
> **Best first click:** [Anthropic's published system prompts](https://platform.claude.com/docs/en/release-notes/system-prompts), because they are official and dated.

Use these to study structure and tone. Everything here was published by the company or project that wrote it. Leaked or extracted prompts are not listed.

- [Anthropic: published system prompts](https://platform.claude.com/docs/en/release-notes/system-prompts) - Official, dated, and updated with each model.
- [xAI: grok-prompts](https://github.com/xai-org/grok-prompts) - Official Grok system prompts.

**Open-source agents you can read**

The prompts are in the source. Search each repo for its system prompt and tool descriptions.

- [Codex CLI](https://github.com/openai/codex) - OpenAI's terminal coding agent.
- [OpenHands](https://github.com/OpenHands/OpenHands) - A full software-engineering agent platform.
- [opencode](https://github.com/anomalyco/opencode) - Provider-agnostic terminal agent.
- [goose](https://github.com/aaif-goose/goose) - Extensible local agent built around MCP.
- [Aider](https://github.com/Aider-AI/aider) - Pair-programming agent with carefully tuned edit formats.
- [Cline](https://github.com/cline/cline) - Editor agent with plan and act modes.

---

<!-- part:3 Create -->
<div align="center">
<img src="assets/part-3.svg" alt="Part 3 of 4: Create" width="100%">
</div>

## 📸 Image prompting

> **In plain words:** how to describe a picture so an AI draws what you meant. 🟢 🟡
>
> **Best first click:** our [Prompting image models](guides/image-prompting.md) guide, or grab a ready prompt from the [image prompts](prompts/image.md).

<div align="center">
<img src="assets/image-formula.svg" alt="The seven parts of an image brief: purpose, subject, setting, composition, light, style, constraints" width="92%">
</div>

Modern image models read sentences. Older diffusion models read tags. Knowing which one you are talking to is half the skill.

### Official image guides

| Model family | Maker | Known for | Prompting guide |
| :-- | :-- | :-- | :-- |
| **GPT Image** | OpenAI | Conversational edits, text in images, flexible prompt formats | [Image prompting guide](https://developers.openai.com/api/docs/guides/image-prompting) |
| **Nano Banana** (Gemini image) | Google | Editing, multi-image blending, world knowledge | [Prompting guide](https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-nano-banana) · [7 tips for Pro](https://blog.google/products/gemini/prompting-tips-nano-banana-pro/) · [API docs](https://aistudio.google.com/docs/image-generation) |
| **FLUX** | Black Forest Labs | Photorealism, layout control, open weights for FLUX.2 | [FLUX 3 guide](https://docs.bfl.ai/guides/prompting_summary) · [FLUX.2 guide](https://docs.bfl.ai/guides/prompting_guide_flux2) · [Repo](https://github.com/black-forest-labs/flux2) |
| **Midjourney** | Midjourney | Aesthetics, style references, parameters | [Prompt basics](https://docs.midjourney.com/hc/en-us/articles/32023408776205-Prompt-Basics) · [Docs](https://docs.midjourney.com/) |
| **Stable Diffusion 3.5** | Stability AI | Open weights, fine-tunes, local control | [Repo](https://github.com/Stability-AI/sd3.5) |
| **Ideogram** | Ideogram | Text-heavy design: posters, banners, logos | [Prompting basics](https://docs.ideogram.ai/prompting/prompting) · [Text in images](https://docs.ideogram.ai/prompting/text-in-images) |
| **Recraft** | Recraft | Vectors, brand styles, icons | [Docs](https://www.recraft.ai/docs) |
| **Qwen-Image** | Alibaba | Open weights, strong Chinese and English text | [Repo](https://github.com/QwenLM/Qwen-Image) |
| **Z-Image** | Alibaba | Open weights, fast, photorealistic | [Repo](https://github.com/Tongyi-MAI/Z-Image) |
| **HunyuanImage** | Tencent | Open weights, world knowledge, reasoning over the prompt | [Repo](https://github.com/Tencent-Hunyuan/HunyuanImage-3.0) |

### Image prompt collections

- [Awesome-Nano-Banana-images](https://github.com/PicoTrex/Awesome-Nano-Banana-images) - Cases with input, prompt and output side by side.
- [awesome-nano-banana](https://github.com/JimmyLv/awesome-nano-banana) - Curated edits and generations with prompts.
- [awesome-nanobanana-pro](https://github.com/ZeroLu/awesome-nanobanana-pro) - Prompts collected from social media, sorted by use.
- [awesome-nano-banana-pro-prompts](https://github.com/YouMind-OpenLab/awesome-nano-banana-pro-prompts) - Large multilingual gallery with previews.
- [awesome-gpt4o-images](https://github.com/jamez-bondos/awesome-gpt4o-images) - Showcases and prompts for GPT image generation.
- [MidJourney Styles and Keywords Reference](https://github.com/willwulfken/MidJourney-Styles-and-Keywords-Reference) - A visual dictionary of styles, lighting and media.

### Image tools and galleries

- [Lexica](https://lexica.art/) - Search engine for generated images and their prompts.
- [Civitai](https://civitai.com/) - Models, LoRAs and images with full generation settings.
- [Midjourney Explore](https://www.midjourney.com/explore) - Browse top images and copy their prompts.
- [ComfyUI](https://github.com/Comfy-Org/ComfyUI) - Node graph for image and video pipelines.
- [InvokeAI](https://github.com/invoke-ai/InvokeAI) - Creative studio with a canvas and node workflows.
- [Forge](https://github.com/lllyasviel/stable-diffusion-webui-forge) - Faster fork of the classic web UI with support for newer models.
- [Fooocus](https://github.com/lllyasviel/Fooocus) - Offline generator that expands short prompts for you.
- [PromptEnhancer](https://github.com/Hunyuan-PromptEnhancer/PromptEnhancer) - A model that rewrites short image prompts into detailed ones.
- [sd-dynamic-prompts](https://github.com/adieyal/sd-dynamic-prompts) - Wildcards and combinatorial prompt templates.
- [Stable Diffusion web UI: prompt features](https://github.com/AUTOMATIC1111/stable-diffusion-webui/wiki/Features) - Attention weights, prompt editing and alternating words explained.
- [Artificial Analysis image arena](https://artificialanalysis.ai/image/arena) - Blind-vote leaderboard for text to image.

## 🎬 Video prompting

> **In plain words:** how to describe a few seconds of film so an AI shoots what you imagined. 🟡
>
> **Best first click:** our [Prompting video models](guides/video-prompting.md) guide, or grab a ready prompt from the [video prompts](prompts/video.md).

Video models want a shot, not a story.

<div align="center">
<img src="assets/video-formula.svg" alt="The six beats of a video prompt: shot and camera, subject, action, setting, light and style, sound" width="92%">
</div>

### Official video guides

| Model family | Maker | Known for | Prompting guide |
| :-- | :-- | :-- | :-- |
| **Veo** | Google | Native dialogue and sound, reference images, first and last frame | [DeepMind guide](https://deepmind.google/models/veo/prompt-guide/) · [Veo 3.1 guide](https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-veo-3-1) · [Vertex guide](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/video/video-gen-prompt-guide) |
| **Gen-4 / Gen-4.5** | Runway | Fine control, consistent characters from references | [Academy guide](https://academy.runwayml.com/prompt-guide) · [Help centre guides](https://help.runwayml.com/hc/en-us/sections/47313458960403-Prompting-Guides-Examples) |
| **Kling** | Kuaishou | Motion quality, multi-shot, start and end frames | [Kling 4.0 guide](https://kling.ai/quickstart/kling-4-model-user-guide) · [Kling 3.0 guide](https://kling.ai/quickstart/klingai-video-3-model-user-guide) · [Prompt guide](https://kling.ai/quickstart/text-to-video-prompt-guide) |
| **Seedance** | ByteDance | Multi-shot sequences, multimodal references, native audio | [Seedance 2.5](https://seed.bytedance.com/en/seedance2_5) · [Dreamina guide](https://dreamina.capcut.com/seedance/seedance-2-5-prompt) · [fal guide](https://fal.ai/learn/devs/how-to-use-seedance-2-5) |
| **Ray** | Luma | Natural-language direction, keyframes, HDR | [Ray](https://lumalabs.ai/ray) · [Model guide](https://lumalabs.ai/learning-hub/luma-video-models-guide-ray3.14-veo-sora-kling-compared) · [Learning hub](https://lumalabs.ai/learning-hub) |
| **Hailuo** | MiniMax | Bracketed camera commands | [Camera commands](https://platform.minimax.io/docs/api-reference/video-generation-t2v) · [Video guide](https://platform.minimax.io/docs/guides/video-generation) |
| **LTX** | Lightricks | Open weights, fast, synchronised audio | [LTX prompting guide](https://docs.ltx.io/open-source-model/usage-guides/prompting-guide) |
| **Wan** | Alibaba | Open weights (2.1, 2.2), strong community tooling | [Wan 2.2 repo](https://github.com/Wan-Video/Wan2.2) |
| **Midjourney Video** | Midjourney | Animating Midjourney images | [Video docs](https://docs.midjourney.com/hc/en-us/articles/37460773864589-Video) |
| **Pika** | Pika | Effects and playful transformations | [Pika](https://pika.art/) |
| **Sora 2** | OpenAI | Discontinued in 2026: the app in April, the API in September. The archived guide is still a fine lesson in shot-list prompting. | [Sora 2 prompting guide](https://developers.openai.com/cookbook/examples/sora/sora2_prompting_guide) |

> [!NOTE]
> Video models change version every few months. The table links to each maker's own page so the advice you read matches the version you are using. Check a current leaderboard such as the [Artificial Analysis video arena](https://artificialanalysis.ai/video/arena) before choosing a model.

- [Gemini API: video generation](https://aistudio.google.com/docs/video) - Google's developer video docs, now centred on Gemini Omni Flash since the Veo 3.1 preview was shut down.
- [Runway: Gen-4 video prompting guide](https://help.runwayml.com/hc/en-us/articles/39789879462419-Gen-4-Video-Prompting-Guide) - Describe the motion, not the image you already supplied.
- [Seedance prompt guide (Higgsfield)](https://higgsfield.ai/enterprise-help-center/platform/seedance-prompt-guides) - A hosting platform's English write-up of the Seedance formula.

### Open-weight video models

Run these yourself. The READMEs and example prompts are the documentation.

- [Wan 2.2](https://github.com/Wan-Video/Wan2.2) - Text, image and speech to video, with cinematic control labels.
- [Wan 2.1](https://github.com/Wan-Video/Wan2.1) - The earlier release that runs on consumer GPUs, with a prompt extension option.
- [LTX-2](https://github.com/Lightricks/LTX-2) - Audio and video in one model, with LoRA training.
- [LTX-Video](https://github.com/Lightricks/LTX-Video) - The original real-time model and its prompt advice.
- [HunyuanVideo](https://github.com/Tencent-Hunyuan/HunyuanVideo) - Tencent's large video model, with a companion prompt-rewrite model.
- [HunyuanVideo 1.5](https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5) - The lighter follow-up that runs on consumer GPUs.
- [CogVideo](https://github.com/zai-org/CogVideo) - CogVideoX, with a script that turns short prompts into long ones.
- [ComfyUI: LTX-2 tutorial](https://docs.comfy.org/tutorials/video/ltx/ltx-2) - Official workflow and prompt tips.
- [ComfyUI: Wan 2.2 tutorial](https://docs.comfy.org/tutorials/video/wan/wan2_2) - Official workflow for text and image to video.
- [ComfyUI-WanVideoWrapper](https://github.com/kijai/ComfyUI-WanVideoWrapper) - Community nodes that track new Wan features quickly.

### Video collections and references

- [Awesome Video Diffusion](https://github.com/showlab/Awesome-Video-Diffusion) - Papers and code for generation, editing and control.
- [awesome-video-generation](https://github.com/AlonzoLeeeooo/awesome-video-generation) - Another deep research index.
- [Artificial Analysis video arena](https://artificialanalysis.ai/video/arena) - Blind-vote leaderboard for text and image to video.
- [Camera shots guide](https://www.studiobinder.com/blog/ultimate-guide-to-camera-shots/) - StudioBinder's illustrated glossary of shot sizes, angles and movement.
- [fal learn](https://fal.ai/learn) - Per-model prompting write-ups from a hosting provider.
- [Replicate blog](https://replicate.com/blog) - Hands-on posts comparing new video and image models.

## 🎵 Audio, music and voice

> **In plain words:** making speech, songs and sound effects from text. For speech, the script is the prompt. For music, you describe the sound.
>
> **Best first click:** our [Prompting audio models](guides/audio-prompting.md) guide.

### Official audio guides

- [ElevenLabs: text to speech best practices](https://elevenlabs.io/docs/overview/capabilities/text-to-speech/best-practices) - Pauses, pronunciation, emotion and audio tags for expressive speech.
- [ElevenLabs: sound effects](https://elevenlabs.io/docs/overview/capabilities/sound-effects) - Describing a sound so the model can make it.
- [ElevenLabs: music best practices](https://elevenlabs.io/docs/overview/capabilities/music/best-practices) - Prompting for genre, tempo, structure and vocals.
- [ElevenLabs: prompting voice agents](https://elevenlabs.io/docs/eleven-agents/best-practices/prompting-guide) - System prompts for agents that speak.
- [OpenAI: text to speech](https://developers.openai.com/api/docs/guides/text-to-speech) - Steering tone with a separate instruction. OpenAI shuts this API down on 6 January 2027 in favour of its Realtime API.
- [OpenAI: realtime prompting guide](https://developers.openai.com/cookbook/examples/realtime_prompting_guide) - Structure and tone for speech-to-speech models. Archived, but still useful.
- [Gemini API: speech generation](https://aistudio.google.com/docs/speech-generation) - Steering style, pace and tone with a short style string and inline tags.
- [Gemini API: music generation](https://aistudio.google.com/docs/music-generation) - Prompting Lyria with genre, instruments, tempo and mood, and lyrics with section tags.
- [Stable Audio: user guide](https://stableaudio.com/guide) - How the Stable Audio studio works, with advice on what to put in a prompt.
- [Suno help centre](https://help.suno.com/) - Custom mode, using your own lyrics, and a music glossary.
- [Udio: prompt like a master](https://help.udio.com/en/articles/10716541-prompt-like-a-master) - Udio's own guide to style prompts.
- [Udio: guidance tags](https://help.udio.com/en/articles/11166249-level-up-your-creations-with-guidance-tags) - The section and cue tags Udio recognises in lyrics.

### Music and voice apps

- [Suno](https://suno.com/) - Full songs with vocals from a style description and lyrics.
- [Udio](https://www.udio.com/) - Songs built in sections that you can extend and edit.

### Open audio models

- [AudioCraft](https://github.com/facebookresearch/audiocraft) - Meta's MusicGen and AudioGen for music and effects.
- [Stable Audio Tools](https://github.com/Stability-AI/stable-audio-tools) - Training and inference code for Stable Audio Open.
- [ACE-Step](https://github.com/ACE-Music/ACE-Step) - Open music generation with lyrics and style control.
- [YuE](https://github.com/multimodal-art-projection/YuE) - Full songs from lyrics and a style prompt.
- [Chatterbox](https://github.com/resemble-ai/chatterbox) - Open speech models with an exaggeration dial and `[laugh]`-style tags. Retired and unmaintained since August 2026.
- [Dia](https://github.com/nari-labs/dia) - Two-speaker dialogue in one pass, with non-verbal sounds written in parentheses.
- [F5-TTS](https://github.com/SWivid/F5-TTS) - Fast speech synthesis that follows a short reference clip.
- [Fish Speech](https://github.com/fishaudio/fish-speech) - Multilingual text to speech with inline `[whisper]`-style tags.
- [Kokoro](https://github.com/hexgrad/kokoro) - A tiny, 82-million-parameter speech model with openly licensed weights.

---

<!-- part:4 Build -->
<div align="center">
<img src="assets/part-4.svg" alt="Part 4 of 4: Build" width="100%">
</div>

## 🤖 Agents and context engineering

> **In plain words:** an agent is an AI that does things, not just says things: it edits files, runs commands and searches, over many steps. This section is about instructing one well. Mostly for people who write software. 🔴
>
> **Best first click:** our [Prompting AI agents](guides/agent-prompting.md) guide, then [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents).

An agent is a model in a loop with tools. Prompting one is less about clever wording and more about what you put in its context, what you leave out, and how it knows it is finished.

<div align="center">
<img src="assets/agent-context.svg" alt="The agent loop and the context window as a budget" width="92%">
</div>

### Essential reading

- [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) - Workflows versus agents, and the five patterns everyone now uses.
- [Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) - Context as a finite resource: compaction, notes, sub-agents.
- [Writing effective tools for agents](https://www.anthropic.com/engineering/writing-tools-for-agents) - Tool names, descriptions and return values are prompts too.
- [How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system) - What a lead agent must tell its workers, learned the hard way.
- [Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents) - Keeping work coherent across many context windows.
- [Demystifying evals for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) - How to grade something that takes fifty steps.
- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices) - Practical habits for a coding agent, most of which transfer to any other.
- [Code execution with MCP](https://www.anthropic.com/engineering/code-execution-with-mcp) - Let the agent write code against tools so results stay out of context.
- [A practical guide to building agents](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf) - OpenAI's PDF on design, orchestration and guardrails.
- [Harness engineering](https://openai.com/index/harness-engineering/) - How an OpenAI team shaped a codebase so agents could write all the code.
- [Agents whitepaper](https://www.kaggle.com/whitepaper-agents) - Google's primer on agent architecture, tools and orchestration.
- [12-factor agents](https://github.com/humanlayer/12-factor-agents) - Own your prompts, own your context window, own your control flow.
- [Context Engineering for AI Agents: Lessons from Building Manus](https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus) - Cache-friendly context, the filesystem as memory, and keeping errors in.
- [Don't Build Multi-Agents](https://cognition.ai/blog/dont-build-multi-agents) - The case for a single thread of context, from the Devin team.
- [Context Engineering for Coding Agents](https://martinfowler.com/articles/exploring-gen-ai/context-engineering-coding-agents.html) - A map of rules, skills, commands and subagents on martinfowler.com.
- [Context Engineering for Agents](https://blog.langchain.com/context-engineering-for-agents/) - Write, select, compress, isolate: a useful taxonomy.
- [Context Rot](https://research.trychroma.com/context-rot) - Measured evidence that more tokens in means worse answers out.
- [How Long Contexts Fail](https://www.dbreunig.com/2025/06/22/how-contexts-fail-and-how-to-fix-them.html) - Poisoning, distraction, confusion and clash, with fixes.
- [The "think" tool](https://www.anthropic.com/engineering/claude-think-tool) - Giving an agent a place to stop and reason mid-task. Anthropic now recommends extended thinking in most cases.
- [Designing agentic loops](https://simonwillison.net/2025/Sep/30/designing-agentic-loops/) - Pick the right tools and a clear goal, then let the agent iterate.
- [How to Build an Agent](https://ampcode.com/how-to-build-an-agent) - A working coding agent in a few hundred lines, to show there is no magic.
- [Ralph Wiggum as a "software engineer"](https://ghuntley.com/ralph/) - The run-the-same-prompt-in-a-loop technique, and why it works.
- [LLM Powered Autonomous Agents](https://lilianweng.github.io/posts/2023-06-23-agent/) - The classic overview of planning, memory and tool use.

### Instruction files and rules

The always-loaded files that tell a coding agent how your project works.

- [AGENTS.md](https://agents.md/) - The open, tool-neutral format for agent instructions. ([repo](https://github.com/agentsmd/agents.md))
- [Claude Code: memory and CLAUDE.md](https://code.claude.com/docs/en/memory) - How project, user and nested instruction files load.
- [Codex: custom instructions with AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md) - How Codex discovers and layers instruction files.
- [Grok Build (formerly Cursor): rules](https://docs.grok.com/build/agents-window/rules) - Project rules, scoping and when they attach.
- [GitHub Copilot: custom instructions](https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions) - Repository-wide and path-specific instructions.
- [Gemini CLI](https://github.com/google-gemini/gemini-cli) - Google's open-source terminal agent and its `GEMINI.md` context files. Now kept for enterprise accounts: individual users were moved to Antigravity CLI in June 2026.
- [awesome-cursorrules](https://github.com/PatrickJS/awesome-cursorrules) - The largest collection of rules files, sorted by stack.
- [awesome-copilot](https://github.com/github/awesome-copilot) - GitHub's own collection of instructions, prompts and agents.
- [awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code) - Slash commands, `CLAUDE.md` files, hooks and workflows.
- [cursor.directory](https://cursor.directory/) - Browsable rules and MCP servers by framework.
- [awesome-cursor-rules-mdc](https://github.com/sanjeed5/awesome-cursor-rules-mdc) - Rules in the newer `.mdc` format, generated per library.
- [Aider conventions](https://github.com/Aider-AI/conventions) - Community conventions files for Aider.
- [Cline prompts](https://github.com/cline/prompts) - Community `.clinerules` and workflows.

### Skills, subagents and plugins

Instructions that load only when needed, so they cost nothing until then.

- [Agent Skills](https://agentskills.io/) - The open specification: a folder, a `SKILL.md`, and progressive disclosure. ([repo](https://github.com/agentskills/agentskills))
- [anthropics/skills](https://github.com/anthropics/skills) - Reference skills, including the document skills and a skill creator.
- [Equipping agents for the real world with Agent Skills](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills) - The design thinking behind skills.
- [openai/skills](https://github.com/openai/skills) - OpenAI's skills catalogue for Codex. Deprecated in favour of OpenAI's plugins repository.
- [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) - Vercel's skills for web development, reviewed against their own guidelines.
- [skills.sh](https://skills.sh) - A directory and installer for skills across agents.
- [VoltAgent skills collection](https://github.com/VoltAgent/claude-code-skills) - Skills published by engineering teams and the community.
- [awesome-agent-skills (heilcheng)](https://github.com/heilcheng/awesome-agent-skills) - Multilingual directory with tutorials.
- [awesome-claude-skills (travisvn)](https://github.com/travisvn/awesome-claude-skills) - Curated skills and resources.
- [awesome-claude-skills (Composio)](https://github.com/ComposioHQ/awesome-claude-skills) - Skills, resources and tools for customising workflows.
- [Superpowers](https://github.com/obra/superpowers) - A skills library that teaches an agent brainstorming, planning, TDD and debugging.
- [wshobson/agents](https://github.com/wshobson/agents) - A large set of specialised subagents and plugins.
- [awesome-claude-code-subagents](https://github.com/VoltAgent/awesome-claude-code-subagents) - More than a hundred subagent definitions by role.
- [Model Context Protocol servers](https://github.com/modelcontextprotocol/servers) - Reference tool servers. Read their descriptions as examples of tool prompts.
- [awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers) - The big list of MCP servers.

### Spec-driven and structured workflows

- [Spec Kit](https://github.com/github/spec-kit) - GitHub's toolkit: specify, plan, break into tasks, implement.
- [OpenSpec](https://github.com/Fission-AI/OpenSpec) - Lightweight spec-driven development for coding assistants.
- [BMAD Method](https://github.com/bmad-code-org/BMAD-METHOD) - Role-based agile workflow with analyst, architect and developer agents.
- [Task Master](https://github.com/eyaltoledano/claude-task-master) - Turns a requirements doc into a dependency-aware task list for an agent.
- [ai-dev-tasks](https://github.com/snarktank/ai-dev-tasks) - Three small prompt files: PRD, task list, one task at a time.
- [SuperClaude Framework](https://github.com/SuperClaude-Org/SuperClaude_Framework) - Commands, personas and modes layered onto a coding agent.
- [Advanced context engineering for coding agents](https://github.com/humanlayer/advanced-context-engineering-for-coding-agents) - Research, plan, implement, with deliberate compaction between phases.
- [context-engineering-intro](https://github.com/coleam00/context-engineering-intro) - A template built around product requirement prompts.

### Context engineering collections

- [Awesome Context Engineering](https://github.com/Meirtz/Awesome-Context-Engineering) - Survey paper plus a large reading list.
- [Context-Engineering](https://github.com/jasontang-ai/Context-Engineering) - A first-principles handbook from prompts up to memory systems.
- [awesome-context-engineering](https://github.com/yzfly/awesome-context-engineering) - Papers, tools and practices for agent context.
- [awesome-ai-agents](https://github.com/e2b-dev/awesome-ai-agents) - Catalogue of open and closed agents.
- [awesome-llm-apps](https://github.com/Shubhamsaboo/awesome-llm-apps) - Runnable agent and RAG apps whose prompts you can read.
- [GenAI Agents](https://github.com/NirDiamant/GenAI_Agents) - Fifty-plus agent tutorials from basic to advanced.
- [Agents Towards Production](https://github.com/NirDiamant/agents-towards-production) - Code-first tutorials for memory, guardrails, evaluation and deployment.

### Coding with AI: field notes

Experienced developers describing how they actually work with coding agents.

- [Here's how I use LLMs to help me write code](https://simonwillison.net/2025/Mar/11/using-llms-for-code/) - Simon Willison's detailed, honest workflow.
- [My LLM codegen workflow atm](https://harper.blog/2025/02/16/my-llm-codegen-workflow-atm/) - Harper Reed's spec, plan, execute loop that many people copied.
- [The Prompt Engineering Playbook for Programmers](https://addyo.substack.com/p/the-prompt-engineering-playbook-for) - Addy Osmani's patterns for debugging, refactoring and building features.
- [Agentic Coding Recommendations](https://lucumr.pocoo.org/2025/6/12/agentic-coding/) - Armin Ronacher on which languages, tools and habits suit agents.
- [Just Talk To It](https://steipete.me/posts/just-talk-to-it) - Peter Steinberger's case for plain conversation over elaborate scaffolding.

### Frameworks and protocols

For building your own agent. Read the essays above before choosing one.

- [Model Context Protocol](https://modelcontextprotocol.io/) - The open standard for connecting AI apps to tools and data.
- [MCP for Beginners](https://github.com/microsoft/mcp-for-beginners) - Microsoft's curriculum with examples in several languages.
- [awesome-mcp-servers (wong2)](https://github.com/wong2/awesome-mcp-servers) - Another well-kept directory of MCP servers.
- [Claude Agent SDK](https://github.com/anthropics/claude-agent-sdk-python) - The harness behind Claude Code as a library.
- [OpenAI Agents SDK](https://github.com/openai/openai-agents-python) - Lightweight framework for multi-agent workflows.
- [Agent Development Kit](https://github.com/google/adk-python) - Google's toolkit for building and evaluating agents.
- [LangGraph](https://github.com/langchain-ai/langgraph) - Agents as explicit graphs of steps and state.
- [Pydantic AI](https://github.com/pydantic/pydantic-ai) - Typed agents in Python.
- [smolagents](https://github.com/huggingface/smolagents) - A minimal library for agents that think in code.
- [CrewAI](https://github.com/crewAIInc/crewAI) - Role-playing agents that collaborate on a task.
- [AI SDK](https://github.com/vercel/ai) - TypeScript toolkit for AI apps and agents.
- [GPT Researcher](https://github.com/assafelovic/gpt-researcher) - An open deep-research agent whose prompts are worth reading.

## 🔧 Tools

> **In plain words:** software for people who write prompts as part of building a product: testing them, improving them automatically, keeping track of versions, and feeding models the right material. 🔴
>
> **Best first click:** [promptfoo](https://github.com/promptfoo/promptfoo) for testing, and Hamel Husain's [Your AI Product Needs Evals](https://hamel.dev/blog/posts/evals/) before any tool.

### Prompt optimisation

- [DSPy](https://github.com/stanfordnlp/dspy) - Declare inputs and outputs, then compile prompts against a metric.
- [GEPA](https://github.com/gepa-ai/gepa) - Reflective prompt evolution that reads failures and proposes rewrites.
- [TextGrad](https://github.com/zou-group/textgrad) - "Backpropagation" through text feedback.
- [PromptWizard](https://github.com/microsoft/PromptWizard) - Microsoft's self-evolving instruction and example optimiser.
- [SAMMO](https://github.com/microsoft/sammo) - Structure-aware optimisation for long prompts.
- [prompt-optimizer](https://github.com/linshenkx/prompt-optimizer) - A friendly UI for iterating and comparing prompt rewrites.
- [AutoPrompt](https://github.com/Eladlev/AutoPrompt) - Intent-based calibration with synthetic edge cases.
- [gpt-prompt-engineer](https://github.com/mshumer/gpt-prompt-engineer) - Generate candidates, run a tournament, keep the winner.
- [Promptim](https://github.com/hinthornw/promptimizer) - Optimise a prompt against a dataset and evaluators.
- [OpenAI prompt optimizer](https://platform.openai.com/docs/guides/prompt-optimizer) - Platform tool for refining prompts against a dataset.

### Evaluation and testing

- [promptfoo](https://github.com/promptfoo/promptfoo) - YAML test cases, model comparison and red-teaming in CI.
- [Inspect](https://github.com/UKGovernmentBEIS/inspect_ai) - The UK AI Security Institute's framework for serious evals.
- [OpenAI Evals](https://github.com/openai/evals) - Eval framework and a registry of benchmarks.
- [DeepEval](https://github.com/confident-ai/deepeval) - Pytest-style unit tests with LLM-judged metrics.
- [Ragas](https://github.com/vibrantlabsai/ragas) - Metrics for retrieval-augmented pipelines.
- [Braintrust](https://docs.braintrust.dev/) - Hosted evals, datasets and a prompt playground.
- [ChainForge](https://github.com/ianarawjo/ChainForge) - Visual environment for comparing prompts and models side by side.
- [Your AI Product Needs Evals](https://hamel.dev/blog/posts/evals/) - The essay to read before picking any tool above.

### Prompt management and observability

- [Langfuse](https://github.com/langfuse/langfuse) - Open-source tracing, prompt versioning and evals.
- [Phoenix](https://github.com/Arize-ai/phoenix) - Open-source tracing and evaluation from Arize.
- [Opik](https://github.com/comet-ml/opik) - Tracing, evals and a prompt library from Comet.
- [Agenta](https://github.com/Agenta-AI/agenta) - Prompt playground, versioning and evaluation in one.
- [Latitude](https://github.com/latitude-dev/latitude-llm) - Prompt engineering platform with a prompt templating language.
- [Helicone](https://github.com/Helicone/helicone) - Logging proxy with prompt experiments.
- [MLflow](https://github.com/mlflow/mlflow) - Prompt registry, tracing and evaluation alongside classic ML tracking.
- [LangSmith](https://docs.langchain.com/langsmith/home) - Tracing, datasets and prompt versioning from LangChain.
- [Pezzo](https://github.com/pezzolabs/pezzo) - Cloud-native prompt management.
- [Prompty](https://github.com/microsoft/prompty) - A file format that keeps prompt, model settings and samples together.
- [Dotprompt](https://github.com/google/dotprompt) - Google's executable prompt template format.
- [Prompt flow](https://github.com/microsoft/promptflow) - Build, test and deploy prompt pipelines.

### Structured output and prompt programming

- [Instructor](https://github.com/567-labs/instructor) - Typed, validated outputs with automatic retries.
- [Outlines](https://github.com/dottxt-ai/outlines) - Constrained generation from a schema, regex or grammar.
- [BAML](https://github.com/BoundaryML/baml) - A small language for prompts as typed functions.
- [Guidance](https://github.com/guidance-ai/guidance) - Interleave generation with control flow and constraints.
- [Mirascope](https://github.com/Mirascope/mirascope) - Prompts as decorated Python functions.
- [ell](https://github.com/MadcowD/ell) - Prompts as versioned functions, with a local studio.
- [Priompt](https://github.com/anysphere/priompt) - Priority-based prompt assembly that fits a token budget.
- [TypeChat](https://github.com/microsoft/TypeChat) - Use TypeScript types as the output contract.
- [Guardrails](https://github.com/guardrails-ai/guardrails) - Validators for model inputs and outputs.
- [LMQL](https://github.com/eth-sri/lmql) - A query language for constrained prompting.

### Context packing

- [Repomix](https://github.com/yamadashy/repomix) - Pack a repository into one model-friendly file.
- [files-to-prompt](https://github.com/simonw/files-to-prompt) - Concatenate files into a prompt, with optional XML wrapping.
- [code2prompt](https://github.com/mufeedvh/code2prompt) - Codebase to prompt with templates and token counts.
- [Gitingest](https://github.com/coderamp-labs/gitingest) - Turn any Git repository into a text digest.
- [MarkItDown](https://github.com/microsoft/markitdown) - Convert PDFs, Office files and more to Markdown.
- [llms.txt](https://llmstxt.org/) - A proposed standard for giving models a clean map of a website.
- [LLMLingua](https://github.com/microsoft/LLMLingua) - Compress prompts while keeping the important tokens.
- [tiktoken](https://github.com/openai/tiktoken) - Count tokens before you send them.

### Retrieval (RAG)

Giving a model your own documents to answer from.

- [RAG Techniques](https://github.com/NirDiamant/RAG_Techniques) - Thirty-plus retrieval techniques as runnable notebooks.
- [Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval) - A simple method that makes retrieved chunks far more useful.
- [LlamaIndex](https://github.com/run-llama/llama_index) - Framework for connecting models to documents and data.
- [GraphRAG](https://github.com/microsoft/graphrag) - Retrieval over a knowledge graph built from your documents.

### Run models locally

- [Ollama](https://github.com/ollama/ollama) - One command to download and run open models.
- [LM Studio](https://lmstudio.ai/) - A desktop app for running open models, with a chat window.
- [Open WebUI](https://github.com/open-webui/open-webui) - A self-hosted chat interface for local and remote models.
- [llama.cpp](https://github.com/ggml-org/llama.cpp) - The engine most local tools are built on.
- [Chat templates](https://huggingface.co/docs/transformers/chat_templating) - How open models expect a conversation to be formatted, and why it matters.

### Gateways and playgrounds

- [Google AI Studio](https://aistudio.google.com/) - Free playground for trying prompts against Gemini models.
- [LiteLLM](https://github.com/BerriAI/litellm) - Call a hundred model APIs through one interface.
- [Kiln](https://github.com/Kiln-AI/Kiln) - Desktop app for evals, synthetic data and prompt comparison.
- [LLM Council](https://github.com/karpathy/llm-council) - Ask several models the same question and have them review each other.

## 🔒 Security

> **In plain words:** if your AI reads web pages, emails or documents, someone can hide instructions inside them and hijack it. This is called prompt injection. This section explains the problem and the defences. 🔴
>
> **Best first click:** [The lethal trifecta](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/).

**Understand it**

- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/) - The standard checklist of risks.
- [OWASP LLM01: Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) - Definitions, scenarios and mitigations.
- [Simon Willison: prompt injection series](https://simonwillison.net/series/prompt-injection/) - The person who named the attack, documenting it for years.
- [The lethal trifecta](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/) - Private data, untrusted content and an exit route: never all three.
- [MITRE ATLAS](https://atlas.mitre.org/) - Adversary tactics and case studies for AI systems.
- [Not what you've signed up for](https://arxiv.org/abs/2302.12173) - The paper that introduced indirect prompt injection.

**Defend against it**

- [prompt-injection-defenses](https://github.com/tldrsec/prompt-injection-defenses) - Every practical defence, catalogued.
- [Design Patterns for Securing LLM Agents](https://arxiv.org/abs/2506.08837) - Six architectural patterns that limit what an injection can do.
- [Defeating Prompt Injections by Design](https://arxiv.org/abs/2503.18813) - CaMeL: separate the control flow from untrusted data.
- [Anthropic: mitigate jailbreaks and prompt injections](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks) - Practical guardrails for applications.
- [NeMo Guardrails](https://github.com/NVIDIA-NeMo/Guardrails) - Programmable rails for conversational systems.
- [Purple Llama](https://github.com/meta-llama/PurpleLlama) - Meta's safety tools and evaluations, including Prompt Guard.

**Test your own system**

- [garak](https://github.com/NVIDIA/garak) - Vulnerability scanner for LLMs.
- [PyRIT](https://github.com/microsoft/PyRIT) - Microsoft's red-teaming framework.
- [AgentDojo](https://github.com/ethz-spylab/agentdojo) - Benchmark for agent attacks and defences.
- [promptfoo red team](https://www.promptfoo.dev/docs/red-team/) - Automated adversarial testing for your own app.
- [Gandalf](https://gandalf.lakera.ai/) - Lakera's games that teach how injections work by letting you try.

## 📄 Papers and surveys

> **In plain words:** the research behind everything above. For the curious and the thorough. 🔴
>
> **Best first click:** [The Prompt Report](https://arxiv.org/abs/2406.06608).

**Surveys**

- [The Prompt Report](https://arxiv.org/abs/2406.06608) - A taxonomy of 58 text prompting techniques and a shared vocabulary.
- [A Systematic Survey of Prompt Engineering in LLMs](https://arxiv.org/abs/2402.07927) - Techniques organised by application.
- [A Survey of Context Engineering for LLMs](https://arxiv.org/abs/2507.13334) - Retrieval, memory, tools and multi-agent systems under one frame.
- [PromptPapers](https://github.com/thunlp/PromptPapers) - Reading list of the earlier prompt-tuning research.

**Findings worth knowing**

- [Lost in the Middle](https://arxiv.org/abs/2307.03172) - Models use the start and end of long contexts better than the middle.
- [Quantifying Language Models' Sensitivity to Spurious Features in Prompt Design](https://arxiv.org/abs/2310.11324) - Formatting alone can swing accuracy widely.
- [Principled Instructions Are All You Need](https://arxiv.org/abs/2312.16171) - Twenty-six prompt principles, tested.
- [Prompting Science Report 1](https://arxiv.org/abs/2503.04818) - Politeness and other folk tricks help on some questions and hurt on others.
- [Can Generalist Foundation Models Outcompete Special-Purpose Tuning?](https://arxiv.org/abs/2311.16452) - Medprompt: careful prompting versus fine-tuning.

**Automatic prompt optimisation**

- [Large Language Models Are Human-Level Prompt Engineers](https://arxiv.org/abs/2211.01910) - APE, the first widely used automatic method.
- [Large Language Models as Optimizers](https://arxiv.org/abs/2309.03409) - OPRO: the model proposes prompts from a score history.
- [Promptbreeder](https://arxiv.org/abs/2309.16797) - Evolving prompts and the prompts that mutate them.
- [DSPy](https://arxiv.org/abs/2310.03714) - Compiling declarative pipelines into optimised prompts.
- [TextGrad](https://arxiv.org/abs/2406.07496) - Automatic differentiation through text.
- [GEPA](https://arxiv.org/abs/2507.19457) - Reflective evolution that can beat reinforcement learning on few rollouts.

**Reasoning and structure**

- [Plan-and-Solve Prompting](https://arxiv.org/abs/2305.04091) - Plan first, then execute, in a single prompt.
- [Skeleton-of-Thought](https://arxiv.org/abs/2307.15337) - Outline first, then fill in sections in parallel.
- [Graph of Thoughts](https://arxiv.org/abs/2308.09687) - Reasoning as an arbitrary graph.
- [Toolformer](https://arxiv.org/abs/2302.04761) - Models that learn when to call tools.

---

## 📰 Stay current

> **In plain words:** this field changes every week. Follow one or two of these and you will not fall behind.
>
> **Best first click:** [Simon Willison's Weblog](https://simonwillison.net/) for hands-on notes, [One Useful Thing](https://www.oneusefulthing.org/) for the non-technical view.

**Newsletters and blogs**

- [Simon Willison's Weblog](https://simonwillison.net/) - Daily, hands-on notes on new models and what they can do.
- [Latent Space](https://www.latent.space/) - Newsletter and podcast for AI engineers.
- [AI News](https://latent.space/news/) - A daily digest of what the AI community is talking about, from the Latent Space team.
- [The Batch](https://www.deeplearning.ai/the-batch/) - Andrew Ng's weekly round-up with commentary.
- [Import AI](https://importai.substack.com/) - Jack Clark's weekly on research and policy.
- [TLDR AI](https://tldr.tech/ai) - A five-minute daily summary.

**Communities**

- [r/PromptEngineering](https://www.reddit.com/r/PromptEngineering/) - Techniques, questions and shared prompts.
- [r/ChatGPTPro](https://www.reddit.com/r/ChatGPTPro/) - Power-user discussion for ChatGPT.
- [r/ClaudeAI](https://www.reddit.com/r/ClaudeAI/) - Tips and workflows for Claude and Claude Code.
- [r/LocalLLaMA](https://www.reddit.com/r/LocalLLaMA/) - Running open models on your own hardware.
- [r/StableDiffusion](https://www.reddit.com/r/StableDiffusion/) - Open image and video models, workflows and prompts.
- [r/aivideo](https://www.reddit.com/r/aivideo/) - What people are making with video models, usually with the prompt.

**Leaderboards**

- [Artificial Analysis](https://artificialanalysis.ai/) - Independent comparisons of models on quality, speed and price.

## 🔗 Related awesome lists

> **In plain words:** other curated lists that go deeper on one corner of this map.

- [awesome-agents](https://github.com/kyrolabs/awesome-agents) - Agent frameworks and products.
- [Awesome AI Agents](https://github.com/Jenqyang/Awesome-AI-Agents) - A large collection of autonomous agents and frameworks.
- [500 AI Agents Projects](https://github.com/ashishpatel26/500-AI-Agents-Projects) - Agent use cases by industry, with links to implementations.
- [awesome-llm-agents](https://github.com/kaushikb11/awesome-llm-agents) - Agent frameworks compared.
- [Awesome-LLM](https://github.com/Hannibal046/Awesome-LLM) - Papers, tools and courses on large language models.
- [awesome-generative-ai](https://github.com/steven2358/awesome-generative-ai) - Modern generative AI projects and services across every medium.
- [awesome-chatgpt](https://github.com/sindresorhus/awesome-chatgpt) - Apps, extensions and tools built around ChatGPT.
- [awesome-ai-tools](https://github.com/mahseema/awesome-ai-tools) - AI products sorted by what they do.
- [ai-collection](https://github.com/ai-collection/ai-collection) - A broad landscape of generative AI applications.
- [awesome-comfyui](https://github.com/ComfyUI-Workflow/awesome-comfyui) - Custom nodes for ComfyUI.
- [Awesome](https://github.com/sindresorhus/awesome) - The list of lists.

---

## 🤝 Contributing

Found something great, or a dead link? Read [CONTRIBUTING.md](CONTRIBUTING.md). The short version: one resource per pull request, a one-line description that says why it is useful, and no affiliate links.

Run the link checker before you open a pull request:

```bash
node scripts/check-links.mjs
```

## License

[![CC0](https://licensebuttons.net/p/zero/1.0/88x31.png)](LICENSE)

The list, guides, prompts, templates, illustrations and script are released under [CC0 1.0](LICENSE). Use them however you like.
