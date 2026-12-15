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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-853 under ADR-2608130100 and ADR-0093.",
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

export const objStudentRecord = defineObject({
  apiName: "StudentRecord",
  displayName: "Student Record",
  pluralDisplayName: "Student Records",
  description: "A registered and verified student entity within the institution's store, serving as the target of coordination proposals.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    enrollmentStatus: str(),
    verificationLevel: str(),
    registeredAt: ts(),
    cohortYear: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoordinationProposal = defineObject({
  apiName: "CoordinationProposal",
  displayName: "Coordination Proposal",
  pluralDisplayName: "Coordination Proposals",
  description: "A proposal artifact submitted by the actor for administrative coordination, always with effect :propose.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalType: str(),
    effect: str(),
    submittedAt: ts(),
    targetStudentId: str(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "The structured decision artifact produced by the Governor after evaluating a proposal through the pipeline: advise → govern → decide.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    governorPhase: int(),
    decidedAt: ts(),
    trustScore: dbl(),
    hardCheckPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRolloutPhase = defineObject({
  apiName: "RolloutPhase",
  displayName: "Rollout Phase",
  pluralDisplayName: "Rollout Phases",
  description: "A staged rollout phase (0 through 3) that governs the autonomy level of the coordination actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseNumber: int(),
    phaseLabel: str(),
    activatedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvisorSession = defineObject({
  apiName: "AdvisorSession",
  displayName: "Advisor Session",
  pluralDisplayName: "Advisor Sessions",
  description: "An advisory interaction between the actor and the advisor component, producing structured guidance before governance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionTopic: str(),
    adviceGiven: str(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record capturing a governance event for traceability and compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    occurredAt: ts(),
    actorIdentity: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProposalTargetsStudent = defineLink({
  apiName: "proposalTargetsStudent",
  one: {
    object: objCoordinationProposal,
    metadata: {
      apiName: "targetedProposals",
      displayName: "targetedProposals",
      pluralDisplayName: "targetedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStudentRecord,
    metadata: {
      apiName: "targetingProposals",
      displayName: "targetingProposals",
      pluralDisplayName: "targetingProposals",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalYieldsDecision = defineLink({
  apiName: "proposalYieldsDecision",
  one: {
    object: objCoordinationProposal,
    metadata: {
      apiName: "resultingDecisions",
      displayName: "resultingDecisions",
      pluralDisplayName: "resultingDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "originatingProposal",
      displayName: "originatingProposal",
      pluralDisplayName: "originatingProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDecisionExecutedInPhase = defineLink({
  apiName: "decisionExecutedInPhase",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "phaseDecisions",
      displayName: "phaseDecisions",
      pluralDisplayName: "phaseDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRolloutPhase,
    metadata: {
      apiName: "decidedPhases",
      displayName: "decidedPhases",
      pluralDisplayName: "decidedPhases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalAdvisedBySession = defineLink({
  apiName: "proposalAdvisedBySession",
  one: {
    object: objCoordinationProposal,
    metadata: {
      apiName: "advisingSessions",
      displayName: "advisingSessions",
      pluralDisplayName: "advisingSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdvisorSession,
    metadata: {
      apiName: "advisedProposal",
      displayName: "advisedProposal",
      pluralDisplayName: "advisedProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDecisionLoggedInLedger = defineLink({
  apiName: "decisionLoggedInLedger",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "loggedDecision",
      displayName: "loggedDecision",
      pluralDisplayName: "loggedDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitCoordinationProposal = defineCreateObjectAction({
  objectType: objCoordinationProposal,
  apiName: "submit-coordination-proposal",
  displayName: "Submit Coordination Proposal",
  description: "Creates a new coordination proposal with effect :propose, validating it against the closed allowlist of proposal types.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalType: reqStr(),
    effect: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "render-governor-decision",
  displayName: "Render Governor Decision",
  description: "Evaluates a proposal through the three HARD governor checks and produces a commit, hold, or escalate decision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    governorPhase: reqInt(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateRolloutPhase = defineCreateObjectAction({
  objectType: objRolloutPhase,
  apiName: "activate-rollout-phase",
  displayName: "Activate Rollout Phase",
  description: "Transitions the system to the specified rollout phase, adjusting actor autonomy and approval requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseNumber: reqInt(),
    phaseLabel: reqStr(),
    activatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Appends an immutable audit ledger entry capturing a governance event for traceability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    occurredAt: reqTs(),
    actorIdentity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenAdvisorSession = defineCreateObjectAction({
  objectType: objAdvisorSession,
  apiName: "open-advisor-session",
  displayName: "Open Advisor Session",
  description: "Initiates an advisory session for a given proposal, producing structured guidance before governance evaluation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionTopic: reqStr(),
    adviceGiven: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
