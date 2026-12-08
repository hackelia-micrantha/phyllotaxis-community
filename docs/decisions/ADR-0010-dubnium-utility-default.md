# ADR-0010 — Dubnium-referenced default Utility composition

- **Status:** Proposed decision; pending independent review, owner acceptance and landing
- **Date:** 2026-12-08
- **Decision owners:** Phyllotaxis public contract authority
- **Scope:** Default visual composition direction, not a new stable interface or shipped appearance
- **Proposed partial supersession:** [ADR-0003](ADR-0003-utility-composition-patterns.md) and [ADR-0008](ADR-0008-dimensional-utility-advisory-guidance.md), only as specified below
- **Proposal:** [RFC-0011](RFC-0011-dubnium-utility-default.md); alternatives in [QART-0011](QART-0011-dubnium-utility-default.md)

## Context

The current [Dubnium reference source](https://github.com/hackelia-micrantha/dubnium-community/blob/f9d7df8d155b2fbf01369b3407253e0680235d7b/site/index.html) demonstrates intentional major-section rhythm, selective muted rounded capability groups, flat secondary regions and familiar links. It differs from the historical flat Dubnium control used for ADR-0008; both observations remain valid for their respective revisions. The source is light-only; no dark visual equivalence or independent human visual approval has been demonstrated.

## Proposed decision

Upon acceptance and landing, Utility remains the implicit, task-oriented profile. Its default composition direction is the Dubnium-referenced rule in the [visual directive](../architecture/visual-directive.md): clear native affordances, intentional section separation, selective muted and rounded content surfaces, and flat secondary or dense information regions. Space and hierarchy precede additional effects. Minimal document-like compositions remain valid; do not require a card for every region. Editorial remains a distinct content-purpose profile, not a cosmetic variant.

1. **Composition before token expansion.** Retain current Chroma v1 values, role names, inspection schema and profile/scheme carriers. Use existing Venation Container, Stack, Grid and Cluster semantics. Compare major-region xl separation (including adjacent padding) and lg peer gaps with the reference; preserve existing compact internal gaps, dense layouts and primitive defaults.
2. **Selective grouping, not decorative wrappers.** Evaluate native titled groups with lg inset, approximately 0.75rem radius, existing neutral surface role, visible heading and normal links. Static content must not acquire a clickable appearance, movement, focusability or invented ARIA roles. This is a composition candidate, not a stable component, CSS selector, token or prop contract.
3. **Muted differentiation is a design objective.** Exact product palette/meaning mappings stay consumer-owned. A neutral group alone is not proof of visual equivalence. If paired reference comparisons show a missing shared semantic tint or grouping interface, obtain an explicitly specified and reviewed versioned contract with repeated semantic evidence, both scheme mappings, fallback, contrast, forced-colors and migration before stable export. No generic Card, profile or density carrier is accepted here.
4. **Preserve capability and interaction authority.** [ADR-0004](ADR-0004-accessibility-capability-floor.md), [accessibility requirements](../requirements/accessibility.md), [ADR-0005](ADR-0005-interaction-motion.md) and [interaction motion](../architecture/interaction-motion.md) remain governing. Gloss, bevel, elevation and gradient remain optional advisory treatments, not required defaults.
5. **No automatic migration.** Existing flat Utility consumers remain conforming; no Cambium rewrite, CLI enforcement, stable schema change, global style override or release follows from this decision alone.

## Supersession boundary

Upon acceptance, replace only ADR-0003 rules 1–2's preferential flat-only/shared-separator treatment where purposeful bounded groups and section space better communicate hierarchy. Preserve the remaining rules, compatibility, evidence and native semantics. ADR-0008 rule 1's flat-first preference and statements retaining that preference are superseded only for the new composition direction; its advisory-only status, rules 2–8, descriptive treatment names, prior evidence, unsupported observations and lack of human sign-off remain unchanged. Historical records retain their original wording and verdicts with explicit successor links. No prior experiment is retroactively certified.

[SPACE-001](../requirements/spatial-rhythm.md) and [RFC-0009](RFC-0009-spatial-rhythm.md) remain proposed. This decision promotes intentional separation using existing scale and composition, not the proposed section role, new density API or closure of actual-consumer evidence gates. ADR-0009's authored-text boundary is unaffected.

## Consequences and qualification

The direction reduces pressure to duplicate site-specific CSS while retaining existing stable interfaces. It does not yet prove that those interfaces are sufficient; a missing shared surface seam remains a decision gate. Reuse existing gallery and built-package verification; compare control, pinned reference and package candidate with equivalent semantics at 320/375/768/1280 CSS px, Utility/Editorial, automatic and explicit schemes, dense status and prose, keyboard/focus, text growth, real zoom where supported, forced colors, reduced motion, contrast against actual surfaces, and bundle/layout cost. Keep source observations, static fixtures, private package evidence, released package gallery and actual consumer evidence distinct.

The complete RFC-0011 qualification criteria remain required. Preserve [#63](https://github.com/hackelia-micrantha/phyllotaxis-community/issues/63), [#98](https://github.com/hackelia-micrantha/phyllotaxis-community/issues/98), [#79](https://github.com/hackelia-micrantha/phyllotaxis-community/issues/79), [#87](https://github.com/hackelia-micrantha/phyllotaxis-community/issues/87), [#101](https://github.com/hackelia-micrantha/phyllotaxis-community/issues/101) and [#61](https://github.com/hackelia-micrantha/phyllotaxis-community/issues/61) evidence boundaries. Unsupported physical Safari, real zoom and assistive-technology observations are not passed. No publication of unreleased implementation in public CI. The historical immutable alpha.2 is unchanged.

## Activation and acceptance boundary

This draft proposes a durable composition decision. The revised directive and profile text in this candidate describe the target upon acceptance; the accepted main contract governs until an independently reviewed owner-approved successor is landed. Implementation requires separate authority, the immutable accepted public revision and any necessary separately reviewed interface contract. Independent exact-head implementation qualification, consumer review, merge, package publication and deployment remain separate gates. No implementation, merge, package publication or deployment is authorized by preparing this ADR.
