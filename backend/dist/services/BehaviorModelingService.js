"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BehaviorModelingService = void 0;
class BehaviorModelingService {
    constructor() {
        this.userProfiles = new Map();
        this.riskThresholds = {
            low: 20,
            medium: 50,
            high: 75,
            critical: 90
        };
        this.initialized = false;
    }
    initializeMockProfiles() {
        if (this.initialized)
            return;
        const { logger } = require('../server');
        logger.info('Initializing mock user behavior profiles');
        const mockProfiles = [
            {
                userId: 'user-1',
                email: 'john.doe@company.com',
                department: 'Engineering',
                baseline: {
                    loginPatterns: [
                        { timeOfDay: '09:00-10:00', dayOfWeek: 'Mon-Fri', location: 'Office', device: 'Corp-Laptop', frequency: 5 }
                    ],
                    accessPatterns: [
                        { resource: 'Code Repositories', frequency: 10, timeOfDay: '09:00-17:00', permissions: ['read', 'write'] }
                    ],
                    communicationPatterns: [
                        { contacts: ['team@company.com'], frequency: 20, contentPatterns: ['technical', 'collaboration'] }
                    ],
                    normalWorkingHours: { start: 9, end: 17 },
                    normalWorkingDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
                    normalLocations: ['Office', 'VPN-Home']
                },
                currentRiskScore: 15,
                riskHistory: [
                    { timestamp: new Date(Date.now() - 86400000), score: 12 },
                    { timestamp: new Date(Date.now() - 172800000), score: 10 },
                    { timestamp: new Date(Date.now() - 259200000), score: 8 }
                ],
                anomalies: [],
                lastUpdated: new Date()
            },
            {
                userId: 'user-2',
                email: 'sarah.chen@company.com',
                department: 'Finance',
                baseline: {
                    loginPatterns: [
                        { timeOfDay: '08:30-09:30', dayOfWeek: 'Mon-Fri', location: 'Office', device: 'Corp-Laptop', frequency: 5 }
                    ],
                    accessPatterns: [
                        { resource: 'Financial Systems', frequency: 8, timeOfDay: '08:00-18:00', permissions: ['read', 'write', 'approve'] }
                    ],
                    communicationPatterns: [
                        { contacts: ['executives@company.com', 'external@partners.com'], frequency: 15, contentPatterns: ['financial', 'approval'] }
                    ],
                    normalWorkingHours: { start: 8, end: 18 },
                    normalWorkingDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
                    normalLocations: ['Office', 'VPN-Home']
                },
                currentRiskScore: 85,
                riskHistory: [
                    { timestamp: new Date(), score: 85 },
                    { timestamp: new Date(Date.now() - 3600000), score: 45 },
                    { timestamp: new Date(Date.now() - 7200000), score: 30 }
                ],
                anomalies: [
                    {
                        type: 'unusual_login_time',
                        description: 'Login at 2:34 AM from unfamiliar location',
                        timestamp: new Date(),
                        severity: 'high'
                    },
                    {
                        type: 'data_exfiltration',
                        description: 'Large file transfer to external cloud storage',
                        timestamp: new Date(),
                        severity: 'critical'
                    }
                ],
                lastUpdated: new Date()
            }
        ];
        mockProfiles.forEach(profile => {
            this.userProfiles.set(profile.userId, profile);
        });
    }
    ensureInitialized() {
        if (!this.initialized) {
            this.initializeMockProfiles();
            this.initialized = true;
        }
    }
    async getRiskProfile(userId) {
        this.ensureInitialized();
        try {
            const profile = this.userProfiles.get(userId);
            if (!profile) {
                const { logger } = require('../server');
                logger.warn(`Risk profile not found for user: ${userId}`);
                return null;
            }
            const updatedProfile = await this.calculateRiskScore(userId);
            return updatedProfile;
        }
        catch (error) {
            const { logger } = require('../server');
            logger.error(`Error retrieving risk profile for user ${userId}`, { error });
            return null;
        }
    }
    async calculateRiskScore(userId) {
        this.ensureInitialized();
        try {
            const profile = this.userProfiles.get(userId);
            if (!profile) {
                return null;
            }
            let riskScore = profile.currentRiskScore;
            const newAnomalies = [];
            if (this.hasUnusualLoginPattern(userId)) {
                riskScore += 25;
                newAnomalies.push({
                    type: 'unusual_login_pattern',
                    description: 'Login pattern significantly deviates from baseline',
                    timestamp: new Date(),
                    severity: 'medium'
                });
            }
            if (this.hasUnusualAccessPattern(userId)) {
                riskScore += 30;
                newAnomalies.push({
                    type: 'unusual_access_pattern',
                    description: 'Access to resources outside normal patterns',
                    timestamp: new Date(),
                    severity: 'high'
                });
            }
            if (this.hasUnusualCommunicationPattern(userId)) {
                riskScore += 20;
                newAnomalies.push({
                    type: 'unusual_communication_pattern',
                    description: 'Communication patterns deviate from baseline',
                    timestamp: new Date(),
                    severity: 'medium'
                });
            }
            riskScore = Math.min(riskScore, 100);
            const updatedProfile = {
                ...profile,
                currentRiskScore: riskScore,
                riskHistory: [
                    ...profile.riskHistory,
                    { timestamp: new Date(), score: riskScore }
                ],
                anomalies: [
                    ...profile.anomalies,
                    ...newAnomalies
                ],
                lastUpdated: new Date()
            };
            this.userProfiles.set(userId, updatedProfile);
            const { logger } = require('../server');
            logger.info(`Risk score calculated for user ${userId}: ${riskScore}%`);
            return updatedProfile;
        }
        catch (error) {
            const { logger } = require('../server');
            logger.error(`Error calculating risk score for user ${userId}`, { error });
            return null;
        }
    }
    async updateBehaviorBaseline(userId, newBaseline) {
        this.ensureInitialized();
        try {
            const profile = this.userProfiles.get(userId);
            if (!profile) {
                const { logger } = require('../server');
                logger.warn(`Cannot update baseline for non-existent user: ${userId}`);
                return false;
            }
            profile.baseline = { ...profile.baseline, ...newBaseline };
            profile.lastUpdated = new Date();
            this.userProfiles.set(userId, profile);
            const { logger } = require('../server');
            logger.info(`Baseline updated for user: ${userId}`);
            return true;
        }
        catch (error) {
            const { logger } = require('../server');
            logger.error(`Error updating baseline for user ${userId}`, { error });
            return false;
        }
    }
    async getRiskTrend(userId, days = 7) {
        this.ensureInitialized();
        try {
            const profile = this.userProfiles.get(userId);
            if (!profile) {
                return [];
            }
            const cutoffDate = new Date();
            cutoffDate.setDate(cutoffDate.getDate() - days);
            const trend = profile.riskHistory
                .filter((record) => record.timestamp >= cutoffDate)
                .sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
            return trend;
        }
        catch (error) {
            const { logger } = require('../server');
            logger.error(`Error getting risk trend for user ${userId}`, { error });
            return [];
        }
    }
    getRiskLevel(score) {
        if (score >= this.riskThresholds.critical)
            return 'critical';
        if (score >= this.riskThresholds.high)
            return 'high';
        if (score >= this.riskThresholds.medium)
            return 'medium';
        return 'low';
    }
    hasUnusualLoginPattern(userId) {
        const currentHour = new Date().getHours();
        const isOffHours = currentHour < 6 || currentHour > 22;
        return isOffHours || Math.random() > 0.95;
    }
    hasUnusualAccessPattern(userId) {
        return Math.random() > 0.9;
    }
    hasUnusualCommunicationPattern(userId) {
        return Math.random() > 0.9;
    }
    async simulateUserActivity(userId, activity) {
        this.ensureInitialized();
        try {
            const profile = this.userProfiles.get(userId);
            if (!profile) {
                return null;
            }
            const { logger } = require('../server');
            logger.info(`Simulating activity for user ${userId}`, { activity });
            return await this.calculateRiskScore(userId);
        }
        catch (error) {
            const { logger } = require('../server');
            logger.error(`Error simulating activity for user ${userId}`, { error });
            return null;
        }
    }
}
exports.BehaviorModelingService = BehaviorModelingService;
//# sourceMappingURL=BehaviorModelingService.js.map