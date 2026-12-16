import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordIncidenceBoundary {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    boundaryId: {
      displayName: 'BoundaryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sign: {
      displayName: 'Sign';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceEventId: {
      displayName: 'SourceEventId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetEventId: {
      displayName: 'TargetEventId';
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
   * Record a new signed incidence boundary between two events, inducing a local precedence observation.
   */
  export interface Params {
    readonly boundaryId: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sign: ActionParam.PrimitiveType<'string'>;

    readonly sourceEventId: ActionParam.PrimitiveType<'string'>;

    readonly targetEventId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new signed incidence boundary between two events, inducing a local precedence observation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordIncidenceBoundary.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordIncidenceBoundary.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new signed incidence boundary between two events, inducing a local precedence observation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} boundaryId
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sign
 * @param {ActionParam.PrimitiveType<"string">} sourceEventId
 * @param {ActionParam.PrimitiveType<"string">} [targetEventId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordIncidenceBoundary extends ActionDefinition<recordIncidenceBoundary.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordIncidenceBoundary';
    description: 'Record a new signed incidence boundary between two events, inducing a local precedence observation.';
    displayName: 'Record Incidence Boundary';
    modifiedEntities: {
      IncidenceBoundary: {
        created: true;
        modified: false;
      };
    };
    parameters: recordIncidenceBoundary.ParamsDefinition;
    rid: 'ri.action.record-incidence-boundary';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-incidence-boundary';

    signatures: recordIncidenceBoundary.Signatures;
  };
  apiName: 'recordIncidenceBoundary';
  type: 'action';
  unsanitizedApiName: 'record-incidence-boundary';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordIncidenceBoundary: recordIncidenceBoundary = {
  apiName: 'recordIncidenceBoundary',
  type: 'action',
  unsanitizedApiName: 'record-incidence-boundary',
  osdkMetadata: $osdkMetadata,
};
