# Phyllotaxis visual directive

Status: **Proposed replacement under [ADR-0010](../decisions/ADR-0010-dubnium-utility-default.md); current accepted main directive governs until acceptance and landing.**

## Goal

Phyllotaxis should default to the visual character of [Dubnium](https://dubnium.micrantha.com/), using the [pinned reference](https://github.com/hackelia-micrantha/dubnium-community/blob/f9d7df8d155b2fbf01369b3407253e0680235d7b/site/index.html) as evidence of intentional space, selective muted surfaces and direct native affordances, not site-specific branding.

This default is the **Utility** visual profile. Phyllotaxis may also define bounded purpose-specific profiles, beginning with **Editorial** for genuine long-form/media surfaces. See [`visual-profiles.md`](visual-profiles.md).

The governing Utility rule is:

> **Utility is the default, Dubnium-referenced, content-first visual character: clear native affordances, intentional section separation, selective muted and rounded content surfaces, and flat secondary or dense information regions. Use space and hierarchy before additional effects. Minimal document-like compositions remain valid when suited to the task. Utility and Editorial share the same accessibility and semantic floor.**

Retain modern semantics, accessibility, responsiveness, security and interaction quality.

The existence of Editorial does not turn visual profile choice into arbitrary theming. Utility remains the default; a richer profile requires a concrete content/task reason.

## Default visual character

For Utility, prefer:

- system and browser-native typography;
- obvious text links and familiar browser affordances;
- restrained colour use with strong link and state distinction;
- selective low-chroma, bounded rounded groups where they materially improve scanning;
- compact readable information density within controls and dense operational content, with deliberate separation between major regions;
- simple borders and separators where structure needs reinforcement;
- natural document flow and intrinsic layout;
- intentional negative space using existing Chroma values and Venation relationships rather than arbitrary or compounded margins;
- controls whose purpose is visible without ornamental styling;
- pages that remain understandable when CSS is reduced or partially unavailable.

Avoid by default:

- decorative gradients;
- glass, blur, glow, and unnecessary elevation effects;
- indiscriminate rounded-card wrappers for ordinary content;
- oversized hero sections;
- ornamental animation or motion;
- bespoke typography when system fonts are sufficient;
- hidden navigation, icon-only controls, or styling that obscures native affordances;
- visual complexity introduced only to make the interface appear contemporary.

These are defaults, not absolute prohibitions. A deviation should correspond to a concrete semantic, usability, accessibility, editorial, or product requirement. Repeated coherent composition needs should be reviewed within existing profiles and semantic seams, not treated as evidence for a cosmetic profile.

[ADR-0008 — Advisory dimensional Utility composition](../decisions/ADR-0008-dimensional-utility-advisory-guidance.md) retains its historical non-binding treatment guidance. The proposed ADR-0010 changes only the composition preference, not the advisory status of gloss, bevel, elevation or gradient, and does not create a third profile, stable Chroma/Lamina APIs or automatic migration. Accessibility and interaction-motion contracts remain governing.

## Interaction motion

The prohibition on ornamental animation does not prohibit restrained interaction feedback. Motion may reinforce an interaction or state that already exists semantically; it must not create the appearance of interactivity on static content.

The bounded cross-profile rules are defined in [Interaction motion](interaction-motion.md). In particular:

- prefer non-motion state changes first;
- default interactive-surface translation is at most 1px and short-lived;
- static cards, panels, pills, and labels do not move merely because they are visually bounded;
- whole-surface motion requires whole-surface interactive semantics;
- `prefers-reduced-motion: reduce` removes non-essential movement while preserving visible state/focus feedback;
- no new generic Lamina Card/Pill/Badge/Tag API or stable Chroma v1 motion roles are implied.

Utility may use flat secondary regions, muted bounded groups, or selective accent edges according to hierarchy. Normal flow, clear native semantics and compact internal spacing remain important. Exact product palette mappings remain consumer-owned unless separately promoted into Chroma. The proposed composition direction alone does not establish a shared surface interface.

## Visual profiles

Phyllotaxis is one design system with semantic visual profiles rather than site-specific themes.

Initial profiles:

- **Utility** — the organization/default profile described by this directive;
- **Editorial** — a richer media/blog profile for long-form reading, narrative, imagery, and publishing surfaces.

Profile selection follows the primary task/content model, not the host name and not a desire for more decoration. Content length alone does not select Editorial: technical whitepapers, RFCs, specifications, runbooks, API/reference documentation, and other inspection-oriented long-form material remain Utility by default.

`ryanjennin.gs` is the primary evidence source/reference consumer for Editorial, but stable design-system APIs must use semantic names such as `editorial`, not personal or site branding.

`micrantha.com` remains Utility by default but may use Editorial for a genuine journal, article, case-study, or other media-oriented surface.

## Layer implications

### Chroma

Chroma should make the Utility default inexpensive to express:

- existing semantic spacing scale, with deliberate major-region separation;
- restrained surface and text palettes;
- explicit link, visited-link, focus, disabled, selected, warning, and error states;
- system-font-first Utility typography;
- existing surface roles; any additional border/radius/tint/elevation roles require a separately specified and reviewed contract.

Chroma also owns profile-specific value resolution for Editorial where justified, including typography roles, reading rhythm, surfaces, imagery treatment, light/dark values, and related semantic presentation values.

Chroma owns the values, but both profiles should reinforce semantic constraints rather than add arbitrary styling capability.

### Venation

Venation is **profile-neutral** and should reinforce simple document structure:

- intrinsic layout before breakpoint choreography;
- predictable spacing relationships;
- normal flow before absolute positioning or layered composition;
- primitives that still produce understandable reading order and structure without decorative styling.

Utility and Editorial must share the same structural API. A profile is not a reason to add profile-specific branches to layout primitives.

The visual directive does not change the ownership rule: **Chroma owns values; Venation owns relationships.**

### Lamina

Lamina components should remain visually obvious and semantically direct:

- links should look like links;
- buttons should look actionable;
- inputs should look editable;
- headings and separators should communicate hierarchy without requiring decorative containers;
- selective bounded titled groups may reinforce hierarchy; cards, badges, pills, shadows and radii must not become indiscriminate wrappers for ordinary Utility content. A shared surface interface remains subject to evidence and contract review.

Editorial may justify reusable article/media semantics and richer presentation, but those components must be promoted from real semantic/reuse evidence rather than introduced merely to encapsulate styling.

### Cambium

Migration tooling should prefer removing accidental visual complexity over mechanically reproducing it. Existing decoration is not automatically part of the target design contract.

Cambium may classify an existing pattern as Utility, Editorial, or product-owned styling, but migration must not silently convert site-specific CSS into stable Phyllotaxis API. Profile-aware advisory checks may flag mechanically detectable Utility anti-patterns such as external webfonts, decorative gradients, blur/glass treatment, broad elevation, repeated large-radius content containers, and ornamental reveal motion; heuristic findings must not rewrite code automatically.

See [ADR-0010](../decisions/ADR-0010-dubnium-utility-default.md) for the proposed successor direction, and [ADR-0003](../decisions/ADR-0003-utility-composition-patterns.md) and [Utility consumer evidence](utility-evidence.md) for the historical decision and evidence.

## Non-goals

This directive does **not** mean reproducing historical browser limitations or inaccessible 1990s markup.

Phyllotaxis should still require or support across all profiles:

- semantic HTML;
- keyboard navigation and visible focus states;
- WCAG-appropriate contrast and interaction targets;
- responsive and container-aware layout;
- reduced-motion preferences;
- internationalization and text scaling;
- modern form semantics and validation;
- progressive enhancement where appropriate.

Nor does the Editorial profile create a general arbitrary-theme/plugin system. The initial contract intentionally favors a small number of semantically justified profiles.

## Community publication

Community-facing repositories must make the default visual direction and any supported profile distinction understandable without access to the private Phyllotaxis repository.

The public contribution/design guidance should therefore restate the governing Utility rule and its modern-capability requirement rather than merely linking to this document. Organization-level community guidance may provide the shared public source, while repositories that maintain their own contribution guidance should repeat or explicitly reference that public source.

The proposed community default remains **Utility: Dubnium-referenced, content-first, intentional space and native affordances.** Editorial may be used for genuine long-form/media surfaces; it must not be interpreted as a generic “make this more modern” escape hatch.

## Review test

For Utility, when choosing between two designs that satisfy the same product and accessibility requirements, prefer the one with:

1. fewer visual concepts;
2. fewer custom values;
3. fewer wrappers;
4. fewer effects;
5. more obvious browser-native semantics;
6. clear major-region separation and compact related content without harming readability.

For Editorial, first require a real editorial/media task. Then prefer the smallest additional typography, imagery, hierarchy, and spacing vocabulary that materially improves reading or narrative comprehension.

A default Phyllotaxis surface should feel like the pinned Dubnium reference: structured and spacious where meaningful, compact where task density matters, and restrained rather than a contemporary marketing site. An Editorial surface may be more expressive, but should still feel intentional, semantic, and restrained rather than decorative by default.
