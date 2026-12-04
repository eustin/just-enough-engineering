# just-enough-engineering

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="icon-light.svg">
    <source media="(prefers-color-scheme: light)" srcset="icon.svg">
    <img src="icon.svg" width="112" height="112" alt="Just enough engineering">
  </picture>
</p>

LLMs tend to over-architect by covering edge cases that may never occur.
Under-architecting is no better. Sloppy code fails. This skill weighs each
risk by the probability it materialises and the impact it has if it does. It
then builds only what is just enough to mitigate it.

This is an agent skill based on George Fairbanks's *Just Enough Software
Architecture*. It works with any host that reads a `SKILL.md`. It is also a
DeepSeek Harness bundle.

## Install

Any host with agent-skill support installs it with the Skills CLI.

```sh
npx skills add eustin/just-enough-engineering
```

Or copy the directory into a skills root by hand.

```sh
git clone --depth 1 https://github.com/eustin/just-enough-engineering.git
mkdir -p ~/.agents/skills
cp -R just-enough-engineering/skills/just-enough-engineering ~/.agents/skills/
```

DeepSeek Harness installs it as a bundle.

```sh
dsh plugin --profile <profile> add github:eustin/just-enough-engineering
```

## When it fires

This skill fires on error handling, retries, validation, fallbacks, config flags
and interfaces built from a single implementation. It also fires mid-edit when
one of those is being added, and when a plan starts adding machinery nobody
asked for.

## How it works

This is a prompt-only skill. It contains a five-question gate that decides
whether a risk is worth mitigating and whether there is a "cheap" way to
mitigate it. High-stakes areas like auth, secrets and data loss are mandatory
and handled regardless of their likelihood.

## Development

`npm test` runs the bundle smoke test. CI runs it on Node 22 for every push and
PR.

## License

MIT.
