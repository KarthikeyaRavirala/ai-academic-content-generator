const GoogleAIService = require('./googleAIService');
const config = require('../config/config');

class AcademicContentGenerator {
  constructor() {
    this.aiService = new GoogleAIService();
  }

  /**
   * Generate abstract section
   */
  async generateAbstract(projectDetails) {
    const { title, domain, projectLevel, technologyStack, dataset } = projectDetails;
    const levelConfig = config.content.projectLevels[projectLevel];
    const wordCount = Math.round(levelConfig.wordLimit / 5);
    
    const techStackStr = Array.isArray(technologyStack) 
      ? technologyStack.join(', ') 
      : technologyStack || 'various technologies';
    
    const prompt = `
      You are an expert academic writer. Write a comprehensive abstract for the research project titled "${title}" in the domain of ${domain}.
      
      Project Details:
      - Domain: ${domain}
      - Technology Stack: ${techStackStr}
      - Dataset: ${dataset || 'Not specified'}
      - Content Level: ${levelConfig.depth}
      
      Requirements:
      - Length: Approximately ${wordCount} words
      - Include: Problem statement, methodology, key results, and implications
      - Maintain formal academic tone
      - Structure: Single cohesive paragraph
      - Focus on the significance and contribution of the work
      
      Write the abstract now:
    `;
    
    return await this.aiService.generateContent(prompt);
  }

  /**
   * Generate introduction section
   */
  async generateIntroduction(projectDetails) {
    const { title, domain, projectLevel, technologyStack, dataset } = projectDetails;
    const levelConfig = config.content.projectLevels[projectLevel];
    const wordCount = Math.round(levelConfig.wordLimit / 4);
    
    const techStackStr = Array.isArray(technologyStack) 
      ? technologyStack.join(', ') 
      : technologyStack || 'various technologies';
    
    const prompt = `
      You are an expert academic writer. Write an introduction for the research project titled "${title}" in the domain of ${domain}.
      
      Project Details:
      - Domain: ${domain}
      - Technology Stack: ${techStackStr}
      - Dataset: ${dataset || 'Not specified'}
      - Content Level: ${levelConfig.depth}
      
      Requirements:
      - Length: Approximately ${wordCount} words
      - Include: Background information, context, problem significance, and approach overview
      - Maintain formal academic tone
      - Structure: Multiple paragraphs with clear flow
      - Should build up to the problem and solution effectively
      
      Write the introduction now:
    `;
    
    return await this.aiService.generateContent(prompt);
  }

  /**
   * Generate literature survey section
   */
  async generateLiteratureSurvey(projectDetails) {
    const { title, domain, projectLevel, technologyStack, dataset } = projectDetails;
    const levelConfig = config.content.projectLevels[projectLevel];
    const wordCount = Math.round(levelConfig.wordLimit / 3);
    
    const techStackStr = Array.isArray(technologyStack) 
      ? technologyStack.join(', ') 
      : technologyStack || 'various technologies';
    
    const prompt = `
      You are an expert academic writer. Write a literature survey for the research project titled "${title}" in the domain of ${domain}.
      
      Project Details:
      - Domain: ${domain}
      - Technology Stack: ${techStackStr}
      - Dataset: ${dataset || 'Not specified'}
      - Content Level: ${levelConfig.depth}
      
      Requirements:
      - Length: Approximately ${wordCount} words
      - Include: Recent research in the domain (2020-2024), identification of research gaps
      - Position this work within existing body of knowledge
      - Include at least 5-7 relevant references in academic format
      - Maintain formal academic tone
      - Structure: Organized by themes or chronological order
      
      Write the literature survey now:
    `;
    
    return await this.aiService.generateContent(prompt);
  }

