import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerWorkerProfile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    captureRules: {
      displayName: 'CaptureRules';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    consentGranted: {
      displayName: 'ConsentGranted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
      nullable: false;
      type: 'string';
    };
    workerId: {
      displayName: 'WorkerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create or update a worker profile from a verified DID, establishing consent and capture rules.
   */
  export interface Params {
    readonly captureRules: ActionParam.PrimitiveType<'string'>;

    readonly consentGranted: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workerDid: ActionParam.PrimitiveType<'string'>;

    readonly workerId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a worker profile from a verified DID, establishing consent and capture rules.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerWorkerProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerWorkerProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a worker profile from a verified DID, establishing consent and capture rules.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} captureRules
 * @param {ActionParam.PrimitiveType<"boolean">} consentGranted
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workerDid
 * @param {ActionParam.PrimitiveType<"string">} workerId
 */
export interface registerWorkerProfile extends ActionDefinition<registerWorkerProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerWorkerProfile';
    description: 'Create or update a worker profile from a verified DID, establishing consent and capture rules.';
    displayName: 'Register Worker Profile';
    modifiedEntities: {
      WorkerProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: registerWorkerProfile.ParamsDefinition;
    rid: 'ri.action.register-worker-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-worker-profile';

    signatures: registerWorkerProfile.Signatures;
  };
  apiName: 'registerWorkerProfile';
  type: 'action';
  unsanitizedApiName: 'register-worker-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerWorkerProfile: registerWorkerProfile = {
  apiName: 'registerWorkerProfile',
  type: 'action',
  unsanitizedApiName: 'register-worker-profile',
  osdkMetadata: $osdkMetadata,
};
