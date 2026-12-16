import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objVolumeRecord = defineObject({
  apiName: "VolumeRecord",
  displayName: "Volume Record",
  pluralDisplayName: "Volume Records",
  description: "A physical or logical disk volume identified by its UUID, tracking mount state, capacity, and lifecycle events.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    volumeUuid: str(),
    volumeName: str(),
    fileSystemType: str(),
    totalCapacityBytes: int(),
    isMounted: bool(),
    lastMountedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCapacityMetric = defineObject({
  apiName: "CapacityMetric",
  displayName: "Capacity Metric",
  pluralDisplayName: "Capacity Metrics",
  description: "A point-in-time measurement of volume capacity including used, free, and available space. Free space is never negative; unknown capacity is represented as absent rather than zero.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    usedBytes: int(),
    freeBytes: int(),
    availableBytes: int(),
    isStale: bool(),
    measuredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMountPoint = defineObject({
  apiName: "MountPoint",
  displayName: "Mount Point",
  pluralDisplayName: "Mount Points",
  description: "A filesystem mount location associated with a volume. Mount points are ephemeral and may change between plug-ins; identity is tied to the volume UUID, not the mount path.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    mountPath: str(),
    isReadOnly: bool(),
    mountedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMetricsProvider = defineObject({
  apiName: "MetricsProvider",
  displayName: "Metrics Provider",
  pluralDisplayName: "Metrics Providers",
  description: "A registered source of disk capacity metrics. The host supplies the provider function; nothing in this repository performs the effect directly.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    providerName: str(),
    isActive: bool(),
    registeredAt: ts(),
    lastHeartbeatAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEjectEvent = defineObject({
  apiName: "EjectEvent",
  displayName: "Eject Event",
  pluralDisplayName: "Eject Events",
  description: "A record of a volume eject operation, targeting the volume by UUID rather than mount point to avoid ejecting the wrong device.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetVolumeUuid: str(),
    ejectedAt: ts(),
    wasSuccessful: bool(),
    initiatedBy: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkMetricsProviderSuppliesMetric = defineLink({
  apiName: "metricsProviderSuppliesMetric",
  one: {
    object: objMetricsProvider,
    metadata: {
      apiName: "suppliedMetrics",
      displayName: "suppliedMetrics",
      pluralDisplayName: "suppliedMetrics",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCapacityMetric,
    metadata: {
      apiName: "metricsProvider",
      displayName: "metricsProvider",
      pluralDisplayName: "metricsProvider",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVolumeHasEjectEvent = defineLink({
  apiName: "volumeHasEjectEvent",
  one: {
    object: objVolumeRecord,
    metadata: {
      apiName: "ejectEvents",
      displayName: "ejectEvents",
      pluralDisplayName: "ejectEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEjectEvent,
    metadata: {
      apiName: "volumeRecord",
      displayName: "volumeRecord",
      pluralDisplayName: "volumeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "diskUtilityVolumeManagementToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "diskUtilityVolumeManagementGovernedRecords",
      displayName: "diskUtilityVolumeManagementGovernedRecords",
      pluralDisplayName: "diskUtilityVolumeManagementGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVolumeRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "diskUtilityVolumeManagementToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "diskUtilityVolumeManagementDomainItems",
      displayName: "diskUtilityVolumeManagementDomainItems",
      pluralDisplayName: "diskUtilityVolumeManagementDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVolumeRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterMountPoint = defineCreateObjectAction({
  objectType: objMountPoint,
  apiName: "register-mount-point",
  displayName: "Register Mount Point",
  description: "Registers a new filesystem mount point for a volume, recording the mount path and read-only status.",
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

export const actionProbeVolumeCapacity = defineCreateObjectAction({
  objectType: objCapacityMetric,
  apiName: "probe-volume-capacity",
  displayName: "Probe Volume Capacity",
  description: "Triggers a capacity probe against the active metrics provider to capture current used, free, and available bytes for a volume.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    usedBytes: reqInt(),
    freeBytes: reqInt(),
    availableBytes: reqInt(),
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
  description: "Marks a capacity metric as stale so it is excluded from display and sorting, preventing outdated readings from misleading the user.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    usedBytes: reqInt(),
    freeBytes: reqInt(),
    availableBytes: reqInt(),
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
  description: "Registers a new metrics provider with the system, enabling it to supply capacity measurements for volumes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    providerName: reqStr(),
    isActive: reqBool(),
    registeredAt: reqTs(),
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
  description: "Initiates an eject operation for a volume identified by UUID, creating an eject event record to track the outcome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetVolumeUuid: reqStr(),
    ejectedAt: reqTs(),
    wasSuccessful: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
