import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ejectVolume {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    initiatedAt: {
      displayName: 'InitiatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isSuccessful: {
      displayName: 'IsSuccessful';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    targetVolumeUuid: {
      displayName: 'TargetVolumeUuid';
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
  };

  /**
   * Initiate an eject operation targeting a volume by UUID, ensuring the correct device is addressed regardless of mount point changes.
   */
  export interface Params {
    readonly completedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly initiatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly isSuccessful?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly targetVolumeUuid: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate an eject operation targeting a volume by UUID, ensuring the correct device is addressed regardless of mount point changes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ejectVolume.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ejectVolume.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate an eject operation targeting a volume by UUID, ensuring the correct device is addressed regardless of mount point changes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} completedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} initiatedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [isSuccessful]
 * @param {ActionParam.PrimitiveType<"string">} targetVolumeUuid
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ejectVolume extends ActionDefinition<ejectVolume.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ejectVolume';
    description: 'Initiate an eject operation targeting a volume by UUID, ensuring the correct device is addressed regardless of mount point changes.';
    displayName: 'Eject Volume';
    modifiedEntities: {
      EjectEvent: {
        created: true;
        modified: false;
      };
    };
    parameters: ejectVolume.ParamsDefinition;
    rid: 'ri.action.eject-volume';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'eject-volume';

    signatures: ejectVolume.Signatures;
  };
  apiName: 'ejectVolume';
  type: 'action';
  unsanitizedApiName: 'eject-volume';
  osdkMetadata: typeof $osdkMetadata;
}

export const ejectVolume: ejectVolume = {
  apiName: 'ejectVolume',
  type: 'action',
  unsanitizedApiName: 'eject-volume',
  osdkMetadata: $osdkMetadata,
};
