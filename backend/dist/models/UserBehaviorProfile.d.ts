export interface RiskScore {
    timestamp: Date;
    score: number;
}
export interface LoginPattern {
    timeOfDay: string;
    dayOfWeek: string;
    location: string;
    device: string;
    frequency: number;
}
export interface AccessPattern {
    resource: string;
    frequency: number;
    timeOfDay: string;
    permissions: string[];
}
export interface CommunicationPattern {
    contacts: string[];
    frequency: number;
    contentPatterns: string[];
}
export interface Anomaly {
    type: string;
    description: string;
    timestamp: Date;
    severity: 'low' | 'medium' | 'high' | 'critical';
}
export interface Baseline {
    loginPatterns: LoginPattern[];
    accessPatterns: AccessPattern[];
    communicationPatterns: CommunicationPattern[];
    normalWorkingHours: {
        start: number;
        end: number;
    };
    normalWorkingDays: string[];
    normalLocations: string[];
}
export interface UserBehaviorProfile {
    userId: string;
    email: string;
    department: string;
    baseline: Baseline;
    currentRiskScore: number;
    riskHistory: RiskScore[];
    anomalies: Anomaly[];
    lastUpdated: Date;
}
//# sourceMappingURL=UserBehaviorProfile.d.ts.map