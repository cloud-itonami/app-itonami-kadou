export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kadou" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kadou-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kadouworktimecapture" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKadou" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kadou Work-Time Capture Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for automatic work-time capture with an independent governor that prevents surveillance, built on the itonami actor pattern with append-only audit ledger." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kadou-work-time-capture-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Observation": "observationId",
  "WorkSession": "sessionId",
  "AttributionRecord": "attributionId",
  "GovernorDecision": "decisionId",
  "AuditLedgerEntry": "ledgerEntryId",
  "WorkerProfile": "workerId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-observation": {
    "objectType": "Observation",
    "primaryKey": "observationId"
  },
  "segment-work-session": {
    "objectType": "WorkSession",
    "primaryKey": "sessionId"
  },
  "apply-attribution": {
    "objectType": "AttributionRecord",
    "primaryKey": "attributionId"
  },
  "issue-governor-verdict": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "append-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "register-worker-profile": {
    "objectType": "WorkerProfile",
    "primaryKey": "workerId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
