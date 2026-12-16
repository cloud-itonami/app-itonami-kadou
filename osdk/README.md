<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kadou — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kadou-v1`
- **Display Name**: Kadou Work-Time Governance Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kadouWorkTimeGovernanceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kadouWorkTimeGovernanceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 7 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Observation` (PK: `observationId`) — A single time-stamped data point captured by the capture agent, representing raw activity evidence before segmentation or attribution.
- `WorkSession` (PK: `sessionId`) — A contiguous block of attributed work time, produced by segmenting raw observations into coherent work periods.
- `AttributionRecord` (PK: `attributionId`) — A worker-supplied attribution mapping observations or sessions to projects, tasks, or billable categories.
- `GovernorDecision` (PK: `decisionId`) — An independent governance verdict issued by the KadouGovernor on a work session or attribution, enforcing anti-surveillance and data-sovereignty rules.
- `AuditLedgerEntry` (PK: `ledgerEntryId`) — An immutable, append-only record in the audit ledger capturing every governance action, attribution change, and session lifecycle event.
- `WorkerProfile` (PK: `profileId`) — A registered worker identity with capture consent, DID binding, and governance rule preferences.
