# L28 attachment 1 — local completed-task baseline test

First obtain the [source bundle](../quality-labs.zip) and follow
[L26 attachment 2's shared offline setup](../lesson26/02-offline-setup.md).
Run from extracted `quality-labs/`. Executable files:
`lab/tests/visual.spec.ts`, `lab/tests/fixtures.ts`, `lab/app/quality/todo.html`,
`lab/app/booking.mjs`; reviewed image:
`lab/tests/visual.spec.ts-snapshots/completed-item-chromium-linux.png`.
The [review attachment](02-baseline-review.md) records fonts, rendering and limits.

Narration alignment: the saved lesson opens hosted TodoMVC, creates `Review order`,
checks a completed row, captures `.todoapp`, and temporarily colors the heading
red. Those hosted steps are an optional independent illustration, **not the local
native run or a required target**. This successor uses `/lesson28` on an OS-assigned
disposable loopback port and a minimal task app (not a TodoMVC clone). It keeps
fixed task data, completed-state checks and component capture, but deliberately
removes the strike-through for its negative instead of changing heading color.
No public demo is accessed or verified by these tests.

```sh
npm test -- lab/tests/visual.spec.ts --workers=1
LAB_QUALITY_SCENARIO=missing-strike npm test -- lab/tests/visual.spec.ts --workers=1
npm test -- lab/tests/visual.spec.ts --workers=1
```

Expected exits on the reference renderer: 0, 1, 0. Test enters `Review order`,
presses Enter, checks `Complete Review order`, and asserts one row, checked toggle,
`.completed` class and visible `Completed` text before capturing `.todoapp`.
No fixed sleeps or dynamic dates/IDs enter the image. The reviewed image shows
a checked checkbox, struck-through task and Completed label in a 420×172 component.

In the recorded negative all behavior assertions pass, but removing the
strike-through changes 93 pixels and fails the screenshot check. Read expected,
actual and diff images: a small difference can remove an important cue. Preserve
them before rerun. Solution: clear the flag, keeping the original CSS and baseline;
rerun without an update flag. Do not replace the baseline with broken appearance.

The narration uses maxDiffPixels0 with default color threshold, and explains that
this is not exact color equality. This local test explicitly sets **both**
maxDiffPixels0 **and threshold0**, a stricter contract. Snapshot creation is also
explicit: normal config `updateSnapshots: 'none'` fails on missing images; it does
not silently create/approve a candidate. See the review attachment before any
intentional baseline update. Screenshots complement behavior assertions; they
prove neither all saved business state nor accessibility conformance.
