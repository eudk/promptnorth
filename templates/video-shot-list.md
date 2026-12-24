# Video shot list

[← Templates](README.md)

Plan the sequence first, then write one prompt per shot. Paste the character and look blocks into every prompt word for word.

## 1. Lock the constants

```text
CHARACTER
{Name}: {age}, {build}, {hair}, {clothing}, {one distinctive detail}.

LOOK
{Film stock or render style}. {Palette}. {Lighting recipe}.
{Aspect ratio}. {Lens family}.

WORLD
{Location}, {time of day}, {weather}, {era}.
```

## 2. List the shots

| # | Seconds | Shot and camera | What happens | Sound |
| :-: | :-: | :-- | :-- | :-- |
| 1 | {4} | {Wide establishing, static} | {…} | {…} |
| 2 | {6} | {Medium, slow push-in} | {…} | {…} |
| 3 | {4} | {Close-up, handheld} | {…} | {…} |

One action per row. If a row needs the word "then" twice, split it.

## 3. Write each prompt

**Text to video**

```text
{Shot size and angle}, {one camera movement}, {lens}.
{CHARACTER block} {does one clear action, present tense}.
{WORLD block}.
{LOOK block}.
Audio: {dialogue in quotes with speaker and tone}; {sound effects};
{ambience}; {music or "no music"}.
```

**Image to video** (when you already have the frame)

```text
{One camera movement}. {What the subject does}. {What else moves in
the scene}. Audio: {sound}.
```

**First and last frame**

```text
{How the scene gets from the first image to the last: what moves,
how fast, and what the camera does in between.}
```

## 4. Review each take

- [ ] Did the camera do the one move asked for?
- [ ] Did the action complete inside the clip?
- [ ] Does the character match the previous shot?
- [ ] Does the light match the previous shot?
- [ ] Is the audio clean, with no stray captions?

Change one thing per retry and note what you changed.
