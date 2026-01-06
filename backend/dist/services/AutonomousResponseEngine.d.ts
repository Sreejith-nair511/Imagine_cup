import { Incident } from '../models/Incident';
import { AIExplanation } from './AIReasoningEngine';
export interface AutonomousAction {
    id: string;
    incidentId: string;
    actionType: 'mfa-refresh' | 'access-restriction' | 'silent-monitoring' | 'session-termination' | 'alert-analyst';
    status: 'pending' | 'executed' | 'failed' | 'simulated';
    executedAt: Date;
    result: string;
    simulated: boolean;
    confidenceThreshold: number;
}
export interface ZeroTrustPolicy {
    id: string;
    name: string;
    conditions: ZeroTrustCondition[];
    action: 'allow' | 'deny' | 'challenge' | 'monitor';
    priority: number;
}
export interface ZeroTrustCondition {
    type: 'identity' | 'device' | 'behavior' | 'context';
    attribute: string;
    operator: 'equals' | 'notEquals' | 'greaterThan' | 'lessThan' | 'contains' | 'notContains';
    value: any;
}
export declare class AutonomousResponseEngine {
    private actions;
    private zeroTrustPolicies;
    private readonly defaultPolicies;
    private initialized;
    constructor();
    private ensureInitialized;
    private initializeDefaultPolicies;
    executeAutonomousResponse(incident: Incident, aiExplanation: AIExplanation, simulateOnly?: boolean): Promise<AutonomousAction>;
    private determineActionType;
    private simulateAction;
    private executeAction;
    private executeMFARefresh;
    private executeAccessRestriction;
    private executeSilentMonitoring;
    private executeSessionTermination;
    private executeAlertAnalyst;
    evaluateAgainstZeroTrustPolicies(userId: string, context: any): Promise<{
        action: 'allow' | 'deny' | 'challenge' | 'monitor';
        reason: string;
    }>;
    private evaluatePolicyConditions;
    addZeroTrustPolicy(policy: ZeroTrustPolicy): Promise<void>;
    removeZeroTrustPolicy(policyId: string): Promise<boolean>;
    getActionHistory(incidentId?: string): AutonomousAction[];
    getActiveSimulations(): AutonomousAction[];
    overrideAutonomousAction(actionId: string, analystId: string): Promise<boolean>;
}
//# sourceMappingURL=AutonomousResponseEngine.d.ts.map