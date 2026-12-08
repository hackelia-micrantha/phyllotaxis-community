# ADR-0010 — Micrantha instance visual direction

- **Status:** Accepted by the owner on 2026-12-08 — instance composition direction only; effective upon qualified landing
- **Date:** 2026-12-08
- **Decision owners:** Phyllotaxis public contract authority
- **Scope:** Micrantha instance composition direction; no framework-wide default change, new stable interface or shipped appearance
- **Supersedes:** None; [ADR-0003](ADR-0003-utility-composition-patterns.md) and [ADR-0008](ADR-0008-dimensional-utility-advisory-guidance.md) remain governing
- **Proposal:** [RFC-0011](RFC-0011-dubnium-utility-default.md); alternatives in [QART-0011](QART-0011-dubnium-utility-default.md)

**Related owner-accepted refinement (2026-12-08; effective upon qualified landing):** [ADR-0011](ADR-0011-single-enclosure.md) and [RFC-0012](RFC-0012-single-enclosure.md) distinguish visual enclosures from structural nesting and require consistent ordinary decorative borders. The historical decision and its evidence are preserved; the refinement governs new or materially revised compositions only after qualified landing.

## Context

One useful [Dubnium example](https://github.com/hackelia-micrantha/dubnium-community/blob/f9d7df8d155b2fbf01369b3407253e0680235d7b/site/index.html) demonstrates intentional major-section rhythm, selective muted rounded capability groups, flat secondary regions and familiar links. It differs from the historical flat Dubnium control used for ADR-0008; both observations remain valid for their respective revisions. The source is light-only; no dark visual equivalence or independent human visual approval has been demonstrated. [QART-0011](QART-0011-dubnium-utility-default.md#evidence-and-changed-assumption) also records Digitalis, Envuscator and CONTENTPKG source evidence. The examples have complementary strengths and limitations; none is normative.

## Decision

Utility remains the implicit, task-oriented profile. Craigslist and the late-1990s web remain inspirations for Phyllotaxis: direct, lightweight, content-first presentation and native affordances with modern capability. The **Micrantha instance of Phyllotaxis** has an evolving visual identity informed by successful aspects of Dubnium, Digitalis, Envuscator and CONTENTPKG. No example is canonical, perfect or a conformance target. Favor intentional negative space, restrained low-chroma surfaces, selective dimensional treatments, clear hierarchy and restrained interaction when they benefit the content or task. Exact site colors, dimensions and compositions are evidence, not requirements. An instance means organizational composition and visual values using supported seams, not a new runtime carrier, public API, plugin or host-name-based profile selection. Prefer coherent instance-level composition to unnecessary per-site overrides; other instances need not reproduce Micrantha's appearance.

The [visual directive](../architecture/visual-directive.md) retains the framework baseline. Minimal document-like compositions remain valid; do not require a card for every region. Editorial remains a distinct content-purpose profile, not a cosmetic variant.

1. **Composition before token expansion.** Retain current Chroma v1 values, role names, inspection schema and profile/scheme carriers. Use existing Venation Container, Stack, Grid and Cluster semantics. Evaluate major-region xl separation (including adjacent padding) and lg peer gaps against the intended hierarchy, informed by observed examples; preserve existing compact internal gaps, dense layouts and primitive defaults.
2. **Selective grouping, not decorative wrappers.** Evaluate native titled groups with lg inset, approximately 0.75rem radius, existing neutral surface role, visible heading and normal links. Static content must not acquire a clickable appearance, movement, focusability or invented ARIA roles. This is a composition candidate, not a stable component, CSS selector, token or prop contract.
3. **Muted differentiation is a design objective.** Exact product palette/meaning mappings stay consumer-owned. A neutral group alone is not proof of successful composition. If paired comparisons demonstrate a missing shared semantic tint or grouping interface, obtain an explicitly specified and reviewed versioned contract with repeated semantic evidence, both scheme mappings, fallback, contrast, forced-colors and migration before stable export. No generic Card, profile or density carrier is accepted here.
4. **Preserve capability and interaction authority.** [ADR-0004](ADR-0004-accessibility-capability-floor.md), [accessibility requirements](../requirements/accessibility.md), [ADR-0005](ADR-0005-interaction-motion.md) and [interaction motion](../architecture/interaction-motion.md) remain governing. Gloss, bevel, elevation and gradient remain optional advisory treatments, not required defaults.
5. **No automatic migration.** Existing flat Utility consumers remain conforming; no Cambium rewrite, CLI enforcement, stable schema change, global style override or release follows from this decision alone.

## Authority boundary

ADR-0003 and ADR-0008 retain their original framework guidance, advisory status, rules, compatibility and evidence. Micrantha's instance expression uses the existing product/semantic deviation boundary, not a blanket change to Utility's framework baseline. Historical records retain original wording and verdicts with related-decision links. No prior experiment is retroactively certified, and no stable material API is accepted.

[SPACE-001](../requirements/spatial-rhythm.md) and [RFC-0009](RFC-0009-spatial-rhythm.md) remain proposed. This decision promotes intentional separation using existing scale and composition, not the proposed section role, new density API or closure of actual-consumer evidence gates. ADR-0009's authored-text boundary is unaffected.

## Consequences and qualification

The direction reduces pressure to duplicate site-specific CSS while retaining existing stable interfaces. It does not yet prove that those interfaces are sufficient; a missing shared surface seam remains a decision gate. Reuse existing gallery and built-package verification; compare unchanged framework control, representative pinned examples (including Dubnium and CONTENTPKG) and Micrantha instance package candidate with equivalent semantics at 320/375/768/1280 CSS px, Utility/Editorial, automatic and explicit schemes, dense status and prose, keyboard/focus, text growth, real zoom where supported, forced colors, reduced motion, contrast against actual surfaces, and bundle/layout cost. Keep source observations, static fixtures, private package evidence, released package gallery and actual consumer evidence distinct.

The complete RFC-0011 qualification criteria remain required. Preserve [#63](https://github.com/hackelia-micrantha/phyllotaxis-community/issues/63), [#98](https://github.com/hackelia-micrantha/phyllotaxis-community/issues/98), [#79](https://github.com/hackelia-micrantha/phyllotaxis-community/issues/79), [#87](https://github.com/hackelia-micrantha/phyllotaxis-community/issues/87), [#101](https://github.com/hackelia-micrantha/phyllotaxis-community/issues/101) and [#61](https://github.com/hackelia-micrantha/phyllotaxis-community/issues/61) evidence boundaries. Unsupported physical Safari, real zoom and assistive-technology observations are not passed. No publication of unreleased implementation in public CI. The historical immutable alpha.2 is unchanged.

## Activation and acceptance boundary

The owner accepts the evidence-informed Micrantha instance composition direction recorded in this ADR. This acceptance is limited to the direction, not the proposed illustrative values, visual outcome, or a new stable interface. The accepted framework baseline remains unchanged. The instance guidance becomes effective only when the independently qualified decision lands on main; no draft or unmerged revision is an implementation authority. Implementation requires separate authority, the immutable accepted public revision and any necessary separately reviewed interface contract. Independent exact-head implementation qualification, consumer review, merge, package publication and deployment remain separate gates. Owner acceptance of this direction does not authorize merge, implementation, package publication or deployment.
