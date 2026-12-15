export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-853" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-853-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.highereducationcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic853" as const;
export const ONTOLOGY_DISPLAY_NAME = "Higher Education Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "A governance ontology for higher-education institutions that models proposal-driven coordination through a staged, trust-earned oversight pipeline with hard invariant checks." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/higher-education-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StudentRecord": "entityId",
  "CoordinationProposal": "entityId",
  "GovernorDecision": "entityId",
  "RolloutPhase": "entityId",
  "AdvisorSession": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-coordination-proposal": {
    "objectType": "CoordinationProposal",
    "primaryKey": "entityId"
  },
  "render-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "activate-rollout-phase": {
    "objectType": "RolloutPhase",
    "primaryKey": "entityId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "open-advisor-session": {
    "objectType": "AdvisorSession",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
