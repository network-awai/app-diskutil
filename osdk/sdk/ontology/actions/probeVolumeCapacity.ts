import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace probeVolumeCapacity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capacityRatio: {
      displayName: 'CapacityRatio';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    freeBytes: {
      displayName: 'FreeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isStale: {
      displayName: 'IsStale';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    measuredAt: {
      displayName: 'MeasuredAt';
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
    usedBytes: {
      displayName: 'UsedBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Request a fresh capacity metric snapshot from the metrics provider for a given volume, enforcing the non-negative free-space invariant.
   */
  export interface Params {
    readonly capacityRatio: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly freeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isStale?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly measuredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly usedBytes: ActionParam.PrimitiveType<'integer'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Request a fresh capacity metric snapshot from the metrics provider for a given volume, enforcing the non-negative free-space invariant.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: probeVolumeCapacity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<probeVolumeCapacity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Request a fresh capacity metric snapshot from the metrics provider for a given volume, enforcing the non-negative free-space invariant.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} capacityRatio
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} freeBytes
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isStale]
 * @param {ActionParam.PrimitiveType<"timestamp">} [measuredAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"integer">} usedBytes
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface probeVolumeCapacity extends ActionDefinition<probeVolumeCapacity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'probeVolumeCapacity';
    description: 'Request a fresh capacity metric snapshot from the metrics provider for a given volume, enforcing the non-negative free-space invariant.';
    displayName: 'Probe Volume Capacity';
    modifiedEntities: {
      CapacityMetric: {
        created: true;
        modified: false;
      };
    };
    parameters: probeVolumeCapacity.ParamsDefinition;
    rid: 'ri.action.probe-volume-capacity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'probe-volume-capacity';

    signatures: probeVolumeCapacity.Signatures;
  };
  apiName: 'probeVolumeCapacity';
  type: 'action';
  unsanitizedApiName: 'probe-volume-capacity';
  osdkMetadata: typeof $osdkMetadata;
}

export const probeVolumeCapacity: probeVolumeCapacity = {
  apiName: 'probeVolumeCapacity',
  type: 'action',
  unsanitizedApiName: 'probe-volume-capacity',
  osdkMetadata: $osdkMetadata,
};
