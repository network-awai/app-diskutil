export const REPO_FULL_NAME = "network-awai/app-diskutil" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-diskutil-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.diskutilityspace" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppDiskutil" as const;
export const ONTOLOGY_DISPLAY_NAME = "Disk Utility Space Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for disk volume inventory, capacity metrics, and mount lifecycle management within the mokuroku disk-utility application suite." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/disk-utility-space-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VolumeRecord": "entityId",
  "CapacityMetric": "entityId",
  "MountPoint": "entityId",
  "EjectEvent": "entityId",
  "MetricsProvider": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "probe-volume-capacity": {
    "objectType": "CapacityMetric",
    "primaryKey": "entityId"
  },
  "eject-volume": {
    "objectType": "EjectEvent",
    "primaryKey": "entityId"
  },
  "register-mount-point": {
    "objectType": "MountPoint",
    "primaryKey": "entityId"
  },
  "flag-stale-metric": {
    "objectType": "CapacityMetric",
    "primaryKey": "entityId"
  },
  "register-metrics-provider": {
    "objectType": "MetricsProvider",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
