# 🎬 Video

[← Image](image.md) · [Prompt library](README.md) · Next: [Meta →](meta.md)

Ready prompts for text-to-video and image-to-video models. Replace everything in `{curly braces}`. Each one is a single shot. For longer pieces, generate several shots and cut them together. For how and why these work, read [Prompting video models](../guides/video-prompting.md).

Lines that start with `Audio:` only matter on models that generate sound. Delete them for silent models. The prompts say what should be there and avoid "no" and "don't", because several video models handle negative wording badly.

Only put a real person in a video with their permission, and label realistic clips that could be mistaken for real footage.

<div align="center">
<img src="../assets/video-formula.svg" alt="The six beats of a video prompt" width="92%">
</div>

## 1. Product reveal

```text
Slow orbit around {product, with material and colour} resting on
{surface}. Macro lens, shallow depth of field. A single beam of light
sweeps across it from left to right, catching the edges. Dark {colour}
studio background with soft haze. Premium, minimal commercial look.
Audio: a low, soft synth swell, instrumental only.
```

## 2. Talking to camera

```text
Medium close-up, static tripod shot, eye level. {Person: age,
appearance, clothing} sits at {setting} and speaks directly to the
camera with a {tone} expression. They say: "{one short sentence}".
Soft daylight from a window on the left, background gently out of
focus. Natural documentary look. Audio: clear voice and quiet room
tone only.
```

## 3. Establishing shot

```text
Extreme wide establishing shot, slow push-in. {Location} at {time of
day}, {weather}. {One moving element: mist drifting, traffic far
below, birds crossing}. {Light: low golden sun, long shadows}. 35mm
film look, slight grain. Audio: {ambient sound}, distant and calm.
```

## 4. Nature close-up

```text
Macro shot, locked-off camera. {Subject: a dewdrop on a leaf, a bee
on lavender} in sharp focus. It {one small action} in slow motion.
Soft green background blur. Early morning backlight making the edges
glow. Audio: gentle birdsong and a light breeze.
```

## 5. Food

```text
Close-up, slow push-in at table height. {Dish} on {plate and
surface}. {One action: steam rises, sauce is poured, a fork breaks the
crust} in slow motion. Warm side light from the left, dark moody
background, shallow depth of field. Appetising commercial food look.
Audio: {sizzle / pour / crunch}, close and crisp.
```

## 6. Action tracking shot

```text
Tracking shot from the side, camera moving at the same speed as the
subject. {Subject} {runs / cycles / skates} through {setting}.
{Clothing or detail that shows motion: jacket flapping, hair
streaming}. Motion blur in the background, subject sharp. {Light and
time of day}. Energetic, handheld feel. Audio: footsteps, breathing
and rushing wind.
```

## 7. Aerial

```text
Aerial drone shot flying slowly forward over {landscape}. The camera
tilts down gradually to reveal {what is revealed}. {Time of day and
weather}. Rich natural colour, wide lens, smooth steady motion.
Audio: soft wind and {distant sound}.
```

## 8. Stylised animation

```text
{Style: stop-motion claymation, hand-drawn 2D animation, paper
cut-out}. Medium shot, static camera. {Character, described simply}
{does one clear action} in {setting}. Slightly jerky handmade motion,
visible {fingerprints in the clay / pencil texture / paper edges}.
Warm, playful palette. Audio: a light, quirky tune on {instrument}.
```

## 9. Time-lapse

```text
Time-lapse, static wide shot. {Scene} over {period: a day turning to
night, a flower opening, a city square filling up}. Shadows sweep
across the frame and the light shifts from {start} to {end}. The
camera does not move. Crisp, high detail. Audio: a soft ambient pad
that rises slowly.
```

## 10. Bring a still image to life

**Use when** you upload an image as the first frame. Describe only what moves.

```text
The camera pushes in very slowly. {The subject does one small thing:
blinks and turns their head slightly, takes a breath, looks up}.
{One environmental movement: hair and curtains move in a light
breeze, steam drifts, leaves fall}. Everything else stays still.
Audio: {matching ambient sound}.
```

## 11. Logo sting

```text
A clean {colour} background. {Simple shapes or particles} drift in from
the edges, swirl together and settle into the logo from the reference
image, centred. A soft pulse of light passes across it and it holds
still for the final second. Smooth and minimal. Audio: a short rising
chime that ends on one clear note.
```

## Add a camera move

Swap any of these into the first sentence of a prompt.

| Move | What it looks like |
| :-- | :-- |
| `Static tripod shot` | No camera movement |
| `Slow push-in` | Camera moves gently towards the subject |
| `Pull-out to reveal` | Camera moves back, showing more of the scene |
| `Pan left` / `Pan right` | Camera turns on the spot |
| `Tilt up` / `Tilt down` | Camera pivots up or down |
| `Tracking shot` | Camera travels alongside the subject |
| `Orbit` | Camera circles the subject |
| `Crane up` | Camera rises |
| `Handheld` | Slight natural shake |
| `Rack focus from {A} to {B}` | Focus shifts between two things |

---

[← Image](image.md) · [Prompt library](README.md) · Next: [Meta →](meta.md)
