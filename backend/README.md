# SentinelAI Backend

SentinelAI is an autonomous, human-centric cybersecurity platform that detects insider threats and social engineering attacks using behavioral analysis, AI reasoning, and Zero Trust principles.

## Architecture Overview

The backend is built with Node.js + TypeScript following clean architecture principles:

- **API-first design** with REST endpoints
- **Stateless services** for scalability
- **Event-driven processing** where applicable
- **Secure authentication & authorization** with Microsoft Entra ID
- **AI-powered reasoning layer** with Azure OpenAI integration
- **Auditability & explainability** for all AI decisions

## Microsoft Azure Integration

The system integrates deeply with Microsoft services:

### 🔐 Identity & Access
- **Microsoft Entra ID**: User identity and role-based access control
- **JWT-based authentication** with token validation
- **Role-based authorization** (Admin / Analyst / Viewer)

### 🤖 AI & Intelligence
- **Azure OpenAI Service**: Social engineering intent detection and natural-language risk explanations
- **AI confidence scoring** with Responsible AI controls
- **Explainable AI (XAI)** with full decision tracing

### 🛡️ Security Signal Ingestion
- **Microsoft Defender**: Threat indicators and security alerts
- **Microsoft Graph**: User activity metadata and email signals

### 🧠 Backend Compute & Storage
- **Azure App Service**: REST API hosting
- **Azure Functions**: Event-driven analysis and autonomous responses
- **Azure Cosmos DB**: User behavior baselines and incident history
- **Azure Blob Storage**: Audit logs and reports

## Core Services

### 1. Authentication Service
- Entra ID token validation
- Role-based authorization middleware
- Session & audit logging

### 2. Behavior Modeling Service
- Maintains normal behavior baselines
- Detects deviations in login patterns, access behavior, and communication
- Stores risk scores per user

### 3. Social Engineering Detection Service
- Analyzes message content using Azure OpenAI
- Detects urgency cues, authority manipulation, and credential harvesting
- Returns intent confidence scores

### 4. AI Reasoning & Explainability Engine
- Combines signals from multiple sources
- Generates risk justifications and natural-language explanations
- Includes confidence scoring and audit trails

### 5. Autonomous Response Engine
- Implements Zero Trust enforcement logic
- Actions: Require MFA, Restrict access, Silent monitoring
- Simulation mode for demonstrations

### 6. Incident Management Service
- Full incident lifecycle management
- Timeline reconstruction and analyst override support

### 7. Reporting Service
- Executive security briefs and weekly summaries
- Compliance-ready exports

## API Endpoints

- `POST /api/auth/login` - User authentication
- `GET /api/users/:id/risk-profile` - User risk profile
- `GET /api/incidents` - List incidents
- `POST /api/incidents/simulate` - Simulate response
- `POST /api/ai/explain` - Explain AI decisions
- `GET /api/reports/executive-summary` - Executive reports

## Responsible AI Principles

The system implements Microsoft's Responsible AI principles:

- **Fairness**: Bias detection and mitigation
- **Reliability**: Confidence thresholds and human oversight
- **Safety**: Reversible actions and audit trails
- **Privacy**: Data protection and minimal collection
- **Inclusiveness**: Accessible to all authorized users
- **Transparency**: Clear explanations of AI decisions

## Security Features

- Zero Trust by default
- Input validation & sanitization
- Rate limiting
- Secure secrets via Azure Key Vault
- Full audit trail for AI decisions
- Human override capabilities

## Getting Started

1. Install dependencies: `npm install`
2. Set environment variables in `.env`
3. Start the server: `npm run dev`

## Environment Variables

Required environment variables for Azure integration:

```env
# Azure Configuration
AZURE_TENANT_ID=
AZURE_CLIENT_ID=
AZURE_CLIENT_SECRET=
AZURE_OPENAI_ENDPOINT=
AZURE_OPENAI_API_KEY=
AZURE_OPENAI_DEPLOYMENT_NAME=
COSMOS_ENDPOINT=
COSMOS_KEY=
AZURE_STORAGE_CONNECTION_STRING=
APPINSIGHTS_CONNECTION_STRING=

# JWT Configuration
JWT_SECRET=your_jwt_secret
JWT_EXPIRATION=24h

# Application
PORT=5000
NODE_ENV=development
```

## Development

The backend follows TypeScript best practices and includes comprehensive logging with Winston. All API endpoints include structured JSON responses with correlation IDs for traceability.