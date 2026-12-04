# AGENTS.md

This repo ships an agent skill. Keep the skill text, README and manifest consistent.

## Releasing

1. Bump `version` in `package.json` and add the matching `## X.Y.Z` section to
   `CHANGELOG.md` in one commit.
2. Run `npm test`.
3. Tag that commit with an annotated tag, `git tag -a vX.Y.Z -m "X.Y.Z"`, and
   push the branch and the tag.
4. Create the GitHub release from the changelog text,
   `gh release create vX.Y.Z --notes "..."`.

Never move, delete or force-push a published tag. Fix forward in a patch release.

Use patch versions for docs, icons and test-only changes, minor versions for
skill text or manifest changes that alter behaviour, and major versions only
when the skill contract changes (name, invocation or gate rules).

## Repo conventions

- `skills/just-enough-engineering/SKILL.md` is the single source of truth. The
  catalog entry is parsed from its frontmatter; keep the description under 500
  characters.
- `npm test` checks bundle registration, locale, icon and patch wiring. Run it
  before commits that touch those.
- Behaviour claims in `README.md` must match `SKILL.md`.
- `icon.svg` and `icon-light.svg` are traced from supplied artwork. Re-trace
  rather than hand-editing path data.
