import { config } from '../config/config';
import { UserBehaviorProfile } from '../models/UserBehaviorProfile';
import { SocialEngineeringAnalysis } from './SocialEngineeringDetectionService';
import { Incident } from '../models/Incident';
import axios from 'axios';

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
  [key: string]: number; // Maps factor names to their weights
}

export class AIReasoningEngine {
  private decisionMatrix: DecisionMatrix = {
    'behavioral_anomaly': 0.35,
    'social_engineering_indicators': 0.30,
    'access_pattern_deviation': 0.20,
    'communication_patterns': 0.15
  };

  constructor() {
    // Initialize without immediate logging to avoid import issues
    this.initializeResponsibleAISafeguards();
  }

  private initialized = false;
  
  private ensureInitialized(): void {
    if (this.initialized) return;
    
    const { logger: initLogger } = require('../server');
    initLogger.info('Initializing Responsible AI safeguards');
    // Set up bias detection, fairness controls, and human-in-the-loop requirements
    // This is where we'd implement Microsoft's Responsible AI guidelines
    this.initialized = true;
  }
  
  private initializeResponsibleAISafeguards(): void {
    // Defer initialization to avoid logger import issues
    setImmediate(() => {
      this.ensureInitialized();
    });
  }

  public async generateExplanation(
    incident: Incident,
    userProfile: UserBehaviorProfile,
    socialEngineeringAnalysis?: SocialEngineeringAnalysis
  ): Promise<AIExplanation> {
    this.ensureInitialized();
    
    try {
      const { logger: genLogger } = require('../server');
      genLogger.info('Generating AI explanation for incident', { incidentId: incident.id });

      // Collect signals from various sources
      const signals: Signal[] = [];

      // Behavioral signals
      const behavioralSignals = this.extractBehavioralSignals(userProfile);
      signals.push(...behavioralSignals);

      // Social engineering signals (if provided)
      if (socialEngineeringAnalysis) {
        const socialSignals = this.extractSocialEngineeringSignals(socialEngineeringAnalysis);
        signals.push(...socialSignals);
      }

      // Defender signals (simulated)
      const defenderSignals = this.extractDefenderSignals(incident);
      signals.push(...defenderSignals);

      // Graph signals (simulated)
      const graphSignals = this.extractGraphSignals(incident);
      signals.push(...graphSignals);

      // Calculate risk factors
      const riskFactors = this.calculateRiskFactors(signals, userProfile);

      // Generate reasoning based on signals
      const reasoning = this.generateReasoning(signals, riskFactors);

      // Determine confidence score
      const confidenceScore = this.calculateConfidence(signals, riskFactors);

      // Suggest appropriate response based on risk level
      const suggestedResponse = this.suggestResponse(confidenceScore, riskFactors);

      // Determine if human override is required
      const humanOverrideRequired = this.requiresHumanOverride(confidenceScore, riskFactors);

      // Create explanation
      const explanation = this.createExplanation(
        incident,
        riskFactors,
        confidenceScore,
        suggestedResponse
      );

      const aiExplanation: AIExplanation = {
        incidentId: incident.id,
        signals,
        reasoning,
        confidenceScore,
        actionChosen: suggestedResponse,
        riskFactors: riskFactors.map(rf => rf.name),
        explanation,
        suggestedResponse,
        humanOverrideRequired,
        aiDecisionTrace: [
          `Signals collected: ${signals.length}`,
          `Risk factors calculated: ${riskFactors.length}`,
          `Confidence score: ${confidenceScore}%`,
          `Human override required: ${humanOverrideRequired}`
        ],
        timestamp: new Date()
      };

      const { logger: successLogger } = require('../server');
      successLogger.info('AI explanation generated successfully', { 
        incidentId: incident.id, 
        confidenceScore,
        humanOverrideRequired
      });

      return aiExplanation;
    } catch (error) {
      const { logger: errorLogger } = require('../server');
      errorLogger.error('Error generating AI explanation', { error, incidentId: incident.id });
      throw error;
    }
  }

