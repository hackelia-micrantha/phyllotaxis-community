# QART-0011 — Micrantha instance visual direction

- **Status:** Resolved into [RFC-0011](RFC-0011-dubnium-utility-default.md) and owner-accepted [ADR-0010](ADR-0010-dubnium-utility-default.md); composition direction only, effective upon qualified landing
- **Date:** 2026-12-08
- **Tracking:** [Spatial rhythm #79](https://github.com/hackelia-micrantha/phyllotaxis-community/issues/79)

## Question

How should Micrantha develop a coherent Utility expression from useful examples across its portfolio while preserving Phyllotaxis's Craigslist-inspired foundation and reusable semantic interfaces?

Craigslist and the late-1990s web remain inspirations for Phyllotaxis: direct, lightweight, content-first presentation and native affordances with modern capability. The **Micrantha instance of Phyllotaxis** has an evolving visual identity informed by successful aspects of Dubnium, Digitalis, Envuscator and CONTENTPKG. No example is canonical, perfect or a conformance target. Favor intentional negative space, restrained low-chroma surfaces, selective dimensional treatments, clear hierarchy and restrained interaction when they benefit the content or task. Exact site colors, dimensions and compositions are evidence, not requirements. An instance means organizational composition and visual values using supported seams, not a new runtime carrier, public API, plugin or host-name-based profile selection. Prefer coherent instance-level composition to unnecessary per-site overrides; other instances need not reproduce Micrantha's appearance.

## Evidence and changed assumption

One useful [Dubnium example](https://github.com/hackelia-micrantha/dubnium-community/blob/f9d7df8d155b2fbf01369b3407253e0680235d7b/site/index.html) is pinned at `f9d7df8d155b2fbf01369b3407253e0680235d7b` (HTML blob `6895c960be9c862da7bd71e645623d98e8727314`). It differs materially from the historical flat Dubnium control pinned by QART-0008. Preserve that historical observation; neither revision establishes canonical appearance. The current source's 36 locally declared Phyllotaxis roles match the light Utility values listed in the public Chroma contract. The differentiating evidence is composition, not a wholesale replacement of the base palette or scale.

Additional source evidence:

- [Digitalis CSS](https://github.com/hackelia-micrantha/digitalis-community/blob/c03570962a89f5d77e37ff5e0a7b37a514f59a27/web/styles.css) and [Envuscator CSS](https://github.com/hackelia-micrantha/envuscator-community/blob/54119ac6873bce47a47b12a1622c5c213934309b/web/styles.css) / [Micrantha CSS](https://github.com/hackelia-micrantha/envuscator-community/blob/54119ac6873bce47a47b12a1622c5c213934309b/web/micrantha.css): historical observations of selectively tinted, rounded, dimensional and accent-edge treatments recorded by QART-0008. They remain historical evidence, not fresh browser qualification.
- [CONTENTPKG stylesheet](https://github.com/hackelia-micrantha/contentpkg-community/blob/fb56bdd147e990819b460785b0eabff4c1510629/site/style.css) and [homepage](https://github.com/hackelia-micrantha/contentpkg-community/blob/fb56bdd147e990819b460785b0eabff4c1510629/site/index.html): responsive section separation, muted green/blue/lilac panels, 1.25rem insets and 10px radii, native links, flat edge-separated groups and purposeful product illustrations. The same stylesheet serves MUSICPKG and BOOKPKG concept pages. Its CSS is light-only; forced-colors rules exist, but their presence does not establish accessibility conformance. Product illustration effects and exact local values do not become generic UI defaults. These pages share one stylesheet and are not three independent consumer implementations.

These are source observations, not proof of installed package integration, visual perfection, independent human approval or usability. Compare their useful differences rather than requiring literal reproduction.

## Alternatives

1. Keep all presentation per-site: least contract change, but repeated local CSS defeats a coherent Micrantha instance.
2. Define Micrantha's instance-level direction using existing profile, scale and primitive seams; qualify only missing shared semantics when independently justified: recommended. Keep the framework baseline intact.
3. Introduce a Dubnium/material profile: rejected because visual profiles follow content/task, not host or ornament.
4. Add a general palette, density scale, Card API and effects catalog: rejected as disproportionate; changes multiple stable contracts without demonstrated need.

The direction is owner-accepted in ADR-0010; exact shared surface interfaces and visual/accessibility qualification remain open. The existing framework ADRs continue to govern without supersession.
