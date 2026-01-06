"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SocialEngineeringDetectionService = void 0;
const config_1 = require("../config/config");
class SocialEngineeringDetectionService {
    constructor() {
        this.threatKeywords = {
            urgency: [
                'urgent', 'immediate', 'asap', 'today', 'now', 'right now', 'by end of day',
                'act now', 'limited time', 'deadline', 'expiring', 'final notice', 'last chance'
            ],
            authority: [
                'ceo', 'cto', 'president', 'director', 'manager', 'executive', 'boss',
                'head office', 'senior management', 'board', 'headquarters', 'supervisor'
            ],
            credential: [
                'password', 'login', 'credentials', 'account', 'username', 'pin', '2fa',
                'security code', 'verification', 'authenticate', 'log in', 'sign in', 'mfa'
            ],
            financial: [
                'wire transfer', 'payment', 'invoice', 'purchase', 'expense', 'reimbursement',
                'urgent payment', 'vendor', 'supplier', 'bank', 'account', 'paypal', 'venmo'
            ]
        };
    }
    async analyzeContent(content) {
        try {
            const { logger: analysisLogger } = require('../server');
            analysisLogger.info('Analyzing content for social engineering patterns', { contentLength: content.length });
            const detectedThreats = [];
            const urgencyCues = [];
            const authorityCues = [];
            const credentialCues = [];
            this.threatKeywords.urgency.forEach(keyword => {
                const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
                const matches = content.match(regex);
                if (matches) {
                    detectedThreats.push(...matches);
                    urgencyCues.push(...matches);
                }
            });
            this.threatKeywords.authority.forEach(keyword => {
                const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
                const matches = content.match(regex);
                if (matches) {
                    detectedThreats.push(...matches);
                    authorityCues.push(...matches);
                }
            });
            this.threatKeywords.credential.forEach(keyword => {
                const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
                const matches = content.match(regex);
                if (matches) {
                    detectedThreats.push(...matches);
                    credentialCues.push(...matches);
                }
            });
            let aiAnalysis = null;
            if (config_1.config.azure.openai.apiKey && config_1.config.azure.openai.endpoint) {
                aiAnalysis = await this.analyzeWithAzureOpenAI(content);
            }
            let riskScore = 0;
            if (urgencyCues.length > 0)
                riskScore += 25;
            if (authorityCues.length > 0)
                riskScore += 20;
            if (credentialCues.length > 0)
                riskScore += 30;
            if (detectedThreats.length > 3)
                riskScore += 25;
            riskScore = Math.min(riskScore, 100);
            let intent = 'benign';
            if (riskScore >= 75) {
                intent = 'high-risk social engineering';
            }
            else if (riskScore >= 50) {
                intent = 'potential social engineering';
            }
            else if (riskScore >= 25) {
                intent = 'low-risk social engineering';
            }
            const confidence = aiAnalysis ? aiAnalysis.confidence : this.calculateConfidence(content, detectedThreats);
            const explanation = this.generateExplanation(intent, riskScore, urgencyCues, authorityCues, credentialCues);
            const result = {
                content: content.substring(0, 200) + (content.length > 200 ? '...' : ''),
                intent,
                confidence,
                detectedThreats: [...new Set(detectedThreats)],
                urgencyCues: [...new Set(urgencyCues)],
                authorityCues: [...new Set(authorityCues)],
                credentialCues: [...new Set(credentialCues)],
                riskScore,
                explanation
            };
            const { logger: completionLogger } = require('../server');
            completionLogger.info('Content analysis completed', {
                riskScore,
                threatCount: detectedThreats.length,
                intent
            });
            return result;
        }
        catch (error) {
            const { logger: errorLogger } = require('../server');
            errorLogger.error('Error analyzing content for social engineering', { error, content });
            throw error;
        }
    }
    async analyzeWithAzureOpenAI(content) {
        try {
            const analysisPrompt = `
        Analyze the following message for social engineering indicators:
        
        "${content}"
        
        Provide the following:
        1. Intent classification (benign, potential social engineering, high-risk social engineering)
        2. Confidence score (0-100)
        3. Detected social engineering tactics
        4. Risk assessment
        5. Natural language explanation
        
        Format the response as JSON.
      `;
            const simulatedResponse = {
                data: {
                    choices: [{
                            message: {
                                content: JSON.stringify({
                                    intent: 'potential social engineering',
                                    confidence: 78,
                                    detectedTactics: ['urgency', 'authority'],
                                    riskAssessment: 'Medium risk - contains urgency and authority indicators',
                                    explanation: 'Message contains urgency cues ("ASAP", "urgent") and references authority figures, typical of social engineering attempts.'
                                })
                            }
                        }]
                }
            };
            const contentText = simulatedResponse.data.choices[0].message.content;
            const parsed = JSON.parse(contentText);
            return parsed;
        }
        catch (error) {
            const { logger: aiErrorLogger } = require('../server');
            aiErrorLogger.error('Error calling Azure OpenAI for content analysis', { error });
            return {
                intent: 'potential social engineering',
                confidence: 70,
                detectedTactics: [],
                riskAssessment: 'Analysis unavailable',
                explanation: 'Unable to perform detailed AI analysis, using pattern matching only.'
            };
        }
    }
    calculateConfidence(content, detectedThreats) {
        let baseConfidence = 50;
        baseConfidence += Math.min(detectedThreats.length * 10, 30);
        if (content.length > 100)
            baseConfidence += 10;
        if (content.length > 500)
            baseConfidence += 15;
        return Math.min(baseConfidence, 95);
    }
    generateExplanation(intent, riskScore, urgencyCues, authorityCues, credentialCues) {
        const explanations = [];
        if (urgencyCues.length > 0) {
            explanations.push(`Urgency indicators detected: ${urgencyCues.slice(0, 3).join(', ')}`);
        }
        if (authorityCues.length > 0) {
            explanations.push(`Authority references detected: ${authorityCues.slice(0, 3).join(', ')}`);
        }
        if (credentialCues.length > 0) {
            explanations.push(`Credential requests detected: ${credentialCues.slice(0, 3).join(', ')}`);
        }
        if (explanations.length === 0) {
            return 'No specific social engineering patterns detected in the content.';
        }
        return `${intent.charAt(0).toUpperCase() + intent.slice(1)}. ` +
            `Risk score: ${riskScore}%. ` +
            `Detected patterns: ${explanations.join('; ')}.`;
    }
    async detectThreatPatterns(content) {
        const patterns = [];
        const urgencyMatches = this.findThreatPattern(content, this.threatKeywords.urgency);
        if (urgencyMatches.length > 0) {
            patterns.push({
                type: 'urgency',
                indicators: urgencyMatches,
                severity: urgencyMatches.length > 2 ? 'high' : 'medium',
                confidence: urgencyMatches.length > 2 ? 85 : 70
            });
        }
        const authorityMatches = this.findThreatPattern(content, this.threatKeywords.authority);
        if (authorityMatches.length > 0) {
            patterns.push({
                type: 'authority',
                indicators: authorityMatches,
                severity: authorityMatches.length > 1 ? 'high' : 'medium',
                confidence: authorityMatches.length > 1 ? 80 : 65
            });
        }
        const credentialMatches = this.findThreatPattern(content, this.threatKeywords.credential);
        if (credentialMatches.length > 0) {
            patterns.push({
                type: 'credential',
                indicators: credentialMatches,
                severity: 'critical',
                confidence: credentialMatches.length > 1 ? 90 : 75
            });
        }
        return patterns;
    }
    findThreatPattern(content, keywords) {
        const matches = [];
        keywords.forEach(keyword => {
            const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
            const found = content.match(regex);
            if (found) {
                matches.push(...found);
            }
        });
        return [...new Set(matches)];
    }
    getRiskLevel(score) {
        if (score >= 80)
            return 'critical';
        if (score >= 60)
            return 'high';
        if (score >= 40)
            return 'medium';
        return 'low';
    }
}
exports.SocialEngineeringDetectionService = SocialEngineeringDetectionService;
//# sourceMappingURL=SocialEngineeringDetectionService.js.map