# 🖼️ Image

[← Creative](creative.md) · [Prompt library](README.md) · Next: [Video →](video.md)

Ready prompts for **language-native image models**: GPT Image, Nano Banana, FLUX, Ideogram and similar. Replace everything in `{curly braces}`. For how and why these work, read [Prompting image models](../guides/image-prompting.md).

Some prompts end with a short exclusion such as "no text, no logos". OpenAI's guide recommends stating exclusions this way for GPT Image. Google and Black Forest Labs advise describing what is there instead ("plain background, product only"), so reword the line for Nano Banana and FLUX. On Midjourney, use `--no`.

Edit or reuse a real person's photo only with their permission.

<div align="center">
<img src="../assets/image-formula.svg" alt="The seven parts of an image brief" width="92%">
</div>

## 1. Product photo

```text
A product photograph for an online shop. {Product, with material and
colour} standing on {surface}, shot straight on at eye level. Soft
studio light from the upper left with a gentle shadow on the right.
Plain {colour} background. Sharp focus across the whole product, 85mm
lens look. No text, no props. Square format.
```

## 2. Lifestyle product shot

```text
A lifestyle photograph for a brand's social feed. {Product} in use by
{who}, in {setting}, {time of day}. Candid, unposed feel. Natural
window light. The product is clearly visible in the {left / right}
third. Shallow depth of field, warm muted colours. Portrait 4:5.
```

## 3. Portrait

```text
A portrait photograph of {person: age, appearance, clothing},
{expression}. Head and shoulders, looking {at / past} the camera.
{Setting} softly out of focus behind them. Light from a window on the
{left / right}, natural skin texture with no retouching. 85mm lens,
f/2. Calm, honest mood.
```

## 4. Poster with text

```text
A {style: vintage travel, modern minimalist, 70s concert} poster for
{event or subject}. Central image: {what}. At the top, the words
"{HEADLINE}" in {typeface description}. At the bottom, in smaller
matching type, "{second line}". Palette: {three colours}. Flat
shapes, clean edges. Portrait 2:3.
```

## 5. Logo concepts

```text
Four logo concepts on one white sheet for {business name}, a {what
it is}. Values: {three words}. Simple, flat, works at small sizes and
in one colour. Explore: a lettermark, a symbol, a wordmark and a
combination. Use {colour} and black only. No gradients, no mock-ups,
no photographs.
```

## 6. Children's book illustration

```text
A picture-book illustration for ages {range}. {Character, described
simply and specifically} is {doing what} in {setting}. Gouache and
coloured pencil, visible brush texture, soft rounded shapes. Warm,
gentle palette of {colours}. The character sits in the lower left,
leaving open sky in the upper right for text. Landscape.
```

## 7. Infographic or diagram

```text
A clean infographic explaining {topic} for {audience}. {Number}
steps, left to right, each with a simple flat icon and a short label:
"{label 1}", "{label 2}", "{label 3}". Title at the top: "{TITLE}".
White background, {two colours} plus dark grey text. Plenty of space,
consistent line weights, no decoration. Landscape 16:9.
```

## 8. Isometric scene

```text
An isometric illustration of {scene: a tiny coffee shop, a home
office, a space station}. Cutaway view showing the interior. Small
charming details: {three details}. Soft 3D render look, matte
materials, pastel palette, gentle shadows. Centred on a plain {colour}
background. Square.
```

## 9. Thumbnail

```text
A video thumbnail about {topic}. On the left, {subject or person
description} with a {expression} expression, close-up. On the right,
the words "{2 TO 4 WORDS}" in very large bold {colour} sans-serif with
a dark outline. High contrast, saturated colours, simple background of
{background}. Readable at phone size. Landscape 16:9.
```

## 10. Character reference sheet

```text
A character reference sheet on a plain light background. {Character:
age, build, hair, clothing, one distinctive feature}. Show the same
character four times in a row: front view, three-quarter view, side
view and back view. Same outfit and proportions in every view. {Style:
clean line art with flat colour}. Neutral standing pose. Landscape.
```

## 11. Seamless pattern

```text
A seamless repeating pattern of {motifs}. {Style: hand-drawn ink,
mid-century, botanical watercolour}. Palette: {colours} on a {colour}
background. Motifs evenly spaced and varied in size, with nothing cut
off awkwardly. Flat, with no shadows or perspective. Tiles cleanly on
all sides. Square.
```

## 12. Edit a photo

**Use when** you upload an image and want one thing changed.

```text
Change: {exactly one thing, for example "replace the cloudy sky with
a clear sunset sky"}.

Keep everything else identical: the people and their faces, the pose,
the clothing, the framing and the rest of the scene. Match the
lighting on the subject to the new {sky / background}.
```

**More edits in the same pattern:**

| Goal | Prompt |
| :-- | :-- |
| Remove an object | `Remove the {object} on the {side} and fill the area with matching {background}. Change nothing else.` |
| Change the season | `Make it winter: snow on the ground and roofs, bare trees, overcast light. Keep the buildings and composition identical.` |
| Restyle | `Redraw this photo as a {watercolour / line drawing / pixel art}. Keep the composition and every element in the same place.` |
| Extend | `Extend the image to 16:9 by continuing the scene naturally on both sides. Don't alter the original area.` |
| Fix lighting | `Brighten the subject's face by about one stop and reduce the harsh shadow under the eyes. Keep the background as it is.` |

---

[← Creative](creative.md) · [Prompt library](README.md) · Next: [Video →](video.md)
