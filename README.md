# just-enough-engineering

LLMs tend to over-architect by covering edge cases that may never happen.
Under-architecting is no better, as sloppy code fails. This skill weighs each
risk by the probability it materialises and the impact it has if it does. It
then builds only what is just enough to mitigate it.

Defensive machinery is code whose only job is to guard against a failure, such
as a retry, a fallback, a validation, a config flag, or an abstraction built
from one example. High risk earns the machinery, low risk earns a one-line skip
of what was left out.

Based on George Fairbanks's *Just Enough Software Architecture*, which holds
that effort should match the risk of failure. It is an agent skill for any host
that reads SKILL.md, and a DeepSeek Harness bundle.

## Install

DeepSeek Harness:

```sh
dsh plugin --profile web add github:eustin/just-enough-engineering
```

Other hosts: copy `skills/just-enough-engineering/` into the host's skills
root. Use one way per host: a local copy plus the plugin means two same-name
catalog entries, and the local copy wins.

## When it fires

Frontmatter triggers on defensive work — error handling, retry/backoff/timeout,
validation, guards, fallbacks, config flags, one-example interfaces/factories,
compat shims, tests for unreachable behaviour, unmeasured caching — and
mid-edit when one is being added. No tell fires, skill says stop.

## Development

`npm test` runs the bundle smoke test. CI runs it on Node 22 for every push and
PR.

## Docs and license

Detail: [docs/DETAIL.md](https://github.com/eustin/just-enough-engineering/blob/main/docs/DETAIL.md). MIT.
