export const REPO_FULL_NAME = "com-junkawasaki/time" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.com-junkawasaki-time-v1" as const;
export const ONTOLOGY_NAMESPACE = "com.junkawasaki.relationaltime" as const;
export const ONTOLOGY_API_NAME = "comJunkawasakiTime" as const;
export const ONTOLOGY_DISPLAY_NAME = "Relational Time Ontology" as const;
export const ONTOLOGY_SUMMARY = "A Lean 4 model of time without an external global clock, where signed incidence boundaries induce local precedence, transitive closure yields relational time, and compatible event labelling produces a" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "relationalTimeToRepositoryAnchor",
    "fromObject": "IncidenceBoundary",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "relationalTimeToCanonicalParent",
    "fromObject": "IncidenceBoundary",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/relational-time-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IncidenceBoundary": "entityId",
  "LocalPrecedence": "entityId",
  "RelationalTime": "entityId",
  "EmergentClock": "entityId",
  "CausalChain": "entityId",
  "Regraduation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "record-incidence-boundary": {
    "objectType": "IncidenceBoundary",
    "primaryKey": "entityId"
  },
  "verify-local-precedence": {
    "objectType": "LocalPrecedence",
    "primaryKey": "entityId"
  },
  "compute-transitive-closure": {
    "objectType": "RelationalTime",
    "primaryKey": "entityId"
  },
  "assign-emergent-clock": {
    "objectType": "EmergentClock",
    "primaryKey": "entityId"
  },
  "apply-regraduation": {
    "objectType": "Regraduation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
