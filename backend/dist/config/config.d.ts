export declare const config: {
    port: number;
    jwtSecret: string;
    jwtExpiration: string;
    azure: {
        tenantId: string;
        clientId: string;
        clientSecret: string;
        entraAuthority: string;
        openai: {
            endpoint: string;
            apiKey: string;
            deploymentName: string;
        };
        cosmos: {
            endpoint: string;
            key: string;
            database: string;
        };
        storage: {
            connectionString: string;
            blobContainerName: string;
        };
        appInsights: {
            connectionString: string;
        };
    };
    microsoftGraph: {
        clientId: string;
        clientSecret: string;
        tenantId: string;
        scopes: string[];
    };
    defender: {
        tenantId: string;
        clientId: string;
        clientSecret: string;
    };
    security: {
        saltRounds: number;
        rateLimitWindowMs: number;
        rateLimitMax: number;
        maxLoginAttempts: number;
        lockoutDuration: number;
    };
    app: {
        name: string;
        version: string;
        environment: string;
        frontendUrl: string;
    };
    logging: {
        level: string;
        logToFile: boolean;
        logDir: string;
    };
};
//# sourceMappingURL=config.d.ts.map