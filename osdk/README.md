<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# com-junkawasaki/time — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.com-junkawasaki-time-v1`
- **Display Name**: Relational Time Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `relationalTimeToRepositoryAnchor` -> `gov.RepositoryAnchor`, `relationalTimeToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `IncidenceBoundary` (PK: `entityId`) — A signed incidence boundary that induces local precedence between events; the fundamental primitive of the relational time model.
- `LocalPrecedence` (PK: `entityId`) — A local precedence observation derived from a single incidence boundary; every local step is causal precedence.
- `RelationalTime` (PK: `entityId`) — The transitive closure of local precedence observations, yielding the before relation over events.
- `EmergentClock` (PK: `entityId`) — A compatible event labelling that serves as an emergent clock; every clock advances along every causal chain.
- `CausalChain` (PK: `entityId`) — A maximal chain of events connected by relational time; existence of a clock implies absence of causal loops.
- `Regraduation` (PK: `entityId`) — A strictly monotone regraduation mapping that preserves clocks; a numeric tick is a derived coordinate and may be replaced.
