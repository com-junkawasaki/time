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

export const objIncidenceBoundary = defineObject({
  apiName: "IncidenceBoundary",
  displayName: "Incidence Boundary",
  pluralDisplayName: "Incidence Boundarys",
  description: "A signed incidence boundary that induces local precedence between events; the fundamental primitive of the relational time model.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    boundaryId: str(),
    sign: str(),
    sourceEventId: str(),
    targetEventId: str(),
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

export const objLocalPrecedence = defineObject({
  apiName: "LocalPrecedence",
  displayName: "Local Precedence Observation",
  pluralDisplayName: "Local Precedence Observations",
  description: "A local precedence observation derived from a single incidence boundary; every local step is causal precedence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    precedenceId: str(),
    boundaryId: str(),
    priorEventId: str(),
    subsequentEventId: str(),
    isVerified: bool(),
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

export const objRelationalTime = defineObject({
  apiName: "RelationalTime",
  displayName: "Relational Time",
  pluralDisplayName: "Relational Times",
  description: "The transitive closure of local precedence observations, yielding the before relation over events.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    relationId: str(),
    priorEventId: str(),
    subsequentEventId: str(),
    transitiveDepth: int(),
    isAcyclic: bool(),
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

export const objEmergentClock = defineObject({
  apiName: "EmergentClock",
  displayName: "Emergent Clock",
  pluralDisplayName: "Emergent Clocks",
  description: "A compatible event labelling that serves as an emergent clock; every clock advances along every causal chain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    clockId: str(),
    tickValue: int(),
    eventId: str(),
    isMonotone: bool(),
    lastAdvanced: ts(),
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

export const objCausalChain = defineObject({
  apiName: "CausalChain",
  displayName: "Causal Chain",
  pluralDisplayName: "Causal Chains",
  description: "A maximal chain of events connected by relational time; existence of a clock implies absence of causal loops.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chainId: str(),
    length: int(),
    isLoopFree: bool(),
    startEventId: str(),
    endEventId: str(),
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

export const objRegraduation = defineObject({
  apiName: "Regraduation",
  displayName: "Regraduation",
  pluralDisplayName: "Regraduations",
  description: "A strictly monotone regraduation mapping that preserves clocks; a numeric tick is a derived coordinate and may be replaced.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regraduationId: str(),
    sourceClockId: str(),
    targetTickOffset: int(),
    preservesMonotonicity: bool(),
    appliedAt: ts(),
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

export const linkInducedPrecedence = defineLink({
  apiName: "inducedPrecedence",
  one: {
    object: objIncidenceBoundary,
    metadata: {
      apiName: "precedenceObservations",
      displayName: "precedenceObservations",
      pluralDisplayName: "precedenceObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLocalPrecedence,
    metadata: {
      apiName: "inducingBoundary",
      displayName: "inducingBoundary",
      pluralDisplayName: "inducingBoundary",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClosesToRelationalTime = defineLink({
  apiName: "closesToRelationalTime",
  one: {
    object: objLocalPrecedence,
    metadata: {
      apiName: "relationalTimeEntries",
      displayName: "relationalTimeEntries",
      pluralDisplayName: "relationalTimeEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRelationalTime,
    metadata: {
      apiName: "sourcePrecedence",
      displayName: "sourcePrecedence",
      pluralDisplayName: "sourcePrecedence",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLabelsEvent = defineLink({
  apiName: "labelsEvent",
  one: {
    object: objEmergentClock,
    metadata: {
      apiName: "labelledRelations",
      displayName: "labelledRelations",
      pluralDisplayName: "labelledRelations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRelationalTime,
    metadata: {
      apiName: "labellingClock",
      displayName: "labellingClock",
      pluralDisplayName: "labellingClock",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSpansChain = defineLink({
  apiName: "spansChain",
  one: {
    object: objRelationalTime,
    metadata: {
      apiName: "chainMembers",
      displayName: "chainMembers",
      pluralDisplayName: "chainMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCausalChain,
    metadata: {
      apiName: "containingChain",
      displayName: "containingChain",
      pluralDisplayName: "containingChain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegraduatesClock = defineLink({
  apiName: "regraduatesClock",
  one: {
    object: objRegraduation,
    metadata: {
      apiName: "regraduations",
      displayName: "regraduations",
      pluralDisplayName: "regraduations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmergentClock,
    metadata: {
      apiName: "regraduatedClock",
      displayName: "regraduatedClock",
      pluralDisplayName: "regraduatedClock",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "relationalTimeToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "relationalTimeGovernedRecords",
      displayName: "relationalTimeGovernedRecords",
      pluralDisplayName: "relationalTimeGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIncidenceBoundary,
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
  apiName: "relationalTimeToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "relationalTimeDomainItems",
      displayName: "relationalTimeDomainItems",
      pluralDisplayName: "relationalTimeDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIncidenceBoundary,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRecordIncidenceBoundary = defineCreateObjectAction({
  objectType: objIncidenceBoundary,
  apiName: "record-incidence-boundary",
  displayName: "Record Incidence Boundary",
  description: "Record a new signed incidence boundary between two events, inducing a local precedence observation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    boundaryId: reqStr(),
    sign: reqStr(),
    sourceEventId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyLocalPrecedence = defineCreateObjectAction({
  objectType: objLocalPrecedence,
  apiName: "verify-local-precedence",
  displayName: "Verify Local Precedence",
  description: "Mark a local precedence observation as verified by the Lean 4 checker.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    precedenceId: reqStr(),
    boundaryId: reqStr(),
    priorEventId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeTransitiveClosure = defineCreateObjectAction({
  objectType: objRelationalTime,
  apiName: "compute-transitive-closure",
  displayName: "Compute Transitive Closure",
  description: "Derive the full relational time relation from the set of local precedence observations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    relationId: reqStr(),
    priorEventId: reqStr(),
    subsequentEventId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignEmergentClock = defineCreateObjectAction({
  objectType: objEmergentClock,
  apiName: "assign-emergent-clock",
  displayName: "Assign Emergent Clock",
  description: "Assign a compatible event labelling as an emergent clock reading to an event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    clockId: reqStr(),
    tickValue: reqInt(),
    eventId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplyRegraduation = defineCreateObjectAction({
  objectType: objRegraduation,
  apiName: "apply-regraduation",
  displayName: "Apply Regraduation",
  description: "Apply a strictly monotone regraduation to an existing emergent clock, preserving all causal chains.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    regraduationId: reqStr(),
    sourceClockId: reqStr(),
    targetTickOffset: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
