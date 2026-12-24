# Prompting image models

[← Fundamentals](prompting-fundamentals.md) · [Back to Promptnorth](../README.md) · Next: [Video models →](video-prompting.md)

Image models come in two kinds, and they want opposite things. The first job is knowing which kind you are using.

| | **Language-native models** | **Tag-trained diffusion models** |
| :-- | :-- | :-- |
| **Examples** | GPT Image, Nano Banana (Gemini image), FLUX, Ideogram, Qwen-Image | Stable Diffusion 1.5 and SDXL, and most community fine-tunes |
| **Write** | Sentences that say how things relate, like a brief to a photographer | Comma-separated keywords and tags, by community convention |
| **Negative prompt** | Usually none: describe what you want. Qwen-Image and Ideogram 3.0 are exceptions. | A separate field, and it matters |
| **Emphasis** | Say it plainly, or say it first | Weights such as `(red scarf:1.3)` |
| **Editing** | Conversational: "make the sky overcast" | Inpainting, ControlNet, image-to-image |
| **Text in image** | Good, but check spelling and small text | Poor |

Midjourney sits between the two: a description of any length, short or detailed, plus parameters.

The line between the kinds is soft. OpenAI says tags work on GPT Image, and Ideogram says tag lists can work. Sentences give you more control because they tell the model how the elements relate.

## Contents

