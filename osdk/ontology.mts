import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-kadou under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objObservation = defineObject({
  apiName: "Observation",
  displayName: "Captured Observation",
  pluralDisplayName: "Captured Observations",
  description: "A single time-stamped activity sample emitted by the capture agent, representing raw evidence of work-time before segmentation or attribution.",
  primaryKeyPropertyApiName: "observationId",
  titlePropertyApiName: "observationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    observationId: str(),
    capturedAt: ts(),
    activityType: str(),
    sourceDevice: str(),
    workerDid: str(),
    isVerified: bool(),
    workerId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkSession = defineObject({
  apiName: "WorkSession",
  displayName: "Segmented Work Session",
  pluralDisplayName: "Segmented Work Sessions",
  description: "A contiguous block of time derived from observations, representing a coherent period of work as determined by the segmentation algorithm.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    startedAt: ts(),
    endedAt: ts(),
    durationMinutes: int(),
    segmentationConfidence: dbl(),
    governorVerdict: str(),
    observationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttributionRecord = defineObject({
  apiName: "AttributionRecord",
  displayName: "Attributed Work Record",
  pluralDisplayName: "Attributed Work Records",
  description: "A work session linked to a specific project or task, with attribution rules applied by the worker or advisor.",
  primaryKeyPropertyApiName: "attributionId",
  titlePropertyApiName: "attributionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    attributionId: str(),
    projectId: str(),
    attributedBy: str(),
    attributedAt: ts(),
    isSelfAttributed: bool(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An immutable record of the independent governor's verdict on a proposed work session, enforcing anti-surveillance invariants.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    verdict: str(),
    rationale: str(),
    decidedAt: ts(),
    surveillanceThresholdExceeded: bool(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only, cryptographically chained entry in the audit ledger recording state transitions and governance actions.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    previousHash: str(),
    eventType: str(),
    recordedAt: ts(),
    payloadHash: str(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkerProfile = defineObject({
  apiName: "WorkerProfile",
  displayName: "Worker Profile",
  pluralDisplayName: "Worker Profiles",
  description: "A worker's identity and consent configuration, derived from their decentralized identifier and self-capture rules.",
  primaryKeyPropertyApiName: "workerId",
  titlePropertyApiName: "workerId",
  implementsInterfaces: interfaceMapping,
  properties: {
    workerId: str(),
    workerDid: str(),
    consentGranted: bool(),
    captureRules: str(),
    registeredAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWorkerObservations = defineLink({
  apiName: "workerObservations",
  one: {
    object: objWorkerProfile,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservation,
    metadata: {
      apiName: "workerProfile",
      displayName: "workerProfile",
      pluralDisplayName: "workerProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "workerId",
});

export const linkObservationSessions = defineLink({
  apiName: "observationSessions",
  one: {
    object: objObservation,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkSession,
    metadata: {
      apiName: "observation",
      displayName: "observation",
      pluralDisplayName: "observation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "observationId",
});

export const linkSessionAttributions = defineLink({
  apiName: "sessionAttributions",
  one: {
    object: objWorkSession,
    metadata: {
      apiName: "attributions",
      displayName: "attributions",
      pluralDisplayName: "attributions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttributionRecord,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkSessionGovernorDecisions = defineLink({
  apiName: "sessionGovernorDecisions",
  one: {
    object: objWorkSession,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkDecisionLedgerEntries = defineLink({
  apiName: "decisionLedgerEntries",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governorDecision",
      displayName: "governorDecision",
      pluralDisplayName: "governorDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const actionIngestObservation = defineCreateObjectAction({
  objectType: objObservation,
  apiName: "ingest-observation",
  displayName: "Ingest Observation",
  description: "Accept a new time-stamped observation from the capture agent, verifying DID signature and appending to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    observationId: reqStr(),
    capturedAt: reqTs(),
    activityType: reqStr(),
    sourceDevice: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSegmentWorkSession = defineCreateObjectAction({
  objectType: objWorkSession,
  apiName: "segment-work-session",
  displayName: "Segment Work Session",
  description: "Run the segmentation algorithm over a batch of observations to produce a contiguous work session with confidence scoring.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    startedAt: reqTs(),
    endedAt: reqTs(),
    durationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplyAttribution = defineCreateObjectAction({
  objectType: objAttributionRecord,
  apiName: "apply-attribution",
  displayName: "Apply Attribution",
  description: "Link a work session to a project or task, either by worker self-attribution or advisor suggestion.",
  status: "active",
  parameterConfiguration: {
    attributionId: reqStr(),
    projectId: reqStr(),
    attributedBy: reqStr(),
    attributedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueGovernorVerdict = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "issue-governor-verdict",
  displayName: "Issue Governor Verdict",
  description: "Run the independent governor against a proposed session to produce a commit, approve, or HOLD decision with rationale.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    verdict: reqStr(),
    rationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-ledger-entry",
  displayName: "Append Ledger Entry",
  description: "Append a new cryptographically chained entry to the append-only audit ledger, ensuring tamper-evidence.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    previousHash: reqStr(),
    eventType: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterWorkerProfile = defineCreateObjectAction({
  objectType: objWorkerProfile,
  apiName: "register-worker-profile",
  displayName: "Register Worker Profile",
  description: "Create or update a worker profile from a verified DID, establishing consent and capture rules.",
  status: "active",
  parameterConfiguration: {
    workerId: reqStr(),
    workerDid: reqStr(),
    consentGranted: reqBool(),
    captureRules: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