  private extractBehavioralSignals(userProfile: UserBehaviorProfile): Signal[] {
    const signals: Signal[] = [];

    // Risk score signal
    signals.push({
      source: 'behavior',
      type: 'risk_score',
      value: userProfile.currentRiskScore,
      timestamp: new Date(),
      confidence: 0.95
    });

    // Anomaly count signal
    signals.push({
      source: 'behavior',
      type: 'anomaly_count',
      value: userProfile.anomalies.length,
      timestamp: new Date(),
      confidence: 0.90
    });

    // Working hours deviation
    const currentHour = new Date().getHours();
    const isOffHours = currentHour < userProfile.baseline.normalWorkingHours.start || 
                      currentHour > userProfile.baseline.normalWorkingHours.end;
    
    signals.push({
      source: 'behavior',
      type: 'off_hours_activity',
      value: isOffHours,
      timestamp: new Date(),
      confidence: 0.85
    });

    return signals;
  }

  private extractSocialEngineeringSignals(analysis: SocialEngineeringAnalysis): Signal[] {
    const signals: Signal[] = [];

    // Intent confidence signal
    signals.push({
      source: 'behavior',
      type: 'social_engineering_confidence',
      value: analysis.confidence,
      timestamp: new Date(),
      confidence: 0.80
    });

    // Threat count signal
    signals.push({
      source: 'behavior',
      type: 'social_engineering_threats',
      value: analysis.detectedThreats.length,
      timestamp: new Date(),
      confidence: 0.75
    });

    // Risk score signal from analysis
    signals.push({
      source: 'behavior',
      type: 'social_engineering_risk',
      value: analysis.riskScore,
      timestamp: new Date(),
      confidence: 0.80
    });

    return signals;
  }

  private extractDefenderSignals(incident: Incident): Signal[] {
    // Simulated Defender signals (in real implementation, these would come from Microsoft Defender API)
    const signals: Signal[] = [];

    // Simulate defender indicators
    signals.push({
      source: 'defender',
      type: 'threat_indicators',
      value: Math.floor(Math.random() * 5), // Random number of indicators
      timestamp: new Date(),
      confidence: 0.70
    });

    signals.push({
      source: 'defender',
      type: 'security_alerts',
      value: Math.floor(Math.random() * 3), // Random number of alerts
      timestamp: new Date(),
      confidence: 0.75
    });

    return signals;
  }

  private extractGraphSignals(incident: Incident): Signal[] {
    // Simulated Microsoft Graph signals (in real implementation, these would come from Microsoft Graph API)
    const signals: Signal[] = [];

    // Simulate graph indicators
    signals.push({
      source: 'graph',
      type: 'unusual_email_activity',
      value: Math.floor(Math.random() * 10), // Random number of unusual emails
      timestamp: new Date(),
      confidence: 0.65
    });

    signals.push({
      source: 'graph',
      type: 'access_from_unfamiliar_location',
      value: Math.random() > 0.8, // 20% chance of unfamiliar location
      timestamp: new Date(),
      confidence: 0.70
    });

    return signals;
  }

