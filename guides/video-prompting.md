# Prompting video models

[← Image models](image-prompting.md) · [Back to Promptnorth](../README.md) · Next: [Audio models →](audio-prompting.md)

A video model gives you a few seconds of footage at a time. It is a camera operator who takes direction, with no memory of the last take and no idea what film you are making. Prompts that read like a line from a shot list work. Prompts that read like a plot summary do not.

This guide covers what is shared across models first, then where each family differs.

<div align="center">
<img src="../assets/video-formula.svg" alt="The six beats of a video prompt" width="92%">
</div>

## Contents

- [The six beats](#the-six-beats)
- [Camera vocabulary](#camera-vocabulary)
- [Motion: one beat per shot](#motion-one-beat-per-shot)
- [Sound and dialogue](#sound-and-dialogue)
- [Text, image, frames and references](#text-image-frames-and-references)
- [Keeping things consistent across shots](#keeping-things-consistent-across-shots)
- [Negative prompts](#negative-prompts)
- [Likeness and consent](#likeness-and-consent)
- [Model cheat sheet](#model-cheat-sheet)
- [A workflow that saves money](#a-workflow-that-saves-money)
- [Let a language model write the prompt](#let-a-language-model-write-the-prompt)
- [When the clip is wrong](#when-the-clip-is-wrong)
- [Keep reading](#keep-reading)

## The six beats

Almost every official guide teaches some version of the same formula. Put the beats in roughly this order, since models weight the start of a prompt most.

| Beat | What to write | Example |
| :-- | :-- | :-- |
| **1. Shot and camera** | Framing, lens, one camera movement | `Low-angle medium shot, slow push-in, 35mm` |
| **2. Subject** | Who or what, with concrete visual detail | `a street chef in a soot-stained apron, sleeves rolled` |
| **3. Action** | What happens, in present tense, in order | `tosses noodles in a flaming wok, then glances up and grins` |
| **4. Setting** | Place, time of day, weather | `a night market alley, wet pavement, steam rising` |
| **5. Light and style** | Light source, palette, film look | `neon pink and teal rim light, anamorphic flares, shallow focus` |
| **6. Sound** | Dialogue, effects, ambience, music | `Audio: wok sizzle, crowd chatter, distant scooter horn` |

Assembled:

```text
Low-angle medium shot, slow push-in on a 35mm lens. A street chef in a
soot-stained apron, sleeves rolled, tosses noodles in a flaming wok, then
glances up at the camera and grins. A night market alley, wet pavement,
steam rising. Neon pink and teal rim light, anamorphic flares, shallow
depth of field. Audio: wok sizzle, crowd chatter, a distant scooter horn.
```

**How long should it be?** Hosted models are happy with three to six sentences. Open-weight models such as Wan and LTX were trained on long captions and prefer a full paragraph. Too short and the model fills gaps with clichés. Too long and it drops instructions.

**Be concrete.** "Cinematic", "epic" and "beautiful" carry almost no information. "Backlit by a low sun through dust" does.

## Camera vocabulary

Models learned from captioned film footage, so real film terms are the most reliable controls you have.

| Category | Terms that work |
| :-- | :-- |
| **Shot size** | extreme close-up, close-up, medium shot, cowboy shot, full shot, wide shot, extreme wide, establishing shot |
| **Angle** | eye level, low angle, high angle, overhead (top-down), Dutch angle, over-the-shoulder, point of view |
| **Movement** | static (locked-off), pan left or right, tilt up or down, push-in (dolly in), pull-out, truck left or right, tracking shot, orbit (arc), crane up, handheld, whip pan, rack focus, dolly zoom |
| **Lens** | 16mm wide, 35mm, 50mm, 85mm portrait, macro, telephoto compression, fisheye, anamorphic |
| **Focus** | shallow depth of field, deep focus, soft background bokeh, rack focus from A to B |
| **Speed** | slow motion, time-lapse, hyperlapse, real time |
| **Look** | 16mm film grain, 35mm Kodak look, VHS, documentary, stop-motion, cel animation, claymation |

Rules of thumb:

- **One camera move per shot.** "Pan left while zooming in and orbiting" produces mush.
- **Say when the camera is still.** "Static tripod shot" prevents the default slow drift.
- **Separate camera motion from subject motion.** "The camera holds still. The dancer spins." is clearer than "spinning shot".

A good illustrated reference is StudioBinder's [guide to camera shots](https://www.studiobinder.com/blog/ultimate-guide-to-camera-shots/).

## Motion: one beat per shot

A clip of five to ten seconds can hold one clear action, or two small ones in sequence. More than that and the model rushes, merges or skips them.

- Use **strong verbs**: "sprints", "unfurls", "shatters" beat "moves" and "changes".
- Give **sequence** with plain words: "first", "then", "as", "finally".
- Give **pace**: "slowly", "in one sudden motion", "over the whole shot".
- Describe **physics you care about**: "her hair lifts in the wind", "water splashes outward and settles".
- For a longer scene, write **several prompts**, one per shot, and cut them together.

## Sound and dialogue

Several current families generate audio with the picture, including Veo, Seedance, Kling and LTX. Others produce silent clips or add sound in a separate step. Where audio is native, describe it explicitly, or the model will guess.

| Element | How to write it |
| :-- | :-- |
| **Dialogue** | Name the speaker and put the line in quotes: `The chef says: "Two minutes."` |
| **Delivery** | Add tone: `in a tired whisper`, `shouting over the noise` |
| **Sound effects** | `SFX: a glass shatters off-screen` |
| **Ambience** | `Ambient: rain on a tin roof, low traffic hum` |
| **Music** | `A slow solo piano in a minor key`, or `Natural sound only.` |

Keep lines short. A person says roughly two to three words per second, so an eight-second clip fits one or two sentences. If unwanted captions get burned in, put "subtitles, on-screen text" in the negative prompt field where the tool has one.

## Text, image, frames and references

| Mode | You supply | What the prompt should do |
| :-- | :-- | :-- |
| **Text to video** | Words only | Describe everything: all six beats. |
| **Image to video** | A starting frame | Describe **motion only**. The image already defines subject, setting and style. Repeating them can make the model fight the image. |
| **First and last frame** | Two images | Describe the transition between them. |
| **Reference images** | Character, object or style images | Refer to each reference by role and say what it does in the shot. |
| **Extend or continue** | An existing clip | Describe what happens next, keeping wording consistent with the original. |

Image to video gives you the most control. Compose the frame in an image model, where iteration is cheap and control is fine, then animate it. A typical image-to-video prompt is short:

```text
The camera slowly pushes in. She turns her head toward the window and
exhales; her breath fogs the glass. Curtains sway gently.
```

## Keeping things consistent across shots

The model does not remember your character. You have to carry them.

- **Write a character sheet once** and paste the same description into every prompt: age, build, hair, clothing, one distinctive detail. Do not paraphrase between shots.
- **Use reference images** where the model supports them. This beats text for faces and costumes.
- **Reuse the last frame** of one clip as the first frame of the next for continuous action.
- **Lock the look**: repeat the same lighting, palette and film-stock phrases in every shot.
- **Use multi-shot features** where they exist. Some models accept several shots in one prompt, with cuts marked in text or by timestamps.

```text
[00:00-00:03] Wide shot. The keeper climbs the spiral stairs, lantern in hand.
[00:03-00:06] Close-up. His hand strikes a match; the flame catches.
[00:06-00:08] Low angle. The great lamp flares to life behind him.
```

Check that your model supports timestamp or multi-shot syntax before relying on it.

## Negative prompts

Support varies, so check the interface.

- **Models with a negative prompt field** (many open-weight models, and some hosted ones) take a list of things to avoid: `blurry, watermark, text, extra limbs, flicker`. Put them in the field, not in the main prompt.
- **Models without one** generally respond badly to "no" and "don't" in the main prompt, because naming a thing tends to summon it. Runway's guides say this outright. Describe what you want instead: write "an empty street" in place of "no people".

## Likeness and consent

- **Use a real person's face or body only with their permission.** That includes reference images, face-preserving edits and "in the style of this photo of my friend".
- **Do not make realistic images or clips of public figures** saying or doing things they did not say or do.
- **Label realistic synthetic media** where a viewer could mistake it for a real recording.
- **Check the licence** before commercial use. Terms differ by service and by plan.

## Model cheat sheet

These notes were checked against each maker's own documentation in December 2026. Versions change every few months, so follow the link for the version you are using.

### Veo (Google)

- Generates dialogue, effects and ambience natively. Describe sound in its own sentences, and label it the way Google's guide does: `SFX:` and `Ambient noise:`.
- Google's Veo 3.1 guide gives the formula as cinematography, subject, action, context, then style and ambience.
- Supports reference images, first and last frame, and scene extension.
- Put dialogue in quotation marks and name the speaker.
- Google advises against "no" and "don't" wording. Describe the scene without the thing, or list unwanted items in the negative prompt. Adding "subtitles" there is a community workaround for unwanted captions and is not in Google's guides.
- The Veo 3.1 preview in the Gemini API was shut down in October 2026. Google's API docs now point developers to Gemini Omni Flash, or to Veo on its enterprise platform.
- Guides: [DeepMind](https://deepmind.google/models/veo/prompt-guide/) · [Veo 3.1](https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-veo-3-1) · [Vertex AI](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/video/video-gen-prompt-guide)

### Runway Gen-4 and Gen-4.5

- Start simple and add one element at a time: subject motion, camera motion, scene motion, then style.
- In image to video, describe the motion and leave the image to define the rest.
- Refer to what is in the image in general terms, such as "the subject" or "she".
- Use positive phrasing. Runway's guide says to avoid negative prompts.
- Write descriptions, not conversation or commands: "the camera orbits the statue", not "can you make it spin".
- References keep characters and locations consistent across shots.
- Guides: [Academy](https://academy.runwayml.com/prompt-guide) · [Gen-4 prompting guide](https://help.runwayml.com/hc/en-us/articles/39789879462419-Gen-4-Video-Prompting-Guide) · [Help centre](https://help.runwayml.com/hc/en-us/sections/47313458960403-Prompting-Guides-Examples)

### Kling (Kuaishou)

- Kling's text-to-video guide gives a starting structure: subject, movement, scene, then optionally camera language, lighting and atmosphere.
- Kling 3.0 and 4.0 support start and end frames and multi-shot generation. In 4.0, multi-shot is on by default.
- Reference elements hold a character or product steady across shots.
- Kling 3.0 and 4.0 generate sound with the picture. Put dialogue in quotation marks with a speaker label.
- Guides: [Kling 4.0 guide](https://kling.ai/quickstart/kling-4-model-user-guide) · [Kling 3.0 guide](https://kling.ai/quickstart/klingai-video-3-model-user-guide) · [Text-to-video prompt guide](https://kling.ai/quickstart/text-to-video-prompt-guide)

### Seedance (ByteDance)

- Built for multi-shot sequences. Describe each shot in order and mark the cuts.
- Takes multimodal references: images, clips and audio. State the role of each one in the prompt.
- Seedance 2.5 generates sound and picture together, in clips of up to 30 seconds.
- Guides: [Seedance 2.5](https://seed.bytedance.com/en/seedance2_5) · [Dreamina guide](https://dreamina.capcut.com/seedance/seedance-2-5-prompt) · [fal guide](https://fal.ai/learn/devs/how-to-use-seedance-2-5)

### Ray (Luma)

- Describe the shot in natural language. Luma's Ray3 FAQ recommends clear prompts of two to four sentences.
- Keyframes give precise control over where a shot begins and lands. Ray3.2 allows up to 16 keyframes in one clip.
- Check whether your Ray version generates sound before you write audio lines.
- Guides: [Ray](https://lumalabs.ai/ray) · [Luma learning hub](https://lumalabs.ai/learning-hub)

### Hailuo (MiniMax)

- Hailuo 2.3, Hailuo 02 and the older Director models accept 15 camera commands in square brackets, for example `[Push in]`, `[Pan left]` and `[Tracking shot]`.
- Put up to three commands in one bracket, separated by commas, to run them together: `[Pan left,Pedestal up]`. For moves that follow one another, place the brackets in order through the prompt.
- Plain description of the camera also works, but MiniMax says explicit commands are more accurate.
- The API rewrites your prompt by default. Turn `prompt_optimizer` off when you need precise control.
- MiniMax's newest model, H3, has its own guide.
- Guides: [Camera commands](https://platform.minimax.io/docs/api-reference/video-generation-t2v) · [MiniMax video guide](https://platform.minimax.io/docs/guides/video-generation)

### LTX (Lightricks, open weights)

- Write one flowing paragraph in present tense. Give each sentence a verb that does something.
- Cover the shot, the scene (light, colour, texture), the action, the characters, the camera movement and the audio.
- Put spoken dialogue in quotation marks, and name the language or accent if it matters.
- The docs suggest four to eight descriptive sentences for a single shot. The repository README caps a prompt at 200 words.
- Do not paste a tag list or shot list written for another model. Rewrite it as a paragraph.
- Guides: [LTX prompting guide](https://docs.ltx.io/open-source-model/usage-guides/prompting-guide) · [LTX-2 repo](https://github.com/Lightricks/LTX-2)

### Wan (Alibaba, open weights for 2.1 and 2.2)

- Benefits from detailed prompts. The repositories include a prompt extension option (`--use_prompt_extend`) that uses a language model to expand a short prompt. Use it, or expand by hand.
- The code applies a default negative prompt when you leave the field empty. Keep it unless you have a reason not to.
- Wan 2.2 was trained on footage labelled for lighting, composition, contrast and colour tone, so it responds to those terms.
- Hosted versions from 2.5 onward add audio. Alibaba Cloud's guide covers them.
- Guides: [Wan 2.2 repo](https://github.com/Wan-Video/Wan2.2) · [Wan 2.1 repo](https://github.com/Wan-Video/Wan2.1) · [Alibaba Cloud prompt guide](https://www.alibabacloud.com/help/en/model-studio/text-to-video-prompt)

### HunyuanVideo (Tencent, open weights)

- Tencent publishes a separate prompt-rewrite model with Normal and Master modes. Run it, or expand short prompts by hand.
- The HunyuanVideo 1.5 README says longer, more detailed prompts improve results.
- Repos: [HunyuanVideo](https://github.com/Tencent-Hunyuan/HunyuanVideo) · [HunyuanVideo 1.5](https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5)

### Midjourney Video

- Image to video: start from a Midjourney image or your own. Clips are 5 seconds and can be extended to 21.
- Choose low motion for subtle, ambient movement and high motion for big camera and subject moves. High motion can produce glitches.
- Add a short motion prompt when the automatic motion is not what you want. Add `--raw` to make your words count for more.
- You can set an end frame, or loop the clip back to its first frame.
- Guide: [Midjourney video docs](https://docs.midjourney.com/hc/en-us/articles/37460773864589-Video)

### Sora 2 (OpenAI, discontinued)

- OpenAI discontinued Sora in 2026: the app on 26 April and the API on 24 September.
- The archived [Sora 2 prompting guide](https://developers.openai.com/cookbook/examples/sora/sora2_prompting_guide) is still worth reading. Its advice to write each shot as a unit, with one camera setup, one action and one lighting recipe, applies to every model here.

## A workflow that saves money

1. **Write the shot list first.** One line per shot: what the viewer sees and why.
2. **Make stills.** Generate the key frame for each shot in an image model. Fix composition, wardrobe and lighting here, where a retry costs cents.
3. **Animate with image to video.** Short motion prompts.
4. **Draft cheap.** Use the fast or low-resolution tier to test the motion. Switch to the top tier only for takes you will keep.
5. **Change one thing per retry.** If you rewrite the whole prompt, you learn nothing about what fixed it.
6. **Fix the seed** when the model allows, so that differences come from your edit and not from chance.
7. **Cut in an editor.** Do not ask one generation to do the work of five shots.

## Let a language model write the prompt

A chat model makes a good assistant director. Give it the formula and your idea:

```text
You are helping me write prompts for a text-to-video model.

For the idea below, write one prompt per shot. Each prompt is a single
paragraph of 60 to 100 words in present tense, covering in this order:
shot size and camera movement (one move only), the subject with concrete
visual detail, one clear action, the setting, lighting and style, and
sound. Use real cinematography terms. Do not use vague words such as
"cinematic" or "stunning". Keep the character description word-for-word
identical in every shot.

Character: {character sheet}
Idea: {what happens}
Number of shots: {n}
```

Paste in the official guide for your model as context and the results improve again.

## When the clip is wrong

| Problem | Likely cause | Fix |
| :-- | :-- | :-- |
| Nothing much happens | Action too vague | Use a strong verb and say when it happens. |
| Too much happens, all rushed | Several actions in one clip | One beat per shot. Split into multiple clips. |
| Camera drifts when it should not | No camera instruction | Add "static tripod shot". |
| Camera ignores your move | Several moves requested | Ask for one move. Put it first. |
| Character changes between shots | Description paraphrased | Reuse the exact wording, or use reference images. |
| Image-to-video morphs the subject | Prompt re-describes the image | Describe motion only. |
| Garbled or wrong dialogue | Line too long | Shorten to fit the clip. Quote it and name the speaker. |
| Unwanted captions | Dialogue triggered subtitles | Put "subtitles, on-screen text" in the negative prompt field if there is one. Otherwise shorten the dialogue. |
| The thing you banned appears | Negative phrasing in the main prompt | Describe the positive, or use the negative field. |
| Looks generic | Prompt made of adjectives | Replace adjectives with specifics: lens, light source, material. |
| Warped hands or faces | Subject too small or motion too fast | Move the camera closer or slow the action. |

## Keep reading

- [Official video guides in Promptnorth](../README.md#official-video-guides)
- [Open-weight video models](../README.md#open-weight-video-models)
- [Ready-made video prompts](../prompts/video.md)
- [Shot list template](../templates/video-shot-list.md)
- [Prompting image models](image-prompting.md), for the stills you will animate

---

[← Image models](image-prompting.md) · [Back to Promptnorth](../README.md) · Next: [Audio models →](audio-prompting.md)