  /**
   * Generate problem statement section
   */
  async generateProblemStatement(projectDetails) {
    const { title, domain, projectLevel, technologyStack, dataset } = projectDetails;
    const levelConfig = config.content.projectLevels[projectLevel];
    const wordCount = Math.round(levelConfig.wordLimit / 6);
    
    const techStackStr = Array.isArray(technologyStack) 
      ? technologyStack.join(', ') 
      : technologyStack || 'various technologies';
    
    const prompt = `
      You are an expert academic writer. Write a clear problem statement for the research project titled "${title}" in the domain of ${domain}.
      
      Project Details:
      - Domain: ${domain}
      - Technology Stack: ${techStackStr}
      - Dataset: ${dataset || 'Not specified'}
      - Content Level: ${levelConfig.depth}
      
      Requirements:
      - Length: Approximately ${wordCount} words
      - Define: The specific problem being addressed
      - Include: Significance of the problem and inadequacy of existing solutions
      - Maintain formal academic tone
      - Structure: Clear and concise statement of the issue
      
      Write the problem statement now:
    `;
    
    return await this.aiService.generateContent(prompt);
  }

  /**
   * Generate objectives section
   */
  async generateObjectives(projectDetails) {
    const { title, domain, projectLevel, technologyStack, dataset } = projectDetails;
    const levelConfig = config.content.projectLevels[projectLevel];
    const wordCount = Math.round(levelConfig.wordLimit / 6);
    
    const techStackStr = Array.isArray(technologyStack) 
      ? technologyStack.join(', ') 
      : technologyStack || 'various technologies';
    
    const prompt = `
      You are an expert academic writer. Write project objectives for the research project titled "${title}" in the domain of ${domain}.
      
      Project Details:
      - Domain: ${domain}
      - Technology Stack: ${techStackStr}
      - Dataset: ${dataset || 'Not specified'}
      - Content Level: ${levelConfig.depth}
      
      Requirements:
      - Length: Approximately ${wordCount} words
      - Include: Both primary and secondary objectives
      - Structure: Main objective followed by specific objectives
      - Use ${levelConfig.detailLevel} detail level
      - Maintain formal academic tone
      
      Write the objectives now:
    `;
    
    return await this.aiService.generateContent(prompt);
  }

  /**
   * Generate methodology section
   */
  async generateMethodology(projectDetails) {
    const { title, domain, projectLevel, technologyStack, dataset } = projectDetails;
    const levelConfig = config.content.projectLevels[projectLevel];
    const wordCount = Math.round(levelConfig.wordLimit / 3);
    
    const techStackStr = Array.isArray(technologyStack) 
      ? technologyStack.join(', ') 
      : technologyStack || 'various technologies';
    
    const prompt = `
      You are an expert academic writer. Write a methodology section for the research project titled "${title}" in the domain of ${domain}.
      
      Project Details:
      - Domain: ${domain}
      - Technology Stack: ${techStackStr}
      - Dataset: ${dataset || 'Not specified'}
      - Content Level: ${levelConfig.depth}
      
      Requirements:
      - Length: Approximately ${wordCount} words
      - Include: Detailed approach, tools, techniques, and procedures used
      - Include: System architecture if applicable
      - Use ${levelConfig.detailLevel} detail level
      - Maintain formal academic tone
      - Structure: Clear steps and processes
      
      Write the methodology now:
    `;
    
    return await this.aiService.generateContent(prompt);
  }

  /**
   * Generate results and discussion section
   */
  async generateResultsDiscussion(projectDetails) {
    const { title, domain, projectLevel, technologyStack, dataset } = projectDetails;
    const levelConfig = config.content.projectLevels[projectLevel];
    const wordCount = Math.round(levelConfig.wordLimit / 3);
    
    const techStackStr = Array.isArray(technologyStack) 
      ? technologyStack.join(', ') 
      : technologyStack || 'various technologies';
    
    const prompt = `
      You are an expert academic writer. Write results and discussion for the research project titled "${title}" in the domain of ${domain}.
      
      Project Details:
      - Domain: ${domain}
      - Technology Stack: ${techStackStr}
      - Dataset: ${dataset || 'Not specified'}
      - Content Level: ${levelConfig.depth}
      
      Requirements:
      - Length: Approximately ${wordCount} words
      - Include: Presentation of findings, analysis of results, comparison with existing approaches
      - Include: Discussion of implications
      - If specific results are not provided, describe expected outcomes and evaluation methodology
      - Use ${levelConfig.detailLevel} detail level
      - Maintain formal academic tone
      
      Write the results and discussion now:
    `;
    
    return await this.aiService.generateContent(prompt);
  }

