import { UserBehaviorProfile } from '../models/UserBehaviorProfile';
import { SocialEngineeringAnalysis } from './SocialEngineeringDetectionService';
import { Incident } from '../models/Incident';
export interface Signal {
    source: 'defender' | 'graph' | 'behavior' | 'user' | 'external';
    type: string;
    value: any;
    timestamp: Date;
    confidence: number;
}
export interface AIExplanation {
    incidentId: string;
    signals: Signal[];
    reasoning: string;
    confidenceScore: number;
    actionChosen: string;
    riskFactors: string[];
    explanation: string;
    suggestedResponse: string;
    humanOverrideRequired: boolean;
    aiDecisionTrace: string[];
    timestamp: Date;
}
export interface RiskFactor {
    name: string;
    weight: number;
    value: number;
    contribution: number;
    status: 'positive' | 'negative' | 'neutral';
}
export interface DecisionMatrix {
    [key: string]: number;
}
export declare class AIReasoningEngine {
    private decisionMatrix;
    constructor();
    private initialized;
    private ensureInitialized;
    private initializeResponsibleAISafeguards;
    generateExplanation(incident: Incident, userProfile: UserBehaviorProfile, socialEngineeringAnalysis?: SocialEngineeringAnalysis): Promise<AIExplanation>;
    private extractBehavioralSignals;
    private extractSocialEngineeringSignals;
    private extractDefenderSignals;
    private extractGraphSignals;
    private calculateRiskFactors;
    private generateReasoning;
    private calculateConfidence;
    private suggestResponse;
    private requiresHumanOverride;
    private createExplanation;
    explainAutonomousDecision(incident: Incident, action: string, userProfile: UserBehaviorProfile): Promise<AIExplanation>;
    validateAIDecision(explanation: AIExplanation): boolean;
}
//# sourceMappingURL=AIReasoningEngine.d.ts.map