<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-diskutil — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-diskutil-v1`
- **Display Name**: Disk Utility Volume Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `diskUtilityVolumeManagementToRepositoryAnchor` -> `gov.RepositoryAnchor`, `diskUtilityVolumeManagementToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `VolumeRecord` (PK: `entityId`) — A physical or logical disk volume identified by its UUID, tracking mount state, capacity, and lifecycle events.
- `CapacityMetric` (PK: `entityId`) — A point-in-time measurement of volume capacity including used, free, and available space. Free space is never negative; unknown capacity is represented as absent rather than zero.
- `MountPoint` (PK: `entityId`) — A filesystem mount location associated with a volume. Mount points are ephemeral and may change between plug-ins; identity is tied to the volume UUID, not the mount path.
- `MetricsProvider` (PK: `entityId`) — A registered source of disk capacity metrics. The host supplies the provider function; nothing in this repository performs the effect directly.
- `EjectEvent` (PK: `entityId`) — A record of a volume eject operation, targeting the volume by UUID rather than mount point to avoid ejecting the wrong device.
