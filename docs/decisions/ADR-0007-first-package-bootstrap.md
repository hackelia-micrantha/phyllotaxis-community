# ADR-0007 — Permit one-time interactive npm package bootstrap

- **Status:** Accepted
- **Date:** 2026-10-07
- **Decision owners:** Phyllotaxis public contract authority
- **Scope:** First npm package creation only
- **Supersedes:** None
- **Superseded by:** None

## Context

ADR-0006 requires stage-only npm trusted publishing from the private canonical GitHub workflow. Current npm behavior creates a bootstrap dependency: trusted publishing is configured on an existing package, while staged publishing is the supported mechanism that can create a new package.

QART-0007 compared interactive exact-artifact staging, a throwaway staged bootstrap version, temporary automation credentials, and direct publication. RFC-0007 selects a one-time interactive staging exception because it preserves artifact identity without adding a CI publishing secret or bypassing staged human approval.

## Decision

Accept RFC-0007.

For creation of `@micrantha/phyllotaxis` only, the release owner may interactively stage the exact `0.1.0-alpha.2` tarball produced by the canonical private release pipeline after independently verifying its recorded digest.

The staged alpha must not be approved until:

- stage-only trusted publishing is configured for the accepted GitHub repository/workflow/environment;
- traditional token publishing is disabled at package level;
- the npm-staged tarball has been re-downloaded and reconciled with canonical artifact identity/evidence;
- the normal human 2FA approval gate is satisfied.

After bootstrap, all subsequent staged versions originate from the accepted OIDC workflow.

## Bootstrap correction — 2026-10-08

The `v0.1.0-alpha.1` candidate is abandoned and unpublished because it used the incorrect npm scope. npm rejected the bootstrap before package creation, so this one-time bootstrap exception remains unused.

Bootstrap therefore applies to the exact reviewed `@micrantha/phyllotaxis@0.1.0-alpha.2` tarball. The existing `v0.1.0-alpha.1` tag must not be moved or reused.

## Consequences

The first staging authentication path differs from later releases, but producer/artifact authority does not: the exact canonical tarball is reused rather than rebuilt.

npm's `0.0.0-stage` placeholder is an expected registry bootstrap artifact and must not be represented as a Phyllotaxis product release.

No temporary CI publishing secret is required.

## Relationship to ADR-0006

ADR-0006 remains authoritative for the public package distribution architecture. This ADR specializes only the ordering of package creation and trusted-publisher configuration for the first-ever npm package.

Where ADR-0006 says trusted publishing is configured before staging, this ADR supplies the one-time bootstrap exception required by current npm behavior.

## Evidence

- [QART-0007 — First npm package bootstrap under trusted publishing](QART-0007-first-package-bootstrap.md)
- [RFC-0007 — One-time npm package bootstrap for trusted publishing](RFC-0007-first-package-bootstrap.md)
- npm staged publishing and trusted-publisher documentation current on 2026-10-07


## Proposed bootstrap identity amendment — alpha.3 (2026-12-08)

Subject to review and owner-approved adoption of this amendment and [ADR-0006](ADR-0006-public-package-distribution.md), the single unused first-package creation exception is limited to the newly qualified `@micrantha/phyllotaxis@0.1.0-alpha.3` artifact. It supersedes the alpha.2 bootstrap identity only when adopted. Earlier candidate tags, evidence and decisions remain historical; do not restage either retired candidate or reuse its digest.

Before any interactive staging action, establish the accepted immutable source/tag and package identity, independently review the exact canonical tarball/evidence, verify its digest from durable private custody, and confirm the authenticated maintainer's current registry state unambiguously permits first-package bootstrap. A missing or ambiguous stage response is a stop condition, not permission to retry. A stage that already exists must be reconciled rather than duplicated. No credential or publication authority is widened.

The owner must separately authorize the single staging effect for the new exact artifact. All staged-byte reconciliation, stage-only trusted-publisher binding, traditional-token restriction and separate human 2FA publication gates above remain unchanged. No staging, tag creation, token/configuration changes or publication is authorized by this proposal alone. After successful bootstrap, use the existing accepted stage-only OIDC workflow for later versions.

## Proposed single-stage approval-order exception — alpha.3 (2026-12-13)

Subject to independent review and owner-approved adoption of both amendments, defer only the protected stage-only trusted-publisher prerequisite for approval of the single existing alpha.3 stage identified in the private release record. Require the independently reviewed ADR-0006 environment-unavailability determination and owner adoption of both amendments. Immediately before approval, revalidate that determination, authenticated maintainer authority, exact stage identity and ready status, immutable tag/source and adopted contract pin, independent artifact review, retained evidence and downloaded tarball SHA-256 equality, absence of already-published alpha.3 or conflicting stage, package-level [Require two-factor authentication and disallow tokens](https://docs.npmjs.com/requiring-2fa-for-package-publishing-and-settings-modification/), and absence of any direct-publish trusted-publisher grant. Record the checks and separate exact-stage owner publication authorization in the existing access-restricted private release record. The owner alone may approve that identified stage using [npm interactive staged approval with 2FA](https://docs.npmjs.com/staged-publishing/). Any intervening delay or change that makes the checks stale requires fresh verification before approval; known identity, integrity, authority or configuration drift invalidates this admission. Missing, rejected, expired, changed or ambiguous stage or unverifiable required settings blocks approval; never restage or substitute an artifact. Any invalidated admission requires owner reconciliation under the existing policy, not an automatic retry or broader exception. Successful approval or explicit owner abandonment exhausts this exception. No automated approval, direct publish, rebuild, replacement, new stage, new token or disclosure of private evidence is authorized. Before any later stage, require the original qualified protected [stage-only trusted publisher](https://docs.npmjs.com/trusted-publishers/); otherwise stop. Preserve anonymous exact-version verification, human accessibility, actual-consumer qualification and stable-promotion gates.
