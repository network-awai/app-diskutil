import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CapacityMetric } from './CapacityMetric.js';
import type { MountPoint } from './MountPoint.js';
import type { EjectEvent } from './EjectEvent.js';
import type { MetricsProvider } from './MetricsProvider.js';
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

export namespace VolumeRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'filesystemType'
    | 'governanceStatus'
    | 'isRemovable'
    | 'lastProbedAt'
    | 'totalCapacityBytes'
    | 'updatedAt'
    | 'validationDigest'
    | 'volumeUuid';

  export interface Links {
    readonly capacityMetrics: CapacityMetric.ObjectSet;
    readonly metricsProvider: $SingleLinkAccessor<MetricsProvider>;
    readonly mountPoints: MountPoint.ObjectSet;
    readonly targetVolume: $SingleLinkAccessor<EjectEvent>;
  }

  export interface Props {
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FilesystemType'
     */
    readonly filesystemType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsRemovable'
     */
    readonly isRemovable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastProbedAt'
     */
    readonly lastProbedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalCapacityBytes'
     */
    readonly totalCapacityBytes: $PropType['integer'] | undefined;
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
     *   display name: 'VolumeUuid'
     */
    readonly volumeUuid: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<VolumeRecord, VolumeRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VolumeRecord.Props = keyof VolumeRecord.Props,
  > = $Osdk.Instance<VolumeRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VolumeRecord.Props = keyof VolumeRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface VolumeRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'VolumeRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: VolumeRecord.ObjectSet;
    props: VolumeRecord.Props;
    linksType: VolumeRecord.Links;
    strictProps: VolumeRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'VolumeRecord';
    description: 'A physical or logical disk volume identified by its UUID, carrying capacity and filesystem metadata.';
    displayName: 'Volume Record';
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
      capacityMetrics: $ObjectMetadata.Link<CapacityMetric, true>;
      metricsProvider: $ObjectMetadata.Link<MetricsProvider, false>;
      mountPoints: $ObjectMetadata.Link<MountPoint, true>;
      targetVolume: $ObjectMetadata.Link<EjectEvent, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FilesystemType'
       */
      filesystemType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsRemovable'
       */
      isRemovable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastProbedAt'
       */
      lastProbedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalCapacityBytes'
       */
      totalCapacityBytes: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'VolumeUuid'
       */
      volumeUuid: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.VolumeRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const VolumeRecord = {
  type: 'object',
  apiName: 'VolumeRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.VolumeRecord',
  },
} satisfies VolumeRecord & { internalDoNotUseMetadata: { rid: string } } as VolumeRecord;
