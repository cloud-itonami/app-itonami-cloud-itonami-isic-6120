import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace suspendSubscriberLine {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    identityVerified: {
      displayName: 'IdentityVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    msisdn: {
      displayName: 'Msisdn';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    serviceTier: {
      displayName: 'ServiceTier';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    suspensionReason: {
      displayName: 'SuspensionReason';
      multiplicity: false;
      nullable: true;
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
   * Suspends an active subscriber line with a recorded reason code, triggered by governance hold or regulatory action.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly identityVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly intakeTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly msisdn: ActionParam.PrimitiveType<'string'>;

    readonly serviceTier?: ActionParam.PrimitiveType<'string'> | null;

    readonly suspensionReason?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Suspends an active subscriber line with a recorded reason code, triggered by governance hold or regulatory action.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: suspendSubscriberLine.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<suspendSubscriberLine.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Suspends an active subscriber line with a recorded reason code, triggered by governance hold or regulatory action.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} identityVerified
 * @param {ActionParam.PrimitiveType<"timestamp">} intakeTimestamp
 * @param {ActionParam.PrimitiveType<"string">} msisdn
 * @param {ActionParam.PrimitiveType<"string">} [serviceTier]
 * @param {ActionParam.PrimitiveType<"string">} [suspensionReason]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface suspendSubscriberLine extends ActionDefinition<suspendSubscriberLine.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'suspendSubscriberLine';
    description: 'Suspends an active subscriber line with a recorded reason code, triggered by governance hold or regulatory action.';
    displayName: 'Suspend Subscriber Line';
    modifiedEntities: {
      SubscriberLine: {
        created: true;
        modified: false;
      };
    };
    parameters: suspendSubscriberLine.ParamsDefinition;
    rid: 'ri.action.suspend-subscriber-line';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'suspend-subscriber-line';

    signatures: suspendSubscriberLine.Signatures;
  };
  apiName: 'suspendSubscriberLine';
  type: 'action';
  unsanitizedApiName: 'suspend-subscriber-line';
  osdkMetadata: typeof $osdkMetadata;
}

export const suspendSubscriberLine: suspendSubscriberLine = {
  apiName: 'suspendSubscriberLine',
  type: 'action',
  unsanitizedApiName: 'suspend-subscriber-line',
  osdkMetadata: $osdkMetadata,
};