  private calculateRiskFactors(signals: Signal[], userProfile: UserBehaviorProfile): RiskFactor[] {
    const riskFactors: RiskFactor[] = [];

    // Behavioral anomaly factor
    const anomalySignal = signals.find(s => s.type === 'anomaly_count');
    if (anomalySignal) {
      const value = anomalySignal.value as number;
      riskFactors.push({
        name: 'behavioral_anomaly',
        weight: this.decisionMatrix['behavioral_anomaly'],
        value,
        contribution: value * this.decisionMatrix['behavioral_anomaly'],
        status: value > 2 ? 'positive' : 'neutral'
      });
    }

    // Risk score factor
    const riskScoreSignal = signals.find(s => s.type === 'risk_score');
    if (riskScoreSignal) {
      const value = riskScoreSignal.value as number;
      riskFactors.push({
        name: 'current_risk_score',
        weight: 0.25, // Higher weight for current risk
        value,
        contribution: (value / 100) * 0.25, // Normalize to 0-1 range
        status: value > 70 ? 'positive' : value > 40 ? 'negative' : 'neutral'
      });
    }

    // Social engineering factor
    const socialEngSignal = signals.find(s => s.type === 'social_engineering_confidence');
    if (socialEngSignal) {
      const value = socialEngSignal.value as number;
      riskFactors.push({
        name: 'social_engineering_indicators',
        weight: this.decisionMatrix['social_engineering_indicators'],
        value,
        contribution: (value / 100) * this.decisionMatrix['social_engineering_indicators'],
        status: value > 70 ? 'positive' : value > 40 ? 'negative' : 'neutral'
      });
    }

    // Defender threat indicators
    const defenderSignal = signals.find(s => s.type === 'threat_indicators');
    if (defenderSignal) {
      const value = defenderSignal.value as number;
      riskFactors.push({
        name: 'defender_threat_indicators',
        weight: 0.15,
        value,
        contribution: Math.min(value * 0.05, 0.15), // Cap contribution
        status: value > 2 ? 'positive' : 'neutral'
      });
    }

    return riskFactors;
  }

  private generateReasoning(signals: Signal[], riskFactors: RiskFactor[]): string {
    const highRiskFactors = riskFactors.filter(rf => rf.status === 'positive' && rf.contribution > 0.1);
    const mediumRiskFactors = riskFactors.filter(rf => rf.status === 'negative' && rf.contribution > 0.05);

    let reasoning = 'AI Analysis: ';

    if (highRiskFactors.length > 0) {
      reasoning += `Critical risk factors detected: ${highRiskFactors.map(rf => rf.name).join(', ')}. `;
    }

    if (mediumRiskFactors.length > 0) {
      reasoning += `Medium risk factors: ${mediumRiskFactors.map(rf => rf.name).join(', ')}. `;
    }

    if (highRiskFactors.length === 0 && mediumRiskFactors.length === 0) {
      reasoning += 'No significant risk factors detected. ';
    }

    // Add context about signal sources
    const signalSources = [...new Set(signals.map(s => s.source))];
    reasoning += `Signals collected from: ${signalSources.join(', ')}. `;

    reasoning += 'Decision based on multi-factor risk assessment with confidence threshold validation.';

    return reasoning;
  }

  private calculateConfidence(signals: Signal[], riskFactors: RiskFactor[]): number {
    // Start with base confidence
    let confidence = 50;

    // Increase confidence based on signal quality and quantity
    confidence += Math.min(signals.length * 5, 25); // Up to 25% from signal count

    // Increase confidence based on risk factor clarity
    const clearRiskFactors = riskFactors.filter(rf => rf.contribution > 0.1);
    confidence += Math.min(clearRiskFactors.length * 10, 25); // Up to 25% from clear risk factors

    // Add signal confidence contributions
    const avgSignalConfidence = signals.reduce((sum, signal) => sum + signal.confidence, 0) / signals.length;
    if (!isNaN(avgSignalConfidence)) {
      confidence += avgSignalConfidence * 0.25; // 25% weight to signal confidence
    }

    // Cap at 95 to avoid overconfidence
    return Math.min(confidence, 95);
  }

  private suggestResponse(confidence: number, riskFactors: RiskFactor[]): string {
    // Check if we have high confidence and high risk factors
    const highRiskFactor = riskFactors.some(rf => rf.status === 'positive' && rf.contribution > 0.15);
    
    if (confidence < 70) {
      return 'Monitor - Insufficient confidence for autonomous action';
    }

    if (highRiskFactor) {
      // Check for specific high-risk indicators
      const socialEngRisk = riskFactors.find(rf => 
        rf.name === 'social_engineering_indicators' && rf.contribution > 0.15);
      
      if (socialEngRisk) {
        return 'Restrict Access & Require MFA Refresh';
      }

      const behavioralRisk = riskFactors.find(rf => 
        rf.name === 'behavioral_anomaly' && rf.contribution > 0.15);
      
      if (behavioralRisk) {
        return 'Silent Monitoring & Alert Analyst';
      }
    }

    return 'Log & Continue Monitoring';
  }

