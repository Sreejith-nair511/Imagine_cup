import { UserBehaviorProfile, RiskScore, Baseline } from '../models/UserBehaviorProfile';
export declare class BehaviorModelingService {
    private userProfiles;
    private readonly riskThresholds;
    private initialized;
    constructor();
    private initializeMockProfiles;
    private ensureInitialized;
    getRiskProfile(userId: string): Promise<UserBehaviorProfile | null>;
    calculateRiskScore(userId: string): Promise<UserBehaviorProfile | null>;
    updateBehaviorBaseline(userId: string, newBaseline: Baseline): Promise<boolean>;
    getRiskTrend(userId: string, days?: number): Promise<RiskScore[]>;
    getRiskLevel(score: number): 'low' | 'medium' | 'high' | 'critical';
    private hasUnusualLoginPattern;
    private hasUnusualAccessPattern;
    private hasUnusualCommunicationPattern;
    simulateUserActivity(userId: string, activity: any): Promise<UserBehaviorProfile | null>;
}
//# sourceMappingURL=BehaviorModelingService.d.ts.map