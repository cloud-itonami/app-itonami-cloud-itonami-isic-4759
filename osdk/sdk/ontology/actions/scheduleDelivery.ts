import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleDelivery {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appointmentCode: {
      displayName: 'AppointmentCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    assignedTechnicianId: {
      displayName: 'AssignedTechnicianId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    installationRequired: {
      displayName: 'InstallationRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    scheduledDate: {
      displayName: 'ScheduledDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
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
   * Books a delivery-and-installation appointment for a merchandise order requiring fulfillment coordination.
   */
  export interface Params {
    readonly appointmentCode: ActionParam.PrimitiveType<'string'>;

    readonly assignedTechnicianId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly installationRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly scheduledDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Books a delivery-and-installation appointment for a merchandise order requiring fulfillment coordination.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleDelivery.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleDelivery.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Books a delivery-and-installation appointment for a merchandise order requiring fulfillment coordination.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} appointmentCode
 * @param {ActionParam.PrimitiveType<"string">} [assignedTechnicianId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} installationRequired
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledDate
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleDelivery extends ActionDefinition<scheduleDelivery.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleDelivery';
    description: 'Books a delivery-and-installation appointment for a merchandise order requiring fulfillment coordination.';
    displayName: 'Schedule Delivery';
    modifiedEntities: {
      DeliverySchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleDelivery.ParamsDefinition;
    rid: 'ri.action.schedule-delivery';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-delivery';

    signatures: scheduleDelivery.Signatures;
  };
  apiName: 'scheduleDelivery';
  type: 'action';
  unsanitizedApiName: 'schedule-delivery';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleDelivery: scheduleDelivery = {
  apiName: 'scheduleDelivery',
  type: 'action',
  unsanitizedApiName: 'schedule-delivery',
  osdkMetadata: $osdkMetadata,
};
