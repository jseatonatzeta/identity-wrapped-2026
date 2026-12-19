# Work Twin method and review

## Goal

Work Twin is a recognition device, not a score. It pairs people through the shape of their work and gives them a useful reason to learn from another part of Identity.

## Inputs

The curated roster is limited to people named in current pod pages and 2026 updates. Pairing signals are:

1. Product or initiative overlap.
2. Cross-pod handoffs.
3. Similar work shape, such as migrations, reliability, quality, or graph foundations.
4. A less obvious shared operating pattern.

Individual Jira volume, hours, story points, and leaderboard rank are explicitly excluded.

## Deterministic output

Pairings are stored as reciprocal IDs in `src/data/wrapped2026.ts`. Every person appears exactly once, both sides expose the same core and surprising signals, and each side receives a concrete cross-pod “gift.” The UI does not generate or rank people at runtime.

## Manual review performed

- Confirmed 28 unique people and 14 reciprocal pairs.
- Confirmed no person is paired more than once.
- Confirmed no rationale claims individual performance or uses private ticket data.
- Favored cross-pod pairings: 13 of 14 pairs cross a pod boundary.
- Retained one same-pod quality pairing where the shared practice is more meaningful than a forced cross-pod match.
- Used role labels only at the broad Product, Engineering, and Quality level.

## Required distribution review

Before sharing outside the intended team:

- Confirm spelling, current pod affiliation, and consent to use names.
- Let each person challenge or replace their explanation.
- Remove anyone omitted from the final approved roster rather than inferring a replacement.
- Do not describe this curated roster as exhaustive unless the owner confirms it.
