import { config } from '../config/config';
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

export class AutonomousResponseEngine {
  private actions: AutonomousAction[] = [];
  private zeroTrustPolicies: ZeroTrustPolicy[] = [];
  private readonly defaultPolicies: ZeroTrustPolicy[] = [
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

  private initialized = false;
  
  constructor() {
    // Defer initialization to avoid logger import issues
    setImmediate(() => {
      this.ensureInitialized();
      this.initializeDefaultPolicies();
    });
  }

  private ensureInitialized(): void {
    if (this.initialized) return;
    
    const { logger: initLogger } = require('../server');
    initLogger.info('Autonomous Response Engine initialized');
    this.initialized = true;
  }
  
  private initializeDefaultPolicies(): void {
    this.zeroTrustPolicies = [...this.defaultPolicies];
    const { logger: policyLogger } = require('../server');
    policyLogger.info('Default Zero Trust policies loaded', { count: this.zeroTrustPolicies.length });
  }

  public async executeAutonomousResponse(
    incident: Incident,
    aiExplanation: AIExplanation,
    simulateOnly: boolean = true
  ): Promise<AutonomousAction> {
    try {
      const { logger: responseLogger } = require('../server');
      responseLogger.info('Executing autonomous response', { 
        incidentId: incident.id, 
        simulateOnly,
        confidence: aiExplanation.confidenceScore 
      });

      // Determine appropriate action based on AI explanation
      const actionType = this.determineActionType(aiExplanation, incident);

      // Create action record
      const action: AutonomousAction = {
        id: `action-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        incidentId: incident.id,
        actionType,
        status: 'pending',
        executedAt: new Date(),
        result: '',
        simulated: simulateOnly,
        confidenceThreshold: aiExplanation.confidenceScore
      };

      // Execute action based on type
      let result: string;
      if (simulateOnly) {
        result = await this.simulateAction(actionType, incident);
        action.status = 'simulated';
      } else {
        result = await this.executeAction(actionType, incident);
        action.status = 'executed';
      }

      action.result = result;

      // Log the action
      this.actions.push(action);
      const { logger: completionLogger } = require('../server');
      completionLogger.info('Autonomous action completed', { 
        actionId: action.id, 
        actionType, 
        status: action.status,
        result 
      });

      return action;
    } catch (error) {
      const { logger: errorLogger } = require('../server');
      errorLogger.error('Error executing autonomous response', { error, incidentId: incident.id });
      throw error;
    }
  }

  private determineActionType(aiExplanation: AIExplanation, incident: Incident): AutonomousAction['actionType'] {
    const { confidenceScore, riskFactors, suggestedResponse } = aiExplanation;

    // Check if human override is required
    if (aiExplanation.humanOverrideRequired) {
      return 'alert-analyst';
    }

    // If confidence is too low, don't take autonomous action
    if (confidenceScore < 70) {
      return 'alert-analyst';
    }

    // Determine action based on risk factors
    if (riskFactors.includes('social_engineering_indicators')) {
      return 'access-restriction';
    }

    if (riskFactors.includes('behavioral_anomaly') && confidenceScore > 85) {
      return 'mfa-refresh';
    }

    if (riskFactors.includes('current_risk_score') && incident.riskScore > 80) {
      return 'access-restriction';
    }

    // Default to monitoring for medium risk
    if (confidenceScore > 50) {
      return 'silent-monitoring';
    }

    // For the suggested response from AI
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

  private async simulateAction(actionType: AutonomousAction['actionType'], incident: Incident): Promise<string> {
    // Simulate the action without actually executing it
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

  private async executeAction(actionType: AutonomousAction['actionType'], incident: Incident): Promise<string> {
    // Execute the actual action (in a real implementation, this would call various APIs)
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
    } catch (error) {
      const { logger: actionErrorLogger } = require('../server');
      actionErrorLogger.error('Error executing autonomous action', { error, actionType, incidentId: incident.id });
      return `Error executing action: ${(error as Error).message}`;
    }
  }

  private async executeMFARefresh(incident: Incident): Promise<string> {
    // In a real implementation, this would call Microsoft Graph API to require MFA refresh
    const { logger: mfaLogger } = require('../server');
    mfaLogger.info('Executing MFA refresh', { userId: incident.affectedUsers[0] || 'unknown' });
    
    // Simulate calling Microsoft Graph API to require MFA
    // await graphClient.users.byId(userId).authentication.methods.mfaRequired
    return `MFA refresh required for user ${incident.affectedUsers[0] || 'unknown'}.`;
  }

  private async executeAccessRestriction(incident: Incident): Promise<string> {
    // In a real implementation, this would call Microsoft Graph API to restrict access
    const { logger: accessLogger } = require('../server');
    accessLogger.info('Executing access restriction', { userId: incident.affectedUsers[0] || 'unknown' });
    
    // Simulate calling Microsoft Graph API to restrict access
    // await graphClient.users.byId(userId).assignLicense(licenseOptions)
    return `Access restricted for user ${incident.affectedUsers[0] || 'unknown'}.`;
  }

  private async executeSilentMonitoring(incident: Incident): Promise<string> {
    // In a real implementation, this would set up monitoring rules
    const { logger: monitorLogger } = require('../server');
    monitorLogger.info('Executing silent monitoring', { userId: incident.affectedUsers[0] || 'unknown' });
    
    // Simulate setting up monitoring rules
    return `Silent monitoring activated for user ${incident.affectedUsers[0] || 'unknown'}.`;
  }

  private async executeSessionTermination(incident: Incident): Promise<string> {
    // In a real implementation, this would call Microsoft Graph API to revoke sessions
    const { logger: sessionLogger } = require('../server');
    sessionLogger.info('Executing session termination', { userId: incident.affectedUsers[0] || 'unknown' });
    
    // Simulate calling Microsoft Graph API to revoke user sessions
    // await graphClient.users.byId(userId).revokeSignInSessions()
    return `User session terminated for ${incident.affectedUsers[0] || 'unknown'}.`;
  }

  private async executeAlertAnalyst(incident: Incident): Promise<string> {
    // In a real implementation, this would create a ticket or send notification
    const { logger: alertLogger } = require('../server');
    alertLogger.info('Alerting security analyst', { incidentId: incident.id });
    
    // Simulate creating an alert for security analysts
    return `Security analyst alerted for incident ${incident.id}.`;
  }

  public async evaluateAgainstZeroTrustPolicies(
    userId: string,
    context: any
  ): Promise<{ action: 'allow' | 'deny' | 'challenge' | 'monitor'; reason: string }> {
    const { logger: evalLogger } = require('../server');
    evalLogger.info('Evaluating request against Zero Trust policies', { userId });

    // Sort policies by priority (highest first)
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

    // Default to deny if no policies match (Zero Trust principle)
    return {
      action: 'deny',
      reason: 'No matching policies, defaulting to deny (Zero Trust)'
    };
  }

  private evaluatePolicyConditions(policy: ZeroTrustPolicy, context: any): boolean {
    for (const condition of policy.conditions) {
      let value: any;

      // Extract value based on condition type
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

      // Evaluate condition based on operator
      switch (condition.operator) {
        case 'equals':
          if (value !== condition.value) return false;
          break;
        case 'notEquals':
          if (value === condition.value) return false;
          break;
        case 'greaterThan':
          if (value <= condition.value) return false;
          break;
        case 'lessThan':
          if (value >= condition.value) return false;
          break;
        case 'contains':
          if (!value || !value.includes(condition.value)) return false;
          break;
        case 'notContains':
          if (value && value.includes(condition.value)) return false;
          break;
      }
    }

    return true;
  }

  public async addZeroTrustPolicy(policy: ZeroTrustPolicy): Promise<void> {
    this.zeroTrustPolicies.push(policy);
    const { logger: addPolicyLogger } = require('../server');
    addPolicyLogger.info('Added new Zero Trust policy', { policyId: policy.id, policyName: policy.name });
  }

  public async removeZeroTrustPolicy(policyId: string): Promise<boolean> {
    const initialLength = this.zeroTrustPolicies.length;
    this.zeroTrustPolicies = this.zeroTrustPolicies.filter(policy => policy.id !== policyId);
    
    const removed = initialLength > this.zeroTrustPolicies.length;
    const { logger: removePolicyLogger } = require('../server');
    if (removed) {
      removePolicyLogger.info('Removed Zero Trust policy', { policyId });
    } else {
      removePolicyLogger.warn('Policy not found for removal', { policyId });
    }
    
    return removed;
  }

  public getActionHistory(incidentId?: string): AutonomousAction[] {
    if (incidentId) {
      return this.actions.filter(action => action.incidentId === incidentId);
    }
    return [...this.actions];
  }

  public getActiveSimulations(): AutonomousAction[] {
    return this.actions.filter(action => action.simulated && action.status === 'simulated');
  }

  public async overrideAutonomousAction(actionId: string, analystId: string): Promise<boolean> {
    const action = this.actions.find(a => a.id === actionId);
    const { logger: overrideLogger } = require('../server');
    if (!action) {
      overrideLogger.warn('Action not found for override', { actionId, analystId });
      return false;
    }

    // Log the override
    overrideLogger.info('Autonomous action overridden by analyst', { 
      actionId, 
      analystId,
      originalStatus: action.status 
    });

    // In a real implementation, we might reverse the action here
    // For demo, we'll just log it
    return true;
  }
}