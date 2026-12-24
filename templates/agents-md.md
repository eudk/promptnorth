# AGENTS.md template

[← Templates](README.md)

Copy the block below into `AGENTS.md` at the root of your repository (or `CLAUDE.md`, or whichever file your agent reads). Aim for under one page. For each line, apply Anthropic's test: would the agent make a mistake without it? If not, delete it.

```markdown
# {Project name}

{One or two sentences: what this project is and who uses it.}

## Commands

- Install: `{command}`
- Run locally: `{command}`
- Test everything: `{command}`
- Test one file: `{command} path/to/test`
- Lint and format: `{command}`
- Type check: `{command}`

Run the tests and the linter before saying a task is finished.

## Layout

- `{src/api/}`: {what lives here}
- `{src/web/}`: {what lives here}
- `{scripts/}`: {what lives here}

{One paragraph on how the pieces fit together, only if it is not obvious
from the folder names.}

## Conventions

{Only the ones that differ from the language's defaults.}

- {We return errors as values. Do not throw.}
- {Database access goes through `repo/`. Never query from a handler.}
- {New UI text goes in `locales/en.json`, not inline.}

## Gotchas

- {`legacy/` is frozen. Do not edit it.}
- {Integration tests need Docker running.}
- {The `User` type in `shared/` is generated. Edit the schema, then run `{command}`.}

## Workflow

- Branch names: `{type}/{short-description}`
- Commit messages: {style}
- Ask before: adding a dependency, changing a public API, touching migrations.

## More detail

- Architecture: `docs/architecture.md`
- API reference: `docs/api.md`
```

## Notes

- **Nested files work.** Most agents also read an instruction file in a subdirectory when working there. Put package-specific rules next to the package.
- **Link, do not paste.** Point to longer docs and let the agent open them when needed.
- **Move rarely used procedures into skills.** Release steps and migration playbooks do not belong in a file loaded every turn.
- **Review it like code.** Add a line when the agent repeats a mistake. Delete lines that stop earning their place.
