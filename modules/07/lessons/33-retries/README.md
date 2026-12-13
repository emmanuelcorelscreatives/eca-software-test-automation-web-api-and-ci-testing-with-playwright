# 33. Retries

[Course index](../../../../README.md)

## Learning objective

Configure retries for diagnosis and classify a test whose initial and retried outcomes differ.

## Materials

- [retry-diagnostic.spec.ts](resources/01-retry-diagnostic.spec.ts.txt) — Provide the isolated, deliberately controlled tests used to practice reading retry classifications.
- [retry-observation.txt](resources/02-retry-observation.txt) — Record attempt-level evidence and the resulting classification without guessing at a cause.

## Connected local diagnosis route

[Offline L32–L37 companion](../../../../practice/stage6/README.md) supplies an
isolated configuration, explicit deliberate-failure selections, local inputs,
solutions and expected outcomes. It uses one command-owned loopback backend for
booking workers; original downloads remain unchanged separate examples. Preserve
full source/archive semantics; binary delivery requires later ROOT review.

## Check your understanding

Learners can use retry behavior as a signal without allowing it to conceal unreliable tests.

## Next lesson

Next, learners will capture traces, screenshots, and logs at useful failure points.
