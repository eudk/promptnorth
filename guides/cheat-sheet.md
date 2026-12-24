# The cheat sheet

[← Back to Promptnorth](../README.md) · [Start here](start-here.md) · [Glossary](glossary.md)

One page to keep open while you work. Everything here is explained properly in the [guides](../README.md#-guides-in-this-repo).

## Contents

- [The universal recipe](#the-universal-recipe)
- [Twelve sentences worth memorising](#twelve-sentences-worth-memorising)
- [Follow-up moves](#follow-up-moves)
- [Recipes by medium](#recipes-by-medium)
- [Fix-it table](#fix-it-table)
- [Do and avoid](#do-and-avoid)

## The universal recipe

```text
SITUATION   Who I am, who this is for, why I need it.
TASK        The one thing I want done.
SHAPE       Length, tone, format.
+ MATERIAL  Paste the thing itself: the email, the draft, the data.
+ EXAMPLE   Show one or more you like.
```

If you only remember one line: **tell it what you would tell a smart stranger doing this job for you.**

## Twelve sentences worth memorising

| Say this | It does this |
| :-- | :-- |
| `Before you answer, ask me any questions you need.` | Stops the AI guessing. |
| `Give me five quite different options.` | Shows you the range before you commit. |
| `Here is an example of what I like:` | Sets tone and format better than adjectives. |
| `The reader is ______.` | Changes vocabulary, length and depth at once. |
| `What are the three biggest weaknesses of this?` | Gets criticism where you would otherwise get praise. |
| `If you are not sure, say so.` | Reduces confident nonsense. |
| `Quote the part of the document that supports each point.` | Keeps answers tied to your source. |
| `Keep everything else exactly as it is.` | Stops an edit from rewriting the whole thing. |
| `Explain your reasoning, then give the answer.` | Helps on logic, maths and decisions. |
| `Check your answer before you finish.` | Catches the obvious slips. |
| `Start your reply with the first line of the result.` | Removes the "Sure! Here is…" preamble. |
| `How should I have asked this?` | Turns a bad result into a better prompt. |

## Follow-up moves

| Problem with the reply | Reply with |
| :-- | :-- |
| Too long | `Half the length. Keep the key point.` |
| Too formal | `More casual, like talking to a colleague.` |
| Too generic | `Make it specific to my situation: ______.` |
| Partly wrong | `Point 2 is wrong because ______. Fix that only.` |
| Missed something | `You didn't cover ______. Add it.` |
| Wrong format | `Put that in a table with columns ______.` |
| You do not understand it | `Explain that more simply, with an example.` |
| It lost the thread | Start a new chat and paste in what matters. |

## Recipes by medium

**Text** ([fundamentals](prompting-fundamentals.md))

```text
[situation] + [task] + [shape] + pasted material + example
```

**Image** ([image guide](image-prompting.md))

```text
[purpose] + [subject] + [setting] + [composition] + [light] + [style] + [constraints]
```

**Video** ([video guide](video-prompting.md))

```text
[shot and camera] + [subject] + [one action] + [setting] + [light and style] + [sound]
```

**Music** ([audio guide](audio-prompting.md))

```text
[genre] + [mood] + [instruments] + [tempo] + [vocals or instrumental] + [structure]
```

**Speech** ([audio guide](audio-prompting.md))

```text
[voice] + [emotion and pace] + the script, punctuated the way it should sound
```

**Agent task** ([agent guide](agent-prompting.md))

```text
[goal and why] + [done when] + [what I already know] + [the hard part]
+ [where to look] + [limits] + [how to check] + [what to report]
```

## Fix-it table

| Symptom | Most likely cause | Fix |
| :-- | :-- | :-- |
| Bland answer | No situation given | Say who you are and who it is for. |
| Wrong length or tone | No shape given | State length, tone and format. |
| It made something up | It had no source | Paste the source. Allow "I don't know". |
| It ignored an instruction | Instruction buried | Put it at the end. Remove conflicting lines. |
| It copied your example | One example only | Give three varied examples. |
| It agrees with everything | You asked a leading question | Ask for problems, risks and counterarguments. |
| Image looks like stock art | Adjectives, no specifics | Name the lens, the light and one real detail. |
| Video is chaotic | Too many actions | One action and one camera move per clip. |
| Agent says "done" but it is not | No finish line | Say what "done" means and how to check it. |

## Do and avoid

| Do | Avoid |
| :-- | :-- |
| Write in plain sentences | Magic words and ALL CAPS |
| Say what you want | Long lists of what you do not want |
| Give reasons for rules | Bare commands with no why |
| Paste the real material | Describing material from memory |
| Iterate in the conversation | Rewriting the whole prompt each time |
| Check facts that matter | Trusting names, numbers and quotes blindly |
| Start a new chat for a new topic | One endless conversation |
| Keep private data out | Pasting passwords or other people's details |

---

[← Back to Promptnorth](../README.md) · [Start here](start-here.md) · [Glossary](glossary.md)
