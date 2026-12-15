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
    | 'attributedBy'
    | 'attributionId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isSelfAttributed'
    | 'projectId'
    | 'sessionId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly session: $SingleLinkAccessor<WorkSession>;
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
     *   display name: 'AttributedBy'
     */
    readonly attributedBy: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AttributionId'
     */
    readonly attributionId: $PropType['string'];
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
     *   display name: 'IsSelfAttributed'
     */
    readonly isSelfAttributed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProjectId'
     */
    readonly projectId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SessionId'
     */
    readonly sessionId: $PropType['string'] | undefined;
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
    description: 'A work session linked to a specific project or task, with attribution rules applied by the worker or advisor.';
    displayName: 'Attributed Work Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      session: $ObjectMetadata.Link<WorkSession, false>;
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
       *   display name: 'AttributedBy'
       */
      attributedBy: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AttributionId'
       */
      attributionId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IsSelfAttributed'
       */
      isSelfAttributed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProjectId'
       */
      projectId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionId'
       */
      sessionId: $PropertyDef<'string', 'nullable', 'single'>;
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
