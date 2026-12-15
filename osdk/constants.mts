export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6120" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-612-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communitymobilenetworkops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6120" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Mobile Network Infrastructure Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a spectrum-licensed mobile network operator covering subscriber intake, MSISDN provisioning, spectrum-license compliance, and network governance decisions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-mobile-network-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SubscriberLine": "entityId",
  "SpectrumLicense": "entityId",
  "BaseStation": "entityId",
  "GovernanceDecision": "entityId",
  "AuditLedgerEntry": "entityId",
  "NetworkPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "provision-msisdn": {
    "objectType": "SubscriberLine",
    "primaryKey": "entityId"
  },
  "suspend-subscriber-line": {
    "objectType": "SubscriberLine",
    "primaryKey": "entityId"
  },
  "open-spectrum-dispute": {
    "objectType": "SpectrumLicense",
    "primaryKey": "entityId"
  },
  "commit-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "entityId"
  },
  "commission-base-station": {
    "objectType": "BaseStation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
