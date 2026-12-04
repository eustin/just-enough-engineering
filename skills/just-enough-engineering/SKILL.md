---
name: just-enough-engineering
description: Use when asked to make code robust, add error handling, handle failures, validate input, retry/backoff/timeout, or add a config flag, option, interface, abstraction, factory, base class or compat shim — and mid-edit when adding one, or writing a plan, design or task list where planned machinery is not an explicit ask. Gates each on probability × impact, prefers a shape that makes the failure unrepresentable, says in one line what was skipped, and never gates machinery the user asked for.
---

# Just enough engineering

## The failure this prevents

An agent adds machinery one defensible piece at a time. A retry here, a
fallback there, a config knob in case someone wants it, an interface because
tests. Each addition is cheap and local. Together they are the most expensive
thing in the codebase: more paths to read, more states to test, more places for
a bug to hide.

The defence is not "write less code". It is that a technique without a named
risk is waste — and waste is not merely time. It has an **opportunity cost**:
the design, test or feature you did not build with that hour, and the cost every
future reader pays to understand machinery that never fires.

The governing principle from Fairbanks' *Just Enough Software Architecture*:

> Architecture efforts should be commensurate with the risk of failure.

where

> risk = perceived probability of failure × perceived impact

*Perceived* matters. You are estimating, not measuring, and the honest move is
to state the estimate rather than dress it up as certainty.

## When a tell fires

Recognition beats recall. You are about to over-engineer when you are about to
write one of these. Find the row, then run the gate.

| Tell | You are about to | Default cheap answer |
|---|---|---|
| Impossible state | validate a value your own code just built; null-check what the type excludes; handle a state the DB constraint forbids | no check; make the type or constraint carry the truth |
| Retrying the local | retry, backoff, timeout or circuit breaker on an in-process call | no retry; let it raise |
| Knob with one call site | config flag, env var, strategy parameter with one value in use | hard-code it; adding a knob is a later commit |
| Interface with one implementation | protocol, ABC, factory, DI container "for testability" | concrete class; fake it only when a test needs the seam |
| Generic before the second case | base class, plugin registry, hooks, `utils` module from one example | wait for the second case; two similar-looking things are not one thing |
| Future-proof field | column, key or parameter nothing writes yet | drop it; migrations and additive schema changes exist |
| Compat shim for a version never released | backwards-compat branch, version check, deprecation path | delete it |
| Fallback the caller catches | `try/except → default` around a call whose caller already handles failure | raise; one place decides what failure means |
| Swallowing at startup | catch, log, continue with partial configuration | fail loudly — continuing often hides corruption |
| Caching before measurement | memoisation, prefetch, pool sizing with no measured hot path | none; measure first, the bottleneck is rarely where you guess |
| Multi-everything | tenant IDs, regions, sharding, locales in a single-user tool | none; add the dimension when the second instance exists |
| Test of an impossible state | test, fixture or mock for behaviour that cannot occur | delete the branch and the test together |
| Verifying what you just wrote | checksum, re-read, re-validate a value produced in the same function | none |

If no tell fires, stop here. Do not run the gate for its own sake.

## The gate

Five questions. They are cheap — answer each in a sentence, not a document.

1. **Scenario.** State the failure as a testable sentence: *when `<precondition>`, `<observable bad thing>` happens.* If you cannot name a precondition and an observable outcome, you have a worry, not a risk. Worries do not earn code.
2. **Probability.** What must be true for this to occur, and is any of it true today? If the precondition requires another part of the system to be broken first, the probability is that part's probability, squared. If no mechanism produces the failure, the answer is zero.
3. **Impact.** What is lost, and can it be recovered? Rank by recoverability: silent wrong answer, then loud failure, then delayed failure, then cosmetic. Silent corruption outranks a crash — a crash tells you; a wrong answer does not.
4. **Cheaper shape.** Could the failure be made *unrepresentable* rather than handled? Parse instead of validate, non-nullable type, database constraint, one chokepoint instead of five guards, fail-fast at boot. This is usually less code than the handler, not more.
5. **Opportunity cost.** What else would this time buy, and what does the next reader pay? If the answer is "another handler nobody asked for", drop it.

Then stop when you can state the scenario, probability, impact and accepted downside without hedging — not when risk reaches zero. It cannot reach zero, and chasing it is how projects spend 1903 to 1953 testing aerodynamics instead of flying.

## The three answers

Not add/skip. Three shapes, and the third is underrated:

- **Drop it.** No handler, no comment, no test. If a reader might ask why it
  is unhandled, the one-liner below is that comment.
- **Handle it locally.** The cheapest correct handling in the smallest scope.
  One `if`, at the boundary where the bad value enters.
- **Hoist it.** Restructure so the case cannot exist: a type that excludes it,
  a constraint that rejects it, one entry point that normalises it. Hoisting
  deletes code paths instead of adding them, which is why it belongs next to
  the other two rather than last.

## The floor probability cannot dismiss

The gate must never become licence to cut corners. These get their handling
regardless of how unlikely they are:

- untrusted input: network, files, LLM output, anything a user types
- authentication, authorisation, and the trust boundary they sit on
- secrets and credentials
- money movement, sends, deletes, migrations — irreversible external effects
- data loss, and silent corruption of stored state
- shared mutable state and concurrency
- anything already in a bug report, log or incident: observed beats hypothesised
- anything that burns an external quota or bill

And the scope guard: **this gate decides how much machinery a requirement gets,
never whether the requirement exists.** If the human asked for it, build it. Gate
the extras, not the ask.

## Say it in one line

The point of the gate is that the decision is visible, not that it is recorded.
Two sentences, used in your reply:

- Adding: `Adding <x> because <scenario>; accepting <cost>.`
- Skipping: `Not handling <x> because it needs <precondition>; if it happens, <symptom>.`

Use the adding line where the decision happens. When several tells fired, a
short list at the end reads best — typically three to six items, the ones a
reader would otherwise mistake for oversights. A list is enough: not a table,
not a file, not a ritual.

## Worked example

Task: load a JSON config file.

The default agent adds defaults for every field, validates each type, falls
back to environment variables, handles a v0 schema, and retries on IOError.
Run the gate on each: the file's absence and malformed JSON are the only
failures with a mechanism and an impact (startup proceeds with wrong config —
silent corruption). The schema version has no second version in existence.
The missing-field default is the worst of them: a typo in a key silently
becomes the default instead of an error.

Result: read, parse, fail with the path and the parse error; required fields
stay required. The fallback, retry, migration and per-field defaults are
dropped, and the one line says so.

## Two ways this skill goes wrong

- **The gate becomes the work.** If the analysis takes longer than the handler
  would, you have inverted the problem — the book calls this Modeling For
  Modeling's Sake. Two minutes and one sentence is the whole exercise.
- **Probability argued past the floor.** "Unlikely" is not a reason to skip
  secrets, corruption, auth or untrusted input. Re-read the floor before using
  this skill to remove something.
