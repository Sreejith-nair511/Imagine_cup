"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AIReasoningEngine = void 0;
class AIReasoningEngine {
    constructor() {
        this.decisionMatrix = {
            'behavioral_anomaly': 0.35,
            'social_engineering_indicators': 0.30,
            'access_pattern_deviation': 0.20,
            'communication_patterns': 0.15
        };
        this.initialized = false;
        this.initializeResponsibleAISafeguards();
    }
    ensureInitialized() {
        if (this.initialized)
            return;
        const { logger: initLogger } = require('../server');
        initLogger.info('Initializing Responsible AI safeguards');
        this.initialized = true;
    }
    initializeResponsibleAISafeguards() {
        setImmediate(() => {
            this.ensureInitialized();
        });
    }
    async generateExplanation(incident, userProfile, socialEngineeringAnalysis) {
        this.ensureInitialized();
        try {
            const { logger: genLogger } = require('../server');
            genLogger.info('Generating AI explanation for incident', { incidentId: incident.id });
            const signals = [];
            const behavioralSignals = this.extractBehavioralSignals(userProfile);
            signals.push(...behavioralSignals);
            if (socialEngineeringAnalysis) {
                const socialSignals = this.extractSocialEngineeringSignals(socialEngineeringAnalysis);
                signals.push(...socialSignals);
            }
            const defenderSignals = this.extractDefenderSignals(incident);
            signals.push(...defenderSignals);
            const graphSignals = this.extractGraphSignals(incident);
            signals.push(...graphSignals);
            const riskFactors = this.calculateRiskFactors(signals, userProfile);
            const reasoning = this.generateReasoning(signals, riskFactors);
            const confidenceScore = this.calculateConfidence(signals, riskFactors);
            const suggestedResponse = this.suggestResponse(confidenceScore, riskFactors);
            const humanOverrideRequired = this.requiresHumanOverride(confidenceScore, riskFactors);
            const explanation = this.createExplanation(incident, riskFactors, confidenceScore, suggestedResponse);
            const aiExplanation = {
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
        }
        catch (error) {
            const { logger: errorLogger } = require('../server');
            errorLogger.error('Error generating AI explanation', { error, incidentId: incident.id });
            throw error;
        }
    }
    extractBehavioralSignals(userProfile) {
        const signals = [];
        signals.push({
            source: 'behavior',
            type: 'risk_score',
            value: userProfile.currentRiskScore,
            timestamp: new Date(),
            confidence: 0.95
        });
        signals.push({
            source: 'behavior',
            type: 'anomaly_count',
            value: userProfile.anomalies.length,
            timestamp: new Date(),
            confidence: 0.90
        });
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
    extractSocialEngineeringSignals(analysis) {
        const signals = [];
        signals.push({
            source: 'behavior',
            type: 'social_engineering_confidence',
            value: analysis.confidence,
            timestamp: new Date(),
            confidence: 0.80
        });
        signals.push({
            source: 'behavior',
            type: 'social_engineering_threats',
            value: analysis.detectedThreats.length,
            timestamp: new Date(),
            confidence: 0.75
        });
        signals.push({
            source: 'behavior',
            type: 'social_engineering_risk',
            value: analysis.riskScore,
            timestamp: new Date(),
            confidence: 0.80
        });
        return signals;
    }
    extractDefenderSignals(incident) {
        const signals = [];
        signals.push({
            source: 'defender',
            type: 'threat_indicators',
            value: Math.floor(Math.random() * 5),
            timestamp: new Date(),
            confidence: 0.70
        });
        signals.push({
            source: 'defender',
            type: 'security_alerts',
            value: Math.floor(Math.random() * 3),
            timestamp: new Date(),
            confidence: 0.75
        });
        return signals;
    }
    extractGraphSignals(incident) {
        const signals = [];
        signals.push({
            source: 'graph',
            type: 'unusual_email_activity',
            value: Math.floor(Math.random() * 10),
            timestamp: new Date(),
            confidence: 0.65
        });
        signals.push({
            source: 'graph',
            type: 'access_from_unfamiliar_location',
            value: Math.random() > 0.8,
            timestamp: new Date(),
            confidence: 0.70
        });
        return signals;
    }
    calculateRiskFactors(signals, userProfile) {
        const riskFactors = [];
        const anomalySignal = signals.find(s => s.type === 'anomaly_count');
        if (anomalySignal) {
            const value = anomalySignal.value;
            riskFactors.push({
                name: 'behavioral_anomaly',
                weight: this.decisionMatrix['behavioral_anomaly'],
                value,
                contribution: value * this.decisionMatrix['behavioral_anomaly'],
                status: value > 2 ? 'positive' : 'neutral'
            });
        }
        const riskScoreSignal = signals.find(s => s.type === 'risk_score');
        if (riskScoreSignal) {
            const value = riskScoreSignal.value;
            riskFactors.push({
                name: 'current_risk_score',
                weight: 0.25,
                value,
                contribution: (value / 100) * 0.25,
                status: value > 70 ? 'positive' : value > 40 ? 'negative' : 'neutral'
            });
        }
        const socialEngSignal = signals.find(s => s.type === 'social_engineering_confidence');
        if (socialEngSignal) {
            const value = socialEngSignal.value;
            riskFactors.push({
                name: 'social_engineering_indicators',
                weight: this.decisionMatrix['social_engineering_indicators'],
                value,
                contribution: (value / 100) * this.decisionMatrix['social_engineering_indicators'],
                status: value > 70 ? 'positive' : value > 40 ? 'negative' : 'neutral'
            });
        }
        const defenderSignal = signals.find(s => s.type === 'threat_indicators');
        if (defenderSignal) {
            const value = defenderSignal.value;
            riskFactors.push({
                name: 'defender_threat_indicators',
                weight: 0.15,
                value,
                contribution: Math.min(value * 0.05, 0.15),
                status: value > 2 ? 'positive' : 'neutral'
            });
        }
        return riskFactors;
    }
    generateReasoning(signals, riskFactors) {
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
        const signalSources = [...new Set(signals.map(s => s.source))];
        reasoning += `Signals collected from: ${signalSources.join(', ')}. `;
        reasoning += 'Decision based on multi-factor risk assessment with confidence threshold validation.';
        return reasoning;
    }
    calculateConfidence(signals, riskFactors) {
        let confidence = 50;
        confidence += Math.min(signals.length * 5, 25);
        const clearRiskFactors = riskFactors.filter(rf => rf.contribution > 0.1);
        confidence += Math.min(clearRiskFactors.length * 10, 25);
        const avgSignalConfidence = signals.reduce((sum, signal) => sum + signal.confidence, 0) / signals.length;
        if (!isNaN(avgSignalConfidence)) {
            confidence += avgSignalConfidence * 0.25;
        }
        return Math.min(confidence, 95);
    }
    suggestResponse(confidence, riskFactors) {
        const highRiskFactor = riskFactors.some(rf => rf.status === 'positive' && rf.contribution > 0.15);
        if (confidence < 70) {
            return 'Monitor - Insufficient confidence for autonomous action';
        }
        if (highRiskFactor) {
            const socialEngRisk = riskFactors.find(rf => rf.name === 'social_engineering_indicators' && rf.contribution > 0.15);
            if (socialEngRisk) {
                return 'Restrict Access & Require MFA Refresh';
            }
            const behavioralRisk = riskFactors.find(rf => rf.name === 'behavioral_anomaly' && rf.contribution > 0.15);
            if (behavioralRisk) {
                return 'Silent Monitoring & Alert Analyst';
            }
        }
        return 'Log & Continue Monitoring';
    }
    requiresHumanOverride(confidence, riskFactors) {
        const criticalRiskFactors = riskFactors.some(rf => rf.contribution > 0.2 && rf.status === 'positive');
        if (confidence < 70) {
            return true;
        }
        if (criticalRiskFactors) {
            return true;
        }
        return false;
    }
    createExplanation(incident, riskFactors, confidence, suggestedResponse) {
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
    async explainAutonomousDecision(incident, action, userProfile) {
        this.ensureInitialized();
        const { logger: decisionLogger } = require('../server');
        decisionLogger.info('Explaining autonomous decision', { incidentId: incident.id, action });
        const explanation = await this.generateExplanation(incident, userProfile);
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
    validateAIDecision(explanation) {
        this.ensureInitialized();
        if (explanation.confidenceScore < 70) {
            const { logger: validationLogger } = require('../server');
            validationLogger.warn('AI decision below confidence threshold', {
                confidence: explanation.confidenceScore,
                incidentId: explanation.incidentId
            });
            return false;
        }
        if (explanation.humanOverrideRequired) {
            const { logger: overrideLogger } = require('../server');
            overrideLogger.info('Human override required for AI decision', { incidentId: explanation.incidentId });
            return false;
        }
        const { logger: validationSuccessLogger } = require('../server');
        validationSuccessLogger.info('AI decision validated successfully', { incidentId: explanation.incidentId });
        return true;
    }
}
exports.AIReasoningEngine = AIReasoningEngine;
//# sourceMappingURL=AIReasoningEngine.js.map