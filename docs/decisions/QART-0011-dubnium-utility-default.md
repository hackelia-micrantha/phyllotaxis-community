# QART-0011 — Dubnium-referenced Utility default

- **Status:** Resolved into proposed [RFC-0011](RFC-0011-dubnium-utility-default.md); not accepted as a contract
- **Date:** 2026-12-08
- **Tracking:** [Spatial rhythm #79](https://github.com/hackelia-micrantha/phyllotaxis-community/issues/79)

## Question

How should the default Utility presentation express the visual character of the current Dubnium homepage without confusing product identity with reusable UI semantics or breaking existing consumers?

## Evidence and changed assumption

The [current reference source](https://github.com/hackelia-micrantha/dubnium-community/blob/f9d7df8d155b2fbf01369b3407253e0680235d7b/site/index.html) is pinned at `f9d7df8d155b2fbf01369b3407253e0680235d7b` (HTML blob `6895c960be9c862da7bd71e645623d98e8727314`). It differs materially from the historical flat Dubnium control pinned by QART-0008. Preserve that historical observation; do not reinterpret it as the current reference. The current source's 36 locally declared Phyllotaxis roles match the light Utility values listed in the public Chroma contract. The differentiating evidence is composition, not a wholesale replacement of the base palette or scale.

## Alternatives

1. Keep all presentation local: least contract change, but repeated local CSS defeats the intended shared default.
2. Revise Utility composition guidance, reuse the current scale and primitives, and qualify only the missing reusable surface semantics: recommended.
3. Introduce a Dubnium/material profile: rejected because visual profiles follow content/task, not host or ornament.
4. Add a general palette, density scale, Card API and effects catalog: rejected as disproportionate; changes multiple stable contracts without demonstrated need.

The direction is owner-selected; exact shared surface interface and visual/accessibility qualification remain open. RFC-0011 narrows the next decision. The existing ADRs continue to govern until a reviewed successor is accepted.
