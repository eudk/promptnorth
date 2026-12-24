# Image brief

[← Templates](README.md)

## New image, for a language-native model

```text
{What the image is for: a website hero, a book cover, a product shot.}

{Subject: who or what, with concrete visual detail.}
{Setting: where and when.}
{Composition: framing, angle, where the subject sits, any empty space
needed for text or cropping.}
{Light: source, direction, quality.}
{Style: medium, lens or technique, palette, mood.}

{Text to include, in "quotation marks", with position and typeface.
Or: No text.}

{Aspect ratio and any hard constraints.}
```

## New image, for a tag-based diffusion model

```text
Prompt:
{subject}, {action or pose}, {setting}, {composition}, {lighting},
{medium or style}, {lens or technique}, {quality tags the checkpoint
recommends}

Negative:
{text, watermark, logo}, {anatomy problems}, {unwanted styles}

Settings:
Size {w}x{h} · Steps {n} · CFG {n} · Sampler {name} · Seed {n}
```

## Edit to an existing image

```text
Change: {exactly one thing, described concretely}.
Keep: {everything that must stay identical: the person, pose,
clothing, background, lighting, framing}.
```

## With reference images

```text
Image 1 is {the subject, product or character}.
Image 2 is {the style, lighting or layout reference}.

{What to make, and which qualities to take from which image.}
Keep {what must match image 1 exactly}.
```

## Variation log

Keep one while iterating. It saves you from repeating experiments.

| Try | Changed | Result | Keep? |
| :-: | :-- | :-- | :-: |
| 1 | baseline | {notes} | |
| 2 | {light: window to golden hour} | {notes} | |
| 3 | {framing: wide to close-up} | {notes} | |
