# QART-0012 — Single-enclosure composition

- **Status:** Alternatives resolved by owner-accepted [ADR-0011](ADR-0011-single-enclosure.md); effective upon qualified landing; exact values remain candidates
- **Date:** 2026-12-08
- **Proposal:** [RFC-0012](RFC-0012-single-enclosure.md)

## Question

How can Phyllotaxis reduce boxes within boxes while retaining useful hierarchy, consistent borders and slightly softer Micrantha instance corners? The owner requests a single decorative enclosure, except actual buttons. [ADR-0010](ADR-0010-dubnium-utility-default.md) favors selective groups and negative space; [ADR-0008](ADR-0008-dimensional-utility-advisory-guidance.md) currently treats excessive stacking as advisory. The [B1–B3 fixtures](../examples/dimensional-utility-boundaries.html) illustrate relevant trade-offs, not independent human validation of a universal rule.

## Alternatives

| Option | Benefit | Cost or disposition |
| --- | --- | --- |
| Retain advisory guidance only | No compatibility change | Does not express the requested rule for future compositions |
| One decorative enclosure, structural nesting allowed | Clear hierarchy; reuse existing primitives | Selected direction; requires contextual visual review and explicit accessibility boundaries |
| Prohibit nested DOM containers or every nested CSS border | Easy mechanical check | Rejected: breaks valid layout, tables, controls and focus; poor proxy for appearance |
| Add new material tokens and generic Card API | Potential reuse | Deferred: no demonstrated insufficiency of existing seams |

Keep the flat-first framework baseline, preserve legitimate peers and separators, and qualify coherent Micrantha-local rounding rather than freeze a new stable scale. [RFC-0012](RFC-0012-single-enclosure.md) specifies the accepted direction, illustrative values and remaining qualification.
