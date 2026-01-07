# AI-Powered Academic Content Generator

An innovative system that leverages artificial intelligence to assist students in creating structured, high-quality project documentation and PPT-ready material for academic environments. Features advanced context memory and domain-aware content generation.

## 🚀 Features

- **AI-Powered Content Generation**: Uses Google's Generative AI to create academic content
- **Section-wise Generation**: Generates essential academic sections including abstract, introduction, literature survey, methodology, results, and more
- **Context Memory**: Maintains coherence across sections by referencing previously generated content
- **Project Level Adaptation**: Adapts content depth based on project level (mini, major, research)
- **Domain Awareness**: Generates content tailored to specific academic domains (AI/ML, Web Dev, IoT, Cybersecurity)
- **Formal Academic Style**: Maintains proper academic writing standards
- **Multi-Format Output**: Creates content suitable for web, PDF, PPT, and Word documents
- **Sequential Academic Flow**: Generates content following logical academic progression

## 📋 Academic Sections Supported

- Abstract
- Introduction
- Literature Survey
- Problem Statement
- Objectives
- Methodology
- Results and Discussion
- Conclusion
- References

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js
- **AI Integration**: Google Generative AI API
- **Frontend**: React.js with Bootstrap
- **Database**: MongoDB (optional)
- **Environment**: JavaScript/Node.js

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Google API Key

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ai-academic-content-generator
```

2. Install backend dependencies:
```bash
npm install
```

3. Install frontend dependencies:
```bash
cd frontend
npm install
```

4. Create a `.env` file in the root directory and add your Google API key:
```env
GOOGLE_API_KEY=your_google_api_key_here
```

5. Start the development server:
```bash
# Backend
npm run dev

# Frontend (in a separate terminal)
cd frontend
npm start
```

## 🔧 API Endpoints

### Generate Academic Content
```
POST /api/content/generate
```

Request Body:
```json
{
  "title": "Project Title",
  "domain": "Academic Domain (e.g., AI, Web Development, IoT, Cybersecurity)",
  "projectLevel": "mini|major|research",
  "technologyStack": ["Tech1", "Tech2"],
  "dataset": "Dataset Description (optional)",
  "sections": ["abstract", "introduction", "methodology"] (optional),
  "outputFormat": "web|pdf|ppt|doc" (optional, defaults to web)
}
```

### Project Management
```
POST /api/projects/save    - Save a project
GET /api/projects          - Get all projects
GET /api/projects/:id      - Get a specific project
DELETE /api/projects/:id   - Delete a project
```

## 🎯 Usage

The system accepts key project details and intelligently generates essential academic sections with advanced intelligence:

1. **Title**: The name of your project
2. **Domain**: The academic field (AI/ML, Web Dev, IoT, Cybersecurity, etc.)
3. **Project Level**: mini, major, or research (affects content depth and tone)
4. **Technology Stack**: Technologies used in the project
5. **Dataset**: Dataset information (optional)
6. **Sections**: Specific sections to generate (optional, defaults to all)
7. **Output Format**: Format for generated content (web, pdf, ppt, doc)

## 🧠 Advanced Intelligence Features

### Context Memory
- Each section references previously generated content for coherence
- Maintains logical flow from abstract through references
- Academic progression: Abstract → Introduction → Literature → Problem → Objectives → Methodology → Results → Conclusion → References

### Domain Awareness
- **AI/ML Projects**: Focus on models, datasets, metrics, algorithms
- **Web Development**: Emphasize architecture, frameworks, UX metrics
- **IoT**: Highlight sensors, protocols, connectivity, edge computing
- **Cybersecurity**: Emphasize threats, protection, compliance, standards

### Project Level Controller
- **Mini Projects**: Concise explanations, high-level overview
- **Major Projects**: Detailed methodology, comprehensive analysis
- **Research Projects**: Analytical tone, critical evaluation, in-depth analysis

## 🤖 AI Integration

The system leverages Google's Generative AI to:
- Ensure coherence across sections using context memory
- Adapt content depth based on project level
- Maintain formal academic writing style
- Generate domain-aware content with specific technical details
- Provide sequential generation following academic standards

## 📁 Project Structure

```
project-ppts/
├── backend/
│   ├── controllers/          # Request handling logic
│   ├── services/            # Core business logic
│   ├── generator/           # Academic content generation
│   ├── prompts/             # Section-specific prompts with context
│   ├── formatter/           # Content formatting
│   ├── routes/              # API route definitions
│   ├── middleware/          # Request validation
│   ├── config/              # Configuration files
│   └── utils/               # Utility functions
├── frontend/                # React-based UI
│   ├── public/              # Static assets
│   ├── src/                 # Source code
│   ├── components/          # Reusable UI components
│   └── pages/               # Application pages
├── docs/                    # Documentation
├── tests/                   # Test files
└── config/                  # Global configuration
```

## 🧪 Testing

Run tests using:
```bash
npm test
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support, please open an issue in the GitHub repository.

---

**Note**: This project demonstrates the practical application of artificial intelligence and natural language processing in solving real-world academic problems. The advanced architecture includes context memory, domain awareness, and sequential academic flow for superior content generation.