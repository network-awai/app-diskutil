import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for network-awai/app-diskutil under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objVolumeRecord = defineObject({
  apiName: "VolumeRecord",
  displayName: "Volume Record",
  pluralDisplayName: "Volume Records",
  description: "A physical or logical disk volume identified by its UUID, carrying capacity and filesystem metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    volumeUuid: str(),
    filesystemType: str(),
    totalCapacityBytes: int(),
    isRemovable: bool(),
    lastProbedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCapacityMetric = defineObject({
  apiName: "CapacityMetric",
  displayName: "Capacity Metric",
  pluralDisplayName: "Capacity Metrics",
  description: "A point-in-time snapshot of used and free space for a volume, enforcing the invariant that free space is never negative.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    usedBytes: int(),
    freeBytes: int(),
    capacityRatio: dbl(),
    measuredAt: ts(),
    isStale: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMountPoint = defineObject({
  apiName: "MountPoint",
  displayName: "Mount Point",
  pluralDisplayName: "Mount Points",
  description: "A filesystem mount location that may change across plug-in events; identity is decoupled from the volume UUID.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    mountPath: str(),
    isReadOnly: bool(),
    mountedAt: ts(),
    mountOptions: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEjectEvent = defineObject({
  apiName: "EjectEvent",
  displayName: "Eject Event",
  pluralDisplayName: "Eject Events",
  description: "A record of a volume eject operation, targeting the correct device by UUID rather than mount point.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetVolumeUuid: str(),
    initiatedAt: ts(),
    completedAt: ts(),
    isSuccessful: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMetricsProvider = defineObject({
  apiName: "MetricsProvider",
  displayName: "Metrics Provider",
  pluralDisplayName: "Metrics Providers",
  description: "The host-supplied function or service that provides system/metrics capability; the grant is spent here, not in this repository.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    providerName: str(),
    isAggregateOnly: bool(),
    lastHeartbeatAt: ts(),
    supportedVolumeTypes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVolumeHasCapacityMetric = defineLink({
  apiName: "volumeHasCapacityMetric",
  one: {
    object: objVolumeRecord,
    metadata: {
      apiName: "capacityMetrics",
      displayName: "capacityMetrics",
      pluralDisplayName: "capacityMetrics",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCapacityMetric,
    metadata: {
      apiName: "volumeRecord",
      displayName: "volumeRecord",
      pluralDisplayName: "volumeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVolumeHasMountPoint = defineLink({
  apiName: "volumeHasMountPoint",
  one: {
    object: objVolumeRecord,
    metadata: {
      apiName: "mountPoints",
      displayName: "mountPoints",
      pluralDisplayName: "mountPoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMountPoint,
    metadata: {
      apiName: "volumeRecord",
      displayName: "volumeRecord",
      pluralDisplayName: "volumeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEjectEventTargetsVolume = defineLink({
  apiName: "ejectEventTargetsVolume",
  one: {
    object: objEjectEvent,
    metadata: {
      apiName: "ejectEvents",
      displayName: "ejectEvents",
      pluralDisplayName: "ejectEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVolumeRecord,
    metadata: {
      apiName: "targetVolume",
      displayName: "targetVolume",
      pluralDisplayName: "targetVolume",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMetricsProviderSuppliesVolume = defineLink({
  apiName: "metricsProviderSuppliesVolume",
  one: {
    object: objMetricsProvider,
    metadata: {
      apiName: "suppliedVolumes",
      displayName: "suppliedVolumes",
      pluralDisplayName: "suppliedVolumes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVolumeRecord,
    metadata: {
      apiName: "metricsProvider",
      displayName: "metricsProvider",
      pluralDisplayName: "metricsProvider",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionProbeVolumeCapacity = defineCreateObjectAction({
  objectType: objCapacityMetric,
  apiName: "probe-volume-capacity",
  displayName: "Probe Volume Capacity",
  description: "Request a fresh capacity metric snapshot from the metrics provider for a given volume, enforcing the non-negative free-space invariant.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    usedBytes: reqInt(),
    freeBytes: reqInt(),
    capacityRatio: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEjectVolume = defineCreateObjectAction({
  objectType: objEjectEvent,
  apiName: "eject-volume",
  displayName: "Eject Volume",
  description: "Initiate an eject operation targeting a volume by UUID, ensuring the correct device is addressed regardless of mount point changes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetVolumeUuid: reqStr(),
    initiatedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterMountPoint = defineCreateObjectAction({
  objectType: objMountPoint,
  apiName: "register-mount-point",
  displayName: "Register Mount Point",
  description: "Record a new mount point association for a volume, capturing the path and read-only status at mount time.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    mountPath: reqStr(),
    isReadOnly: reqBool(),
    mountedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagStaleMetric = defineCreateObjectAction({
  objectType: objCapacityMetric,
  apiName: "flag-stale-metric",
  displayName: "Flag Stale Metric",
  description: "Mark a capacity metric as stale when it exceeds the configured freshness threshold, preventing misleading display.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    usedBytes: reqInt(),
    freeBytes: reqInt(),
    capacityRatio: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterMetricsProvider = defineCreateObjectAction({
  objectType: objMetricsProvider,
  apiName: "register-metrics-provider",
  displayName: "Register Metrics Provider",
  description: "Register a host-supplied metrics provider and declare its capabilities and supported volume types.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    providerName: reqStr(),
    isAggregateOnly: reqBool(),
    lastHeartbeatAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
