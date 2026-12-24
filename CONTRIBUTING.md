# Contributing

Thanks for helping keep Promptnorth accurate. A short list of good links is worth more than a long list of mediocre ones, so the bar is: **would you send this to a friend who asked?**

## Adding a resource

1. **Check it is not already listed.** Search the README. A link appears in one section only, apart from the top ten and each section's "Best first click".
2. **Pick the right section.** If nothing fits, propose a new section in an issue first.
3. **Use this format:**

   ```markdown
   - [Name](https://example.com) - One sentence on what it is and why it is worth opening.
   ```

   The description starts with a capital letter, ends with a full stop, and says something the title does not.
4. **One resource per pull request.** It makes review quick.
5. **Run the link checker:**

   ```bash
   node scripts/check-links.mjs
   ```

## Adding a prompt to the library

Prompts in `prompts/` are written for Promptnorth, so they follow a house style:

- A short title, a one-line **Use when** if the purpose is not obvious, then the prompt in a `text` code block.
- Placeholders in `{curly braces}`.
- Plain sentences. No shouting, no "act as a world-class expert" with nothing behind it.
- It must say who it is for, what the task is, and what shape the answer should take.
- Test it in at least two different assistants before you submit it.

## Writing for beginners

Many readers are new to AI. In the README and the 🟢 guides, define a technical word the first time you use it, or link it to the [glossary](guides/glossary.md). Each README section opens with an "In plain words" note and a "Best first click": keep both when you edit a section.

## What gets accepted

- Official documentation and guides from model makers.
- Repositories that are maintained and contain real substance. An older resource stays only if it is still the best explanation of its subject.
- Essays and papers that changed how people work.
- Tools that are open source, or have a useful free tier and clear documentation.

## What does not

- Affiliate links, referral codes or tracking parameters.
- Paid prompt packs and gated "ultimate guides".
- Thin wrappers, archived or abandoned repositories and lists that only link to other lists.
- Jailbreak collections, and leaked or extracted system prompts. System prompts are listed only when the company or project that wrote them published them. Defensive and educational security material is welcome.
- Your own project, unless other people are already using it. Say so in the pull request if it is yours.

## Fixing things

Dead links, renamed repositories, outdated version notes and typos are always welcome and need no discussion. Model versions change fast, so corrections to the video and image tables are especially useful. Please link a source.

## Editing the guides

The guides in `guides/` are opinionated on purpose. If you disagree with a recommendation, open an issue with the evidence: an official guide, a paper, or a reproducible example. Changes that make a guide longer need to make it more useful too.

## Style

- Plain English. Short sentences.
- No hype words: revolutionary, game-changing, ultimate, mind-blowing.
- Describe what a resource is, not how excited you are about it.
- Do not quote star counts in descriptions. They go stale.

## License

By contributing, you agree that your contribution is released under [CC0 1.0](LICENSE).
