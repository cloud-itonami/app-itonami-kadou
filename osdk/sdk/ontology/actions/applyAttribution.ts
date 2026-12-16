import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace applyAttribution {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attributedAt: {
      displayName: 'AttributedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    attributionId: {
      displayName: 'AttributionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    billableFlag: {
      displayName: 'BillableFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    projectCode: {
      displayName: 'ProjectCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    targetSessionId: {
      displayName: 'TargetSessionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taskDescription: {
      displayName: 'TaskDescription';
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
   * Attach a worker-supplied project or task attribution to a segmented work session.
   */
  export interface Params {
    readonly attributedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly attributionId: ActionParam.PrimitiveType<'string'>;

    readonly billableFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly projectCode: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sessionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetSessionId: ActionParam.PrimitiveType<'string'>;

    readonly taskDescription: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workerDid?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Attach a worker-supplied project or task attribution to a segmented work session.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: applyAttribution.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<applyAttribution.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Attach a worker-supplied project or task attribution to a segmented work session.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [attributedAt]
 * @param {ActionParam.PrimitiveType<"string">} attributionId
 * @param {ActionParam.PrimitiveType<"boolean">} [billableFlag]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} projectCode
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [sessionId]
 * @param {ActionParam.PrimitiveType<"string">} targetSessionId
 * @param {ActionParam.PrimitiveType<"string">} taskDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [workerDid]
 */
export interface applyAttribution extends ActionDefinition<applyAttribution.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'applyAttribution';
    description: 'Attach a worker-supplied project or task attribution to a segmented work session.';
    displayName: 'Apply Attribution';
    modifiedEntities: {
      AttributionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: applyAttribution.ParamsDefinition;
    rid: 'ri.action.apply-attribution';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'apply-attribution';

    signatures: applyAttribution.Signatures;
  };
  apiName: 'applyAttribution';
  type: 'action';
  unsanitizedApiName: 'apply-attribution';
  osdkMetadata: typeof $osdkMetadata;
}

export const applyAttribution: applyAttribution = {
  apiName: 'applyAttribution',
  type: 'action',
  unsanitizedApiName: 'apply-attribution',
  osdkMetadata: $osdkMetadata,
};
