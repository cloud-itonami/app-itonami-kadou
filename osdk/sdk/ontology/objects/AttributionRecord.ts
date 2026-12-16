import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WorkSession } from './WorkSession.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace AttributionRecord {
  export type PropertyKeys =
    | 'attributedAt'
    | 'attributionId'
    | 'billableFlag'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'projectCode'
    | 'repositoryAnchorId'
    | 'sessionId'
    | 'targetSessionId'
    | 'taskDescription'
    | 'updatedAt'
    | 'validationDigest'
    | 'workerDid';

  export interface Links {
    readonly workSession: $SingleLinkAccessor<WorkSession>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AttributedAt'
     */
    readonly attributedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AttributionId'
     */
    readonly attributionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'BillableFlag'
     */
    readonly billableFlag: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProjectCode'
     */
    readonly projectCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SessionId'
     */
    readonly sessionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetSessionId'
     */
    readonly targetSessionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaskDescription'
     */
    readonly taskDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WorkerDid'
     */
    readonly workerDid: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AttributionRecord, AttributionRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AttributionRecord.Props = keyof AttributionRecord.Props,
  > = $Osdk.Instance<AttributionRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AttributionRecord.Props = keyof AttributionRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AttributionRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AttributionRecord';
  primaryKeyApiName: 'attributionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AttributionRecord.ObjectSet;
    props: AttributionRecord.Props;
    linksType: AttributionRecord.Links;
    strictProps: AttributionRecord.StrictProps;
    requiredProps: 'attributionId';
    apiName: 'AttributionRecord';
    description: 'A worker-supplied attribution mapping observations or sessions to projects, tasks, or billable categories.';
    displayName: 'Attribution Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      workSession: $ObjectMetadata.Link<WorkSession, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'attributionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AttributedAt'
       */
      attributedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AttributionId'
       */
      attributionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BillableFlag'
       */
      billableFlag: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProjectCode'
       */
      projectCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionId'
       */
      sessionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetSessionId'
       */
      targetSessionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaskDescription'
       */
      taskDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WorkerDid'
       */
      workerDid: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.AttributionRecord';
    status: 'ACTIVE';
    titleProperty: 'attributionId';
    type: 'object';
    visibility: undefined;
  };
}

export const AttributionRecord = {
  type: 'object',
  apiName: 'AttributionRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'attributionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AttributionRecord',
  },
} satisfies AttributionRecord & { internalDoNotUseMetadata: { rid: string } } as AttributionRecord;