  /**
   * Generate conclusion section
   */
  async generateConclusion(projectDetails) {
    const { title, domain, projectLevel, technologyStack, dataset } = projectDetails;
    const levelConfig = config.content.projectLevels[projectLevel];
    const wordCount = Math.round(levelConfig.wordLimit / 5);
    
    const techStackStr = Array.isArray(technologyStack) 
      ? technologyStack.join(', ') 
      : technologyStack || 'various technologies';
    
    const prompt = `
      You are an expert academic writer. Write a conclusion for the research project titled "${title}" in the domain of ${domain}.
      
      Project Details:
      - Domain: ${domain}
      - Technology Stack: ${techStackStr}
      - Dataset: ${dataset || 'Not specified'}
      - Content Level: ${levelConfig.depth}
      
      Requirements:
      - Length: Approximately ${wordCount} words
      - Include: Summary of key contributions, findings, limitations, and future work directions
      - Use ${levelConfig.detailLevel} detail level
      - Maintain formal academic tone
      - Structure: Concise summary with forward-looking statements
      
      Write the conclusion now:
    `;
    
    return await this.aiService.generateContent(prompt);
  }

  /**
   * Generate references section
   */
  async generateReferences(projectDetails) {
    const { title, domain, projectLevel, technologyStack } = projectDetails;
    const levelConfig = config.content.projectLevels[projectLevel];
    
    const techStackStr = Array.isArray(technologyStack) 
      ? technologyStack.join(', ') 
      : technologyStack || 'various technologies';
    
    const prompt = `
      You are an expert academic writer. Generate a references section for the research project titled "${title}" in the domain of ${domain}.
      
      Project Details:
      - Domain: ${domain}
      - Technology Stack: ${techStackStr}
      - Content Level: ${levelConfig.depth}
      
      Requirements:
      - Include: 8-12 relevant academic references
      - Format: IEEE style with proper citations
      - Include: Mix of recent papers (2020-2024) and foundational works
      - Focus on: Research relevant to the project domain and technologies
      - Maintain academic citation standards
      
      Generate the references now:
    `;
    
    return await this.aiService.generateContent(prompt);
  }

  /**
   * Generate all sections at once
   */
  async generateAllSections(projectDetails) {
    const sections = config.content.supportedSections;
    const results = {};

    for (const section of sections) {
      try {
        switch(section) {
          case 'abstract':
            results[section] = await this.generateAbstract(projectDetails);
            break;
          case 'introduction':
            results[section] = await this.generateIntroduction(projectDetails);
            break;
          case 'literature_survey':
            results[section] = await this.generateLiteratureSurvey(projectDetails);
            break;
          case 'problem_statement':
            results[section] = await this.generateProblemStatement(projectDetails);
            break;
          case 'objectives':
            results[section] = await this.generateObjectives(projectDetails);
            break;
          case 'methodology':
            results[section] = await this.generateMethodology(projectDetails);
            break;
          case 'results_discussion':
            results[section] = await this.generateResultsDiscussion(projectDetails);
            break;
          case 'conclusion':
            results[section] = await this.generateConclusion(projectDetails);
            break;
          case 'references':
            results[section] = await this.generateReferences(projectDetails);
            break;
          default:
            // For any other sections, use the generic approach
            results[section] = await this.aiService.generateAcademicSection(section, projectDetails);
        }
      } catch (error) {
        console.error(`Error generating section ${section}:`, error);
        results[section] = `Error generating ${section} section: ${error.message}`;
      }
    }

    return results;
  }

  /**
   * Generate specific sections based on request
   */
  async generateSections(sectionNames, projectDetails) {
    const results = {};

    for (const section of sectionNames) {
      try {
        results[section] = await this[`generate${this.capitalizeFirstLetter(section.replace(/_/g, ' '))}`]?.(projectDetails) || 
                          await this.aiService.generateAcademicSection(section, projectDetails);
      } catch (error) {
        console.error(`Error generating section ${section}:`, error);
        results[section] = `Error generating ${section} section: ${error.message}`;
      }
    }

    return results;
  }

  /**
   * Helper function to capitalize first letter
   */
  capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
  }
}

module.exports = AcademicContentGenerator;