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

This is a prompt-only skill. It contains a five-question gate that decides
whether a risk is worth mitigating and whether there is a "cheap" way to
mitigate it. High-stakes areas like auth, secrets and data loss are mandatory
and must be handled regardless of their likelihood.

## Development

`npm test` runs the bundle smoke test. CI runs it on Node 22 for every push and
PR.

## License

MIT.
