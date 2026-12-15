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
      nullable: false;
      type: 'timestamp';
    };
    attributedBy: {
      displayName: 'AttributedBy';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    attributionId: {
      displayName: 'AttributionId';
      multiplicity: false;
      nullable: false;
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
    isSelfAttributed: {
      displayName: 'IsSelfAttributed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    projectId: {
      displayName: 'ProjectId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Link a work session to a project or task, either by worker self-attribution or advisor suggestion.
   */
  export interface Params {
    readonly attributedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly attributedBy: ActionParam.PrimitiveType<'string'>;

    readonly attributionId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSelfAttributed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly projectId: ActionParam.PrimitiveType<'string'>;

    readonly sessionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Link a work session to a project or task, either by worker self-attribution or advisor suggestion.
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
 * Link a work session to a project or task, either by worker self-attribution or advisor suggestion.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} attributedAt
 * @param {ActionParam.PrimitiveType<"string">} attributedBy
 * @param {ActionParam.PrimitiveType<"string">} attributionId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSelfAttributed]
 * @param {ActionParam.PrimitiveType<"string">} projectId
 * @param {ActionParam.PrimitiveType<"string">} [sessionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface applyAttribution extends ActionDefinition<applyAttribution.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'applyAttribution';
    description: 'Link a work session to a project or task, either by worker self-attribution or advisor suggestion.';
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
