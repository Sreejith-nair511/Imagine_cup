import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: parseInt(process.env.PORT || '5000', 10),
  jwtSecret: process.env.JWT_SECRET || 'fallback_jwt_secret_for_development',
  jwtExpiration: process.env.JWT_EXPIRATION || '24h',
  
  // Azure Configuration
  azure: {
    tenantId: process.env.AZURE_TENANT_ID || '',
    clientId: process.env.AZURE_CLIENT_ID || '',
    clientSecret: process.env.AZURE_CLIENT_SECRET || '',
    entraAuthority: process.env.AZURE_ENTRA_AUTHORITY || 'https://login.microsoftonline.com/',
    
    // Azure OpenAI Configuration
    openai: {
      endpoint: process.env.AZURE_OPENAI_ENDPOINT || '',
      apiKey: process.env.AZURE_OPENAI_API_KEY || '',
      deploymentName: process.env.AZURE_OPENAI_DEPLOYMENT_NAME || 'gpt-4',
    },
    
    // Cosmos DB Configuration
    cosmos: {
      endpoint: process.env.COSMOS_ENDPOINT || '',
      key: process.env.COSMOS_KEY || '',
      database: process.env.COSMOS_DATABASE || 'SentinelAIDB',
    },
    
    // Storage Configuration
    storage: {
      connectionString: process.env.AZURE_STORAGE_CONNECTION_STRING || '',
      blobContainerName: process.env.AZURE_BLOB_CONTAINER_NAME || 'sentinelai-logs',
    },
    
    // Application Insights
    appInsights: {
      connectionString: process.env.APPINSIGHTS_CONNECTION_STRING || '',
    },
  },
  
  // Microsoft Graph API
  microsoftGraph: {
    clientId: process.env.MICROSOFT_GRAPH_CLIENT_ID || '',
    clientSecret: process.env.MICROSOFT_GRAPH_CLIENT_SECRET || '',
    tenantId: process.env.MICROSOFT_GRAPH_TENANT_ID || '',
    scopes: process.env.MICROSOFT_GRAPH_SCOPES?.split(',') || [
      'https://graph.microsoft.com/User.Read',
      'https://graph.microsoft.com/Mail.Read',
      'https://graph.microsoft.com/Mail.Send',
    ],
  },
  
  // Microsoft Defender API
  defender: {
    tenantId: process.env.DEFENDER_TENANT_ID || '',
    clientId: process.env.DEFENDER_CLIENT_ID || '',
    clientSecret: process.env.DEFENDER_CLIENT_SECRET || '',
  },
  
  // Security Configuration
  security: {
    saltRounds: parseInt(process.env.SALT_ROUNDS || '12', 10),
    rateLimitWindowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000', 10), // 15 minutes
    rateLimitMax: parseInt(process.env.RATE_LIMIT_MAX || '100', 10),
    maxLoginAttempts: parseInt(process.env.MAX_LOGIN_ATTEMPTS || '5', 10),
    lockoutDuration: parseInt(process.env.LOCKOUT_DURATION || '3600000', 10), // 1 hour
  },
  
  // Application Configuration
  app: {
    name: process.env.APP_NAME || 'SentinelAI Backend',
    version: process.env.APP_VERSION || '1.0.0',
    environment: process.env.NODE_ENV || 'development',
    frontendUrl: process.env.FRONTEND_URL || 'http://localhost:3000',
  },
  
  // Logging Configuration
  logging: {
    level: process.env.LOG_LEVEL || 'info',
    logToFile: process.env.LOG_TO_FILE === 'true',
    logDir: process.env.LOG_DIR || './logs',
  },
};