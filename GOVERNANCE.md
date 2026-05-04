# Governance

## Goal

Maintain a stable, predictable, and extensible pipeline specification for JSON transformation tooling.

## Maintainer Model

The ForgeJSON Pipeline Spec is currently maintained by ForgeJSON.

The intended future model is open contribution through issues and pull requests, with ForgeJSON acting as the steward for compatibility and release decisions.

## Change Types

### Patch

Patch changes include documentation updates, typo fixes, non-normative clarifications, and test improvements that do not change the accepted document format.

Patch changes affect the npm package version, not the pipeline `version` field.

### Minor

Minor changes are backward-compatible additions to the pipeline format, such as new optional fields.

Existing valid pipelines must remain valid in minor versions.

### Major

Major changes are breaking changes to the pipeline format, such as removing fields, changing required fields, or changing field meanings in an incompatible way.

Breaking changes require a major pipeline version bump.

## Compatibility Rules

- Existing valid `1.0` pipelines must remain valid in any `1.x` release.
- New optional fields may be added in minor versions.
- Existing required fields must not be removed or redefined without a major version bump.
- Utility-specific argument validation remains outside the core schema.

## Proposal Process

1. Open an issue describing the problem and proposed change.
2. Discuss compatibility and implementation impact.
3. Submit a pull request with schema, type, documentation, and test updates.
4. Maintainers review for clarity, compatibility, and scope.
5. Accepted changes are merged and released.

## Stability Commitment

Pipeline version `1.0` is considered stable for tooling, storage, and interoperability.

The specification is intentionally small so compatible tools can adopt it without inheriting ForgeJSON runtime internals.
