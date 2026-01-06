import { config } from '../config/config';
import axios from 'axios';

export interface SocialEngineeringAnalysis {
  content: string;
  intent: string;
  confidence: number;
  detectedThreats: string[];
  urgencyCues: string[];
  authorityCues: string[];
  credentialCues: string[];
  riskScore: number;
  explanation: string;
}

export interface ThreatPattern {
  type: 'urgency' | 'authority' | 'credential' | 'financial' | 'malware';
  indicators: string[];
  severity: 'low' | 'medium' | 'high' | 'critical';
  confidence: number;
}

export class SocialEngineeringDetectionService {
  private readonly threatKeywords = {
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

  constructor() {
    // Service initialized without immediate logging to avoid import issues
  }

  public async analyzeContent(content: string): Promise<SocialEngineeringAnalysis> {
    try {
      const { logger: analysisLogger } = require('../server');
      analysisLogger.info('Analyzing content for social engineering patterns', { contentLength: content.length });

      // Extract threat indicators
      const detectedThreats: string[] = [];
      const urgencyCues: string[] = [];
      const authorityCues: string[] = [];
      const credentialCues: string[] = [];

      // Check for urgency indicators
      this.threatKeywords.urgency.forEach(keyword => {
        const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
        const matches = content.match(regex);
        if (matches) {
          detectedThreats.push(...matches);
          urgencyCues.push(...matches);
        }
      });

      // Check for authority indicators
      this.threatKeywords.authority.forEach(keyword => {
        const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
        const matches = content.match(regex);
        if (matches) {
          detectedThreats.push(...matches);
          authorityCues.push(...matches);
        }
      });

      // Check for credential indicators
      this.threatKeywords.credential.forEach(keyword => {
        const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
        const matches = content.match(regex);
        if (matches) {
          detectedThreats.push(...matches);
          credentialCues.push(...matches);
        }
      });

      // Analyze with Azure OpenAI if configured
      let aiAnalysis: any = null;
      if (config.azure.openai.apiKey && config.azure.openai.endpoint) {
        aiAnalysis = await this.analyzeWithAzureOpenAI(content);
      }

      // Calculate risk score based on detected threats
      let riskScore = 0;
      if (urgencyCues.length > 0) riskScore += 25;
      if (authorityCues.length > 0) riskScore += 20;
      if (credentialCues.length > 0) riskScore += 30;
      if (detectedThreats.length > 3) riskScore += 25; // Multiple threat types

      // Cap risk score at 100
      riskScore = Math.min(riskScore, 100);

      // Determine intent
      let intent = 'benign';
      if (riskScore >= 75) {
        intent = 'high-risk social engineering';
      } else if (riskScore >= 50) {
        intent = 'potential social engineering';
      } else if (riskScore >= 25) {
        intent = 'low-risk social engineering';
      }

      const confidence = aiAnalysis ? aiAnalysis.confidence : this.calculateConfidence(content, detectedThreats);

      // Generate explanation
      const explanation = this.generateExplanation(
        intent,
        riskScore,
        urgencyCues,
        authorityCues,
        credentialCues
      );

      const result: SocialEngineeringAnalysis = {
        content: content.substring(0, 200) + (content.length > 200 ? '...' : ''), // Truncate for display
        intent,
        confidence,
        detectedThreats: [...new Set(detectedThreats)], // Remove duplicates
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
    } catch (error) {
      const { logger: errorLogger } = require('../server');
      errorLogger.error('Error analyzing content for social engineering', { error, content });
      throw error;
    }
  }

  private async analyzeWithAzureOpenAI(content: string): Promise<any> {
    try {
      // This is a simplified version - in a real implementation, we would call Azure OpenAI
      // For demo purposes, we'll simulate the API call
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

      // Simulate Azure OpenAI API call
      // In a real implementation, this would be:
      /*
      const response = await axios.post(
        `${config.azure.openai.endpoint}/openai/deployments/${config.azure.openai.deploymentName}/chat/completions?api-version=2023-05-15`,
        {
          messages: [{ role: "user", content: analysisPrompt }],
          temperature: 0.3,
          max_tokens: 500
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'api-key': config.azure.openai.apiKey
          }
        }
      );
      */

      // For demo, return simulated response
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

      // Parse the simulated response
      const contentText = simulatedResponse.data.choices[0].message.content;
      const parsed = JSON.parse(contentText);

      return parsed;
    } catch (error) {
      const { logger: aiErrorLogger } = require('../server');
      aiErrorLogger.error('Error calling Azure OpenAI for content analysis', { error });
      // Return fallback analysis
      return {
        intent: 'potential social engineering',
        confidence: 70,
        detectedTactics: [],
        riskAssessment: 'Analysis unavailable',
        explanation: 'Unable to perform detailed AI analysis, using pattern matching only.'
      };
    }
  }

  private calculateConfidence(content: string, detectedThreats: string[]): number {
    // Calculate confidence based on various factors
    let baseConfidence = 50; // Base confidence

    // Increase confidence based on number of detected threats
    baseConfidence += Math.min(detectedThreats.length * 10, 30);

    // Increase confidence based on content length (more context = higher confidence)
    if (content.length > 100) baseConfidence += 10;
    if (content.length > 500) baseConfidence += 15;

    // Cap at 95 to avoid false certainty
    return Math.min(baseConfidence, 95);
  }

  private generateExplanation(
    intent: string,
    riskScore: number,
    urgencyCues: string[],
    authorityCues: string[],
    credentialCues: string[]
  ): string {
    const explanations: string[] = [];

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

  public async detectThreatPatterns(content: string): Promise<ThreatPattern[]> {
    const patterns: ThreatPattern[] = [];

    // Check for urgency patterns
    const urgencyMatches = this.findThreatPattern(content, this.threatKeywords.urgency);
    if (urgencyMatches.length > 0) {
      patterns.push({
        type: 'urgency',
        indicators: urgencyMatches,
        severity: urgencyMatches.length > 2 ? 'high' : 'medium',
        confidence: urgencyMatches.length > 2 ? 85 : 70
      });
    }

    // Check for authority patterns
    const authorityMatches = this.findThreatPattern(content, this.threatKeywords.authority);
    if (authorityMatches.length > 0) {
      patterns.push({
        type: 'authority',
        indicators: authorityMatches,
        severity: authorityMatches.length > 1 ? 'high' : 'medium',
        confidence: authorityMatches.length > 1 ? 80 : 65
      });
    }

    // Check for credential patterns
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

  private findThreatPattern(content: string, keywords: string[]): string[] {
    const matches: string[] = [];
    keywords.forEach(keyword => {
      const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
      const found = content.match(regex);
      if (found) {
        matches.push(...found);
      }
    });
    return [...new Set(matches)]; // Remove duplicates
  }

  public getRiskLevel(score: number): 'low' | 'medium' | 'high' | 'critical' {
    if (score >= 80) return 'critical';
    if (score >= 60) return 'high';
    if (score >= 40) return 'medium';
    return 'low';
  }
}