import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerMountPoint {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isReadOnly: {
      displayName: 'IsReadOnly';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    mountedAt: {
      displayName: 'MountedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    mountOptions: {
      displayName: 'MountOptions';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    mountPath: {
      displayName: 'MountPath';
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
   * Record a new mount point association for a volume, capturing the path and read-only status at mount time.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReadOnly: ActionParam.PrimitiveType<'boolean'>;

    readonly mountedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly mountOptions?: ActionParam.PrimitiveType<'string'> | null;

    readonly mountPath: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new mount point association for a volume, capturing the path and read-only status at mount time.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerMountPoint.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerMountPoint.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new mount point association for a volume, capturing the path and read-only status at mount time.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isReadOnly
 * @param {ActionParam.PrimitiveType<"timestamp">} mountedAt
 * @param {ActionParam.PrimitiveType<"string">} [mountOptions]
 * @param {ActionParam.PrimitiveType<"string">} mountPath
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerMountPoint extends ActionDefinition<registerMountPoint.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMountPoint';
    description: 'Record a new mount point association for a volume, capturing the path and read-only status at mount time.';
    displayName: 'Register Mount Point';
    modifiedEntities: {
      MountPoint: {
        created: true;
        modified: false;
      };
    };
    parameters: registerMountPoint.ParamsDefinition;
    rid: 'ri.action.register-mount-point';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-mount-point';

    signatures: registerMountPoint.Signatures;
  };
  apiName: 'registerMountPoint';
  type: 'action';
  unsanitizedApiName: 'register-mount-point';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerMountPoint: registerMountPoint = {
  apiName: 'registerMountPoint',
  type: 'action',
  unsanitizedApiName: 'register-mount-point',
  osdkMetadata: $osdkMetadata,
};
