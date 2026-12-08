# RFC-0011 — Micrantha instance visual direction

- **Status:** Proposed; not accepted, implemented or released
- **Date:** 2026-12-08
- **Alternatives:** [QART-0011](QART-0011-dubnium-utility-default.md)
- **Tracking:** [#79](https://github.com/hackelia-micrantha/phyllotaxis-community/issues/79), [#87](https://github.com/hackelia-micrantha/phyllotaxis-community/issues/87), [#101](https://github.com/hackelia-micrantha/phyllotaxis-community/issues/101)
- **Decision gate:** Proposed [ADR-0010](ADR-0010-dubnium-utility-default.md) awaits independent review, owner acceptance and landing before implementation; this proposal does not change the currently accepted defaults.

## Outcome and reference

The Micrantha instance's default Utility expression should make the visual character of [Dubnium](https://dubnium.micrantha.com/) natural to express without recurring per-site overrides. Craigslist and the late-1990s web remain inspirations for Phyllotaxis itself: direct, lightweight, content-first, native-affordance-oriented presentation with modern capability. Dubnium is the visual reference for the **Micrantha instance of Phyllotaxis**, not a replacement for that foundation or a new semantic profile. Here, instance means an organization's chosen composition and visual values using supported seams; it is not a new runtime carrier, public API, plugin or host-name-based profile selection. Micrantha's Utility expression should naturally reproduce Dubnium's intentional section rhythm, muted rounded groups and flat dense regions through shared instance-level composition rather than per-site overrides. Other instances need not reproduce Micrantha's appearance. Use the [pinned homepage source](https://github.com/hackelia-micrantha/dubnium-community/blob/f9d7df8d155b2fbf01369b3407253e0680235d7b/site/index.html) for review, not an unversioned screenshot. This source is light-only; a dark equivalent is a candidate, not observed reference behavior. Live rendering and independent visual evaluation are outstanding.

| Reference observation | Proposed Micrantha treatment |
| --- | --- |
| System sans, monospace labels, neutral canvas, recognizable links | Retain Chroma Utility typography and colors |
| Major sections use 2rem block padding | Deliberate major-region separation with existing xl spacing; account for adjacent padding rather than double-counting |
| Repeated content grid uses 1.5rem gaps | Use existing Grid and lg gap; preserve compact internal groups |
| Capability groups use 1.5rem inset and 12px rounding | Qualify a reusable bounded titled-content surface; do not make every block a card |
| Four muted capability colors | Preserve low-chroma differentiation as a design property; the four capability meanings and exact palette remain product-owned pending shared semantic evidence |
| Secondary regions remain flat, status uses an accent edge | Preserve purposeful contrast between grouped and ungrouped content; visible status text and native semantics |
| Action hover translation at most 1px | Retain the accepted interaction-motion bounds |

Do not infer persistent gloss, bevel, shadow or gradient from this reference. They remain optional advisory treatments rather than required defaults.

## Proposed instance rule

Keep the Craigslist-inspired framework baseline in the [visual directive](../architecture/visual-directive.md) and [visual profiles](../architecture/visual-profiles.md). Add the Micrantha-specific direction:

> Micrantha's Utility expression follows Dubnium: clear native affordances, intentional section separation, selective muted and rounded content surfaces, and flat secondary or dense information regions. Space and hierarchy precede additional effects. Minimal document-like compositions remain valid when suited to the task. Both profiles share the same accessibility and semantic floor.

Keep Utility as the implicit profile; Editorial is still selected by the publishing task, not by a desire for decoration. Neither profile is a site brand. Preserve existing scheme carriers and system preference. Do not force light mode to match the reference.

## Layer boundaries and smallest candidate

- **Chroma:** Reuse current v1 values and property names. Do not change their defaults or inspection schema solely for this correction. First qualify the existing surface/text/link/focus roles together; any new semantic tint or radius role needs a specified light/dark mapping, fallback, consumer evidence and explicit version/compatibility disposition before export.
- **Venation:** Existing Container, Grid, Stack and Cluster already express the demonstrated relationships. Compare major sections composed with xl gaps against the reference's adjacent block padding; preserve md/sm defaults and dense layouts. No new section token, gap enum, density carrier, profile prop or automatic global spacing multiplier is proposed for this slice.
- **Lamina:** Keep existing article semantics unchanged unless a specific presentation improvement is supported. A recurring titled group of related information is the bounded surface candidate: caller-owned native section or article when semantically appropriate, visible heading, normal reading order, lg inset, approximately 0.75rem radius, existing surface role as neutral baseline, normal links and no implicit whole-surface click, hover lift, focusability or ARIA role. Use a non-normative native composition first; do not export a generic Card or invent title/heading semantics to gain styling. Review whether existing semantics suffice or a single reusable surface interface is warranted; before stable export, specify that interface, both scheme resolutions, contrast/forced-color behavior, migration and evidence of repeated semantic need. Product-only accent mappings remain local.
- **Cambium and phyllo:** No automated migration, heuristic enforcement or machine contract changes. Inspect any existing flat-first advisory messages for compatibility only after acceptance; do not reinterpret old package behavior.

This is deliberately a contract-direction candidate, not an accepted new component/API specification. If neutral surfaces do not adequately match the reference, demonstrate the mismatch with paired renders before proposing bounded shared tint semantics. Do not claim that a neutral card alone achieves the target.

## Decision reconciliation

| Existing authority | Proposed disposition |
| --- | --- |
| [ADR-0003](ADR-0003-utility-composition-patterns.md) | Preserve the framework baseline and all existing rules; Micrantha's composition direction is a bounded instance-level expression under the existing deviation boundary. No global supersession. |
| [ADR-0008](ADR-0008-dimensional-utility-advisory-guidance.md) | Preserve the historical advisory-only verdict, counterexamples, and all limits on excessive dimensional stacking and false affordance. Instance-level direction is not stable API promotion; gloss/bevel/shadow remain advisory, not stable exports. |
| [SPACE-001](../requirements/spatial-rhythm.md) | Preserve first-class negative space, relationship ownership, compact controls, compatibility, reflow and evidence requirements. Do not use this correction to declare the proposed requirement fulfilled. |
| [RFC-0009](RFC-0009-spatial-rhythm.md) | Keep the opt-in section-role proposal unaccepted. Test the existing scale first; defer any new section token or density interface to the existing consumer evidence and decision gate. |

The earlier flat Dubnium source remains useful as a control. Existing minimal consumers do not become nonconforming or subject to automatic restyling. Upon acceptance, add the Micrantha instance direction to the directive and profile text, preserve the original ADRs with related-decision links, and record the bounded scope in ADR-0010. Until then the old records govern.

## Qualification and acceptance

- Reuse the existing gallery and browser evidence harnesses, retaining static reference vs actual package distinction. Compare the unchanged framework control, pinned Dubnium reference, and a Micrantha instance package-backed candidate with equivalent native content; record exact source identities, screenshots and layout metrics. Do not put unpublished implementation in public CI or the public gallery.
- Compare Utility and Editorial in light/dark at 320, 375, 768 and 1280 CSS px; verify default without profile attributes and explicit Utility equivalence. Include major-section grouping, repeated groups, prose, dense status/table content, keyboard focus and visible link states. Evaluate section spacing separately from insets, and avoid compounded nested gaps.
- Preserve [accessibility](../requirements/accessibility.md), [ADR-0004](ADR-0004-accessibility-capability-floor.md) and [interaction motion](../architecture/interaction-motion.md). Verify text and interactive-state contrast against actual tinted backgrounds, forced colors, reduced motion, reflow, text spacing and text growth; distinguish simulated scaling from real zoom. Missing physical Safari, assistive-technology or human scanability evidence remains outstanding, not passed. Preserve #98 and #63.
- Compare bundle/layout cost using existing [PERF-001](../requirements/performance.md) evidence plans where relevant; no new infrastructure.
- Obtain independent review of the exact contract candidate, including whether the proposed layer seams are sufficient, and an explicit accepted decision before stable implementation. Preserve the actual-consumer gates in #87/#101 and the released-package gallery gate in [#61](https://github.com/hackelia-micrantha/phyllotaxis-community/issues/61); synthetic examples cannot close them.
- Any later implementation must pin the accepted public revision, qualify the exact implementation candidate independently, and maintain release identity. Existing immutable alpha.2 is historical and cannot be rebuilt or modified to contain this change. No release, deployment or consumer migration is authorized by this proposal.

## Exit condition

A reviewed decision identifies which instance-level composition rules apply, which existing interfaces suffice, which surface semantics (if any) require a separately specified public interface, and which qualification gates remain. The desired appearance is delivered only when the actual package candidate is rendered and independently qualified, not when this document is written.