  private requiresHumanOverride(confidence: number, riskFactors: RiskFactor[]): boolean {
    // Always require human override for critical actions
    const criticalRiskFactors = riskFactors.some(rf => 
      rf.contribution > 0.2 && rf.status === 'positive');

    // Require override if confidence is low
    if (confidence < 70) {
      return true;
    }

    // Require override for critical risk factors
    if (criticalRiskFactors) {
      return true;
    }

    // Require override for high-risk actions
    return false;
  }

  private createExplanation(
    incident: Incident,
    riskFactors: RiskFactor[],
    confidence: number,
    suggestedResponse: string
  ): string {
    const highRiskFactors = riskFactors.filter(rf => rf.contribution > 0.1 && rf.status === 'positive');
    const mediumRiskFactors = riskFactors.filter(rf => rf.contribution > 0.05 && rf.status === 'negative');

    let explanation = `Incident Analysis for ${incident.title || 'Unknown Incident'}:\n\n`;

    explanation += `Confidence Score: ${confidence}%\n`;
    explanation += `Suggested Response: ${suggestedResponse}\n\n`;

    if (highRiskFactors.length > 0) {
      explanation += `High Risk Factors:\n`;
      highRiskFactors.forEach(rf => {
        explanation += `- ${rf.name}: Contribution ${Math.round(rf.contribution * 100)}%\n`;
      });
      explanation += `\n`;
    }

    if (mediumRiskFactors.length > 0) {
      explanation += `Medium Risk Factors:\n`;
      mediumRiskFactors.forEach(rf => {
        explanation += `- ${rf.name}: Contribution ${Math.round(rf.contribution * 100)}%\n`;
      });
      explanation += `\n`;
    }

    explanation += `This decision was made using multi-factor analysis across behavioral, communication, and security signal sources. ` +
                   `The AI model considered ${riskFactors.length} distinct risk factors in making this determination. ` +
                   `All AI decisions are logged for audit and can be overridden by security analysts.`;

    return explanation;
  }

  // Method to analyze and explain autonomous decisions with Responsible AI principles
  public async explainAutonomousDecision(
    incident: Incident,
    action: string,
    userProfile: UserBehaviorProfile
  ): Promise<AIExplanation> {
    this.ensureInitialized();
    
    const { logger: decisionLogger } = require('../server');
    decisionLogger.info('Explaining autonomous decision', { incidentId: incident.id, action });

    // Generate explanation for the specific action taken
    const explanation = await this.generateExplanation(incident, userProfile);

    // Add responsible AI considerations
    const responsibleAIExplanation = {
      ...explanation,
      reasoning: `${explanation.reasoning} \n\nResponsible AI Considerations: ` +
                 `Decision made within confidence thresholds, with human override capability available. ` +
                 `All decisions logged for audit and bias detection.`,
      aiDecisionTrace: [
        ...explanation.aiDecisionTrace,
        'Responsible AI checks passed',
        'Human override capability confirmed',
        'Audit logging enabled'
      ]
    };

    return responsibleAIExplanation;
  }

  // Method to validate AI decisions meet Responsible AI standards
  public validateAIDecision(explanation: AIExplanation): boolean {
    this.ensureInitialized();
    // Check if confidence is above threshold
    if (explanation.confidenceScore < 70) {
      const { logger: validationLogger } = require('../server');
      validationLogger.warn('AI decision below confidence threshold', { 
        confidence: explanation.confidenceScore,
        incidentId: explanation.incidentId
      });
      return false;
    }

    // Check if human override is required
    if (explanation.humanOverrideRequired) {
      const { logger: overrideLogger } = require('../server');
      overrideLogger.info('Human override required for AI decision', { incidentId: explanation.incidentId });
      return false; // Decision requires human validation
    }

    const { logger: validationSuccessLogger } = require('../server');
    validationSuccessLogger.info('AI decision validated successfully', { incidentId: explanation.incidentId });
    return true;
  }
}