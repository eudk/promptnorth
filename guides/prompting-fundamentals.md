# Prompting fundamentals

[← Which AI should I use?](choosing-a-tool.md) · [Back to Promptnorth](../README.md) · Next: [Image models →](image-prompting.md)

> [!TIP]
> Brand new to AI? Read [Start here](start-here.md) first. Unfamiliar word? Check the [glossary](glossary.md).

> [!NOTE]
> **Where this comes from.** These habits are a plain-English summary of the prompting guides published by Anthropic, OpenAI and Google, which are linked under [Keep reading](#keep-reading). Anthropic's best-practices guide shaped this page the most. The ideas are theirs, and the wording and examples are ours.
>
> Several examples below use code or the API. If you do not code, skip them: the habit is the same, and [Start here](start-here.md) shows it with everyday examples.

Eight habits fix most prompts. None of them is a trick. They all come from one idea: **the model knows nothing about your situation except what is on the page.** Anthropic's guide suggests picturing a brilliant new employee with no context. Write for that person: someone capable who has never met you, has never seen your project, and cannot ask a follow-up question.

<div align="center">
<img src="../assets/prompt-anatomy.svg" alt="Anatomy of a prompt" width="92%">
</div>

## Contents

- [The eight habits](#the-eight-habits)
- [Before and after](#before-and-after)
- [When the output is wrong](#when-the-output-is-wrong)
- [Things that used to matter](#things-that-used-to-matter)
- [Settings that are not the prompt](#settings-that-are-not-the-prompt)
- [Keep reading](#keep-reading)

## The eight habits

### 1. Say what you actually want

Vague requests get average answers. Name the deliverable, the scope and the level of effort.

| Instead of | Write |
| :-- | :-- |
| `Summarise this.` | `Summarise this contract for a founder with no legal training. Three bullets on what we owe, three on what they owe, then anything unusual.` |
| `Make it better.` | `Tighten this email to under 120 words. Keep the deadline and the ask. Cut the apology.` |
| `Write tests.` | `Write pytest tests for parse_date. Cover time zones, leap days and empty input. Do not mock the clock.` |

If you want the model to go above and beyond, say so. Current models tend to do what you asked and stop there.

### 2. Give the context a new hire would need

Who is this for? Why does it matter? What happens with the output? What have you already tried? One or two sentences of background usually improve the result more than any amount of rewording.

```text
I run support for a small accounting app. The reply below goes to a customer
who has been charged twice and is angry. They are not technical. We have
already refunded them. Draft a reply.
```

### 3. Explain why a rule exists

A bare rule is followed literally and only where it obviously applies. A rule with a reason is generalised sensibly.

| Bare rule | Rule with a reason |
| :-- | :-- |
| `Never use bullet points.` | `This will be sent as a plain text message, which cannot show bullet points, so write in sentences.` |
| `Keep answers short.` | `Users read this on a watch face, so keep answers under 20 words.` |

The second version also covers cases you forgot to list, such as emoji or tables on a watch face.

### 4. Show examples

Examples are the most reliable way to pin down format and tone. Three rules:

- **Use three to five.** One example gets copied. Several get generalised.
- **Make them different from each other.** If every example is about refunds, every output will sound like a refund.
- **Label them.** Wrap them in tags so the model can tell an example from an instruction.

```xml
<examples>
  <example>
    <ticket>App crashes when I upload a PDF over 10 MB.</ticket>
    <label>bug</label>
  </example>
  <example>
    <ticket>Can you add dark mode?</ticket>
    <label>feature-request</label>
  </example>
  <example>
    <ticket>How do I export to CSV?</ticket>
    <label>how-to</label>
  </example>
</examples>
```

### 5. Give the prompt a structure

Once a prompt has more than one kind of content, separate the kinds. XML-style tags, Markdown headings or clear labels all work. Pick one and be consistent.

- Put **long documents near the top** and **your question at the end**. Models attend best to the start and end of a long context.
- Give each document its own tag with a source, so the model can cite it.
- Ask the model to quote the relevant passages first when the document is long. It then answers from the quotes and not from memory.

```xml
<documents>
  <document source="q3-report.pdf"> ... </document>
  <document source="q4-forecast.xlsx"> ... </document>
</documents>

Using only the documents above, list the three biggest risks to Q4 revenue.
Quote the sentence that supports each one.
```

### 6. Give it room to think

Hard problems need working-out space.

- **Models with built-in reasoning** already think before they answer. Do not script their steps. State the goal, say what a good answer looks like, and turn the reasoning effort up for harder tasks. High-level guidance ("consider edge cases before deciding") beats a rigid procedure.
- **Models without it** benefit from being asked to reason first and answer second. Ask for the reasoning in one tag and the answer in another, so you can strip the reasoning out.
- **Either way**, ask the model to check its work before it finishes: "Before you answer, verify the result against the test cases."

### 7. Specify the output

Describe the shape you want back. Say what to do, not what to avoid.

| Instead of | Write |
| :-- | :-- |
| `Don't be so formal.` | `Write the way you would message a colleague you like.` |
| `No preamble.` | `Start your reply with the first line of the summary.` |
| `Be structured.` | `Return JSON matching this schema: {"title": string, "tags": string[]}` |

Two more things help. First, the style of your prompt leaks into the style of the answer: a prompt written in bullet fragments gets bullet fragments back. Second, when you need machine-readable output, use the provider's structured output feature if it has one. A schema the API enforces beats a schema the prompt requests.

### 8. Test like you mean it

A prompt is a hypothesis. You find out whether it works by running it.

1. Collect 10 to 30 real inputs, including the awkward ones.
2. Write down what a good output looks like for each.
3. Run the prompt. **Read the outputs yourself.**
4. Change one thing. Run again. Compare.

Keep the test set. Every time the prompt fails in production, add that input to it. This is the entire discipline of evaluation, and it scales from a spreadsheet to tools like [promptfoo](https://github.com/promptfoo/promptfoo) or [Inspect](https://github.com/UKGovernmentBEIS/inspect_ai).

## Before and after

**Before**

```text
You are an expert code reviewer. Review this code and find bugs. Be thorough!!!

{diff}
```

**After**

```xml
<context>
You are reviewing a pull request for a payments service written in Go.
The team is small, so reviewers are busy: every comment you make costs
someone ten minutes. The service handles card charges, so the bugs that
matter most are ones that could lose money, charge twice, or leak card data.
</context>

<diff>
{diff}
</diff>

<task>
Find bugs in this diff that would cause wrong behaviour in production.
Skip style, naming and formatting: the linter handles those.

For each bug, check that it is real by tracing the inputs that trigger it.
If you cannot construct a triggering input, leave it out.
</task>

<output_format>
Return a list, most severe first. For each item give: file and line,
one sentence on what goes wrong, the input that triggers it, and a
suggested fix. If you find nothing, say so in one line.
</output_format>
```

What changed: the model now knows the domain, what matters and why, what to ignore, how to verify, and what to hand back. No capital letters were needed.

## When the output is wrong

| Symptom | Likely cause | Try |
| :-- | :-- | :-- |
| Generic, bland answer | Not enough context | Add audience, purpose and what you have already tried. |
| Ignores an instruction | Buried, or contradicted elsewhere | Move it near the end. Search the prompt for conflicts. |
| Follows a rule too rigidly | Rule has no reason | Explain why the rule exists. |
| Copies your example | Only one example, or examples too similar | Add varied examples. Say they are illustrations. |
| Wrong format | Format described vaguely | Show the exact shape. Use structured outputs. |
| Makes things up | Asked to know what it cannot know | Supply the source. Allow "I don't know". Ask for quotes. |
| Too long | No length given | Give a word or sentence budget and say who is reading. |
| Stops too early | Task or completion criteria unclear | Say what "done" means. Ask it to verify before finishing. |
| Different every run | Task is under-specified | Add constraints or examples. Lower temperature if you can. |
| Works on tests, fails live | Test set too small or too clean | Add real failing inputs to the test set. |

When stuck, hand the prompt and a bad output to a model and ask: "Why did this prompt produce this output, and what would you change?" It is often right.

## Things that used to matter

Prompting folklore ages quickly. These were useful once and mostly are not now.

- **Shouting.** `IMPORTANT`, `YOU MUST` and capital letters made older models pay attention. Newer ones take them seriously and over-apply the rule. Use normal emphasis.
- **Role-play alone.** "You are a world-class expert" does little without context. A one-line role does help set tone and focus, and it helps most when it comes with real detail about the audience and the stakes.
- **Bribes and threats.** Offering a tip or making a threat generally makes no significant difference to benchmark results, according to [Prompting Science Report 3](https://arxiv.org/abs/2508.00614).
- **"Think step by step" everywhere.** Still useful on small models. Redundant on reasoning models.
- **Magic templates.** Acronym frameworks are fine checklists. No arrangement of headings replaces knowing what you want.

## Settings that are not the prompt

- **Temperature.** Lower for extraction and classification, higher for brainstorming. Some reasoning models fix or limit it.
- **Reasoning effort.** On models that expose it, this is often the biggest lever for hard tasks.
- **System versus user message.** Put stable role, rules and context in the system prompt, and the specific request in the user turn.
- **Prefill and stop sequences.** Where supported, starting the answer for the model (for example with `{`) forces a format. Current Claude models no longer accept prefill, so use structured outputs there.
- **Model choice.** If a small model cannot do the task after an honest effort, a larger one may do it with a two-line prompt.

## Keep reading

- [Anthropic: prompt engineering overview](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview)
- [OpenAI: prompt engineering guide](https://developers.openai.com/api/docs/guides/prompt-engineering)
- [Google: prompt design strategies](https://aistudio.google.com/docs/prompting-strategies)
- [Prompt Engineering Guide](https://www.promptingguide.ai/)
- [The Prompt Report](https://arxiv.org/abs/2406.06608)
- [Templates in this repo](../templates/)

---

[← Which AI should I use?](choosing-a-tool.md) · [Back to Promptnorth](../README.md) · Next: [Image models →](image-prompting.md)
