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
    availableBytes: {
      displayName: 'AvailableBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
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
   * Triggers a capacity probe against the active metrics provider to capture current used, free, and available bytes for a volume.
   */
  export interface Params {
    readonly availableBytes: ActionParam.PrimitiveType<'integer'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly freeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isStale?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly measuredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly usedBytes: ActionParam.PrimitiveType<'integer'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a capacity probe against the active metrics provider to capture current used, free, and available bytes for a volume.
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
 * Triggers a capacity probe against the active metrics provider to capture current used, free, and available bytes for a volume.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} availableBytes
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} freeBytes
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isStale]
 * @param {ActionParam.PrimitiveType<"timestamp">} [measuredAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"integer">} usedBytes
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface probeVolumeCapacity extends ActionDefinition<probeVolumeCapacity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'probeVolumeCapacity';
    description: 'Triggers a capacity probe against the active metrics provider to capture current used, free, and available bytes for a volume.';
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
