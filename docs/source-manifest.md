# 2026 source manifest

Data was collected through December 18, 2026. Public output contains only curated, derived facts; raw Jira, Confluence, email, customer, account, and cost data must not be committed.

## Jira

Cloud: `zetaglobal.atlassian.net`

Canonical annual query:

```text
project in (DATA, CUST)
AND cf[10496] in ("1st Party Identity", "Addressability", "Real-time Events", "Super Graph")
AND updated >= "2026-01-01"
AND updated <= "2026-12-18"
```

`cf[10496]` is required because the Jira instance has duplicate Product Area field names.

| Metric | Value | Definition |
|---|---:|---|
| In-scope issues active in 2026 | 16,015 | Unique issues updated at least once in the date window |
| DATA | 15,420 | In-scope issues in the DATA project |
| CUST | 595 | In-scope issues in the CUST project |
| 1st Party Identity | 7,630 | Unique issues active in the window |
| Real-time Events | 5,190 | Unique issues active in the window |
| Super Graph | 1,748 | Unique issues active in the window |
| Addressability | 1,447 | Unique issues active in the window |

Monthly values count issues updated in each calendar month. An issue may appear in multiple months, so monthly values must never be summed and labeled as unique annual issues.

## Confluence

Canonical pages:

- [2026 Identity Work Streams](https://zetaglobal.atlassian.net/wiki/spaces/DL/pages/1076527147)
- [2026 Identity OKRs](https://zetaglobal.atlassian.net/wiki/spaces/DL/pages/1073971363)
- [2026/27 Identity Roadmap Themes](https://zetaglobal.atlassian.net/wiki/spaces/PROD/pages/2522382388)
- [Engineering PODs](https://zetaglobal.atlassian.net/wiki/spaces/ENG/pages/2620162120)
- [SuperGraph Nov/Dec Update](https://zetaglobal.atlassian.net/wiki/spaces/DL/pages/3148972105)
- [Addressability November Update](https://zetaglobal.atlassian.net/wiki/spaces/DL/pages/3069083688)
- [Real-time Events November Update](https://zetaglobal.atlassian.net/wiki/spaces/DL/pages/3128656053)
- [1PID Q4 Plan](https://zetaglobal.atlassian.net/wiki/spaces/DL/pages/2581856282)

Coverage:

- SuperGraph: Dec/Jan, February, March, April, May, June, July/August, September/October, and November/December.
- Addressability: January through November.
- Real-time Events: October and November plus LRP/shared planning.
- 1st Party Identity: Q1–Q4 plans, 2026 OKRs, key deliverables, work plan, and LRP.

## Product updates

Nineteen local PM weekly update exports cover January 9 through November 6. Pod updates through December 18 supplement the final six weeks. November 6 is the last available PM weekly and must not be represented as full-year weekly coverage.

## Metric definitions

- **Active issue:** a unique issue whose `updated` timestamp falls in the reporting window.
- **Monthly activity:** unique issues updated during that month; non-additive across months.
- **Availability:** the availability reported by a pod for the named service and reporting period.
- **Request volume:** pod-reported service requests for the named month; not annualized.
- **Milestone:** a shipped or operational outcome explicitly documented in a canonical source.
- **Work Twin:** a recognition pairing based on curated role, collaboration, cadence, and work-shape signals; not a performance score.
- **Identity Status:** an editorial synthesis with its rule shown in the experience.

## Governance

- Do not publish customer or account identifiers, incident details, costs, internal URLs, or raw issue data.
- Do not use issue volume as an individual performance ranking.
- Every public metric requires a definition, period, and source label.
- Contributor names and Work Twin rationales require a final human review before external distribution.
