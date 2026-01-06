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
export declare class SocialEngineeringDetectionService {
    private readonly threatKeywords;
    constructor();
    analyzeContent(content: string): Promise<SocialEngineeringAnalysis>;
    private analyzeWithAzureOpenAI;
    private calculateConfidence;
    private generateExplanation;
    detectThreatPatterns(content: string): Promise<ThreatPattern[]>;
    private findThreatPattern;
    getRiskLevel(score: number): 'low' | 'medium' | 'high' | 'critical';
}
//# sourceMappingURL=SocialEngineeringDetectionService.d.ts.map