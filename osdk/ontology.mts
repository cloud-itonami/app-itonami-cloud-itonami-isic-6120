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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-6120 under ADR-2608130100 and ADR-0093.",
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

export const objSubscriberLine = defineObject({
  apiName: "SubscriberLine",
  displayName: "Subscriber Line",
  pluralDisplayName: "Subscriber Lines",
  description: "A subscriber line record representing an individual or entity requesting mobile connectivity on the operator's network.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    msisdn: str(),
    intakeTimestamp: ts(),
    identityVerified: bool(),
    serviceTier: str(),
    suspensionReason: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSpectrumLicense = defineObject({
  apiName: "SpectrumLicense",
  displayName: "Spectrum License",
  pluralDisplayName: "Spectrum Licenses",
  description: "A regulatory license authorizing the operator to use specific radio frequency bands for mobile network operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    licenseId: str(),
    frequencyBand: str(),
    issuanceDate: ts(),
    expiryDate: ts(),
    disputeOpen: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBaseStation = defineObject({
  apiName: "BaseStation",
  displayName: "Base Station",
  pluralDisplayName: "Base Stations",
  description: "A physical radio access network node (cell tower or base station) operated by the mobile network operator.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteCode: str(),
    latitude: dbl(),
    longitude: dbl(),
    commissionedDate: ts(),
    active: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "An immutable decision record produced by the Mobile Network Governor during the advise-govern-decide pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionId: str(),
    outcome: str(),
    rationale: str(),
    decidedAt: ts(),
    requiresApproval: bool(),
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
  description: "An append-only immutable record in the audit ledger capturing state transitions and actions taken by the operator.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryId: str(),
    eventType: str(),
    payloadHash: str(),
    recordedAt: ts(),
    actorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNetworkPhase = defineObject({
  apiName: "NetworkPhase",
  displayName: "Network Phase",
  pluralDisplayName: "Network Phases",
  description: "A named phase in the StateGraph execution pipeline (intake, advise, govern, decide, commit, hold, request-approval).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    interruptible: bool(),
    lastExecutedAt: ts(),
    superstepCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSubscriberLineHasGovernanceDecision = defineLink({
  apiName: "subscriberLineHasGovernanceDecision",
  one: {
    object: objSubscriberLine,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "subscriberLine",
      displayName: "subscriberLine",
      pluralDisplayName: "subscriberLine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSpectrumLicenseCoversBaseStation = defineLink({
  apiName: "spectrumLicenseCoversBaseStation",
  one: {
    object: objSpectrumLicense,
    metadata: {
      apiName: "coveredBaseStations",
      displayName: "coveredBaseStations",
      pluralDisplayName: "coveredBaseStations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBaseStation,
    metadata: {
      apiName: "spectrumLicense",
      displayName: "spectrumLicense",
      pluralDisplayName: "spectrumLicense",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceDecisionRecordedInLedger = defineLink({
  apiName: "governanceDecisionRecordedInLedger",
  one: {
    object: objGovernanceDecision,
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
      apiName: "governanceDecision",
      displayName: "governanceDecision",
      pluralDisplayName: "governanceDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNetworkPhaseContainsGovernanceDecision = defineLink({
  apiName: "networkPhaseContainsGovernanceDecision",
  one: {
    object: objNetworkPhase,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "networkPhase",
      displayName: "networkPhase",
      pluralDisplayName: "networkPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSubscriberLineProvisionedOnBaseStation = defineLink({
  apiName: "subscriberLineProvisionedOnBaseStation",
  one: {
    object: objSubscriberLine,
    metadata: {
      apiName: "provisionedBaseStations",
      displayName: "provisionedBaseStations",
      pluralDisplayName: "provisionedBaseStations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBaseStation,
    metadata: {
      apiName: "subscriberLine",
      displayName: "subscriberLine",
      pluralDisplayName: "subscriberLine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionProvisionMsisdn = defineCreateObjectAction({
  objectType: objSubscriberLine,
  apiName: "provision-msisdn",
  displayName: "Provision MSISDN",
  description: "Assigns a new MSISDN to a subscriber line after identity verification passes and governance decision is approve.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    msisdn: reqStr(),
    intakeTimestamp: reqTs(),
    identityVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSuspendSubscriberLine = defineCreateObjectAction({
  objectType: objSubscriberLine,
  apiName: "suspend-subscriber-line",
  displayName: "Suspend Subscriber Line",
  description: "Suspends an active subscriber line with a recorded reason code, triggered by governance hold or regulatory action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    msisdn: reqStr(),
    intakeTimestamp: reqTs(),
    identityVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenSpectrumDispute = defineCreateObjectAction({
  objectType: objSpectrumLicense,
  apiName: "open-spectrum-dispute",
  displayName: "Open Spectrum Dispute",
  description: "Flags a spectrum license as having an open dispute, halting new base station deployments under that license.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    licenseId: reqStr(),
    frequencyBand: reqStr(),
    issuanceDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "commit-governance-decision",
  displayName: "Commit Governance Decision",
  description: "Finalizes a governance decision by appending it to the audit ledger and transitioning the pipeline to commit state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionId: reqStr(),
    outcome: reqStr(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommissionBaseStation = defineCreateObjectAction({
  objectType: objBaseStation,
  apiName: "commission-base-station",
  displayName: "Commission Base Station",
  description: "Marks a base station as commissioned and active, linking it to its governing spectrum license.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    siteCode: reqStr(),
    latitude: reqDbl(),
    longitude: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
