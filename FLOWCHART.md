# AI-Powered Academic Content Generator - Flowchart

## System Flowchart

```mermaid
graph TD
    A[User Input: Project Details] --> B[Validate Input]
    B --> C{All Sections Requested?}
    C -->|Yes| D[Generate All Sections Sequentially]
    C -->|No| E[Generate Specific Sections]
    
    D --> F[For Each Section in Order:]
    E --> F
    
    F --> G[Build Domain-Aware Prompt]
    G --> H[Apply Project Level Tone Control]
    H --> I[Include Context from Previous Sections]
    I --> J[Call Google API for Content Generation]
    J --> K[Store Result & Update Context]
    K --> L{More Sections?}
    L -->|Yes| F
    L -->|No| M[Format Content for Output Type]
    M --> N[Return Generated Academic Content]
    
    subgraph "Prompt Generation Process"
        O[Global Context Prompt] --> P[Section-Specific Instructions]
        Q[Domain-Specific Instructions] --> P
        R[Project Level Modifications] --> P
        S[Context from Previous Sections] --> P
        P --> T[Finalized Prompt]
    end
    
    subgraph "Domain Detection"
        U[AI/ML Projects] --> V[ML models, datasets, metrics]
        W[Web Dev Projects] --> X[Architecture, frameworks, UX]
        Y[IoT Projects] --> Z[Sensors, protocols, connectivity]
        AA[Cybersecurity] --> AB[Threats, protection, compliance]
    end
```

## Academic Flow Sequence

```mermaid
graph LR
    A[Abstract] --> B[Introduction]
    B --> C[Literature Survey]
    C --> D[Problem Statement]
    D --> E[Objectives]
    E --> F[Methodology]
    F --> G[Results & Discussion]
    G --> H[Conclusion]
    H --> I[References]
```

## Context Memory Flow

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   User Input    │───▶│    Abstract     │───▶│  Introduction   │
│(Title, Domain,  │    │                 │    │                 │
│ Level, Tech)    │    │Context: None    │    │Context: Abstract│
└─────────────────┘    └─────────────────┘    └─────────────────┘
                             │                         │
                             ▼                         ▼
                    ┌─────────────────┐    ┌─────────────────┐
                    │Literature Survey│───▶│Problem Statement│
                    │                 │    │                 │
                    │Context: Abstract│    │Context: Intro & │
                    │      + Intro    │    │ Literature      │
                    └─────────────────┘    └─────────────────┘
                             │                         │
                             ▼                         ▼
                    ┌─────────────────┐    ┌─────────────────┐
                    │   Objectives    │───▶│  Methodology    │
                    │                 │    │                 │
                    │Context: Problem │    │Context: Object- │
                    │  Statement &    │    │ ives & Problem │
                    │  Literature     │    │  Statement      │
                    └─────────────────┘    └─────────────────┘
                             │                         │
                             ▼                         ▼
                    ┌─────────────────┐    ┌─────────────────┐
                    │Results & Discus-│───▶│   Conclusion    │
                    │     sion        │    │                 │
                    │                 │    │Context: Results │
                    │Context: Method- │    │ & Objectives    │
                    │   ology &       │    └─────────────────┘
                    │   Objectives    │              │
                    └─────────────────┘              ▼
                                                     │
                                        ┌─────────────────┐
                                        │   References    │
                                        │                 │
                                        │Context: Conclu- │
                                        │ sion & Litera- │
                                        │    ture        │
                                        └─────────────────┘
```

## Technical Architecture Flow

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Frontend      │    │    Backend       │    │  Google AI API  │
│   (Streamlit/   │───▶│  (Node.js/      │───▶│  (Gemini)       │
│   React)        │    │  Express)        │    │                 │
└─────────────────┘    └──────────────────┘    └─────────────────┘
                              │
                              ▼
                       ┌──────────────────┐
                       │  Database (MongoDB) │
                       └──────────────────┘
                              │
                              ▼
                       ┌──────────────────┐
                       │   Formatters &   │
                       │   Generators     │
                       └──────────────────┘
```