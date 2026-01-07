# AI-Powered Academic Content Generator - Architecture

## System Overview

The AI-Powered Academic Content Generator is a web-based system that generates structured academic project content using Google's Generative AI. The system follows a modular architecture with clear separation of concerns.

## High-Level Architecture

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Frontend      │    │    Backend       │    │  Google AI API  │
│   (React)       │◄──►│  (Node.js/      │◄──►│  (Gemini)       │
│                 │    │  Express)        │    │                 │
└─────────────────┘    └──────────────────┘    └─────────────────┘
                              │
                              ▼
                       ┌──────────────────┐
                       │  Database (MongoDB) │
                       └──────────────────┘
```

## Backend Architecture

### Folder Structure
```
backend/
├── controllers/          # Request handling logic
│   └── contentController.js
├── services/            # Core business logic
│   └── googleAIService.js
├── generator/           # Academic content generation
│   └── academicContentGenerator.js
├── prompts/             # Section-specific prompts
│   ├── abstractPrompt.js
│   ├── introductionPrompt.js
│   ├── literatureSurveyPrompt.js
│   ├── ...
│   └── promptManager.js
├── formatter/           # Content formatting
│   └── contentFormatter.js
├── routes/              # API route definitions
├── middleware/          # Request validation
├── config/              # Configuration files
└── utils/               # Utility functions
```

## Core Components

### 1. Prompt Management System
- **Purpose**: Generate section-specific prompts with context memory
- **Features**:
  - Section-wise prompt templates
  - Context memory between sections
  - Domain-aware instructions
  - Project level adaptations

### 2. Academic Content Generator
- **Purpose**: Generate coherent academic content with context flow
- **Features**:
  - Context memory between sections
  - Domain awareness (AI/ML, Web Dev, IoT, Cybersecurity)
  - Project level controller (Mini/Major/Research)
  - Sequential generation following academic flow

### 3. Content Formatter
- **Purpose**: Format content for different output types
- **Features**:
  - Web presentation format
  - PDF generation ready
  - PowerPoint slide preparation
  - Word document formatting
  - Content cleanup and standardization

### 4. Google AI Service
- **Purpose**: Interface with Google's Generative AI
- **Features**:
  - API key management
  - Content generation
  - Error handling
  - Response formatting

## Academic Flow Architecture

The system follows a sequential academic content generation flow:

```
User Input → Abstract → Introduction → Literature Survey → Problem Statement → 
Objectives → Methodology → Results & Discussion → Conclusion → References
```

### Context Memory Implementation
Each section generation receives context from:
- Project details (title, domain, level, tech stack)
- Previously generated sections (for coherence)
- Domain-specific instructions
- Project level requirements

### Domain Awareness Logic
- **AI/ML Projects**: Focus on models, datasets, metrics, algorithms
- **Web Development**: Emphasize architecture, frameworks, UX metrics
- **IoT**: Highlight sensors, protocols, connectivity, edge computing
- **Cybersecurity**: Emphasize threats, protection, compliance, standards

### Project Level Controller
- **Mini Projects**: Concise explanations, high-level overview
- **Major Projects**: Detailed methodology, comprehensive analysis
- **Research Projects**: Analytical tone, critical evaluation, in-depth analysis

## API Endpoints

### Content Generation
```
POST /api/content/generate
```
- Request Body: Project details and sections to generate
- Response: Generated academic content with metadata

### Project Management
```
POST /api/projects/save    - Save generated project
GET /api/projects         - Retrieve projects
GET /api/projects/:id     - Get specific project
DELETE /api/projects/:id  - Delete project
```

## Frontend Architecture

### Components
- **Input Form**: Collect project details and preferences
- **Section Selector**: Choose specific academic sections
- **Content Display**: Show generated content with navigation
- **Export Options**: Download in various formats

## Security Considerations

- API keys stored in environment variables
- Input validation and sanitization
- Rate limiting for API calls
- Secure error handling

## Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **AI Integration**: Google Generative AI API
- **Database**: MongoDB (optional)

### Frontend
- **Framework**: React.js
- **Styling**: Bootstrap 5
- **HTTP Client**: Axios

This architecture ensures modularity, scalability, and maintainability while providing advanced AI-powered academic content generation with context memory and domain awareness.