# just-enough-engineering

Agent skill that gates defensive machinery on probability × impact before
writing it, and says in one line what it skipped.

Defensive machinery is code whose only job is to guard against a failure: a
retry, a fallback, a validation, a config flag, an abstraction built from one
example. Probability × impact is the risk estimate the gate uses: how likely
that failure is, times how much it costs when it happens. High risk earns the
machinery, low risk earns a noted skip.

Based on George Fairbanks's *Just Enough Software Architecture*: effort should
match the risk of failure. Also a DeepSeek Harness bundle.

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

`npm test` runs the bundle smoke test. CI runs it on Node 22 and 24 for every
push and PR.

## Docs and license

Detail: [docs/DETAIL.md](https://github.com/eustin/just-enough-engineering/blob/main/docs/DETAIL.md). MIT.
