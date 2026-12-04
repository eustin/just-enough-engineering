# just-enough-engineering

LLMs tend to over-architect by covering edge cases that may never happen.
Under-architecting is no better, as sloppy code fails. This skill weighs each
risk by the probability it materialises and the impact it has if it does. It
then builds only what is just enough to mitigate it.

This is an agent skill based on George Fairbanks's *Just Enough Software
Architecture*. It works with any host that reads a `SKILL.md`. It is also a
DeepSeek Harness bundle.

## Install

Any host that reads a `SKILL.md` copies the skill directory into its skills
root.

```sh
git clone --depth 1 https://github.com/eustin/just-enough-engineering.git
mkdir -p ~/.agents/skills
cp -R just-enough-engineering/skills/just-enough-engineering ~/.agents/skills/
```

DeepSeek Harness installs it as a bundle.

```sh
dsh plugin --profile web add github:eustin/just-enough-engineering
```

## When it fires

Frontmatter triggers on defensive work — error handling, retry/backoff/timeout,
validation, guards, fallbacks, config flags, one-example interfaces/factories,
compat shims, tests for unreachable behaviour, unmeasured caching — and
mid-edit when one is being added. No tell fires, skill says stop.

## How it works

The skill is prompt-only. It adds no tool, no hook, no runtime enforcement.

- A table of tells names the moment over-engineering starts, with a cheap
  default answer for each.
- A five-question gate asks for a testable failure scenario, a probability, an
  impact ranked by recoverability, a cheaper shape, and the opportunity cost.
- Three answers are allowed: drop it, handle it locally, or hoist the case so it
  cannot exist.
- A floor lists what the gate may never dismiss: untrusted input, auth, secrets,
  irreversible external effects, data loss, concurrency, observed incidents.
- The decision surfaces in the reply as one line, so a skipped handler is
  visible rather than mistaken for an oversight.

The gate decides how much machinery a requirement gets. It never decides whether
a requirement the human asked for exists.

## Development

`npm test` runs the bundle smoke test. CI runs it on Node 22 for every push and
PR.

## License

MIT.
