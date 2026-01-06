"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AutonomousResponseEngine = void 0;
class AutonomousResponseEngine {
    constructor() {
        this.actions = [];
        this.zeroTrustPolicies = [];
        this.defaultPolicies = [
            {
                id: 'policy-1',
                name: 'High Risk - Require MFA',
                conditions: [
                    { type: 'behavior', attribute: 'riskScore', operator: 'greaterThan', value: 80 }
                ],
                action: 'challenge',
                priority: 1
            },
            {
                id: 'policy-2',
                name: 'Medium Risk - Monitor',
                conditions: [
                    { type: 'behavior', attribute: 'riskScore', operator: 'greaterThan', value: 50 },
                    { type: 'behavior', attribute: 'riskScore', operator: 'lessThan', value: 80 }
                ],
                action: 'monitor',
                priority: 2
            },
            {
                id: 'policy-3',
                name: 'Social Engineering - Restrict Access',
                conditions: [
                    { type: 'behavior', attribute: 'socialEngineeringConfidence', operator: 'greaterThan', value: 75 }
                ],
                action: 'deny',
                priority: 1
            }
        ];
        this.initialized = false;
        setImmediate(() => {
            this.ensureInitialized();
            this.initializeDefaultPolicies();
        });
    }
    ensureInitialized() {
        if (this.initialized)
            return;
        const { logger: initLogger } = require('../server');
        initLogger.info('Autonomous Response Engine initialized');
        this.initialized = true;
    }
    initializeDefaultPolicies() {
        this.zeroTrustPolicies = [...this.defaultPolicies];
        const { logger: policyLogger } = require('../server');
        policyLogger.info('Default Zero Trust policies loaded', { count: this.zeroTrustPolicies.length });
    }
    async executeAutonomousResponse(incident, aiExplanation, simulateOnly = true) {
        try {
            const { logger: responseLogger } = require('../server');
            responseLogger.info('Executing autonomous response', {
                incidentId: incident.id,
                simulateOnly,
                confidence: aiExplanation.confidenceScore
            });
            const actionType = this.determineActionType(aiExplanation, incident);
            const action = {
                id: `action-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                incidentId: incident.id,
                actionType,
                status: 'pending',
                executedAt: new Date(),
                result: '',
                simulated: simulateOnly,
                confidenceThreshold: aiExplanation.confidenceScore
            };
            let result;
            if (simulateOnly) {
                result = await this.simulateAction(actionType, incident);
                action.status = 'simulated';
            }
            else {
                result = await this.executeAction(actionType, incident);
                action.status = 'executed';
            }
            action.result = result;
            this.actions.push(action);
            const { logger: completionLogger } = require('../server');
            completionLogger.info('Autonomous action completed', {
                actionId: action.id,
                actionType,
                status: action.status,
                result
            });
            return action;
        }
        catch (error) {
            const { logger: errorLogger } = require('../server');
            errorLogger.error('Error executing autonomous response', { error, incidentId: incident.id });
            throw error;
        }
    }
    determineActionType(aiExplanation, incident) {
        const { confidenceScore, riskFactors, suggestedResponse } = aiExplanation;
        if (aiExplanation.humanOverrideRequired) {
            return 'alert-analyst';
        }
        if (confidenceScore < 70) {
            return 'alert-analyst';
        }
        if (riskFactors.includes('social_engineering_indicators')) {
            return 'access-restriction';
        }
        if (riskFactors.includes('behavioral_anomaly') && confidenceScore > 85) {
            return 'mfa-refresh';
        }
        if (riskFactors.includes('current_risk_score') && incident.riskScore > 80) {
            return 'access-restriction';
        }
        if (confidenceScore > 50) {
            return 'silent-monitoring';
        }
        if (suggestedResponse.toLowerCase().includes('mfa')) {
            return 'mfa-refresh';
        }
        if (suggestedResponse.toLowerCase().includes('restrict')) {
            return 'access-restriction';
        }
        if (suggestedResponse.toLowerCase().includes('monitor')) {
            return 'silent-monitoring';
        }
        return 'alert-analyst';
    }
    async simulateAction(actionType, incident) {
        const { logger: simulateLogger } = require('../server');
        simulateLogger.info('Simulating autonomous action', { actionType, incidentId: incident.id });
        switch (actionType) {
            case 'mfa-refresh':
                return `MFA refresh required for user ${incident.affectedUsers[0] || 'unknown'}. Action simulated.`;
            case 'access-restriction':
                return `Access restriction applied to resources for user ${incident.affectedUsers[0] || 'unknown'}. Action simulated.`;
            case 'silent-monitoring':
                return `Silent monitoring activated for user ${incident.affectedUsers[0] || 'unknown'}. Action simulated.`;
            case 'session-termination':
                return `User session terminated for ${incident.affectedUsers[0] || 'unknown'}. Action simulated.`;
            case 'alert-analyst':
                return `Security analyst alerted for incident ${incident.id}. Action simulated.`;
            default:
                return `Unknown action type: ${actionType}. No action taken.`;
        }
    }
    async executeAction(actionType, incident) {
        const { logger: executeLogger } = require('../server');
        executeLogger.info('Executing autonomous action', { actionType, incidentId: incident.id });
        try {
            switch (actionType) {
                case 'mfa-refresh':
                    return await this.executeMFARefresh(incident);
                case 'access-restriction':
                    return await this.executeAccessRestriction(incident);
                case 'silent-monitoring':
                    return await this.executeSilentMonitoring(incident);
                case 'session-termination':
                    return await this.executeSessionTermination(incident);
                case 'alert-analyst':
                    return await this.executeAlertAnalyst(incident);
                default:
                    return `Unknown action type: ${actionType}. No action taken.`;
            }
        }
        catch (error) {
            const { logger: actionErrorLogger } = require('../server');
            actionErrorLogger.error('Error executing autonomous action', { error, actionType, incidentId: incident.id });
            return `Error executing action: ${error.message}`;
        }
    }
    async executeMFARefresh(incident) {
        const { logger: mfaLogger } = require('../server');
        mfaLogger.info('Executing MFA refresh', { userId: incident.affectedUsers[0] || 'unknown' });
        return `MFA refresh required for user ${incident.affectedUsers[0] || 'unknown'}.`;
    }
    async executeAccessRestriction(incident) {
        const { logger: accessLogger } = require('../server');
        accessLogger.info('Executing access restriction', { userId: incident.affectedUsers[0] || 'unknown' });
        return `Access restricted for user ${incident.affectedUsers[0] || 'unknown'}.`;
    }
    async executeSilentMonitoring(incident) {
        const { logger: monitorLogger } = require('../server');
        monitorLogger.info('Executing silent monitoring', { userId: incident.affectedUsers[0] || 'unknown' });
        return `Silent monitoring activated for user ${incident.affectedUsers[0] || 'unknown'}.`;
    }
    async executeSessionTermination(incident) {
        const { logger: sessionLogger } = require('../server');
        sessionLogger.info('Executing session termination', { userId: incident.affectedUsers[0] || 'unknown' });
        return `User session terminated for ${incident.affectedUsers[0] || 'unknown'}.`;
    }
    async executeAlertAnalyst(incident) {
        const { logger: alertLogger } = require('../server');
        alertLogger.info('Alerting security analyst', { incidentId: incident.id });
        return `Security analyst alerted for incident ${incident.id}.`;
    }
    async evaluateAgainstZeroTrustPolicies(userId, context) {
        const { logger: evalLogger } = require('../server');
        evalLogger.info('Evaluating request against Zero Trust policies', { userId });
        const sortedPolicies = [...this.zeroTrustPolicies].sort((a, b) => b.priority - a.priority);
        for (const policy of sortedPolicies) {
            const matches = this.evaluatePolicyConditions(policy, context);
            if (matches) {
                const { logger: matchLogger } = require('../server');
                matchLogger.info('Policy matched', {
                    policyId: policy.id,
                    policyName: policy.name,
                    action: policy.action,
                    userId
                });
                return {
                    action: policy.action,
                    reason: `Matched policy: ${policy.name}`
                };
            }
        }
        return {
            action: 'deny',
            reason: 'No matching policies, defaulting to deny (Zero Trust)'
        };
    }
    evaluatePolicyConditions(policy, context) {
        for (const condition of policy.conditions) {
            let value;
            switch (condition.type) {
                case 'identity':
                    value = context.identity?.[condition.attribute];
                    break;
                case 'device':
                    value = context.device?.[condition.attribute];
                    break;
                case 'behavior':
                    value = context.behavior?.[condition.attribute];
                    break;
                case 'context':
                    value = context[condition.attribute];
                    break;
                default:
                    value = context[condition.attribute];
            }
            switch (condition.operator) {
                case 'equals':
                    if (value !== condition.value)
                        return false;
                    break;
                case 'notEquals':
                    if (value === condition.value)
                        return false;
                    break;
                case 'greaterThan':
                    if (value <= condition.value)
                        return false;
                    break;
                case 'lessThan':
                    if (value >= condition.value)
                        return false;
                    break;
                case 'contains':
                    if (!value || !value.includes(condition.value))
                        return false;
                    break;
                case 'notContains':
                    if (value && value.includes(condition.value))
                        return false;
                    break;
            }
        }
        return true;
    }
    async addZeroTrustPolicy(policy) {
        this.zeroTrustPolicies.push(policy);
        const { logger: addPolicyLogger } = require('../server');
        addPolicyLogger.info('Added new Zero Trust policy', { policyId: policy.id, policyName: policy.name });
    }
    async removeZeroTrustPolicy(policyId) {
        const initialLength = this.zeroTrustPolicies.length;
        this.zeroTrustPolicies = this.zeroTrustPolicies.filter(policy => policy.id !== policyId);
        const removed = initialLength > this.zeroTrustPolicies.length;
        const { logger: removePolicyLogger } = require('../server');
        if (removed) {
            removePolicyLogger.info('Removed Zero Trust policy', { policyId });
        }
        else {
            removePolicyLogger.warn('Policy not found for removal', { policyId });
        }
        return removed;
    }
    getActionHistory(incidentId) {
        if (incidentId) {
            return this.actions.filter(action => action.incidentId === incidentId);
        }
        return [...this.actions];
    }
    getActiveSimulations() {
        return this.actions.filter(action => action.simulated && action.status === 'simulated');
    }
    async overrideAutonomousAction(actionId, analystId) {
        const action = this.actions.find(a => a.id === actionId);
        const { logger: overrideLogger } = require('../server');
        if (!action) {
            overrideLogger.warn('Action not found for override', { actionId, analystId });
            return false;
        }
        overrideLogger.info('Autonomous action overridden by analyst', {
            actionId,
            analystId,
            originalStatus: action.status
        });
        return true;
    }
}
exports.AutonomousResponseEngine = AutonomousResponseEngine;
//# sourceMappingURL=AutonomousResponseEngine.js.map