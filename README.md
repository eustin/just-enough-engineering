# just-enough-engineering

An agent skill that stops over-engineering before it is written: when a task
asks for robustness, it gates each piece of defensive machinery on
**probability times impact** and says in one line what it skipped.

The same directory is a [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)
bundle (one `dsh plugin add` installs it) and a plain directory-form skill
(any host that reads `<skills root>/<name>/SKILL.md`).

## The problem

An agent adds machinery one defensible piece at a time: a retry here, a fallback
there, a config knob in case someone wants it, an interface because tests. Each
addition is cheap and local. Together they are the most expensive thing in the
codebase: more paths to read, more states to test, more places for a bug to hide.

## What it does

- Names the moment over-engineering starts: a table of tells, each with a cheap
  default answer.
- Runs a five-question gate: testable failure scenario, probability, impact,
  cheaper shape that makes the failure unrepresentable, opportunity cost.
- Allows three answers: drop it, handle it locally, or hoist the case so it
  cannot exist.
- Keeps a floor the gate may never dismiss: untrusted input, auth, secrets,
  irreversible external effects, data loss, concurrency, observed incidents.
- Reports the decision in one line, so a skipped handler is visible instead of
  looking like an oversight.

The gate decides how much machinery a requirement gets. It never decides whether
a requirement the human asked for exists.

## Install

### DeepSeek Harness

From GitHub:

```sh
dsh plugin --profile web add github:eustin/just-enough-engineering
```

From npm, once published:

```sh
dsh plugin --profile web add just-enough-engineering
```

No build step and no dependencies. The skill appears in the catalog; start a new
session if the current one does not pick it up.

### Any other agent host

The skill is `skills/just-enough-engineering/` and is host-neutral:

```sh
git clone --depth 1 https://github.com/eustin/just-enough-engineering.git
mkdir -p ~/.agents/skills
cp -R just-enough-engineering/skills/just-enough-engineering ~/.agents/skills/
```

Install one way per host. A local copy and the plugin both present means the
catalog has two same-name entries, and the local copy wins.

## When it fires

The frontmatter description triggers on defensive work: error handling or a
retry, backoff, timeout or circuit breaker; validation or a guard; a fallback or
startup catch; a config flag, env var or strategy parameter with one call site;
an interface, ABC, factory, DI container, base class or plugin registry built
from one example; an optional parameter nobody passes, compat shim or unused
field; a test for behaviour that cannot occur; caching or prefetch with no
measured hot path. It also fires mid-edit when one of those is being added.

If no tell fires, the skill says to stop and not run the gate for its own sake.

## What it is not

- Not enforcement. It is instruction text; nothing hooks the agent loop.
- Not a style guide. It does not decide naming, structure or formatting.
- Not anti-robustness. The floor list overrides the gate; the gate only removes
  machinery that no named risk asks for.

## Layout

```text
just-enough-engineering/
├── index.js                        DSH bundle: registers the skill, parses SKILL.md frontmatter
├── cordis.patch.yml                DSH bundle layer: one insert row
├── skills/just-enough-engineering/ SKILL.md, the skill body and the only source of truth
├── locale/en.json                  display title, description and detail document
├── docs/DETAIL.md                  bundle detail page
├── icon.svg                        original icon
├── test/smoke.mjs                  registration and manifest contract
└── .github/workflows/ci.yml        npm test on Node 22 and 24
```

## Verification

```sh
npm test
```

Covers: exactly one skill registers with a kebab-case name and a description
under the 500-character catalog cap; the resource base points at a real
`SKILL.md`; the manifest patch and exported files exist; the locale detail
document exists; the icon is complete SVG.

Not verified: loading the skill inside an installed DSH profile. That check
belongs to the first release, not to this file.

## License

MIT. The governing principle - architecture effort should be commensurate with
the risk of failure - comes from George Fairbanks, *Just Enough Software
Architecture*; the skill text is original.
