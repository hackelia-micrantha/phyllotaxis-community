# RFC-0012 — Single-enclosure composition and consistent borders

- **Status:** Design direction accepted by the owner in [ADR-0011](ADR-0011-single-enclosure.md); effective upon qualified landing; exact values remain candidates; not implemented
- **Date:** 2026-12-08
- **Alternatives:** [QART-0012](QART-0012-single-enclosure.md)
- **Decision:** [ADR-0011](ADR-0011-single-enclosure.md)

## Outcome

Adopt the shared composition rule in the [visual directive](../architecture/visual-directive.md#single-enclosure-composition) with consistent ordinary decorative borders across profiles and more rounded visual treatment for the Micrantha instance. The rule is about perceived enclosure depth, not DOM nesting, and applies to new or materially revised compositions after qualified landing. Neither profile must use cards.

| Composition | Review disposition |
| --- | --- |
| Flat page, borderless nested stacks and sections | Valid |
| One card with borderless interior sections | Valid |
| Adjacent independently justified peer cards | Valid |
| Card inside card, inset decorative fill or second enclosing shadow | Reject redundant enclosure |
| Shared table/grid separators, heading accent edge | Valid if not a second enclosure |
| Actual button, essential control boundary or focus ring inside card | Preserve functional affordance |

Do not evade the rule by replacing a border with an equivalent bounded fill, shadow, or bevel. One surface may combine restrained treatments. Review the rendered hierarchy, not arbitrary selector counts.

## Micrantha value candidates

These values are illustrative local composition values, to be compared with the current instance and adjusted on evidence before visual acceptance. They do not replace the accepted Chroma v1 defaults or extend its inspection surface.

| Role | Candidate |
| --- | --- |
| Ordinary decorative border | 1 CSS px solid, existing scheme-aware `--phyllotaxis-color-border` |
| Buttons and inputs | 0.5rem radius |
| Content panel | 0.75rem radius |
| Large bounded surface | 1rem radius |
| Genuine pill-shaped item | Fully rounded where semantically appropriate |

The panel value retains ADR-0010's illustrative 0.75rem; softer treatment is evaluated relative to current consumer corners rather than claimed as a measured increase everywhere. Use a consistent role mapping within the instance. Do not force the ordinary border color or width on controls/states where contrast or focus requires a different treatment. Existing state and accessibility requirements govern.

Chroma owns existing values and scheme resolution; Venation owns relationships and spacing; Lamina owns semantic component presentation. Use native semantics and existing seams first, with local instance CSS as needed. Cambium diagnostics remain advisory; no new API, component, token, profile, density carrier, migration, inspection schema or enforcement is proposed.

## Compatibility and decision reconciliation

- [ADR-0003](ADR-0003-utility-composition-patterns.md): retain flat-first Utility, shared separators and compact bounded introductions. Refine prospective composition review, not historical conformance or stable interfaces.
- [ADR-0008](ADR-0008-dimensional-utility-advisory-guidance.md): preserve its advisory verdict, evidence and optional material treatments. The new prospective single-enclosure rule is an explicit refinement; no retrospective reinterpretation of B2 or independent human evidence.
- [ADR-0010](ADR-0010-dubnium-utility-default.md): retain the instance/profile distinction, selective grouping, existing seams and all qualification limits. Refine enclosure depth and consistent local values; do not require dimensional styling.
- [SPACE-001](../requirements/spatial-rhythm.md) remains proposed; no new spacing role or density API.
- Existing accepted consumers are not automatically restyled or declared nonconforming. No release candidate, historical package identity, distribution contract or deployment changes.

## Qualification

Reuse the [existing B1–B3 fixture and evaluation plan](../architecture/dimensional-utility-fixtures.md) and RFC-0011's paired instance/control qualification rather than create a new harness. Keep identical semantic content, reading order, actions and status in paired nested and flattened variants. Retain the original negative fixture and historical evidence.

- Compare flat control, negative nested specimen and single-enclosure candidate, including peer cards, dense shared-border grids, native controls and editorial content.
- Inspect actual rendered border widths/styles and corner consistency; verify that removing chrome does not erase semantic relationships or actionable affordances.
- Cover 320/375/768/1280 CSS px, Utility/Editorial, light/dark and automatic scheme behavior; verify keyboard/focus, actual-surface contrast, forced colors, reduced motion, text growth/reflow and target behavior under the [accessibility floor](../requirements/accessibility.md).
- Record unsupported real zoom/text-only resize, physical Safari and assistive-technology conditions honestly; preserve existing independent human hierarchy review [#63](https://github.com/hackelia-micrantha/phyllotaxis-community/issues/63), Safari [#76](https://github.com/hackelia-micrantha/phyllotaxis-community/issues/76), text growth [#98](https://github.com/hackelia-micrantha/phyllotaxis-community/issues/98) and actual-consumer [#87](https://github.com/hackelia-micrantha/phyllotaxis-community/issues/87)/[#101](https://github.com/hackelia-micrantha/phyllotaxis-community/issues/101) evidence gates.
- Record paired visual evidence and any CSS/bundle/layout cost using existing mechanisms. Automated checks do not prove human visual preference or integrated WCAG conformance.

The accountable owner accepted the direction, not the exact illustrative values, on 2026-12-08. Qualified landing still requires exact-head documentation CI, independent review and separate merge authority. Implementation requires separate authority and accepted immutable contract identity. Visual/consumer acceptance, merge, release and deployment remain separate.
