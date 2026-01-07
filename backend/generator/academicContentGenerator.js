const GoogleAIService = require('../services/googleAIService');
const PromptManager = require('../prompts/promptManager');
const config = require('../config/config');

class AcademicContentGenerator {
  constructor() {
    this.aiService = new GoogleAIService();
    this.sectionOrder = [
      'abstract',
      'introduction',
      'literature_survey',
      'problem_statement',
      'objectives',
      'methodology',
      'results_discussion',
      'conclusion',
      'references'
    ];
  }

  /**
   * Generate all academic sections with context memory
   */
  async generateAllSectionsWithContext(projectDetails) {
    const results = {};
    const context = {};

    for (const section of this.sectionOrder) {
      try {
        // Get the content for the current section
        const sectionContent = await this.generateSection(section, projectDetails, context);
        
        // Store the content
        results[section] = sectionContent;
        
        // Update context for next sections
        context[section] = sectionContent;
        
        // Also store in a general previousSection for broader context
        context.previousSection = sectionContent;
      } catch (error) {
        console.error(`Error generating section ${section}:`, error);
        results[section] = `Error generating ${section} section: ${error.message}`;
      }
    }

    return results;
  }

  /**
   * Generate specific sections with context memory
   */
  async generateSectionsWithContext(sectionNames, projectDetails) {
    const results = {};
    const context = {};

    // Generate sections in the correct academic order
    const orderedSections = this.getOrderedSections(sectionNames);

    for (const section of orderedSections) {
      try {
        // Prepare context based on previously generated sections
        const sectionContext = this.buildContextForSection(section, results);
        
        // Generate the content
        const sectionContent = await this.generateSection(section, projectDetails, sectionContext);
        
        // Store the content
        results[section] = sectionContent;
      } catch (error) {
        console.error(`Error generating section ${section}:`, error);
        results[section] = `Error generating ${section} section: ${error.message}`;
      }
    }

    return results;
  }

  /**
   * Generate a single section
   */
  async generateSection(sectionType, projectDetails, context = {}) {
    // Get the appropriate prompt
    const prompt = PromptManager.generatePrompt(sectionType, projectDetails, context);
    
    // Generate content using Google AI
    return await this.aiService.generateContent(prompt);
  }

  /**
   * Build context for a specific section based on previously generated content
   */
  buildContextForSection(sectionType, generatedResults) {
    const context = {};

    // Map sections to their dependencies
    const sectionDependencies = {
      'introduction': ['abstract'],
      'literature_survey': ['abstract', 'introduction'],
      'problem_statement': ['abstract', 'introduction', 'literature_survey'],
      'objectives': ['problem_statement', 'literature_survey'],
      'methodology': ['objectives', 'problem_statement'],
      'results_discussion': ['methodology', 'objectives'],
      'conclusion': ['results_discussion', 'objectives'],
      'references': ['literature_survey', 'conclusion']
    };

    const dependencies = sectionDependencies[sectionType] || [];

    // Add content from dependent sections to context
    for (const dep of dependencies) {
      if (generatedResults[dep]) {
        context[dep] = generatedResults[dep];
      }
    }

    return context;
  }

  /**
   * Get sections in the correct academic order
   */
  getOrderedSections(sectionNames) {
    return this.sectionOrder.filter(section => sectionNames.includes(section));
  }

  /**
   * Get project level configuration
   */
  getLevelConfig(projectLevel) {
    const level = projectLevel.toLowerCase();
    if (!config.content.projectLevels[level]) {
      throw new Error(`Invalid project level: ${projectLevel}. Must be one of: ${Object.keys(config.content.projectLevels).join(', ')}`);
    }
    
    return {
      ...config.content.projectLevels[level],
      level: level
    };
  }

  /**
   * Apply domain-specific modifications to project details
   */
  applyDomainAwareness(projectDetails) {
    const domain = projectDetails.domain.toLowerCase();
    const enhancedDetails = { ...projectDetails };

    // Apply domain-specific configurations
    if (domain.includes('ai') || domain.includes('machine learning')) {
      enhancedDetails.domainType = 'ai_ml';
    } else if (domain.includes('web') || domain.includes('web development')) {
      enhancedDetails.domainType = 'web_dev';
    } else if (domain.includes('iot')) {
      enhancedDetails.domainType = 'iot';
    } else if (domain.includes('cyber') || domain.includes('cybersecurity')) {
      enhancedDetails.domainType = 'cybersecurity';
    } else {
      enhancedDetails.domainType = 'general';
    }

    // Get level configuration
    enhancedDetails.levelConfig = this.getLevelConfig(projectDetails.projectLevel);

    return enhancedDetails;
  }

  /**
   * Generate academic content with advanced intelligence
   */
  async generateAcademicContent(projectDetails) {
    // Apply domain awareness
    const enhancedProjectDetails = this.applyDomainAwareness(projectDetails);

    // Generate all sections with context memory
    return await this.generateAllSectionsWithContext(enhancedProjectDetails);
  }

  /**
   * Generate specific sections with advanced intelligence
   */
  async generateSpecificSections(sectionNames, projectDetails) {
    // Apply domain awareness
    const enhancedProjectDetails = this.applyDomainAwareness(projectDetails);

    // Generate specified sections with context memory
    return await this.generateSectionsWithContext(sectionNames, enhancedProjectDetails);
  }
}

module.exports = AcademicContentGenerator;