import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestObservation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activityType: {
      displayName: 'ActivityType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    capturedAt: {
      displayName: 'CapturedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    durationMs: {
      displayName: 'DurationMs';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    observationId: {
      displayName: 'ObservationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    profileId: {
      displayName: 'ProfileId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceApp: {
      displayName: 'SourceApp';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    workerDid: {
      displayName: 'WorkerDid';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Record a new time-stamped observation from the capture agent, verifying the caller's DID against the allowlist before acceptance.
   */
  export interface Params {
    readonly activityType: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly capturedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationMs?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly observationId: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly profileId?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceApp: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workerDid?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new time-stamped observation from the capture agent, verifying the caller's DID against the allowlist before acceptance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestObservation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestObservation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new time-stamped observation from the capture agent, verifying the caller's DID against the allowlist before acceptance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} activityType
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} capturedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [durationMs]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} observationId
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [profileId]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sourceApp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [workerDid]
 */
export interface ingestObservation extends ActionDefinition<ingestObservation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestObservation';
    description: "Record a new time-stamped observation from the capture agent, verifying the caller's DID against the allowlist before acceptance.";
    displayName: 'Ingest Observation';
    modifiedEntities: {
      Observation: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestObservation.ParamsDefinition;
    rid: 'ri.action.ingest-observation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-observation';

    signatures: ingestObservation.Signatures;
  };
  apiName: 'ingestObservation';
  type: 'action';
  unsanitizedApiName: 'ingest-observation';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestObservation: ingestObservation = {
  apiName: 'ingestObservation',
  type: 'action',
  unsanitizedApiName: 'ingest-observation',
  osdkMetadata: $osdkMetadata,
};
