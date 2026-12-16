import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeTransitiveClosure {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isAcyclic: {
      displayName: 'IsAcyclic';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    priorEventId: {
      displayName: 'PriorEventId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    relationId: {
      displayName: 'RelationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    subsequentEventId: {
      displayName: 'SubsequentEventId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    transitiveDepth: {
      displayName: 'TransitiveDepth';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Derive the full relational time relation from the set of local precedence observations.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAcyclic?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly priorEventId: ActionParam.PrimitiveType<'string'>;

    readonly relationId: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly subsequentEventId: ActionParam.PrimitiveType<'string'>;

    readonly transitiveDepth?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Derive the full relational time relation from the set of local precedence observations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeTransitiveClosure.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeTransitiveClosure.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Derive the full relational time relation from the set of local precedence observations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAcyclic]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} priorEventId
 * @param {ActionParam.PrimitiveType<"string">} relationId
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} subsequentEventId
 * @param {ActionParam.PrimitiveType<"integer">} [transitiveDepth]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeTransitiveClosure extends ActionDefinition<computeTransitiveClosure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeTransitiveClosure';
    description: 'Derive the full relational time relation from the set of local precedence observations.';
    displayName: 'Compute Transitive Closure';
    modifiedEntities: {
      RelationalTime: {
        created: true;
        modified: false;
      };
    };
    parameters: computeTransitiveClosure.ParamsDefinition;
    rid: 'ri.action.compute-transitive-closure';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-transitive-closure';

    signatures: computeTransitiveClosure.Signatures;
  };
  apiName: 'computeTransitiveClosure';
  type: 'action';
  unsanitizedApiName: 'compute-transitive-closure';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeTransitiveClosure: computeTransitiveClosure = {
  apiName: 'computeTransitiveClosure',
  type: 'action',
  unsanitizedApiName: 'compute-transitive-closure',
  osdkMetadata: $osdkMetadata,
};
