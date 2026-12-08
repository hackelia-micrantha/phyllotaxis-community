# QART-0011 — Micrantha instance visual direction

- **Status:** Resolved into proposed [RFC-0011](RFC-0011-dubnium-utility-default.md); not accepted as a contract
- **Date:** 2026-12-08
- **Tracking:** [Spatial rhythm #79](https://github.com/hackelia-micrantha/phyllotaxis-community/issues/79)

## Question

How should the Micrantha instance's default Utility expression follow the current Dubnium homepage while preserving Phyllotaxis's Craigslist-inspired foundation and reusable semantic interfaces?

Craigslist and the late-1990s web remain inspirations for Phyllotaxis itself: direct, lightweight, content-first, native-affordance-oriented presentation with modern capability. Dubnium is the visual reference for the **Micrantha instance of Phyllotaxis**, not a replacement for that foundation or a new semantic profile. Here, instance means an organization's chosen composition and visual values using supported seams; it is not a new runtime carrier, public API, plugin or host-name-based profile selection. Micrantha's Utility expression should naturally reproduce Dubnium's intentional section rhythm, muted rounded groups and flat dense regions through shared instance-level composition rather than per-site overrides. Other instances need not reproduce Micrantha's appearance.

## Evidence and changed assumption

The [current reference source](https://github.com/hackelia-micrantha/dubnium-community/blob/f9d7df8d155b2fbf01369b3407253e0680235d7b/site/index.html) is pinned at `f9d7df8d155b2fbf01369b3407253e0680235d7b` (HTML blob `6895c960be9c862da7bd71e645623d98e8727314`). It differs materially from the historical flat Dubnium control pinned by QART-0008. Preserve that historical observation; do not reinterpret it as the current reference. The current source's 36 locally declared Phyllotaxis roles match the light Utility values listed in the public Chroma contract. The differentiating evidence is composition, not a wholesale replacement of the base palette or scale.

## Alternatives

1. Keep all presentation per-site: least contract change, but repeated local CSS defeats a coherent Micrantha instance.
2. Define Micrantha's instance-level direction using existing profile, scale and primitive seams; qualify only missing shared semantics when independently justified: recommended. Keep the framework baseline intact.
3. Introduce a Dubnium/material profile: rejected because visual profiles follow content/task, not host or ornament.
4. Add a general palette, density scale, Card API and effects catalog: rejected as disproportionate; changes multiple stable contracts without demonstrated need.

The direction is owner-selected; exact shared surface interface and visual/accessibility qualification remain open. RFC-0011 narrows the next decision. The existing ADRs continue to govern until a reviewed successor is accepted.