- [The brief](#the-brief)
- [Photography words that work](#photography-words-that-work)
- [Text in images](#text-in-images)
- [Editing an image](#editing-an-image)
- [Reference images](#reference-images)
- [Likeness and consent](#likeness-and-consent)
- [Model notes](#model-notes)
- [Iterating](#iterating)
- [When the image is wrong](#when-the-image-is-wrong)
- [Keep reading](#keep-reading)

## The brief

<div align="center">
<img src="../assets/image-formula.svg" alt="The seven parts of an image brief" width="92%">
</div>

For language-native models, cover these in a short paragraph. Lead with what matters most.

| Element | Ask yourself | Example |
| :-- | :-- | :-- |
| **Purpose** | What is this image for? | `A hero image for a bakery's website` |
| **Subject** | Who or what, in concrete detail? | `a baker's flour-dusted hands shaping a sourdough loaf` |
| **Setting** | Where and when? | `on a worn wooden counter, early morning` |
| **Composition** | Framing, angle, where the subject sits? | `close-up from above, loaf slightly left of centre, space on the right for a headline` |
| **Light** | Source, direction, quality? | `soft window light from the left, long shadows` |
| **Style** | Medium, lens, palette, mood? | `natural editorial photograph, 50mm, warm muted palette` |
| **Constraints** | What must be true? | `no text, no logos, landscape 16:9` |

Assembled:

```text
A hero image for a bakery's website. Close-up from above of a baker's
flour-dusted hands shaping a sourdough loaf on a worn wooden counter,
early morning. The loaf sits slightly left of centre, leaving clean space
on the right for a headline. Soft window light from the left with long
shadows. Natural editorial photograph, 50mm lens, warm muted palette.
No text or logos. Landscape 16:9.
```

Stating the purpose is underrated. A model that knows the image is a website hero makes better choices about space and mood than one told only what to draw.

The same idea as tags, for a Stable Diffusion checkpoint:

```text
Prompt: overhead close-up, baker's hands shaping sourdough, flour dust,
worn wooden counter, soft window light, long shadows, editorial food
photography, 50mm, warm muted tones, highly detailed

Negative: text, watermark, logo, extra fingers, deformed hands, blurry,
oversaturated
```

## Photography words that work

| Category | Useful terms |
| :-- | :-- |
| **Framing** | extreme close-up, close-up, head and shoulders, half body, full body, wide, aerial, flat lay |
| **Angle** | eye level, low angle, high angle, overhead, three-quarter view, profile, worm's eye |
| **Lens** | 24mm wide, 35mm, 50mm, 85mm portrait, 200mm telephoto, macro, tilt-shift, fisheye |
| **Depth** | shallow depth of field, f/1.8, bokeh, deep focus, f/11 |
| **Light** | golden hour, blue hour, overcast, hard noon sun, window light, rim light, backlit, softbox, candlelight, neon |
| **Film** | Kodak Portra, Tri-X black and white, cross-processed, Polaroid, 35mm grain |
| **Medium** | oil painting, watercolour, gouache, ink wash, linocut, risograph, 3D render, vector illustration, pixel art, claymation |
| **Composition** | rule of thirds, centred, symmetrical, leading lines, negative space, framed by a doorway |

Name the light source and its direction. It changes an image more than any style word.

## Text in images

Language-native models can set type. Help them.

- Put the exact words **in quotation marks**.
- Say **where** the text goes and **how big** it is relative to the frame.
- Describe the **typeface** in plain terms: "bold condensed sans-serif", "hand-painted script".
- Keep it **short**. A headline works. A paragraph is a gamble.
- Spell unusual names letter by letter if they come out wrong.

```text
A vintage travel poster of a mountain lake. At the top, the words
"LAKE ORTA" in large cream art-deco capitals. At the bottom, in small
matching letters, "Italy by rail".
```

For real design work, generate the image without text and set the type in a design tool.

## Editing an image

Conversational editing is where current models shine. The rule is simple: **say what changes and say what stays.**

| Weak | Strong |
| :-- | :-- |
| `Make it better.` | `Brighten the subject's face by about one stop. Keep the background exactly as it is.` |
| `Change the background.` | `Replace the background with a plain light-grey studio backdrop. Keep the person, their pose, clothing and lighting unchanged.` |
| `Remove the car.` | `Remove the red car on the left and fill the space with the same cobblestone street. Change nothing else.` |

- Make **one change per turn**. Stacked edits drift.
- If faces or products must stay identical, say so explicitly.
- When an edit goes wrong, go back to the last good version and rephrase. Editing a bad edit compounds the damage.

## Reference images

Most current models take one or more input images. Tell the model what each one is for.

```text
Image 1 is the product. Image 2 is the style reference.
Place the bottle from image 1 on a marble counter. Match the lighting,
colour palette and grain of image 2. Keep the bottle's label and
proportions exactly as in image 1.
```

- **Character reference**: keeps a person or mascot consistent across images.
- **Style reference**: transfers palette, texture and mood without copying content.
- **Structure reference** (depth, pose, edges): fixes the layout and lets style vary.

## Likeness and consent

- **Use a real person's face or body only with their permission.** That includes reference images, face-preserving edits and "in the style of this photo of my friend".
- **Do not make realistic images or clips of public figures** saying or doing things they did not say or do.
- **Label realistic synthetic media** where a viewer could mistake it for a real recording.
- **Check the licence** before commercial use. Terms differ by service and by plan.

## Model notes

These notes were checked against each maker's own documentation in December 2026. Versions change often, so follow the link for the version you are using.

### GPT Image (OpenAI)

- Current models: GPT-Image-2.6 Sunburst for detail and precise edits, and Flare for speed.
- Any clear format works. OpenAI says short prompts, paragraphs, JSON-like structures and tags can all express the same intent. Describe the visible details concretely. For a complex request, use labelled sections: scene, subject, details, constraints.
- Built for multi-turn editing. Ask for one change per turn and repeat what must stay the same.
- Size, quality, background and output format are API parameters. Set them there, and still state the composition and aspect ratio in the prompt.
- Raise the quality setting when the image has small or dense lettering.
- If part of an image must stay pixel-identical, composite the edit into the original. Do not rely on the prompt for that.
- Guide: [Image prompting](https://developers.openai.com/api/docs/guides/image-prompting)

### Nano Banana (Google Gemini image)

- Nano Banana is Google's name for Gemini's image models. Nano Banana 3 is the current default, and Nano Banana Pro is the choice for complex work.
- Describe the scene as a short narrative. Do not list keywords.
- Handles edits, blending several reference images and keeping a subject consistent. End each edit by saying what to keep.
- Draws on the language model's world knowledge, so it can make diagrams and infographics. Check the facts and figures in anything it generates.
- Guides: [Nano Banana prompting guide](https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-nano-banana) · [7 tips for Nano Banana Pro](https://blog.google/products/gemini/prompting-tips-nano-banana-pro/) · [API docs](https://aistudio.google.com/docs/image-generation)

### FLUX (Black Forest Labs)

- FLUX 3 Image is the current hosted model. FLUX.2 has open-weight versions.
- Write prose and put the most important thing first.
- No FLUX model takes a negative prompt. Describe the positive.
- FLUX.2 accepts hex codes for exact colours (attach each code to a named object) and structured JSON prompts for complex scenes.
- FLUX 3 places elements with bounding boxes in a layout prompt, and refers to input images by position: "image 1", "image 2".
- Guides: [FLUX 3 prompting guide](https://docs.bfl.ai/guides/prompting_summary) · [FLUX.2 guide](https://docs.bfl.ai/guides/prompting_guide_flux2)

### Midjourney

- Describe what you want to see. Do not write instructions: "coloured pencil drawing of orange poppies", not "draw me some poppies in coloured pencil".
- Length is your choice. A short prompt gives Midjourney more creative freedom, and a detailed one gives you more control.
- Say what you want, not what you do not want. "No cake" can produce a cake. Use `--no` for exclusions.
- Parameters go at the end of the prompt, after a space, with no punctuation:

| Parameter | Does |
| :-- | :-- |
| `--ar 16:9` | Aspect ratio |
| `--stylize N` | How much of Midjourney's own aesthetic to apply |
| `--chaos N` | How varied the results are |
| `--raw` | Less automatic beautification |
| `--no item` | Exclude something |
| `--sref` | Style reference |
| `--seed N` | Repeatable starting point for testing |

- Reference features change between versions. In V8 and V9 the Edit Model replaced the older Omni Reference (`--oref`).
- Guides: [Prompt basics](https://docs.midjourney.com/hc/en-us/articles/32023408776205-Prompt-Basics) · [Parameter list](https://docs.midjourney.com/hc/en-us/articles/32859204029709-Parameter-List)

### Stable Diffusion and SDXL fine-tunes

Stability AI publishes no prompt guide for these models. What follows is community convention, plus the documented features of the AUTOMATIC1111 web interface.

- By convention, write tags in rough order of importance, with the subject first.
- In AUTOMATIC1111-style interfaces, parentheses set weights: `(detail:1.2)` raises attention and `(detail:0.8)` lowers it. Plain `(detail)` means 1.1.
- Use the negative prompt field. Many checkpoints publish a recommended one.
- Check the checkpoint's page for trigger words, and for the recommended sampler, steps and resolution.
- Reference: [prompt features in the web UI](https://github.com/AUTOMATIC1111/stable-diffusion-webui/wiki/Features)

### Ideogram

- Often chosen for text-heavy design such as posters, banners and logos.
- Put the text in quotation marks near the start of the prompt and keep it short. Describe the lettering and say where it goes.
- Guides: [Prompting basics](https://docs.ideogram.ai/prompting/prompting) · [Text in images](https://docs.ideogram.ai/prompting/text-in-images)

## Iterating

1. **Start plain.** Subject, setting, light. See what the model does by default.
2. **Change one thing at a time.** Otherwise you cannot tell what helped.
3. **Fix the seed** when the tool allows, while you tune wording.
4. **Generate several.** Variation is free information about what your prompt leaves open.
5. **Steal structure, not prompts.** When an image in a gallery works, notice which elements the prompt specified, and reuse that skeleton with your own content.
6. **Ask a chat model to expand your idea.** Give it the brief table above and one line of intent.

## When the image is wrong

| Problem | Likely cause | Fix |
| :-- | :-- | :-- |
| Generic stock-photo look | Prompt is adjectives | Name the lens, light and one specific detail. |
| Wrong composition | Not specified | State framing, angle and where the subject sits. |
| Misspelled text | Too much text, or no quotes | Shorten, quote it, describe the typeface. |
| Element ignored | Buried late in a long prompt | Move it earlier or cut competing details. |
| The banned thing appears | "No X" in a model with no negative prompt | Describe what is there instead. Short exclusions such as "no text, no logos" are fine on GPT Image and Nano Banana. |
| Edit changed too much | Did not say what to keep | List what must stay identical. |
| Character drifts between images | Description alone is not enough | Use a character reference image. |
| Over-processed, plastic skin | Style words such as "hyperrealistic, 8k" | Remove them. Ask for a natural photograph. |
| Bad hands or small faces | Subject too small in frame | Move closer, or upscale and inpaint. |
| Elements in the wrong relationship | A tag list does not say how things relate | Rewrite as sentences. |

## Keep reading

- [Official image guides in Promptnorth](../README.md#official-image-guides)
- [Image prompt collections](../README.md#image-prompt-collections)
- [Ready-made image prompts](../prompts/image.md)
- [Image brief template](../templates/image-brief.md)
- [Prompting video models](video-prompting.md), for animating what you make

---

[← Fundamentals](prompting-fundamentals.md) · [Back to Promptnorth](../README.md) · Next: [Video models →](video-prompting.md)
