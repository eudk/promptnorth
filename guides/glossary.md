# Glossary

[← Back to Promptnorth](../README.md) · [Start here](start-here.md) · [Cheat sheet](cheat-sheet.md)

The words you will meet most often in Promptnorth, in plain English. If a definition uses a word you do not know, that word is on this page too.

**Jump to:** [A](#a) · [B](#b) · [C](#c) · [D](#d) · [E](#e) · [F](#f) · [G](#g) · [H](#h) · [I](#i) · [J](#j) · [L](#l) · [M](#m) · [N](#n) · [O](#o) · [P](#p) · [R](#r) · [S](#s) · [T](#t) · [V](#v) · [W](#w) · [Z](#z)

## A

**Agent.** An AI that takes actions instead of only replying. It works in a loop: look at the situation, do something with a tool, check the result, repeat until the job is done. A coding agent reads your files, edits them and runs tests.

**AGENTS.md.** A plain text file in a code project that tells coding agents how the project works: how to run tests, what the conventions are, what not to touch. Some tools have their own file for the same idea. Claude Code's is `CLAUDE.md`, and it reads `AGENTS.md` too when no `CLAUDE.md` is present.

**API.** The way programs talk to a model directly, without a chat app. Developers use it to build their own products.

**Aspect ratio.** The shape of an image or video, written as width to height. 16:9 is widescreen, 9:16 is a phone screen, 1:1 is square.

## B

**Benchmark.** A standard test used to compare models. Useful as a rough guide, but never the whole story.

**Brief.** A short document that tells someone what you want done and why. Good prompts for agents read like briefs.

## C

**Chain of thought.** Asking a model to reason through a problem before giving its answer. Many newer models do this automatically.

**Chat assistant / chatbot.** An app for talking to a model in a conversation. ChatGPT, Claude, Gemini and Copilot are chat assistants.

**Checkpoint.** A saved version of an image model. In the Stable Diffusion world people share many checkpoints, each with its own look.

**Compaction.** Shrinking a long conversation into a summary so an agent can keep working when its context window is nearly full.

**Context.** Everything the model can see at this moment: your messages, its replies, attached files, tool results and hidden instructions.

**Context engineering.** Deciding what goes into the context and when. For agents this matters more than the wording of any single prompt.

**Context window.** The maximum amount of text a model can see at once. When it fills up, older material has to be dropped or summarised.

**Custom instructions.** A setting in chat apps where you write standing instructions that apply to every conversation, such as your job or how you like answers formatted.

## D

**Deep research.** A mode in some assistants where the AI spends several minutes searching many sources and writes a report with citations.

**Diffusion model.** The kind of AI behind most image and video generators. It starts from random noise and refines it step by step into a picture.

## E

**Embedding.** A way of turning text into numbers so a computer can find passages with similar meaning. It powers search in RAG systems.

**Eval (evaluation).** A test for a prompt or an AI system: a set of inputs, what good output looks like, and a way to score it.

## F

**Few-shot.** Giving the model a few examples of what you want inside the prompt.

**Fine-tuning.** Training an existing model further on your own examples so it behaves a certain way without being told each time.

**First and last frame.** A video feature where you supply the opening and closing images and the model fills in the motion between them.

## G

**Generative AI.** AI that produces new content, such as text, images, video, audio or code, instead of only classifying or predicting.

**Grounding.** Making a model answer from specific sources you supply, so it relies less on memory and makes fewer things up.

**Guardrails.** Checks placed around a model to block unsafe or unwanted inputs and outputs.

## H

**Hallucination.** When a model states something false as if it were true: an invented fact, quote, link or source.

**Harness.** The software wrapped around a model that turns it into an agent: the loop, the tools, the permissions and the memory.

## I

**Image to video.** Giving a video model a starting picture and asking it to animate it.

**Inpainting.** Editing only a selected area of an image while leaving the rest unchanged.

**Iteration.** Improving a result through rounds of feedback. The normal way to work with AI.

## J

**Jailbreak.** A prompt written to trick a model into ignoring its safety rules.

**JSON.** A simple text format for structured data that programs can read. Developers often ask models to answer in JSON.

## L

**LLM (large language model).** The kind of AI that reads and writes text. GPT, Claude, Gemini and Llama are families of LLMs.

**LoRA.** A small add-on file that teaches an image or video model a specific style, character or object.

## M

**MCP (Model Context Protocol).** An open standard for connecting AI apps to tools and data sources, such as your calendar, a database or a design tool.

**Memory.** A feature that lets an assistant remember facts about you across conversations. Without it, each new chat starts blank.

**Model.** The trained AI system itself. An app such as ChatGPT is a product. The model is the engine inside it.

**Multimodal.** Able to handle more than one kind of input or output, such as text plus images plus audio.

## N

**Negative prompt.** A separate list of things you do not want in an image or video. Only some models support it.

## O

**Open weights.** A model whose files you can download and run on your own computer.

**Output.** Whatever the model produces in reply to your prompt.

## P

**Parameter.** A setting that changes how a model generates, such as `--ar 16:9` in Midjourney or temperature in a chat model.

**Persona.** A role you ask the model to take on, such as "a patient maths tutor".

**Prompt.** The message you send to an AI. It can be one line or several pages.

**Prompt engineering.** The craft of writing and testing prompts so they work reliably.

**Prompt injection.** An attack where text hidden in a web page, email or document tries to give an AI new instructions.

**Prompt library.** A collection of ready-made prompts to copy and adapt.

## R

**RAG (retrieval-augmented generation).** Looking up relevant documents first and putting them into the prompt, so the model answers from your material.

**Reasoning model.** A model that thinks through a problem privately before it answers. Sometimes called a thinking model.

**Reference image.** A picture you give an image or video model to copy a character, object or style from.

**Role.** Who is speaking in a conversation with a model: the system, the user or the assistant.

## S

**Seed.** A number that fixes the randomness in image or video generation. The same prompt with the same seed gives the same result.

**Skill.** A folder of instructions an agent loads only when a task needs it, such as "how to build our release".

**Structured output.** A reply in a strict format, such as JSON matching a schema, so that software can use it.

**Subagent.** A helper agent that a main agent starts to handle one piece of a job in its own separate context.

**System prompt.** Instructions given to a model before the conversation starts. They set its role, rules and tone. In apps you usually cannot see it.

## T

**Temperature.** A setting that controls randomness. Low gives predictable answers. High gives more varied ones.

**Text to image / text to video.** Making a picture or a clip from a written description alone.

**Token.** The unit models read and write in, roughly three-quarters of an English word. Context limits and prices are counted in tokens.

**Tool.** Something an AI can use beyond writing text: web search, a calculator, a code runner, your calendar.

**TTS (text to speech).** Turning written text into spoken audio.

## V

**Vibe coding.** Building software by describing what you want to an AI and accepting what it writes, without reading the code closely.

## W

**Workflow.** A fixed sequence of AI steps designed in advance, as opposed to an agent that decides its own steps.

## Z

**Zero-shot.** Asking a model to do something without giving any examples.

---

[← Back to Promptnorth](../README.md) · [Start here](start-here.md) · [Cheat sheet](cheat-sheet.md)
