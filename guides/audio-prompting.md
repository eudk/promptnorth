# Prompting audio models

[← Video models](video-prompting.md) · [Back to Promptnorth](../README.md) · Next: [AI agents →](agent-prompting.md)

Audio splits into three jobs that are prompted in three different ways: **speech** (reading a script aloud), **music** (songs and instrumentals) and **sound effects**. This guide covers each in turn.

## Contents

- [Speech](#speech)
- [Music](#music)
- [Sound effects](#sound-effects)
- [Voice agents](#voice-agents)
- [Model notes](#model-notes)
- [Consent and rights](#consent-and-rights)
- [When the audio is wrong](#when-the-audio-is-wrong)
- [Keep reading](#keep-reading)

## Speech

With text to speech, **the script is the prompt.** The model reads what you wrote the way you wrote it, so write for the ear.

**Write it as it should sound**

| Technique | Example | Effect |
| :-- | :-- | :-- |
| Short sentences | `We're closed. Back Monday.` | Natural pacing |
| Commas and full stops | `Well, that was unexpected.` | Small pauses |
| Ellipsis or a dash | `I thought... never mind.` | A longer, hesitant pause |
| Question and exclamation marks | `You did what?` | Rising or energetic delivery |
| Spell out tricky items | `twenty twenty-six`, `Doctor Nguyen` | Correct reading of numbers and titles |
| Phonetic spelling | `shi-VAWN` in place of `Siobhan` | Fixes mispronounced names |
| Timed pause tag | `<break time="1.5s" />` | An exact pause on older ElevenLabs models. Eleven v3 and v4 do not support it. |

**Direct the performance.** How you do this depends on the model.

- **Models that take a style instruction** accept a description alongside the script: `Speak warmly and slowly, like a bedtime story. Slight smile in the voice.` Gemini's speech models take a short style string for each turn. OpenAI's `gpt-4o-mini-tts` takes an `instructions` field, but OpenAI is shutting its Speech API down on 6 January 2027 and points new work to its Realtime API.
- **Models that take inline tags** accept cues inside the script: `[whispers] Don't wake them. [laughs] Too late.` The bracket style differs by tool. ElevenLabs v3 and v4 use square brackets, Gemini uses angle brackets (`<laugh>`), and Dia uses parentheses (`(laughs)`). Check before you paste.
- **Models with neither** take their emotion from the text itself. Write narration around the line, as in a novel: `"Get out," she said coldly.` Then trim the narration from the audio.

**Describe a voice** by age, gender presentation, accent, pitch, pace and character: `A woman in her sixties, soft Scottish accent, low and unhurried, kind but tired.` Where the tool has a voice-design step or a voice library, the description belongs there. Keep the style line for how this sentence is delivered.

**For dialogue**, label each speaker and give each a distinct voice description. Keep turns short.

```text
Voice A: a brisk young radio host, upbeat, fast.
Voice B: a retired fisherman, gravelly, slow, amused.

A: So you've done this for fifty years?
B: [chuckles] Fifty-two. But who's counting.
```

Speaker labels differ by tool too. ElevenLabs examples use `Speaker 1:`, Dia needs `[S1]` and `[S2]`, and Gemini takes each turn as a separate item with the speaker named in its metadata. Gemini handles two speakers in one request.

## Music

A music prompt describes the **sound**, not the story. On song apps such as Suno and Udio, lyrics go in a separate box.

**The six parts**

| Part | Examples |
| :-- | :-- |
| **Genre** | `lo-fi hip hop`, `90s Britpop`, `bossa nova`, `dark synthwave`, `bluegrass` |
| **Mood** | `wistful`, `triumphant`, `tense`, `sun-drenched`, `late-night` |
| **Instruments** | `fingerpicked nylon guitar`, `upright bass`, `808 drums`, `string quartet` |
| **Tempo and feel** | `slow, 70 BPM`, `driving 128 BPM`, `swung`, `half-time` |
| **Vocals** | `breathy female vocal`, `gravelly baritone`, `choir`, `instrumental, no vocals` |
| **Production** | `warm tape saturation`, `live room`, `crisp modern pop mix`, `vinyl crackle` |

```text
Wistful indie folk. Fingerpicked acoustic guitar, soft upright bass,
brushed drums, a distant pedal steel. Slow, around 80 BPM. Breathy
female lead vocal, close-miked, with quiet harmonies in the chorus.
Warm, intimate, recorded-in-a-cabin feel.
```

**Lyrics and structure.** Mark the sections of your lyrics with tags in square brackets, on their own lines. Udio, Lyria and ACE-Step document these tags. On Suno they are a widely used community convention that is not in Suno's help centre.

```text
[Verse 1]
Kettle's on, the window's grey
Another list I'll lose today

[Chorus]
But oh, the morning's mine
Slow and out of time

[Bridge]
Let it wait
(let it wait)

[Outro]
```

- Keep lines short and similar in length. They sing better.
- Put cues in square brackets: `[Guitar Solo]`, `[Build]`, `[Drop]`. Tags are guidance, and the model may not follow them every time.
- Words in parentheses are sung as backing vocals or echoes on Udio and Lyria. Do not use them for stage directions.
- Want an instrumental? Use the Instrumental switch if the app has one. Otherwise write "instrumental only" in the prompt.
- Describe a style with genres, eras and instruments, not with an artist's name. Some services block artist names, and imitation raises rights problems.

**For background and production music**, add the job it has to do: `Calm, unobtrusive underscore for a cooking video. No melody that competes with speech. 90 seconds, gentle ending.`

## Sound effects

Describe the **source**, the **material**, the **space** and the **timing**.

| Vague | Specific |
| :-- | :-- |
| `door sound` | `A heavy wooden door creaks open slowly, then thuds shut. Stone hallway, slight echo. 3 seconds.` |
| `footsteps` | `Slow footsteps in leather boots on wet gravel, approaching from left to right. Night, quiet.` |
| `explosion` | `A distant, muffled explosion followed by debris falling and a car alarm. Outdoor, urban.` |

- Short sequences work: "a door creaks open, then thuds shut". If the result is a muddle, split it into single events and layer them in an editor.
- Set the length with the duration control where there is one.
- Say **close or distant**, and **indoors or outdoors**.
- For loops, turn on the loop option if the tool has one, and describe a steady texture: `Steady rain on a tent, no thunder.`
- Borrow sound-design terms. ElevenLabs lists `whoosh`, `impact`, `ambience`, `braam`, `drone` and `one-shot`.

## Voice agents

A voice agent is a chat model that speaks. Its system prompt needs extra care because the user cannot see anything.

- **Keep replies short.** Two or three sentences at most, then stop and listen.
- **Ban visual formatting.** No lists, headings, links or emoji. They get read aloud.
- **Say how to read awkward items**: phone numbers digit by digit, dates in words, prices in full.
- **Give it things to say while it works**: "One moment while I look that up."
- **Tell it what to do when it mishears**: ask the caller, briefly, to repeat it.
- **Describe the personality in a sentence or two**, then give sample lines. Tell it to vary them, because models repeat sample phrases closely.

Guides: [ElevenLabs voice agent prompting](https://elevenlabs.io/docs/eleven-agents/best-practices/prompting-guide) · [OpenAI realtime prompting (archived)](https://developers.openai.com/cookbook/examples/realtime_prompting_guide)

## Model notes

These notes were checked against each maker's own documentation in December 2026. Versions move quickly, so follow the link for the version you are using.

| Tool | Makes | Prompting style | Guide |
| :-- | :-- | :-- | :-- |
| **ElevenLabs** | Speech, effects, music | Script plus inline `[tags]` on Eleven v3 and v4 | [Speech](https://elevenlabs.io/docs/overview/capabilities/text-to-speech/best-practices) · [Effects](https://elevenlabs.io/docs/overview/capabilities/sound-effects) · [Music](https://elevenlabs.io/docs/overview/capabilities/music/best-practices) |
| **OpenAI speech** | Speech | Script plus an `instructions` field on `gpt-4o-mini-tts`. The Speech API shuts down on 6 January 2027. | [Text to speech](https://developers.openai.com/api/docs/guides/text-to-speech) |
| **Gemini speech** | Speech, two-speaker dialogue | Script plus a short style string, with inline cues in angle brackets | [Speech generation](https://aistudio.google.com/docs/speech-generation) |
| **Lyria** | Music and songs | Genre, instruments, BPM and mood in plain language. Lyrics take `[Verse]` tags. | [Music generation](https://aistudio.google.com/docs/music-generation) |
| **Suno** | Songs | Style prompt plus lyrics. Section tags are a community convention. | [Help centre](https://help.suno.com/) |
| **Udio** | Songs | Style prompt plus lyrics with guidance tags | [Prompt like a master](https://help.udio.com/en/articles/10716541-prompt-like-a-master) · [Guidance tags](https://help.udio.com/en/articles/11166249-level-up-your-creations-with-guidance-tags) |
| **Stable Audio** | Music, samples, loops | Genre, instruments, tempo, mood, era | [User guide](https://stableaudio.com/guide) |

**Open models you can run yourself**

- [AudioCraft](https://github.com/facebookresearch/audiocraft) - Meta's MusicGen and AudioGen for music and effects.
- [Stable Audio Tools](https://github.com/Stability-AI/stable-audio-tools) - Training and inference code for Stable Audio Open.
- [ACE-Step](https://github.com/ACE-Music/ACE-Step) - Open music generation with lyrics and style control.
- [YuE](https://github.com/multimodal-art-projection/YuE) - Full songs from lyrics and a style prompt.
- [Chatterbox](https://github.com/resemble-ai/chatterbox) - Open speech models with an exaggeration dial and `[laugh]`-style tags. Retired and unmaintained since August 2026.
- [Dia](https://github.com/nari-labs/dia) - Two-speaker dialogue in one pass, with non-verbal sounds written in parentheses.
- [F5-TTS](https://github.com/SWivid/F5-TTS) - Fast speech synthesis that follows a short reference clip.
- [Fish Speech](https://github.com/fishaudio/fish-speech) - Multilingual text to speech with inline `[whisper]`-style tags.
- [Kokoro](https://github.com/hexgrad/kokoro) - A tiny, 82-million-parameter speech model with openly licensed weights.
- [Bark](https://github.com/suno-ai/bark) - Older, but an instructive example of text-prompted audio with laughs and music.

## Consent and rights

- **Clone a voice only with the speaker's permission.** Most services require it, and many places have laws about it.
- **Do not imitate a real artist or public figure** to pass something off as theirs.
- **Check the licence** before using generated music commercially. Terms differ by service and by plan.
- **Label synthetic voices** where listeners could be misled.

## When the audio is wrong

| Problem | Likely cause | Fix |
| :-- | :-- | :-- |
| Flat, robotic reading | Script written for the eye | Shorter sentences, more punctuation, a style direction. |
| Wrong pronunciation | Unusual name or abbreviation | Spell it phonetically or write it out in words. |
| Rushed delivery | Long sentences, no pauses | Add commas, full stops and line breaks. |
| Tags read aloud | The model does not support tags, or uses a different bracket style | Check the tool's tag format, or use a style instruction. |
| Song ignores the genre | Style prompt too long or contradictory | Cut it to genre, mood and three instruments. |
| Lyrics mangled | Lines too long or uneven | Shorter lines, clear section tags. |
| Music fights the voiceover | Melody too busy | Ask for sparse underscore with no lead melody. |
| Sound effect is a muddle | Too many events in one prompt | Split it into single events and layer them afterwards. |

## Keep reading

- [Audio resources in Promptnorth](../README.md#-audio-music-and-voice)
- [Prompting video models](video-prompting.md), for sound that is generated with the picture
- [The cheat sheet](cheat-sheet.md)

---

[← Video models](video-prompting.md) · [Back to Promptnorth](../README.md) · Next: [AI agents →](agent-prompting.md)
