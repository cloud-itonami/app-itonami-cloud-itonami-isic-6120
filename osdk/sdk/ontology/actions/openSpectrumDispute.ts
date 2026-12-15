import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openSpectrumDispute {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disputeOpen: {
      displayName: 'DisputeOpen';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    expiryDate: {
      displayName: 'ExpiryDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    frequencyBand: {
      displayName: 'FrequencyBand';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issuanceDate: {
      displayName: 'IssuanceDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    licenseId: {
      displayName: 'LicenseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Flags a spectrum license as having an open dispute, halting new base station deployments under that license.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disputeOpen?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly frequencyBand: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuanceDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly licenseId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flags a spectrum license as having an open dispute, halting new base station deployments under that license.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openSpectrumDispute.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openSpectrumDispute.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flags a spectrum license as having an open dispute, halting new base station deployments under that license.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [disputeOpen]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiryDate]
 * @param {ActionParam.PrimitiveType<"string">} frequencyBand
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} issuanceDate
 * @param {ActionParam.PrimitiveType<"string">} licenseId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface openSpectrumDispute extends ActionDefinition<openSpectrumDispute.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openSpectrumDispute';
    description: 'Flags a spectrum license as having an open dispute, halting new base station deployments under that license.';
    displayName: 'Open Spectrum Dispute';
    modifiedEntities: {
      SpectrumLicense: {
        created: true;
        modified: false;
      };
    };
    parameters: openSpectrumDispute.ParamsDefinition;
    rid: 'ri.action.open-spectrum-dispute';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-spectrum-dispute';

    signatures: openSpectrumDispute.Signatures;
  };
  apiName: 'openSpectrumDispute';
  type: 'action';
  unsanitizedApiName: 'open-spectrum-dispute';
  osdkMetadata: typeof $osdkMetadata;
}

export const openSpectrumDispute: openSpectrumDispute = {
  apiName: 'openSpectrumDispute',
  type: 'action',
  unsanitizedApiName: 'open-spectrum-dispute',
  osdkMetadata: $osdkMetadata,
};
