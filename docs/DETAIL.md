## What it does

An agent adds machinery one defensible piece at a time: a retry here, a fallback
there, a config knob in case someone wants it, an interface because tests. Each
addition is cheap and local. Together they are the most expensive thing in a
codebase: more paths to read, more states to test, more places for a bug to hide.

This skill makes the model gate each addition on **probability times impact**
before writing it, prefer a shape that makes the failure unrepresentable, and
state in one line what it skipped and why.

It fires when the task looks like robustness work - error handling, retries,
timeouts, validation, config flags, abstractions, compat shims - and mid-edit
when one of those is being added without being asked for.

## How it works

The skill is prompt-only. It adds no tool, no hook, no runtime enforcement.

1. A table of tells names the moment over-engineering starts, with a cheap
   default answer for each.
2. A five-question gate asks for a testable failure scenario, a probability, an
   impact ranked by recoverability, a cheaper shape, and the opportunity cost.
3. Three answers are allowed: drop it, handle it locally, or hoist the case so
   it cannot exist.
4. A floor lists what the gate may never dismiss: untrusted input, auth,
   secrets, irreversible external effects, data loss, concurrency, observed
   incidents.
5. The decision surfaces in the reply as one line, so a skipped handler is
   visible rather than mistaken for an oversight.

The gate decides how much machinery a requirement gets. It never decides whether
a requirement the human asked for exists.

## Limitations

- It is instruction text, not a linter. Nothing enforces it.
- The skill fires on description matching, so a model may apply it late or not
  at all; the skill is model-invocable and user-invocable.
- Its advice assumes a codebase where failure modes can be named. In exploratory
  or throwaway code, the gate mostly answers "drop it".

## Attribution

The governing principle - architecture effort should be commensurate with the
risk of failure - comes from George Fairbanks, *Just Enough Software Architecture*.
The skill text is original.
