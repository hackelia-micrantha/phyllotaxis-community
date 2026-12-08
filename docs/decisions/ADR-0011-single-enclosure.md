# ADR-0011 — Single-enclosure composition

- **Status:** Draft decision; not accepted or effective
- **Date:** 2026-12-08
- **Decision owner:** Phyllotaxis public contract authority
- **Scope:** Prospective composition review across profiles; Micrantha instance value refinement
- **Refines (on acceptance):** ADR-0003, ADR-0008 and ADR-0010; no wholesale supersession
- **Proposal:** [RFC-0012](RFC-0012-single-enclosure.md); [QART-0012](QART-0012-single-enclosure.md)

## Proposed decision

Accept the [single-enclosure rule in the visual directive](../architecture/visual-directive.md#single-enclosure-composition) for new and materially revised compositions across Utility and Editorial. Allow at most one decorative visual enclosure per content ancestor path; structural nesting, independently justified peer regions and shared separators remain permitted. Actual buttons and necessary functional control, focus and state boundaries retain their affordances. Use space and semantic hierarchy before redundant decoration.

Require consistent ordinary decorative border treatment across profiles as specified in the visual directive. For the Micrantha instance, qualify a coherent softer radius scale and ordinary border values using RFC-0012's illustrative values. Exact values require paired visual acceptance; do not add stable tokens, components or runtime carriers. Preserve the flat-first framework baseline and existing valid consumers without compulsory migration.

## Consequences and authority

The proposal makes redundant decorative nesting a composition-review defect, rather than relying solely on ADR-0008's historical advisory counterexample. It does not turn subjective visual observations into machine conformance or rewrite historical evidence. Preserve [ADR-0004](ADR-0004-accessibility-capability-floor.md), [ADR-0005](ADR-0005-interaction-motion.md), and all prior human, physical-device and actual-consumer evidence gates.

Before landing, require independent exact-head review, documentation CI and owner acceptance; update this status and the related directive/index consistently as part of qualified adoption. Until then the existing accepted direction governs. Subsequent implementation, candidate visual acceptance, merge, package publication and deployment require their own authority. No release identity or package behavior is changed by this draft.
